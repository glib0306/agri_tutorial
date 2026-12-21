/* AgroRobot Academy — SF-IIMS: the seven practical engineering projects.
   The SRS names a one-line practical project at the end of most modules and specifies none of them.
   These seven decompose the system along the boundaries the document itself uses — climate, field,
   water, transport, aquaculture, livestock and the server — so that each can be built and tested at
   extra-low voltage on a bench before anything is installed. Every dimension, part and channel list
   is a worked teaching design, not an approved installation drawing. Nothing has been built and
   nothing has been measured, and every mains item is named as an electrician's work rather than
   designed. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.sf = AR.sf || {});

  var PROJECTS = [];
  function P(id, slug, name, icon, cap, kind, level, weeks, about, o) {
    o = o || {};
    o.id = id; o.slug = slug; o.name = name; o.icon = icon; o.cap = cap; o.kind = kind;
    o.level = level; o.weeks = weeks; o.about = about;
    o.geom = o.geom || []; o.mats = o.mats || []; o.ch = o.ch || []; o.out = o.out || [];
    o.steps = o.steps || []; o.tests = o.tests || []; o.safety = o.safety || [];
    o.calc = o.calc || []; o.ref = o.ref || []; o.hazard = o.hazard || []; o.lessons = o.lessons || [];
    PROJECTS.push(o);
    return o;
  }

  /* The reference installation every project is dimensioned against, stated once so that seven
     builds cannot quietly assume seven different farms. */
  G.farm = {
    area: '12 ha of open field, a 2 000 m² greenhouse, a 120 m³ fish pond and a 600 m² livestock shed',
    supply: '20 m³/h borehole pump into a 50 m³ storage tank',
    span: 'Furthest sensor position 1.2 km from the farm building; no mains power beyond 300 m',
    sample: 'Field and pond channels every 15 minutes; greenhouse climate every 60 seconds',
    note: 'This reference farm is a teaching figure, not a real holding. It exists so that the seven projects are dimensioned consistently with each other and with the worked examples in the courses. No measurement anywhere on this site came from it, because it does not exist.'
  };

  /* ------------------------------------------------------------------ P1 */
  P('SF-P1', 'greenhouse-climate', 'Greenhouse Climate Monitoring Node', 'bi-thermometer-half', '60 s sampling', 'Climate',
    'Beginner', '2 weeks',
    'The node that makes vapour pressure deficit a measured quantity rather than a slogan: air temperature and humidity at crop height, a second humidity sensor at the vent for the gradient, leaf temperature by contact probe, carbon dioxide, light, and a control core that computes air VPD and leaf-referred VPD and refuses to report either when an input is invalid. It is the first project because it is the cheapest way to learn that a derived value is only as trustworthy as the worst of its inputs.',
    {
      geom: [
        ['Sensor height', '1.6 m, at head height in the crop', 'The climate the crop experiences is at the crop, not at the gable. A sensor near the roof reads the vent, not the canopy.'],
        ['Radiation shield', 'Naturally ventilated multi-plate, 70 mm diameter', 'Direct sun on a bare sensor can add several degrees. Without a shield the whole VPD figure is wrong in the direction that matters.'],
        ['Second humidity position', 'At the vent opening, 3.5 m', 'Gives the gradient. A single-point humidity reading cannot tell a wet canopy from a wet corner.'],
        ['Leaf temperature probe', 'Fine thermocouple or contact DS18B20 on the underside of a mature leaf', 'Leaf temperature under radiation can run several degrees from air temperature, which is the entire difference between air VPD and what the plant experiences.'],
        ['CO₂ sensor position', '1.6 m, away from the walkway', 'People are a CO₂ source. A sensor beside a door reads the staff rota.'],
        ['Sampling interval', '60 s, logged; 10 s moving average for control', 'Fast enough to see a vent act, slow enough not to fill a database with noise.'],
        ['Enclosure', 'IP65, with a breathable vent plug and silica desiccant', 'A sealed box in a greenhouse condenses inside at the first cold night.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Reads every channel, computes VPD and publishes the record'],
        ['Air temperature and humidity sensor', 'SHT31, I²C, ±0.2 °C / ±2 % RH', '2', 'Crop height and vent height; the pair gives the gradient'],
        ['I²C multiplexer', 'TCA9548A', '1', 'Two SHT31s share one of only two addresses; the multiplexer is what makes a third possible later'],
        ['Radiation shield', 'Multi-plate naturally ventilated shield', '2', 'Without it the temperature is the sensor\'s, not the air\'s'],
        ['Leaf temperature probe', 'DS18B20 in a flat contact form, with a leaf clip', '1', 'Leaf-referred VPD needs a leaf temperature'],
        ['Carbon dioxide sensor', 'NDIR sensor, 0–5 000 ppm, with automatic baseline disabled', '1', 'Automatic baseline correction assumes nightly fresh air, which a closed greenhouse does not provide'],
        ['Light sensor', 'Photosynthetically active radiation sensor, analogue output', '1', 'Radiation drives both transpiration and the leaf-to-air temperature difference'],
        ['External ADC', 'ADS1115, 16-bit, I²C', '1', 'The ESP32\'s own converter is not accurate enough for a PAR sensor, and ADC2 is unusable with Wi-Fi'],
        ['Enclosure', 'IP65 polycarbonate, 160 × 120 × 90 mm, with breather and desiccant', '1', 'Condensation, not water ingress, is what kills greenhouse electronics'],
        ['Power supply', '5 V 2 A supply on the shed side of the wall, with a fused extra-low-voltage run', '1', 'The mains side stays outside the greenhouse and outside this build']
      ],
      ch: [
        ['T1', 'sht', 'Crop-height air temperature and humidity', 'In a radiation shield at 1.6 m within the canopy', 'The pair of readings VPD is computed from. Both come from one sensor so they share a time and a position.'],
        ['T2', 'sht', 'Vent-height air temperature and humidity', 'In a radiation shield at the vent opening', 'The gradient between T1 and T2 is what tells you whether the vent is doing anything.'],
        ['L1', 'ds18b20', 'Leaf temperature', 'Clipped to the underside of a mature, sunlit leaf', 'Leaf-referred VPD needs this. Under strong radiation it differs from air temperature by several degrees.'],
        ['C1', 'an:co2', 'Carbon dioxide concentration', '1.6 m, away from doors and walkways', 'Enrichment and ventilation act on the same variable; without this channel the two loops fight blind.'],
        ['P1', 'an:par', 'Photosynthetically active radiation', 'Above the canopy, levelled, away from structure shadow', 'The driver of transpiration and the reason leaf temperature leaves air temperature.'],
        ['E1', 'sht', 'Enclosure temperature and humidity', 'Inside the controller enclosure', 'Watches for the condensation that will eventually stop the node, before it stops it.']
      ],
      out: [
        ['A1', 'dout', 'Local alarm beacon', 'A beacon at the node for an out-of-range or invalid-input condition, independent of the network'],
        ['A2', 'dout', 'Heartbeat relay', 'A watchdog-driven contact that drops if the node stops running, so its silence is detectable at the controller']
      ],
      steps: [
        ['Assemble the enclosure with its breather and desiccant and fit the gland plate', 'Hand tools, step drill', 'Every entry glanded; no open hole; desiccant fitted and dated', 'A sealed enclosure with no breather pumps moist air in and out with every temperature cycle until it rains inside.'],
        ['Mount the controller and the external ADC, keeping the I²C run short', 'Soldering iron, multimeter', 'Both devices respond to an I²C scan at the expected addresses', 'Two SHT31s cannot share a bus without the multiplexer: addresses collide and the second one is invisible.'],
        ['Fit the radiation shields and mount T1 at canopy height', 'Spirit level, cable ties', 'Shield level, sensor central in it, cable dressed so water runs away from the entry', 'A sensor in direct sun reads several degrees high. This single step changes the computed VPD more than any software choice in the project.'],
        ['Install T2 at the vent and L1 on a representative leaf', 'Leaf clip, hand tools', 'Both read plausible values and respond to a breath test and a shading test', 'Choose a mature, sunlit, representative leaf, and record which plant it is. The reading is meaningless without knowing what it is attached to.'],
        ['Install the CO₂ and PAR sensors and disable automatic baseline correction', 'Serial terminal, levelling aid', 'Both respond, and the baseline algorithm is confirmed off', 'Automatic baseline assumes the sensor sees 400 ppm regularly. A closed greenhouse breaks that assumption and the sensor slowly invents its own zero.'],
        ['Wire every channel at extra-low voltage and verify each one individually', 'Multimeter, wire ferrules', 'Each channel reads correctly in isolation; disconnecting any one is reported as missing, not as zero', 'This is the test that matters most. A failed channel reported as zero becomes a VPD of 4 kPa and a control decision nobody intended.'],
        ['Commission the VPD computation against a hand measurement', 'Calibrated reference hygrometer or an aspirated psychrometer', 'Computed VPD agrees with the reference within the stated budget, and the budget is written down', 'Two sensors agreeing with each other proves nothing. Compare against something independent.'],
        ['Log for seven days and inspect the record for gaps and drift', 'The node\'s own log', 'Gap rate and any drift recorded, with every gap explained', 'Seven days of boring data is a result. It is also the only way to catch the nightly condensation event.']
      ],
      tests: [
        ['Channel isolation', 'Disconnect each sensor in turn while logging', 'Every disconnected channel is recorded as missing with a quality flag, and VPD is withheld rather than computed from a default'],
        ['Radiation shield effectiveness', 'Compare shielded and unshielded sensors through one sunny day', 'Difference quantified and reported; it is the error the shield removes'],
        ['VPD against a reference', 'Compare computed VPD against a calibrated reference instrument at three humidity levels', 'Agreement within the agreed budget across the range, documented with the reference used'],
        ['Leaf-to-air difference', 'Record leaf and air temperature through a clear day and a cloudy day', 'The difference is characterised, showing when air-referred VPD understates the crop\'s condition'],
        ['Condensation survival', 'Run through a cold night with the heating off', 'No condensation inside the enclosure; enclosure humidity channel stays within limits'],
        ['Heartbeat', 'Halt the firmware deliberately', 'Heartbeat contact drops within the watchdog period and the controller reports the node as missing']
      ],
      safety: ['Nothing in this node is above extra-low voltage. The supply comes from a mains adaptor whose installation and protection are an electrician\'s work and are not designed here.',
        'Work at height to reach the vent position needs a proper platform. More people are injured installing greenhouse sensors from a stepladder than by anything electrical in this project.',
        'Carbon dioxide enrichment systems in an enclosed greenhouse are an asphyxiation hazard. This node measures CO₂ and does not control enrichment; interlocks and alarms for an enrichment system are specified by someone qualified to do so.'],
      hazard: ['Work at height', 'Carbon dioxide asphyxiation where enrichment is installed', 'Condensation and electrical faults in a humid environment'],
      calc: ['sf-vpd', 'sf-dewpoint'],
      ref: ['grange1987', 'buck1981', 'shi2019'],
      lessons: ['SF-C05-06', 'SF-C05-07', 'SF-C06-10']
    });

  /* ------------------------------------------------------------------ P2 */
  P('SF-P2', 'field-station', 'Field Soil and Weather Station', 'bi-moisture', '15 min, solar', 'Field',
    'Intermediate', '3 weeks',
    'A self-powered station at the far end of the farm: soil moisture and temperature at three depths, rainfall, air temperature and humidity, and a solar supply sized so it survives a run of dull days. It is the project where calibration stops being theory — a probe reports permittivity, Topp\'s equation turns that into volumetric water content, and the soil\'s own field capacity and wilting point turn that into an irrigation decision. Each of those three steps can be wrong independently.',
    {
      geom: [
        ['Probe depths', '150 mm, 300 mm, 600 mm', 'Shallow responds to every shower, middle is the root zone most crops draw from, deep answers whether water went past the roots.'],
        ['Probe installation', 'Vertical access tube or individually inserted probes, backfilled with the same soil', 'An air gap beside a probe reads as dry soil forever. Installation technique dominates probe accuracy.'],
        ['Rain gauge', 'Tipping bucket, 0.2 mm per tip, 1.5 m, clear of obstructions', 'Mounted clear by at least twice the height of anything near it, or it measures the shelter instead of the rain.'],
        ['Air sensor height', '1.5 m in a radiation shield', 'The standard reference height, so the record can be compared with a weather service.'],
        ['Solar panel', '20 W, facing the equator, tilted at latitude +15°', 'Sized in the worked example for 36 Wh/day with four days of autonomy and a derated winter sun figure.'],
        ['Battery', '12 V, 26 Ah lead-acid or 12 V 20 Ah LiFePO₄, in an insulated box', 'Sized to 50% depth of discharge. Cold reduces usable capacity, which is why the box is insulated.'],
        ['Mast', '2 m galvanised, guyed, with the enclosure at 1.2 m', 'Low enough to service from the ground, high enough to be above the crop.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 with deep-sleep wake on timer', '1', 'Awake for a few seconds every 15 minutes; asleep the rest of the time'],
        ['Soil moisture probes', 'Capacitive or TDR probes with analogue or SDI-12 output', '3', 'One per depth; the depths are the measurement, not an average'],
        ['Soil temperature sensors', 'DS18B20, one-wire, waterproof', '3', 'Co-located with each moisture probe; both the probe response and crop water use depend on temperature'],
        ['Air temperature and humidity sensor', 'SHT31 in a radiation shield', '1', 'Reference-height air conditions for the water balance'],
        ['Rain gauge', 'Tipping bucket, 0.2 mm resolution, reed switch output', '1', 'Counted in hardware so a tip during sleep is not lost'],
        ['External ADC', 'ADS1115, 16-bit', '1', 'Analogue probes deserve better than the on-chip converter, and ADC2 is unavailable with the radio on'],
        ['Solar panel', '20 W monocrystalline with mounting bracket', '1', 'Sized by the worked calculation, not by guess'],
        ['Charge controller', 'MPPT or PWM, 12 V, with low-voltage disconnect', '1', 'The low-voltage disconnect is what stops a dull week from destroying the battery'],
        ['Battery', '12 V 26 Ah sealed lead-acid, or LiFePO₄ equivalent', '1', 'Four days of autonomy at 50% depth of discharge'],
        ['Enclosure', 'IP66, UV-stable, with breather and desiccant', '1', 'A field enclosure sees full sun, frost and driven rain in the same week'],
        ['Radio', 'LoRa module, 868/915 MHz as regionally permitted, with an external antenna', '1', '1.2 km to the gateway is outside Wi-Fi and inside LoRa']
      ],
      ch: [
        ['M1', 'an:soil', 'Soil moisture at 150 mm', 'Shallow, in the row', 'Sees every shower and every irrigation event, including the ones too small to reach the roots.'],
        ['M2', 'an:soil', 'Soil moisture at 300 mm', 'Root zone, in the row', 'The channel the irrigation decision is actually made on.'],
        ['M3', 'an:soil', 'Soil moisture at 600 mm', 'Below the main root zone', 'A rise here after irrigation is water that went past the crop. It is the only honest measure of over-watering.'],
        ['S1', 'ds18b20', 'Soil temperature at 150 mm', 'Beside M1', 'Corrects the probe and explains early-season root behaviour.'],
        ['S2', 'ds18b20', 'Soil temperature at 300 mm', 'Beside M2', 'Root-zone temperature, which drives water uptake as much as availability does.'],
        ['S3', 'ds18b20', 'Soil temperature at 600 mm', 'Beside M3', 'The slow channel; its stability is a check that the deep probe is installed properly.'],
        ['A1', 'sht', 'Air temperature and humidity', '1.5 m in a radiation shield', 'Feeds the evapotranspiration estimate and gives the daily maximum and minimum the Hargreaves equation needs.'],
        ['R1', 'pulse', 'Rainfall', 'Tipping bucket at 1.5 m, clear of obstructions', 'Counted in hardware so tips during deep sleep are still recorded. Each tip is 0.2 mm.'],
        ['B1', 'an:batt', 'Battery voltage', 'At the battery terminals through a divider', 'The channel that predicts the station\'s death a week before it happens.']
      ],
      out: [
        ['H1', 'dout', 'Radio enable', 'Powers the radio only for the transmission window, which is most of the power budget'],
        ['H2', 'dout', 'Sensor power enable', 'Switches the analogue probes on only during a sample, so they do not draw current for 15 minutes to be read for 2 seconds']
      ],
      steps: [
        ['Compute the power budget and size the panel and battery before buying anything', 'Spreadsheet, the site\'s solar calculator', 'Panel and battery sizes written down with the daily energy, the sun hours and the autonomy they assume', 'Every field station that dies in November was sized in June. Use a winter sun figure and state it.'],
        ['Build and bench-test the node on the desk with all sensors connected', 'Multimeter, serial terminal', 'Every channel reads sensibly and the sleep current is measured, not assumed', 'Measure the sleep current. A single pull-up left enabled can double the standby draw and halve the autonomy.'],
        ['Install the soil probes without leaving air gaps', 'Auger, backfill of the same soil, water', 'Probes vertical at the stated depths, backfilled and settled, positions recorded', 'An air gap reads as permanently dry. If in doubt, dig it out and do it again — a badly installed probe lies for a whole season.'],
        ['Erect and guy the mast and mount the enclosure at working height', 'Spirit level, guys, ground anchors', 'Mast vertical and guyed; enclosure serviceable from the ground', 'A mast that needs a ladder to service is a mast that does not get serviced.'],
        ['Level the rain gauge and verify it with a measured volume', 'Spirit level, measuring cylinder', 'A poured known volume produces the expected number of tips within 5%', 'Verify by pouring. A tipping bucket out of level reads low in one direction and high in the other and looks perfectly plausible.'],
        ['Fit and orient the solar panel and set the charge controller', 'Compass, inclinometer, multimeter', 'Panel oriented and tilted as designed; low-voltage disconnect set and recorded', 'Check for shading at the worst time of year, not at noon in summer.'],
        ['Survey the radio link from the final position', 'Gateway log, signal strength readout', 'Link margin recorded in dB over a full day, including wet weather if possible', 'A link that works in July through a bare field fails in September through a full canopy.'],
        ['Calibrate the moisture probes against gravimetric samples', 'Soil cores, oven or moisture balance, scales', 'At least three paired points per depth across a drying cycle, with the resulting calibration version recorded', 'This is the step everybody skips, and it is the difference between a percentage and a measurement.']
      ],
      tests: [
        ['Power autonomy', 'Cover the panel completely and run on the battery', 'The station survives the designed number of days and shuts down cleanly at the low-voltage threshold rather than browning out'],
        ['Rain gauge accuracy', 'Pour a measured volume slowly through the funnel', 'Tip count within 5% of the expected number; any error characterised rather than ignored'],
        ['Probe calibration', 'Paired gravimetric samples against probe readings across a drying cycle', 'Calibration fitted, residuals reported, calibration version stored with every subsequent reading'],
        ['Deep-sleep integrity', 'Generate rain tips while the node is asleep', 'Every tip is counted, because the counter is in hardware'],
        ['Link reliability', 'Log transmissions for seven days including rain', 'Delivery rate and retry count recorded; any sustained loss explained'],
        ['Missing-channel behaviour', 'Disconnect one probe', 'Reported as missing with a flag; no water balance is computed from a default value']
      ],
      safety: ['A guyed mast can fall. Erect it away from overhead lines, and never raise a mast anywhere its length could reach a power line.',
        'Lead-acid batteries vent hydrogen and contain sulphuric acid. Ventilate the box, do not short the terminals, and wear eye protection when connecting.',
        'Augering soil to 600 mm needs an underground services check first. Striking a buried cable or a water line is the realistic hazard in this project.'],
      hazard: ['Falling mast and overhead lines', 'Battery acid and hydrogen venting', 'Buried services when augering', 'Lone working at a remote site'],
      calc: ['sf-topp', 'sf-soil-water', 'sf-pv-sizing', 'sf-eto'],
      ref: ['topp1980', 'hargreaves1985', 'villa2020'],
      lessons: ['SF-C06-05', 'SF-C06-06', 'SF-C02-09']
    });

  /* ------------------------------------------------------------------ P3 */
  P('SF-P3', 'irrigation-controller', 'Irrigation and Fertigation Controller', 'bi-droplet', '6 zones, fail-safe', 'Water',
    'Advanced', '4 weeks',
    'The project where software gets to move water, and therefore the project with the most rules. Six zone valves, a flow meter, line pressure, tank level, and electrical conductivity and pH on the fertigation line — with a control core that enforces a maximum run time and a maximum volume per zone in the controller itself, refuses to start on a missing or stale input, and closes every valve on loss of power, loss of supervision or loss of sense. The valve driver is extra-low voltage; the pump starter is an electrician\'s work and is not designed here.',
    {
      geom: [
        ['Zones', '6, each a separate solenoid valve', 'Sized so that any one zone\'s demand is within the pump\'s delivery, since two zones at once is how a system starves both.'],
        ['Valve type', '24 V AC or 24 V DC latching solenoid, normally closed', 'Normally closed is the whole safety argument: losing power closes the valve.'],
        ['Flow meter', 'Pulse output, sized for 5–25 m³/h, on the main line after the filter', 'After the filter so a blocked filter shows as low flow rather than damaging the meter.'],
        ['Pressure transducer', '0–10 bar, 4–20 mA, on the main line', 'A current loop because the line is 60 m from the cabinet.'],
        ['Tank level', 'Ultrasonic, 0–4 m, non-contact, above a 50 m³ tank', 'Non-contact because a float in a fertiliser-dosed tank fouls.'],
        ['EC and pH', 'Inline sensors downstream of the injector, with a 2 m mixing length', 'Measuring at the injector measures the injector, not the solution. The mixing length is part of the measurement.'],
        ['Maximum run time per zone', 'Configured, enforced in the controller', 'The limit exists for the case where the scheduler is the thing that failed.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 on a carrier with isolated I/O', '1', 'Runs the control core, enforces the limits, logs every command'],
        ['Relay or solid-state output module', '8-channel, opto-isolated, rated for the valve coils', '1', 'The isolation barrier between the logic and the field wiring'],
        ['Zone solenoid valves', '24 V, normally closed, with manual bleed', '6', 'Manual bleed is the hand override: a valve you can open with a screwdriver when everything else has failed'],
        ['Flow meter', 'Pulse output, 5–25 m³/h, with a straight run either side', '1', 'Volume delivered, which is the only number that proves what happened'],
        ['Pressure transducer', '0–10 bar, 4–20 mA, 1/4" BSP', '1', 'Low pressure means a burst or an open valve; high means a blockage'],
        ['Ultrasonic level sensor', '0–4 m, 4–20 mA', '1', 'Tank level, and therefore how many hours of irrigation remain'],
        ['EC sensor', 'Inline conductivity cell with temperature compensation', '1', 'Conductivity is strongly temperature dependent; an uncompensated reading is not a nutrient measurement'],
        ['pH sensor', 'Inline electrode with a dedicated high-impedance amplifier', '1', 'A pH electrode needs a proper amplifier; wiring it to a general-purpose input gives drifting nonsense'],
        ['External ADC', 'ADS1115, 16-bit, plus 4–20 mA sense resistors', '2', 'Four current loops and two chemistry channels need real resolution and a stable reference'],
        ['Cabinet', 'IP65, with a mains compartment separated and installed by an electrician', '1', 'The build stops at the barrier between the control side and the mains side']
      ],
      ch: [
        ['F1', 'pulse', 'Main line flow', 'After the filter, with the manufacturer\'s straight run', 'Volume delivered per zone. Without it, "irrigation ran for 40 minutes" is a statement about a timer, not about water.'],
        ['P1', 'an:pressure', 'Line pressure', 'Main line, after the pump, 4–20 mA', 'Distinguishes a burst (low) from a blockage (high) from a closed zone (high and steady).'],
        ['K1', 'an:level', 'Tank level', 'Above the 50 m³ storage tank, non-contact', 'Converts the tank into hours of remaining irrigation, which is what a scheduler needs to know before it promises a cycle.'],
        ['E1', 'an:ec', 'Fertigation electrical conductivity', 'Inline, 2 m downstream of the injector', 'Proves that what was dosed arrived. Temperature compensated, or it reports the weather.'],
        ['H1', 'an:ph', 'Fertigation pH', 'Inline, beside E1', 'The channel that catches an acid dosing fault before it reaches the crop.'],
        ['W1', 'ds18b20', 'Water temperature', 'In the line beside E1', 'Required for the conductivity compensation, and useful in its own right for root-zone temperature.'],
        ['Z1', 'din', 'Pump running confirmation', 'Auxiliary contact from the pump starter, volt-free', 'Proves the pump is running rather than that it was asked to. Dry-running a pump destroys it in minutes.'],
        ['C1', 'sht', 'Cabinet temperature and humidity', 'Inside the control cabinet', 'A cabinet in the sun reaches temperatures that shorten the life of everything in it.']
      ],
      out: [
        ['V1', 'dout', 'Zone 1 valve', 'Normally closed solenoid, zone 1'],
        ['V2', 'dout', 'Zone 2 valve', 'Normally closed solenoid, zone 2'],
        ['V3', 'dout', 'Zone 3 valve', 'Normally closed solenoid, zone 3'],
        ['V4', 'dout', 'Zone 4 valve', 'Normally closed solenoid, zone 4'],
        ['V5', 'dout', 'Zone 5 valve', 'Normally closed solenoid, zone 5'],
        ['V6', 'dout', 'Zone 6 valve', 'Normally closed solenoid, zone 6'],
        ['Q1', 'dout', 'Pump permissive', 'A permissive contact to the pump starter: the controller may inhibit the pump, and the starter remains the electrician\'s equipment'],
        ['D1', 'pwm', 'Injector dosing setpoint', 'Analogue setpoint for the fertigation injector, with E1 as the closed-loop feedback'],
        ['A1', 'dout', 'Local alarm beacon', 'A beacon at the cabinet for any fault, independent of the network']
      ],
      steps: [
        ['Install the pipework, the filter and the meter with the straight runs the meter requires', 'Pipe tools, torque settings', 'Meter installed with its specified straight lengths; filter upstream', 'A flow meter without its straight run reads whatever the turbulence decides. The error is tens of per cent and completely invisible.'],
        ['Have an electrician install and test the mains compartment, the pump starter and the protection', 'Electrician\'s work', 'Installation certificate issued; residual-current and earth continuity tested', 'This step is not negotiable and is not described here. The control build begins at the volt-free contacts.'],
        ['Wire the valve outputs through the isolated module and verify each zone individually', 'Multimeter, zone-by-zone test', 'Each output opens exactly its own valve, confirmed by flow and by eye', 'Test every zone separately before any schedule exists. A crossed pair of zone wires is discovered by a drowned crop otherwise.'],
        ['Install the pressure, level, EC, pH and temperature channels and calibrate each one', 'Reference gauge, buffer solutions, conductivity standards', 'Each channel calibrated against a standard, the calibration version recorded', 'A pH electrode calibrated once a season is a pH electrode telling you what it thinks you want.'],
        ['Verify the flow meter against the tank', 'Tank level and flow totals over a complete cycle', 'Flow total and tank level change agree within 5%', 'Two independent measurements of the same water is the strongest commissioning test in this project.'],
        ['Configure the maximum run time and maximum volume per zone in the controller', 'Serial terminal, configuration file', 'Limits stored in the controller, verified by test, and recorded', 'These limits live below the scheduler. Setting them in the scheduler defeats the purpose entirely.'],
        ['Test every fail-safe path physically', 'Isolation switch, network disconnection, sensor disconnection', 'Valves close on loss of power, loss of supervision and loss of a required input; each case recorded', 'Three separate tests, because they are three separate failures with three separate code paths.'],
        ['Run the system in monitor-only mode for a full irrigation cycle before enabling control', 'The system\'s own log', 'A complete cycle logged with manual valve operation and no automatic command', 'This is where you find out that the pressure transducer reads 11 bar at startup, with nothing at risk.'],
        ['Commission the fertigation loop against a measured EC', 'Calibrated conductivity meter, a bucket', 'Delivered EC matches the setpoint within the agreed tolerance at three flow rates', 'Dose into a measured volume and measure it by hand. The inline sensor is the thing being checked, not the reference.']
      ],
      tests: [
        ['Zone identity', 'Open each zone individually and confirm water arrives where expected', 'Every output maps to its intended zone, verified physically'],
        ['Maximum run time', 'Start a cycle and prevent the stop command from arriving', 'The controller closes the valve at its own configured limit, logs the event, and raises an alarm'],
        ['Maximum volume', 'Start a cycle with the flow meter reading above the expected rate', 'The controller closes the valve on volume before the time limit, proving the volume limit is independent'],
        ['Loss of power', 'Remove the controller supply mid-cycle', 'All valves close; on restoration the controller starts in a safe state and does not resume the interrupted cycle silently'],
        ['Loss of supervision', 'Disconnect the network while a zone is open', 'The zone completes within its limits and the system reports the loss; no new cycle starts without supervision'],
        ['Stale or missing input', 'Disconnect the pressure transducer and attempt to start a cycle', 'Refused, with the reason recorded; no default value is substituted'],
        ['Dry run protection', 'Simulate low tank level with the pump permissive active', 'The permissive is withdrawn before the tank reaches the dry-run threshold'],
        ['Flow against level', 'Compare flow totals with tank level change over a complete cycle', 'Agreement within 5%, or both are investigated before the system is trusted'],
        ['EC compensation', 'Measure EC at two water temperatures at the same dose', 'Compensated readings agree; an uncompensated channel is identified and corrected']
      ],
      safety: ['The pump, its starter, its protection and the mains side of the cabinet are designed, installed and tested by a licensed electrician. This project begins and ends at extra-low voltage and volt-free contacts, and designs none of the mains installation.',
        'An irrigation system is a pressure system. Commission at low pressure first, never stand over a joint being pressurised, and fit the pressure relief the system design requires.',
        'Concentrated fertiliser and acid used in fertigation are corrosive. Dosing equipment, bunding and personal protective equipment follow the product safety data sheets, and acid is always added to water and never the reverse.',
        'A valve that fails open can flood a field, erode soil and, on a slope, undermine a track or a building. The normally-closed valve choice and the controller\'s own limits are the mitigation, and they are tested rather than assumed.'],
      hazard: ['Mains electricity at the pump starter', 'Pressurised water and stored energy in the line', 'Corrosive fertiliser concentrates and acid', 'Flooding and erosion from a failed-open valve'],
      calc: ['sf-crop-water', 'sf-drip-runtime', 'sf-fertigation', 'sf-ec-dilution', 'sf-pipe-friction', 'sf-tank-autonomy'],
      ref: ['jones2004', 'hargreaves1985', 'shi2019'],
      lessons: ['SF-C06-09', 'SF-C06-10', 'SF-C05-07']
    });

  /* ------------------------------------------------------------------ P4 */
  P('SF-P4', 'gateway', 'Farm IoT Gateway and Data Service', 'bi-hdd-network', 'Buffers 7 days', 'Transport',
    'Intermediate', '3 weeks',
    'The box that turns a scattering of nodes into a system: a LoRa concentrator for the distant stations, an RS-485 port for the industrial equipment that already speaks Modbus, a local MQTT broker so the farm does not stop when the internet does, and a buffering service that holds readings through an outage and forwards them with their original timestamps. It is also the device registry — the place that knows which nodes exist, when each was last heard from, and what firmware it is running.',
    {
      geom: [
        ['Mounting', 'Inside the farm building, antenna outside at roof height', 'A gateway in a steel shed with an internal antenna has a coverage radius measured in metres.'],
        ['Antenna', 'Vertical, at the highest practical point, with a lightning arrestor and a grounded mast', 'Height buys more range than power does, and an outdoor antenna without an arrestor is a lightning path into the building.'],
        ['Local buffer', 'SQLite on the gateway, sized for 7 days of all channels', 'Seven days covers a weekend plus the time to notice and reach the site.'],
        ['Serial bus', 'RS-485, twisted pair with termination at both ends and a defined bias', 'An unterminated or unbiased RS-485 bus works on the bench and fails at 200 m.'],
        ['Power', '12 V supply with a battery backup sized for 4 hours', 'The gateway must outlive a short outage so that nodes do not back up during it.']
      ],
      mats: [
        ['Gateway computer', 'Raspberry Pi 4 or equivalent single-board computer with industrial storage', '1', 'Runs the broker, the buffer and the forwarder'],
        ['LoRa concentrator', 'Multi-channel concentrator module, regional band', '1', 'Receives from the field stations'],
        ['Antenna and feeder', 'Outdoor omnidirectional antenna, low-loss feeder, lightning arrestor', '1', 'Height and a decent feeder are worth more than extra transmit power'],
        ['RS-485 interface', 'Isolated USB or GPIO RS-485 transceiver with termination and bias', '1', 'Isolation keeps a fault on a long bus out of the gateway'],
        ['Storage', 'Industrial microSD or SSD rated for continuous small writes', '1', 'A consumer card writing every 15 seconds fails within months'],
        ['Real-time clock', 'Battery-backed RTC module', '1', 'A gateway that boots with the wrong time re-dates everything it forwards'],
        ['Uninterruptible supply', '12 V with battery, 4 h at the gateway load', '1', 'Keeps the buffer alive through the outage that caused the buffering'],
        ['Enclosure', 'Ventilated, dust-protected, wall-mounted', '1', 'Farm buildings are dusty and the dust is conductive when damp']
      ],
      ch: [
        ['G1', 'sht', 'Gateway enclosure temperature and humidity', 'Inside the enclosure', 'Thermal throttling and condensation are the two environmental failures of a gateway, and both are slow and visible in advance.'],
        ['U1', 'din', 'Mains present', 'From the uninterruptible supply status contact', 'Distinguishes "the farm lost power" from "this device failed", which otherwise look identical from the server.'],
        ['U2', 'an:batt', 'Backup battery voltage', 'At the backup battery terminals', 'Predicts how much of the next outage the gateway will survive.'],
        ['N1', 'din', 'Upstream link present', 'From the router or modem status contact', 'Lets the buffer\'s behaviour be explained by an observed fact rather than inferred.'],
        ['T1', 'ds18b20', 'Processor-adjacent temperature', 'On the board heatsink', 'A gateway that throttles drops packets in a way that looks like a radio problem.']
      ],
      out: [
        ['A1', 'dout', 'Status beacon', 'Green for forwarding, amber for buffering, red for a fault — visible without a screen'],
        ['A2', 'dout', 'Node power cycle relay', 'Allows a remotely hung attached device to be power-cycled, which is the only recovery some devices offer']
      ],
      steps: [
        ['Install the antenna, feeder and arrestor, and bond the mast', 'Electrician or competent installer for the bonding', 'Antenna at the planned height, arrestor fitted, mast bonded to the building earth as required locally', 'An outdoor antenna is a lightning consideration. The bonding is not optional and is not designed here.'],
        ['Build the gateway, set the real-time clock and confirm it survives a reboot', 'Serial terminal', 'Correct time after a cold boot with no network', 'A gateway with no clock re-dates buffered readings to boot time, which silently corrupts the history it was protecting.'],
        ['Install the local MQTT broker and confirm it runs with no internet', 'Disconnected network test', 'Publish and subscribe work with the upstream link physically removed', 'This is the whole point of a local broker; test it by unplugging, not by configuration review.'],
        ['Build the device registry and register every node', 'Registry table, provisioning script', 'Every node has a unique credential and a registry entry; an unregistered node is rejected and logged', 'Shared credentials turn one recovered node into the whole fleet.'],
        ['Configure the buffer and test it against a real outage', 'Stopwatch, disconnection', 'Readings arrive after the outage with original timestamps and a delayed marker', 'Confirm the timestamps. Re-dated buffered data is worse than lost data because it looks correct.'],
        ['Commission the RS-485 bus with termination and bias', 'Oscilloscope or bus analyser', 'Clean signalling at the far end; no retries over an hour of polling', 'Terminate both ends and bias once. Most Modbus faults in the field are this and nothing else.'],
        ['Measure clock drift of every node against the gateway for a week', 'The gateway\'s own records', 'Drift per node characterised and a resynchronisation policy chosen', 'A node drifting an hour produces a believable history in the wrong place.'],
        ['Load-test the forwarder at several times the expected message rate', 'Message generator', 'No loss, no duplication, and the buffer drains faster than it fills', 'A gateway that cannot drain its buffer faster than it fills never recovers from an outage.']
      ],
      tests: [
        ['Offline operation', 'Remove the upstream link for 48 hours with all nodes reporting', 'Everything keeps working locally; all readings arrive afterwards with original timestamps'],
        ['Idempotency', 'Replay a forwarded batch', 'No duplicate rows created at the server'],
        ['Rogue device', 'Present an unregistered node with valid-looking data', 'Rejected and logged'],
        ['Power interruption', 'Cut mains with the buffer partly full', 'The gateway continues on backup, the mains-present channel records it, and nothing is lost on eventual shutdown'],
        ['Buffer drain rate', 'Fill the buffer to a day\'s data and restore the link', 'Drains completely, faster than the incoming rate, with no loss'],
        ['Clock integrity', 'Boot with no network and no upstream time source', 'Correct time from the real-time clock; buffered readings keep their original timestamps'],
        ['RS-485 integrity', 'Poll the furthest device for an hour', 'Error and retry counts within the agreed limit, recorded']
      ],
      safety: ['An outdoor antenna and mast are a lightning risk to the building. Bonding, the arrestor and the installation are the work of a competent installer under the local rules.',
        'Work at height to install the antenna requires a proper platform and, on a roof, edge protection.',
        'An unauthenticated broker reachable from the farm network is an open control channel. Keep the control network separate from office and guest networks, and never port-forward a broker to make remote access convenient.'],
      hazard: ['Lightning via an outdoor antenna', 'Work at height', 'Unauthorised access to a control channel'],
      calc: ['sf-db-growth'],
      ref: ['tzounis2017', 'villa2020', 'demestichas2020'],
      lessons: ['SF-C06-07', 'SF-C06-08', 'SF-C04-06']
    });

  /* ------------------------------------------------------------------ P5 */
  P('SF-P5', 'pond-monitor', 'Pond Water Quality Monitor', 'bi-water', 'DO alarm, 120 m³', 'Aquaculture',
    'Advanced', '3 weeks',
    'The monitor whose failure is counted in dead fish. Dissolved oxygen at two depths, water temperature, pH and level in a 120 m³ pond, with an aerator permissive and — the part that matters — a local siren and an aerator start path that do not depend on the network, the server or anybody\'s phone. The lesson the project teaches is that the dangerous hour is just before dawn and the dangerous sensor failure is the one that reads safe.',
    {
      geom: [
        ['Pond', '120 m³ working volume', 'The reference pond of this academy; at 15 kg/m³ its design capacity is 1 800 kg of fish.'],
        ['Oxygen probe depths', '300 mm and 1 200 mm', 'Stratification is real: an afternoon surface reading can be supersaturated while the bottom is already low.'],
        ['Probe mounting', 'On a float with a stilling tube, serviceable from the bank', 'A probe you cannot reach without a boat is a probe that never gets cleaned, and a fouled oxygen probe reads high.'],
        ['Sampling interval', '15 minutes routinely, 2 minutes between 02:00 and 07:00', 'The pre-dawn window is when the minimum occurs and when a slow sample rate hides it.'],
        ['Alarm thresholds', 'Two stages, configured per species and set with the farm\'s advisor', 'A warning that allows a response and a critical level that starts the aerator without waiting for one.'],
        ['Local alarm', 'Siren and beacon at the pond and at the dwelling, hard-wired', 'The alarm path must not involve the network, the server or a mobile signal.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 on a carrier with isolated outputs', '1', 'Reads the channels, runs the two-stage alarm logic and holds the aerator permissive'],
        ['Dissolved oxygen sensors', 'Optical (luminescent) DO sensors with temperature compensation', '2', 'Optical rather than galvanic: no membrane to change and far less drift, though still subject to biofouling'],
        ['Water temperature sensors', 'DS18B20, waterproof', '2', 'Co-located with each DO probe; oxygen saturation and the compensation both depend on temperature'],
        ['pH sensor', 'Industrial electrode with a dedicated high-impedance amplifier', '1', 'Afternoon photosynthesis drives pH up; a swing outside the species range is a management signal'],
        ['Level sensor', 'Ultrasonic, 0–2 m, non-contact', '1', 'Level loss is a leak or a pump fault, and it concentrates everything in the water'],
        ['External ADC', 'ADS1115, 16-bit', '1', 'Analogue channels with a stable reference, away from the radio-blocked converter'],
        ['Siren and beacon', '12 V, weatherproof, with a separate unit at the dwelling', '2', 'The independent alarm path; wired, not wireless'],
        ['Aerator contactor interface', 'Volt-free permissive contact to the aerator starter', '1', 'The starter itself and its mains wiring are an electrician\'s work'],
        ['Backup supply', '12 V battery with charger, 12 h at the monitor load', '1', 'The oxygen crisis and the power cut are correlated events'],
        ['Float and stilling tube', 'HDPE float with a 100 mm stilling tube, tethered to the bank', '1', 'Keeps the probes at a known depth and makes them retrievable for cleaning']
      ],
      ch: [
        ['O1', 'an:do', 'Dissolved oxygen at 300 mm', 'On the float, upper probe', 'The surface layer. In daylight it can read high while the bottom is already in trouble.'],
        ['O2', 'an:do', 'Dissolved oxygen at 1 200 mm', 'On the float, lower probe', 'The channel the alarm is set on, because it reaches the critical level first.'],
        ['W1', 'ds18b20', 'Water temperature at 300 mm', 'Beside O1', 'Needed for compensation and for the saturation calculation.'],
        ['W2', 'ds18b20', 'Water temperature at 1 200 mm', 'Beside O2', 'The difference between W1 and W2 is the stratification, which predicts an overturn.'],
        ['H1', 'an:ph', 'pH', 'On the float at 600 mm', 'The diurnal swing is a measure of the pond\'s productivity, and an extreme is a hazard in itself.'],
        ['K1', 'an:level', 'Pond level', 'Above the bank at a fixed reference', 'A falling level is a leak, an evaporation record, or a pump that has stopped filling.'],
        ['Z1', 'din', 'Aerator running confirmation', 'Auxiliary contact from the aerator starter', 'Proves the aerator is turning rather than that it was commanded. A commanded aerator with a broken coupling is the worst case in this project.'],
        ['B1', 'an:batt', 'Backup battery voltage', 'At the battery terminals', 'Tells you whether the monitor will survive tonight\'s power cut.']
      ],
      out: [
        ['Q1', 'dout', 'Aerator permissive', 'Volt-free contact to the aerator starter; the controller may start the aerator on the critical threshold without any network involvement'],
        ['S1', 'dout', 'Pond siren and beacon', 'Local audible and visual alarm at the pond'],
        ['S2', 'dout', 'Dwelling siren', 'A second, separately wired annunciator where somebody sleeps'],
        ['A1', 'dout', 'Heartbeat relay', 'Drops if the controller stops, so silence is itself an alarm']
      ],
      steps: [
        ['Have an electrician install the aerator starter, its protection and the residual-current device', 'Electrician\'s work', 'Installation certificate issued; RCD tested', 'Electrical equipment beside water is the strictest case in the regulations. Nothing here designs it.'],
        ['Build the float with its stilling tube and tether it so it is retrievable from the bank', 'Hand tools, rope', 'Probes at the designed depths; float retrievable without entering the water', 'Design for cleaning on day one, or the probes will be cleaned once and then never.'],
        ['Calibrate both oxygen probes against air-saturated water and zero solution', 'Calibration kit, aerated water, sodium sulphite zero', 'Both probes within specification at both points; calibration version recorded', 'A two-point calibration is the minimum. One point tells you nothing about the slope.'],
        ['Calibrate pH against two buffers at pond temperature', 'pH 7 and pH 4 or 10 buffers', 'Slope within the manufacturer\'s limit; electrode replaced if not', 'Calibrate at the water\'s temperature, not in a warm office.'],
        ['Wire the alarm path and prove it with the network disconnected', 'Disconnection test', 'Siren, beacon and aerator permissive all operate with the gateway unplugged', 'This single test is the project. Everything else is instrumentation.'],
        ['Set the two-stage thresholds with the farm\'s aquaculture advisor and record who set them', 'Written record', 'Both thresholds recorded with the species, the stocking and the person who set them', 'This academy does not set oxygen thresholds for a species. That is the advisor\'s judgement and it must be attributable.'],
        ['Verify the aerator confirmation channel by stopping the aerator mechanically', 'Isolation, manual test', 'The confirmation drops while the command is still active, and that mismatch raises an alarm', 'Command without confirmation is the failure that kills a pond overnight.'],
        ['Log a full week including at least one warm still night', 'The monitor\'s own record', 'Diurnal profile characterised; minimum and its hour recorded for every day', 'One warm still night teaches more about the pond than a month of good weather.']
      ],
      tests: [
        ['Independent alarm path', 'Disconnect the gateway and the internet, then force a critical reading', 'Siren, beacon and aerator all operate; the event is recorded locally for later forwarding'],
        ['Power failure', 'Remove mains with a critical condition present', 'Monitor runs on backup, local alarm operates, and the aerator permissive state is recorded'],
        ['Fouling detection', 'Compare a cleaned probe against a fouled one over a week', 'Divergence detected and reported as a maintenance item rather than accepted as a reading'],
        ['Commanded but not running', 'Command the aerator with its drive mechanically disconnected', 'The mismatch between command and confirmation raises an alarm within the configured time'],
        ['Stratification', 'Record both depths through a hot still day and night', 'Profile shows the surface-to-bottom difference and the pre-dawn minimum at the lower probe'],
        ['Saturation check', 'Compare a measured reading in vigorously aerated water against the calculated saturation for that temperature', 'Agreement within the probe specification; any offset becomes a new calibration version'],
        ['Missing channel', 'Disconnect the lower oxygen probe', 'Reported as missing and alarmed as a loss of protection, not treated as a good reading from the upper probe']
      ],
      safety: ['Drowning is the principal hazard of this project. Never work alone at the water\'s edge, wear a buoyancy aid where there is any risk of entering the water, and design every routine task to be done from the bank.',
        'Electrical equipment at a pond is the strictest case in most wiring regulations. Supply, residual-current protection, earthing and the aerator starter are a licensed electrician\'s work and are not designed here.',
        'Aerators have exposed rotating parts and can start without warning when a controller commands them. Isolate and lock off before any work on or near one.',
        'This academy does not set dissolved oxygen thresholds for any species. Those come from the farm\'s own aquaculture advice, are recorded with the name of the person who set them, and are not a software default.'],
      hazard: ['Drowning', 'Mains electricity beside water', 'Unexpected aerator start', 'Loss of stock through an undetected low-oxygen event'],
      calc: ['sf-do-sat', 'sf-stocking'],
      ref: ['benson1984', 'cao2020'],
      lessons: ['SF-C05-10', 'SF-C06-06', 'SF-C06-10']
    });

  /* ------------------------------------------------------------------ P6 */
  P('SF-P6', 'livestock-shed', 'Livestock Shed Environment and Water Monitor', 'bi-house-heart', '600 m², 4 zones', 'Livestock',
    'Intermediate', '3 weeks',
    'A shed monitor built around the fact that ventilation failure in a livestock building is measured in hours. Temperature and humidity in four zones, water consumption by flow meter, feed bin level, and fan running confirmation — with an alarm path that does not depend on the farm network and a deliberate refusal to control ventilation from software. The project monitors; the ventilation controller stays an independent, purpose-built system, and the lesson explains why.',
    {
      geom: [
        ['Zones', '4 across a 600 m² shed', 'One sensor is a point, not a building. Four zones show the gradient that a single central sensor averages away.'],
        ['Sensor height', 'Animal height, not ceiling height', 'The animals live in the bottom metre. A ridge sensor measures the exhaust.'],
        ['Water meter', 'Pulse output on the drinker main', 'Water intake is the earliest and cheapest health indicator in most livestock systems, and it changes before anything else does.'],
        ['Feed bin level', 'Load cell under one leg, or a non-contact level sensor in the bin', 'Converts "the bin looks low" into days of remaining feed.'],
        ['Sampling', '5 minutes routine, 30 seconds on an alarm condition', 'Fast enough to see a fan stop, slow enough to keep the record manageable.'],
        ['Alarm', 'Hard-wired siren at the dwelling, independent of the network', 'The same rule as the pond: the alarm path does not depend on the thing that failed.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 on a carrier with isolated inputs', '1', 'Reads the zones, the water and the fan confirmations'],
        ['Temperature and humidity sensors', 'SHT31 with a protective filter cap', '4', 'One per zone, at animal height'],
        ['I²C multiplexer', 'TCA9548A', '1', 'Four identical sensors cannot share two addresses; the multiplexer is required, not optional'],
        ['Water flow meter', 'Pulse output, sized to the drinker line', '1', 'Daily intake per shed, which is the health indicator'],
        ['Feed level sensor', 'Non-contact level sensor or a single load cell with an amplifier', '1', 'Days of feed remaining, and an early warning of a bridged bin'],
        ['Fan confirmation', 'Current transformer or airflow switch per fan', '4', 'Proves the fan turns; a contactor closing is not airflow'],
        ['External ADC', 'ADS1115, 16-bit', '1', 'Level and current channels with a stable reference'],
        ['Siren', '12 V weatherproof annunciator at the dwelling, hard-wired', '1', 'Independent alarm path'],
        ['Backup supply', '12 V battery with charger, 12 h', '1', 'Power failure and ventilation failure are the same event'],
        ['Enclosures', 'IP65, washdown-tolerant, with cable glands facing down', '5', 'Livestock buildings are pressure-washed; everything gets wet eventually']
      ],
      ch: [
        ['T1', 'sht', 'Zone 1 temperature and humidity', 'Animal height, inlet end', 'The coldest, draughtiest zone in most sheds, and the one where young stock suffer first.'],
        ['T2', 'sht', 'Zone 2 temperature and humidity', 'Animal height, centre', 'The nominal condition everybody quotes; useful only in company with the others.'],
        ['T3', 'sht', 'Zone 3 temperature and humidity', 'Animal height, exhaust end', 'The hottest and most humid zone, and the one that reaches a dangerous condition first in a fan failure.'],
        ['T4', 'sht', 'Zone 4 temperature and humidity', 'Animal height, far corner away from the inlet', 'The dead spot. Its deviation from the others is the measure of how well the ventilation actually mixes.'],
        ['F1', 'pulse', 'Drinker line flow', 'On the main to the drinkers', 'Daily intake. A fall of more than the usual variation is a health signal that precedes visible symptoms.'],
        ['L1', 'an:level', 'Feed bin level', 'In or under the bin', 'Days of feed remaining, and a flat line during feeding means the bin has bridged.'],
        ['C1', 'an:current', 'Fan 1 current', 'Current transformer on the fan supply', 'Current proves rotation and load. A contactor can close onto a seized motor.'],
        ['C2', 'an:current', 'Fan 2 current', 'Current transformer on the fan supply', 'As C1, for the second fan.'],
        ['C3', 'an:current', 'Fan 3 current', 'Current transformer on the fan supply', 'As C1, for the third fan.'],
        ['C4', 'an:current', 'Fan 4 current', 'Current transformer on the fan supply', 'As C1, for the fourth fan.'],
        ['B1', 'an:batt', 'Backup battery voltage', 'At the battery', 'Whether the monitor outlives the power cut that caused the ventilation failure.']
      ],
      out: [
        ['S1', 'dout', 'Dwelling siren', 'Hard-wired annunciator where somebody sleeps, independent of the network'],
        ['S2', 'dout', 'Shed beacon', 'Visible alarm at the shed door'],
        ['A1', 'dout', 'Heartbeat relay', 'Drops if the controller stops']
      ],
      steps: [
        ['Mount the four zone sensors at animal height, away from direct draught and from heaters', 'Hand tools, ladder', 'All four at the same height, positions recorded on a shed plan', 'A sensor in the inlet draught reads the weather. Record where every one is, on a drawing.'],
        ['Fit the multiplexer and confirm all four sensors are individually addressable', 'I²C scan', 'Each of the four responds on its own multiplexer channel', 'Four SHT31s on one bus without a multiplexer gives two sensors and two invisible ones.'],
        ['Install the water meter on the drinker main with its straight runs', 'Pipe tools', 'Meter installed correctly; a measured bucket agrees with the pulse count within 5%', 'Verify against a bucket. A meter installed backwards counts nothing and reports nothing.'],
        ['Install fan current transformers with the electrician while the supply is isolated', 'Electrician\'s work for anything inside the fan panel', 'Each transformer reads the expected current with its fan running', 'The current transformer goes round a conductor inside a mains panel. That is the electrician\'s side of the boundary.'],
        ['Install the feed level sensor and establish the empty and full references', 'Known deliveries, records', 'Two reference points recorded; days-remaining calculation checked against an actual delivery interval', 'Calibrate against real deliveries over a month rather than against the bin\'s nominal capacity.'],
        ['Wire the dwelling siren on its own cable and prove it with the network down', 'Disconnection test', 'Siren operates with the gateway unplugged and the internet removed', 'An alarm that travels over the farm network is not an alarm about the farm network.'],
        ['Set thresholds per zone with the stockperson and record who set them', 'Written record', 'Thresholds recorded by zone, species and age group, with the person who set them', 'This academy does not set livestock temperature limits. Those are stock-specific and belong to the people responsible for the animals.'],
        ['Log for a month and characterise the zone-to-zone gradient', 'The monitor\'s own record', 'Normal gradient documented, so that an abnormal one is recognisable', 'The useful alarm is on the gradient changing, not on an absolute number that is normal for the season.']
      ],
      tests: [
        ['Independent alarm', 'Force a high-temperature condition with the network disconnected', 'Dwelling siren and shed beacon operate; the event is logged locally'],
        ['Fan failure detection', 'Stop one fan while leaving its contactor closed', 'Current channel falls and the loss is alarmed within the configured time'],
        ['Power failure', 'Remove mains supply', 'Monitor continues on backup, alarms the loss, and keeps logging'],
        ['Water intake', 'Compare metered daily intake with a manual tank measurement for three days', 'Agreement within 5%; any error characterised'],
        ['Zone gradient', 'Record all four zones through a hot day and a cold night', 'Normal gradient documented and thresholds reviewed against it'],
        ['Bridged bin', 'Record the level channel through a feeding event with a partially bridged bin', 'A flat level during consumption is detected and reported'],
        ['Missing sensor', 'Disconnect one zone sensor', 'Reported as missing; the shed average is not computed from the remaining three without saying so']
      ],
      safety: ['Ventilation failure in a closed livestock building can be fatal to the stock within hours and, in a slurry-pit building, can create a lethal gas hazard for people. This project monitors and alarms; it deliberately does not control ventilation. The ventilation controller is an independent, purpose-built system with its own thermostats, its own alarm and its own failure modes, and it must stay that way.',
        'Never enter a building or a pit over a disturbed slurry store. Hydrogen sulphide from mixed slurry kills quickly and without warning, and it is the single most lethal hazard in livestock housing.',
        'Anything inside the fan panel — including fitting a current transformer — is a licensed electrician\'s work with the supply isolated and proved dead.',
        'Livestock buildings are pressure-washed. Every enclosure is rated for it, every gland faces down, and nothing is mounted where an animal can reach it.'],
      hazard: ['Stock loss through ventilation failure', 'Hydrogen sulphide from slurry', 'Mains electricity in a washdown environment', 'Animal contact with equipment'],
      calc: ['sf-fcr', 'sf-pearson', 'sf-vpd'],
      ref: ['berckmans2017'],
      lessons: ['SF-C05-09', 'SF-C06-09', 'SF-C06-10']
    });

  /* ------------------------------------------------------------------ P7 */
  P('SF-P7', 'farm-server', 'Local Farm Server and IIMS Deployment', 'bi-server', 'Offline, 4 h UPS', 'Server',
    'Advanced', '4 weeks',
    'The capstone\'s deployment target built as its own project: a server in a farm building running the database, the API, the local broker and the backups, instrumented so that it reports its own health. Its channels are unglamorous — cabinet temperature and humidity, mains presence, uninterruptible supply state, door open — and they exist because the commonest cause of a farm server failure is the room, not the software. It is also the project that proves the system runs with the internet disconnected.',
    {
      geom: [
        ['Cabinet', 'Wall-mounted, filtered forced ventilation, lockable', 'Dust is the farm server\'s enemy, and a sealed cabinet cooks. Filtered airflow is the compromise.'],
        ['Uninterruptible supply', 'Sized for 4 hours at the server load, with managed shutdown', 'Four hours covers the typical rural outage; the managed shutdown covers the one that does not end.'],
        ['Storage', 'Mirrored pair plus a separate backup target', 'A mirror survives a disk; it does not survive a deletion, which is what the backup is for.'],
        ['Backup', 'Every 6 hours locally, daily to removable media taken off site', 'The recovery point objective of 6 hours follows directly from this interval.'],
        ['Network', 'Separate control and office segments, with the broker on the control segment', 'Segmentation is the cheapest mitigation available for actuation risk.'],
        ['Service start order', 'Database, then backend, then broker, then frontend, enforced by the service manager', 'The machine restarts unattended; the order must be in the machine, not in a person.']
      ],
      mats: [
        ['Server', 'Small-form-factor machine with ECC memory where available, fanless or filtered', '1', 'Runs the database, API, broker and backup jobs'],
        ['Storage', 'Two industrial SSDs in a mirror, plus one backup drive', '3', 'Continuous small writes; choose for endurance and power-loss protection'],
        ['Uninterruptible power supply', 'Line-interactive, with a data link for managed shutdown', '1', 'Brownouts corrupt databases; the data link is what turns a long outage into a clean shutdown'],
        ['Managed switch', 'With VLAN support', '1', 'Separates the control segment from the office and guest networks'],
        ['Monitoring controller', 'ESP32-WROOM-32, independent of the server', '1', 'Watches the room and the supply, so that a dead server is still reported'],
        ['Cabinet', 'Lockable, filtered forced ventilation, wall-mounted', '1', 'Dust, heat and curiosity are the three threats'],
        ['Removable backup media', 'Encrypted external drives, rotated', '2', 'One always off site; encrypted because a backup is a copy of everything the access controls protect']
      ],
      ch: [
        ['C1', 'sht', 'Cabinet temperature and humidity', 'Inside the cabinet, above the server', 'Heat shortens the life of everything in the box, and a rising trend is weeks of warning.'],
        ['C2', 'sht', 'Room temperature and humidity', 'On the wall outside the cabinet', 'The difference between C1 and C2 is the cooling the cabinet is actually achieving.'],
        ['T1', 'ds18b20', 'Intake air temperature', 'At the cabinet filter inlet', 'A rising intake temperature with a clean filter is the room; with a dirty filter it is maintenance.'],
        ['U1', 'din', 'Mains present', 'From the uninterruptible supply status contact', 'Separates "the farm lost power" from "the server failed".'],
        ['U2', 'din', 'Uninterruptible supply on battery', 'From the supply\'s status contact', 'Starts the clock on the managed shutdown.'],
        ['U3', 'an:batt', 'Backup battery voltage', 'From the supply\'s monitoring output where available', 'How much of this outage is left.'],
        ['D1', 'din', 'Cabinet door', 'Reed switch on the cabinet door', 'Physical access to the server is a security event and belongs in the audit log.'],
        ['S1', 'din', 'Server heartbeat', 'From a watchdog output driven by the server itself', 'The monitoring controller is independent of the server, so a hung server is still detectable.']
      ],
      out: [
        ['A1', 'dout', 'Status beacon', 'Green when healthy, amber on battery or a degraded backup, red on a fault'],
        ['A2', 'dout', 'Dwelling annunciator', 'Hard-wired alarm for mains loss, over-temperature or a failed backup'],
        ['F1', 'pwm', 'Cabinet fan speed', 'Filtered forced ventilation driven from the cabinet temperature rather than running flat out continuously']
      ],
      steps: [
        ['Install the cabinet, the filtered ventilation and the supply, with the mains side by an electrician', 'Electrician\'s work for the supply', 'Cabinet mounted, ventilated and locked; supply installed and certified', 'The server cabinet is still electrical equipment in a dusty building.'],
        ['Install the operating system and configure unattended restart with the correct service order', 'Installation script', 'A cold boot brings every service up in order with no login', 'Prove it by pulling the plug, not by reading the configuration.'],
        ['Deploy the database from migrations on a clean machine', 'Migration runner', 'Schema reproduced exactly from migrations with no manual step', 'If the schema needs a manual step, it is not reproducible and the recovery will not work.'],
        ['Deploy the API, the broker and the frontend, each as a managed service', 'Service manager', 'All four services managed, logged and restarted on failure', 'A service started from a terminal session dies with the session.'],
        ['Configure backups every six hours and immediately restore one', 'Backup job, scratch database', 'A restore completes and row counts match; the time taken is recorded as the recovery time objective', 'Restore before there is anything to lose. The first restore always finds something.'],
        ['Set up the independent monitoring controller and wire the dwelling annunciator', 'Hand tools, disconnection test', 'Mains loss, over-temperature and a failed backup all raise the annunciator with the server powered off', 'The monitor must be independent of the thing it monitors, or it reports nothing at the moment it matters.'],
        ['Segment the network and verify that the control segment is unreachable from the guest network', 'Managed switch, test client', 'No route from guest or office to the broker or the controllers', 'Test from a device on the wrong network. A VLAN configured and never tested is a VLAN that is probably wrong.'],
        ['Run the 48-hour offline test with every external connection removed', 'Physical disconnection', 'No production function fails; every external dependency discovered is listed and mirrored locally or removed', 'This is the test that finds the font, the map tile server and the licence check nobody listed.'],
        ['Rehearse a bare-metal recovery onto spare hardware', 'Spare machine, backup media, stopwatch', 'System operational within the stated objective; the data loss window measured', 'An unrehearsed recovery plan is a document. Time it and write the real number down.']
      ],
      tests: [
        ['Unattended restart', 'Cut power ten times during write-heavy operation', 'Every service returns in order with no corruption and no manual intervention'],
        ['Backup and restore', 'Restore a backup into an empty database and compare row counts', 'Counts match within the backup window; restore completes inside the stated recovery time'],
        ['Bare-metal recovery', 'Rebuild on spare hardware from backup media with the original powered off', 'Operational within the recovery time objective, with the data loss window measured and recorded'],
        ['Offline operation', 'Disconnect all external connectivity for 48 hours', 'Every production function continues; discovered external dependencies are listed'],
        ['Independent monitoring', 'Power the server off completely', 'The monitoring controller still reports mains, temperature and the missing heartbeat'],
        ['Network segmentation', 'Attempt to reach the broker and the controllers from the guest network', 'No route; the attempt is logged'],
        ['Thermal', 'Run at full load with the filter deliberately half-blocked', 'Cabinet temperature stays within limits or the alarm raises before anything throttles']
      ],
      safety: ['The supply to the cabinet, its protection and its earthing are a licensed electrician\'s work. Nothing in this project designs a mains installation.',
        'An uninterruptible supply contains batteries that remain live when the mains is isolated. Isolate the supply itself before working inside the cabinet, and treat its output as live until proved otherwise.',
        'A security or recovery test can stop the services that monitor a pond, a shed or an irrigating crop. Schedule such tests when nothing depends on them, or with the dependent systems running independently, and tell the people responsible before you start.'],
      hazard: ['Mains electricity', 'Stored energy in the uninterruptible supply batteries', 'Loss of monitoring for dependent systems during maintenance', 'Dust and heat in a farm building'],
      calc: ['sf-db-growth', 'sf-payback'],
      ref: ['demestichas2020', 'aung2014'],
      lessons: ['SF-C09-06', 'SF-C09-07', 'SF-C10-10']
    });

  /* ---------------------------------------------------------------- accessors */
  G.projects = PROJECTS;
  G.project = function (key) {
    var k = String(key || '').toLowerCase();
    for (var i = 0; i < PROJECTS.length; i++) {
      if (PROJECTS[i].slug === k || PROJECTS[i].id.toLowerCase() === k) return PROJECTS[i];
    }
    return null;
  };
  G.projectCount = function () { return PROJECTS.length; };
  G.channelCount = function (p) { return (p.ch || []).length + (p.out || []).length; };

  /* The channel kinds these projects use, and how each one becomes a number in the record. */
  G.kinds = {
    sht: ['SHT31 temperature and humidity', 'I²C digital sensor; the conversion happens in the sensor, so the node reads engineering units and there is no analogue calibration to drift.'],
    ds18b20: ['DS18B20 temperature', 'One-wire digital sensor; each device has a unique 64-bit address that must be recorded against its physical position before installation, because the bus order is address order and not position order.'],
    'an:soil': ['Soil moisture probe', 'Analogue output proportional to the soil\'s dielectric permittivity, converted to volumetric water content by Topp\'s equation or a soil-specific calibration, with the calibration version stored beside every reading.'],
    'an:ec': ['Electrical conductivity cell', 'Analogue cell with a cell constant and a temperature compensation; an uncompensated conductivity reading is a temperature measurement in disguise.'],
    'an:ph': ['pH electrode', 'High-impedance electrode requiring a dedicated amplifier; calibrated against two buffers at the measurement temperature, with the slope recorded as the health of the electrode.'],
    'an:do': ['Dissolved oxygen sensor', 'Optical sensor with temperature compensation; calibrated at two points and checked against the calculated saturation for the measured temperature.'],
    'an:level': ['Non-contact level sensor', 'Ultrasonic or radar distance converted to level and then to volume by the vessel geometry, which is a separate and often wrong calibration.'],
    'an:pressure': ['Pressure transducer, 4–20 mA', 'A current loop, so cable resistance does not matter and a reading of 0 mA is a broken wire rather than a pressure of zero.'],
    'an:current': ['Current transformer', 'Measures the current actually drawn by a motor, which proves rotation and load where a contactor state proves only a command.'],
    'an:co2': ['NDIR carbon dioxide sensor', 'Infrared absorption; automatic baseline correction must be disabled in an enclosed greenhouse because it assumes regular exposure to outside air.'],
    'an:par': ['Photosynthetically active radiation sensor', 'Analogue output read through an external converter with a stable reference; the on-chip converter is not good enough and is unavailable with the radio active.'],
    'an:batt': ['Battery voltage', 'A divided voltage read through the external converter; the channel that predicts a station\'s death a week in advance.'],
    an: ['Analogue input', 'Voltage into a converter channel, with a stated reference and a calibration version.'],
    pulse: ['Pulse counter input', 'Counted by the hardware counter, never in software, so that tips and pulses during sleep or during a busy loop are not lost.'],
    din: ['Digital input', 'An isolated contact or sensor output; a 24 V field signal reaches a 3.3 V pin only through an optocoupler.'],
    dout: ['Digital output', 'A driven output through an isolating driver. The mains side of any contactor it operates is an electrician\'s work and is not designed here.'],
    pwm: ['Analogue setpoint output', 'A filtered PWM or DAC output forming a 0–10 V or 4–20 mA setpoint, with its effect measured on a separate channel rather than assumed.']
  };

  G.projectNote = 'Every project record here is a teaching design. Nothing has been built, nothing has been installed and no reading anywhere on this site came from any of them. The dimensions are arithmetically consistent with the reference farm stated above and with the worked examples in the courses, and that is the whole of the claim. Every project stops at the mains boundary: pump starters, fan panels, aerator starters, cabinet supplies and protection are named as a licensed electrician\'s work and are designed nowhere on this site. SF-P5 and SF-P6 monitor and alarm; neither implements a safety function, and SF-P6 deliberately does not control ventilation at all.';
})();
