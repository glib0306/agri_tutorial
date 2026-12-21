/* AgroRobot Academy — Livestock IIMS Academy: the seven practical engineering projects.

   LIA-SRS-001 names a one-line practical project at the end of each of its thirty modules and
   specifies none of them. These seven decompose the hardware side of the system along the
   boundaries Module 24 itself uses — identification, weighing, environment, intake, vision,
   isolation and the server — so that each can be built and tested at extra-low voltage on a bench
   before it goes anywhere near an animal.

   Every dimension, part and channel list here is a worked teaching design. Nothing has been built,
   nothing has been installed, no animal has been read, weighed or watched by any of it, and no
   number anywhere on this site came from one. Every project stops at the mains boundary: gate
   drives, fan panels, lighting circuits and cabinet supplies are named as a licensed electrician's
   work and are designed nowhere here. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.lia = AR.lia || {});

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

  /* The reference holding every project is dimensioned against, stated once so that seven builds
     cannot quietly assume seven different farms. */
  G.farm = {
    herd: '240 milking cows with a 20-point parlour, a 600-head beef pen block, a 300-ewe flock and a 2 000-bird broiler shed',
    handling: 'One handling race 7.2 m long and 760 mm wide, with a crush at the head and a three-way draft at the exit',
    span: 'Furthest barn 420 m from the farm office; no mains power at the far end of the race',
    sample: 'Identification events as they occur; environment every 60 s; intake every 10 s while an animal is present',
    note: 'This reference holding is a teaching figure, not a real farm. It exists so that the seven projects are dimensioned consistently with each other and with the worked examples in the courses. No measurement anywhere on this site came from it, because it does not exist.'
  };

  /* ------------------------------------------------------------------ P1 */
  P('LIA-P1', 'eid-race-reader', 'Electronic Identification Reader at the Race', 'bi-upc-scan', 'Reads as animals pass', 'Identification',
    'Beginner', '2 weeks',
    'The first build, because every other record in the system hangs off an identity. A low-frequency panel antenna beside the race, an ISO 11784/11785 reader module, a presence beam that says an animal is in the read zone, and a core that refuses to emit an identification unless the code validates and exactly one animal is present. The hard part is not reading a tag; it is deciding when a read is trustworthy enough to become a row.',
    {
      geom: [
        ['Antenna position', 'Panel antenna on the race side, centre 900 mm above the floor', 'An ear tag passes at roughly head height. A ground-level antenna reads feet and misses heads.'],
        ['Read zone length', '900 mm of race, bounded by two presence beams 1.1 m apart', 'The beams define when exactly one animal is in the zone, which is what makes an ambiguous read detectable rather than silent.'],
        ['Antenna separation', 'No second antenna within 3 m on the same frequency', 'Two 134.2 kHz antennas within range of each other detune and desynchronise; the usual symptom is an intermittent loss of range that nobody can reproduce.'],
        ['Metalwork clearance', 'No steel within 150 mm of the antenna face', 'A steel rail in the field of the antenna absorbs the field and shortens the read range, which looks like a failing reader.'],
        ['Reader to controller', 'RS-232 at 9 600 baud over a shielded pair, 8 m maximum', 'The reader is at the race and the controller is in the box; keeping the serial run short and shielded keeps the framing errors out.'],
        ['Enclosure', 'IP66 polycarbonate, 200 × 150 × 100 mm, cable glands downward', 'A handling race is washed down. Every gland points down and the lid seal is checked before the first wash.'],
        ['Mounting height of the box', '1.4 m, on the fence line outside the race', 'Above the splash, below the point where a person has to reach up to open it one-handed.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Reads the serial stream, validates the code and publishes the identification'],
        ['EID reader module', 'ISO 11784/11785 low-frequency reader module, 134.2 kHz, half-duplex and full-duplex capable', '1', 'Both FDX-B and HDX tags are in use on farms; a reader that handles only one will silently miss animals'],
        ['Panel antenna', 'Tuned 134.2 kHz panel antenna matched to the reader module', '1', 'The antenna is tuned to the reader; mixing a panel from one maker with a module from another needs the tuning checked'],
        ['Presence beams', 'Through-beam photoelectric sensor pair, PNP output, IP67', '2', 'Defines the read zone and detects two animals in it at once'],
        ['Optocoupler input board', '4-channel optoisolated input board', '1', 'The beams are 24 V field devices and the controller is a 3.3 V part'],
        ['Indicator', '24 V beacon, green and red', '1', 'A stockperson in a race cannot look at a screen; the read result has to be visible from where they stand'],
        ['Sounder', 'Piezo sounder, 85 dB at 1 m', '1', 'Distinct tones for a good read, an ambiguous read and a failed read'],
        ['External ADC', 'ADS1115, 16-bit, I²C', '1', 'Battery voltage and the antenna supply rail; the on-chip converter is unavailable while the radio is active'],
        ['Power supply', '24 V 2 A supply in the farm office, fused extra-low-voltage run to the race', '1', 'The mains side of that supply is an electrician\'s work and is not designed here'],
        ['Enclosure', 'IP66, with breather plug and desiccant', '1', 'Condensation in a washed-down enclosure is what fails these boxes, not ingress']
      ],
      ch: [
        ['eid', 'Tag identification', 'The 64-bit ISO 11784 code as fifteen decimal digits: three for the country and twelve for the national identification number'],
        ['din', 'Entry beam', 'Broken when an animal enters the read zone'],
        ['din', 'Exit beam', 'Broken when an animal leaves; both broken at once means two animals and the read is ambiguous'],
        ['din', 'Operator acknowledge', 'A pushbutton that confirms a manual identification when the tag will not read'],
        ['an:batt', 'Supply rail', 'The 24 V rail at the box, divided into the converter'],
        ['an:current', 'Antenna current', 'Proves the antenna is driven; a detuned or disconnected antenna shows here before it shows as missed animals']
      ],
      out: [
        ['dout', 'Green beacon', 'One validated identification of one animal'],
        ['dout', 'Red beacon', 'No read, invalid code, or two animals in the zone'],
        ['dout', 'Sounder', 'Three distinct tones so the result is audible without looking']
      ],
      steps: [
        'Bench the reader first: power it, connect the serial line to a terminal, and watch the raw frames with a known test tag. Nothing else is worth doing until the frames are understood.',
        'Write the frame parser against those captured frames, including the malformed ones. Keep the captures as the parser\'s test fixtures.',
        'Add the validation: expected length, all digits, country code in the known list, and the full code present rather than truncated.',
        'Wire the two beams through the optocoupler board and prove the zone logic on the bench with a hand through the beams.',
        'Combine: a read is published only when the code validates and exactly one beam pair state says one animal is present.',
        'Add the beacons and the sounder, and check each of the three outcomes is distinguishable with the box closed.',
        'Mount the antenna on a test section of race with the specified clearances and measure the read range with the test tag at head height.',
        'Record the read range, the antenna current and the supply voltage as the commissioning baseline, so that a later loss of range is measurable rather than argued about.'
      ],
      tests: [
        ['Known tag, centre of zone', 'Reads the expected fifteen digits every time over twenty passes', 'The basic function. Anything less than twenty of twenty means the antenna or the tuning is wrong.'],
        ['Known tag at the zone edges', 'Reads or fails cleanly; never returns a truncated code', 'A partial read that is accepted is an animal recorded as a different animal.'],
        ['Two tags in the zone', 'Red beacon, ambiguous outcome, no identification published', 'The failure the whole beam arrangement exists to catch.'],
        ['No tag, animal present', 'Red beacon and a prompt for a manual identification', 'An untagged animal is a real and common case, not an error.'],
        ['Antenna disconnected', 'Antenna current drops and a fault is raised within one sample', 'Otherwise a dead antenna presents as a herd that stopped having tags.'],
        ['Power interruption mid-read', 'No partial identification is published', 'Partial writes are how a herd acquires animals that do not exist.']
      ],
      safety: [
        'The 24 V supply is extra-low voltage; the mains side of it is a licensed electrician\'s work and is not designed here.',
        'A handling race holds animals that can and do crush a person against a rail. Nothing in this build requires anybody to be in the race while animals are moving.',
        'The beacon is an indicator, not a safety device. It does not stop a gate, release a crush or control anything an animal can be hurt by.'
      ],
      hazard: [
        ['Crush injury in the race', 'All mounting is from outside the race; commissioning is done with no animals present.'],
        ['Wash-down water ingress', 'IP66 enclosure, glands downward, breather plug, desiccant, and a lid seal check in the maintenance schedule.'],
        ['Misidentification', 'Validated codes only, single-animal zone logic, and a red indication with a manual path rather than a guess.']
      ],
      calc: ['lia-eid-capacity'],
      ref: ['neethirajan2017', 'halachmi2019'],
      lessons: ['LIA-C08-01', 'LIA-C08-02', 'LIA-C06-04']
    });

  /* ------------------------------------------------------------------ P2 */
  P('LIA-P2', 'weigh-crate', 'Load-Cell Weigh Crate with Identification', 'bi-speedometer2', 'Settled weight per animal', 'Weighing',
    'Intermediate', '3 weeks',
    'Four load cells under a crate, an EID reader at the head, and the question that makes this project interesting: when has a moving animal produced a weight worth recording? The answer is a settled-window statistic with its spread recorded beside it, so that a later reader can tell a standing animal from one that was fighting the crush.',
    {
      geom: [
        ['Crate platform', '2.1 m long × 0.8 m wide, weighing to 1 500 kg', 'Takes a mature cow with margin; the capacity is the sum of the four cells, not the weight of the largest animal.'],
        ['Load cell arrangement', 'Four shear-beam cells, one at each corner, on self-aligning mounts', 'Self-aligning mounts let the platform move slightly without side-loading a cell, which is what destroys them.'],
        ['Cell capacity', '4 × 500 kg, giving 2 000 kg total', 'Sized above the maximum animal so a dynamic peak does not exceed the cell rating; an animal that jumps loads a cell well above its static weight.'],
        ['Deck clearance', '12 mm all round, with no contact to the race frame', 'Any contact between the platform and the surrounding frame short-circuits the weight path and the reading becomes a fraction of the truth.'],
        ['Cable route', 'Cell cables in conduit to a junction box, then one shielded run to the amplifier', 'Load cell signals are millivolts. Running them beside a contactor cable produces a weight that follows the parlour pump.'],
        ['Settling window', 'A 3 s window sampled at 80 Hz, accepted when the spread is within 2 kg', 'The threshold is a parameter, set per species, and it is recorded with every weight so a later reader knows how settled the animal was.'],
        ['Calibration', 'Dead weights at 100, 300 and 600 kg, with the calibration date and the weights used stored in the device', 'Calibrating the assembly, not the cells; it is the installed platform that has the error.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Runs the settling algorithm and publishes the weight with its spread'],
        ['Load cells', 'Shear beam, 500 kg, IP67, 2 mV/V', '4', 'IP67 because the pit floods; 2 mV/V is the common output and sets the amplifier gain'],
        ['Summing box', 'Four-cell junction box with trim resistors', '1', 'Corner trimming makes the platform read the same wherever the animal stands, which it never does out of the box'],
        ['Amplifier', 'HX711 24-bit load cell amplifier', '1', 'A dedicated bridge amplifier; a general-purpose converter has neither the gain nor the noise performance'],
        ['Self-aligning mounts', 'Rocker-pin mounting assemblies rated above the cell', '4', 'Prevents side loading and lets the deck return to position'],
        ['EID reader module', 'ISO 11784/11785 reader with a stick or panel antenna at the head', '1', 'The weight is worthless without the identity attached to it'],
        ['Gate sensors', 'Inductive proximity sensors on the front and rear gates, PNP, IP67', '2', 'A weight taken with the rear gate open is a weight of part of an animal'],
        ['Optocoupler input board', '4-channel optoisolated input board', '1', 'Gate sensors are 24 V field devices'],
        ['External ADC', 'ADS1115, 16-bit, I²C', '1', 'Supply rail and bridge excitation monitoring'],
        ['Indicator', 'Large-digit display visible from the crush, plus a 24 V beacon', '1', 'The operator needs the weight where they are standing'],
        ['Enclosure', 'IP66, 250 × 200 × 120 mm', '1', 'Washed-down environment again']
      ],
      ch: [
        ['load', 'Platform load', 'Four cells summed through the junction box into one 24-bit bridge reading'],
        ['eid', 'Tag identification', 'The animal the weight belongs to'],
        ['din', 'Front gate closed', 'Weight is only valid with both gates closed'],
        ['din', 'Rear gate closed', 'The second half of the same condition'],
        ['din', 'Operator accept', 'Confirms a weight the algorithm declined to settle, recorded as operator-accepted rather than settled'],
        ['an:batt', 'Supply rail', 'Low supply shows as drift in the bridge excitation before it shows as a failure'],
        ['an:current', 'Bridge excitation', 'Proves the cells are powered and the excitation is stable, which is the first thing to suspect in a drifting scale']
      ],
      out: [
        ['dout', 'Green beacon', 'A settled weight has been recorded against an identified animal'],
        ['dout', 'Amber beacon', 'An animal is present but the weight has not settled'],
        ['dout', 'Sounder', 'Audible confirmation so the operator can work the gates without watching the display']
      ],
      steps: [
        'Build and level the platform first, with the 12 mm clearance checked on all four sides with a feeler gauge. A fouled deck cannot be calibrated out.',
        'Wire the cells into the summing box and trim the corners with a single dead weight moved to each corner until all four read within tolerance.',
        'Calibrate with three dead weights across the range, storing the date, the weights and the resulting scale factor in the device.',
        'Implement the settling algorithm on the bench with a simulated signal before an animal is involved: a moving average, a spread test and a timeout.',
        'Add the gate interlocks: no weight is published unless both gates read closed.',
        'Add the EID reader and prove that a weight with no identification is held rather than published.',
        'Run the whole thing with a person standing on the platform, which gives a known weight that can move deliberately.',
        'Record the commissioning check: a known dead weight read before and after a session, with both values stored.'
      ],
      tests: [
        ['Dead weight at each corner', 'All four within 1% of each other after trimming', 'Proves the corner trim; without it the weight depends on where the animal stands.'],
        ['Three-point calibration check', 'Reads within 2 kg at 100, 300 and 600 kg', 'Linearity across the working range, not at one point.'],
        ['Deck fouling test', 'Deliberately shim the deck against the frame; the reading must change detectably', 'Shows the operator what a fouled deck looks like, so they recognise it in service.'],
        ['Rear gate open', 'No weight is published', 'The interlock the whole weight record depends on.'],
        ['Unsettled load', 'Amber indication, no record unless the operator accepts, and the acceptance is recorded as such', 'A weight taken from a fighting animal is a different kind of number and the record says so.'],
        ['Before-and-after dead weight', 'Both values stored with the session', 'A session whose closing check differs from its opening check is a session to re-weigh.']
      ],
      safety: [
        'An animal in a crush is under restraint and can injure a handler. Nothing in this build requires a person beside the crush while it is loaded.',
        'The load cells are mechanical safety-critical only for the platform; the platform support structure is a structural design that is not undertaken here.',
        'All electrical work is extra-low voltage. The mains supply is an electrician\'s work.'
      ],
      hazard: [
        ['Overload from a jumping animal', 'Cells sized to 2 000 kg total for a 1 500 kg weighing range, with mechanical overload stops in the platform design.'],
        ['Side loading destroying a cell', 'Self-aligning rocker mounts and a checked clearance.'],
        ['A silently wrong weight', 'Corner trim, three-point calibration, opening and closing dead-weight checks, and the spread recorded with every reading.']
      ],
      calc: ['lia-adg', 'lia-girth-weight', 'lia-fcr'],
      ref: ['kashiha2014', 'nrcBeef'],
      lessons: ['LIA-C08-02', 'LIA-C07-04', 'LIA-C09-04']
    });

  /* ------------------------------------------------------------------ P3 */
  P('LIA-P3', 'barn-climate', 'Barn Climate and Heat Stress Node', 'bi-thermometer-sun', '60 s sampling', 'Environment',
    'Intermediate', '2 weeks',
    'Three temperature and humidity positions, ammonia, carbon dioxide and air speed, with a core that computes the temperature-humidity index and raises a heat-stress state. It controls nothing: the fan setpoint it emits is an advisory output into a panel that a person configures, because a ventilation safety function is not something a teaching build should own.',
    {
      geom: [
        ['Sensor positions', 'Three: animal height 1.0 m at the centre, 1.0 m at the far end, and 2.5 m at the inlet', 'Barns stratify and they are not uniform end to end. One sensor measures one place and is quoted as if it measured the barn.'],
        ['Ammonia sensor height', '0.6 m, above the floor at the centre', 'Ammonia comes off the litter or the slats; a sensor at head height reads the air the animals are not breathing.'],
        ['Air speed position', '1.0 m at the centre, in the airflow path', 'Air speed is the variable that converts a tolerable temperature-humidity index into an intolerable one, and the only one a fan changes quickly.'],
        ['Sensor shielding', 'Naturally ventilated shields on all three temperature and humidity positions', 'Radiant heat from a roof can add several degrees to an unshielded sensor.'],
        ['Sampling interval', '60 s logged; a 300 s rolling mean for the heat stress state', 'Fast enough to see a fan start, slow enough that a door opening does not trigger a state change.'],
        ['Enclosure', 'IP65, with breather and desiccant, 1.8 m on a post clear of the feed line', 'Above the splash and out of the way of the feeder.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Reads every channel and computes the index'],
        ['Temperature and humidity sensors', 'SHT31, I²C, ±0.2 °C / ±2 % RH', '3', 'Three positions because a barn is not one climate'],
        ['I²C multiplexer', 'TCA9548A', '1', 'Three SHT31s cannot share two addresses'],
        ['Radiation shields', 'Multi-plate naturally ventilated', '3', 'One per temperature and humidity position'],
        ['Ammonia sensor', 'Electrochemical NH3 sensor, 0–100 ppm, analogue output', '1', 'Electrochemical cells have a service life measured in months to a couple of years and must carry a replacement date'],
        ['Carbon dioxide sensor', 'NDIR, 0–5 000 ppm, automatic baseline disabled', '1', 'A stocked barn never sees fresh-air baseline, so automatic correction drifts the reading down'],
        ['Air speed sensor', 'Hot-wire anemometer, 0–5 m/s, analogue output', '1', 'The variable that moves heat stress fastest'],
        ['External ADC', 'ADS1115, 16-bit, I²C', '2', 'Three analogue channels plus battery; two devices at 0x48 and 0x49'],
        ['Enclosure', 'IP65 polycarbonate, 200 × 150 × 100 mm, breather and desiccant', '1', 'Condensation is the failure mode in a warm humid barn'],
        ['Power supply', '24 V 1 A supply in the plant room, fused extra-low-voltage run', '1', 'Mains side is an electrician\'s work']
      ],
      ch: [
        ['sht', 'Centre temperature and humidity', 'Animal height at the centre of the barn'],
        ['sht', 'Far end temperature and humidity', 'The end-to-end gradient, which is what reveals a dead zone'],
        ['sht', 'Inlet temperature and humidity', 'What the ventilation is bringing in'],
        ['an:nh3', 'Ammonia', 'Litter or slat ammonia at animal level'],
        ['an:co2', 'Carbon dioxide', 'A proxy for ventilation rate per animal'],
        ['an:air', 'Air speed', 'At animal height, in the airflow path'],
        ['din', 'Door contact', 'A door open explains an excursion that would otherwise look like a ventilation fault'],
        ['an:batt', 'Supply rail', 'The channel that predicts a node\'s death']
      ],
      out: [
        ['pwm', 'Advisory fan setpoint', 'A 0–10 V advisory signal into a panel a person configured; it is not a control loop and not a safety function'],
        ['dout', 'Heat stress indication', 'A local beacon when the index crosses the configured threshold']
      ],
      steps: [
        'Bench every sensor against a reference before mounting: the temperature and humidity sensors against each other in one place, which must agree within their stated tolerance.',
        'Implement the temperature-humidity index and check it against the two invariants: at 100% relative humidity it equals the dry-bulb temperature in Fahrenheit, and at 30 °C with 50% humidity it is 78.3.',
        'Add the quality flags: every channel reports ok, missing, stale, out of range or uncalibrated, and the index is not computed from a non-ok input.',
        'Mount the three positions and record the gradient between them for a week before trusting any single one.',
        'Set the heat-stress threshold as a parameter with the herd\'s own value, not a literal in the code.',
        'Connect the advisory output last, and only to a panel whose configuration somebody has signed off.'
      ],
      tests: [
        ['Three sensors in one place', 'All three agree within their combined tolerance', 'If they do not, the gradient you measure later is instrument error.'],
        ['Index at 100% humidity', 'Equals 1.8T + 32 exactly', 'An arithmetic invariant that catches a sign or bracket error immediately.'],
        ['Index at 30 °C and 50% humidity', 'Reads 78.3', 'Checked against the independent Python reference, not against another implementation.'],
        ['Sensor unplugged', 'Channel goes missing, index is not computed, state holds and an alarm is raised', 'A heat-stress state computed from two of three sensors with no notice is worse than no state.'],
        ['Door opened', 'Excursion recorded with the door contact alongside it', 'Explains the excursion rather than leaving it as a mystery in the data.'],
        ['Ammonia cell past its replacement date', 'Channel reports uncalibrated and is excluded from any alarm', 'An electrochemical cell that has expired reads low, which is the dangerous direction.']
      ],
      safety: [
        'This node does not control ventilation. It emits an advisory setpoint into a panel that somebody else configured, and the barn\'s ventilation safety function is that panel\'s, not this build\'s.',
        'Ammonia and carbon dioxide readings here are for management. They are not a personal gas detector and nobody should enter a barn relying on them.',
        'All wiring is extra-low voltage; the fan panel and its supply are an electrician\'s work.'
      ],
      hazard: [
        ['Relying on an advisory output as a safety function', 'The output is explicitly advisory, the panel owns the safety function, and the beacon indicates rather than acts.'],
        ['An expired ammonia cell reading low', 'A replacement date in the device, an uncalibrated flag after it, and exclusion from alarms.'],
        ['A single sensor quoted as the barn', 'Three positions, with the gradient reported rather than averaged away.']
      ],
      calc: ['lia-thi', 'lia-thi-loss'],
      ref: ['bohmanova2007', 'ravagnolo2000', 'stpierre2003'],
      lessons: ['LIA-C08-03', 'LIA-C07-06', 'LIA-C06-13']
    });

  /* ------------------------------------------------------------------ P4 */
  P('LIA-P4', 'intake-station', 'Individual Feed and Water Intake Station', 'bi-cup-straw', '10 s while present', 'Intake',
    'Advanced', '4 weeks',
    'The build that turns feed from a delivery into an intake. A feed bin on load cells, a water meter, an EID antenna at the trough and a presence beam: the mass that left the bin while one identified animal was present is that animal\'s intake, and every one of those four words is a place the measurement can go wrong.',
    {
      geom: [
        ['Feed bin', '40 kg capacity on three load cells, 0.5 m × 0.4 m', 'Three cells define a plane and cannot rock; four need trimming and can.'],
        ['Cell capacity', '3 × 50 kg, giving 150 kg total against a 40 kg feed load plus a 35 kg bin', 'Headroom for an animal leaning on the bin, which they do.'],
        ['Antenna position', 'Loop antenna around the trough opening, centre 600 mm above the floor', 'The head is in the trough, so the tag is close and the read is reliable; this is the easiest read position on a farm.'],
        ['Presence beam', 'Across the trough opening, 500 mm above the floor', 'Distinguishes an animal with its head in the trough from one standing beside it.'],
        ['Water meter', 'Pulse output meter on the trough supply, 1 litre per pulse', 'Counted on a hardware counter, never in software, so pulses during a busy loop or a sleep are not lost.'],
        ['Sampling', 'Bin mass and water count every 10 s while an animal is present, every 60 s otherwise', 'Fast enough to attribute intake to a visit, slow enough not to fill the database with an empty trough.'],
        ['Settling', 'Mass accepted as a 2 s median with a 50 g spread limit', 'An animal eating moves the bin constantly; the visit start and end masses are medians, not instants.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Runs the visit state machine and attributes the mass difference'],
        ['Load cells', 'Shear beam, 50 kg, IP67', '3', 'Three-point support on the feed bin'],
        ['Amplifier', 'HX711 24-bit load cell amplifier', '1', 'Bridge amplifier for the bin'],
        ['EID reader module', 'ISO 11784/11785 reader with a loop antenna', '1', 'Identifies the animal at the trough'],
        ['Presence beam', 'Through-beam photoelectric sensor pair, PNP, IP67', '1', 'Head-in-trough detection'],
        ['Water meter', 'Pulse-output water meter, 1 L/pulse, with a reed or Hall output', '1', 'Water intake per visit'],
        ['Optocoupler input board', '4-channel optoisolated input board', '1', 'Beam and meter are field devices'],
        ['External ADC', 'ADS1115, 16-bit, I²C', '1', 'Supply rail and bridge excitation'],
        ['Enclosure', 'IP66, 250 × 200 × 120 mm', '1', 'Feed dust and wash-down'],
        ['Power supply', '24 V 2 A in the plant room with a fused extra-low-voltage run', '1', 'Mains side is an electrician\'s work']
      ],
      ch: [
        ['load', 'Feed bin mass', 'Three cells summed; the visit intake is the settled mass at entry minus the settled mass at exit'],
        ['eid', 'Tag identification', 'Which animal the visit belongs to'],
        ['din', 'Trough presence beam', 'Head in the trough; the visit boundary'],
        ['pulse', 'Water meter', 'Hardware-counted litres, differenced across the visit'],
        ['din', 'Bin refill switch', 'A refill is a mass increase that is not an intake, and it must be distinguishable'],
        ['din', 'Operator service', 'Takes the station out of service without producing spurious visits'],
        ['an:batt', 'Supply rail', 'Low supply drifts the bridge before it fails'],
        ['an:current', 'Bridge excitation', 'The first suspect in a drifting intake figure']
      ],
      out: [
        ['dout', 'Station active indicator', 'Shows the station is reading and attributing'],
        ['dout', 'Fault beacon', 'Raised when a visit ends with no identification or a mass change with no visit']
      ],
      steps: [
        'Calibrate the bin with dead weights across 0 to 40 kg, storing the calibration date and the weights used.',
        'Write the visit state machine on the bench: idle, identified, present, ended, with explicit handling for identified-but-never-present and present-but-never-identified.',
        'Prove the hardware pulse counter keeps counting across a deep sleep and a busy loop, because a software count will not.',
        'Add the refill switch and verify a refill produces no intake row at all, rather than a negative one.',
        'Test the attribution logic with two animals in quick succession, including the case where the second arrives before the first\'s mass has settled.',
        'Run a week of bench operation with a person moving a known mass of feed and compare the recorded intakes to the known transfers.',
        'Record the commissioning figures: calibration, counter check, and the attribution error over the bench week.'
      ],
      tests: [
        ['Known mass removed by hand', 'Recorded intake matches within 100 g', 'The basic measurement; anything worse makes the feed conversion ratio built on it meaningless.'],
        ['Refill during a visit', 'No intake row produced; a refill event is recorded instead', 'The commonest way an intake station produces a negative or absurd figure.'],
        ['Visit with no identification', 'No intake attributed; the mass change is recorded as unattributed and the fault beacon lights', 'Unattributed feed is a known quantity that belongs in the reconciliation, not in an animal\'s record.'],
        ['Two animals in quick succession', 'Two visits with their own boundaries, or one flagged ambiguous', 'Silently merging two visits attributes one animal\'s feed to another.'],
        ['Pulse counting across a sleep', 'Count is continuous with no lost pulses', 'The reason the counter is hardware.'],
        ['Daily reconciliation', 'Attributed intake plus unattributed plus refills reconciles with the bin mass change over the day', 'The whole-station check that catches a slow error no single test finds.']
      ],
      safety: [
        'The station restrains nothing and controls nothing. An animal can leave at any time.',
        'Feed dust is a respiratory hazard during servicing and a dust explosion hazard in bulk storage, neither of which is designed for here.',
        'All wiring is extra-low voltage; the supply is an electrician\'s work.'
      ],
      hazard: [
        ['Intake attributed to the wrong animal', 'A visit requires an identification and a presence beam together; ambiguous visits are flagged rather than attributed.'],
        ['A refill counted as negative intake', 'A refill switch and an explicit refill event that suppresses attribution.'],
        ['Slow calibration drift', 'Daily reconciliation of attributed intake against the bin mass change.']
      ],
      calc: ['lia-fcr', 'lia-dmi', 'lia-water-intake', 'lia-feed-cost'],
      ref: ['nrcDairy', 'murphy1983', 'halachmi2019'],
      lessons: ['LIA-C07-03', 'LIA-C07-01', 'LIA-C08-02']
    });

  /* ------------------------------------------------------------------ P5 */
  P('LIA-P5', 'vision-post', 'Walkway Vision Post for Condition and Weight', 'bi-camera', 'One capture per pass', 'Vision',
    'Advanced', '5 weeks',
    'A fixed camera above a walkway, an EID antenna that says which animal is underneath, and a Raspberry Pi that captures, stores and queues. It deliberately does not score anything: the capture is an instrument reading with a known geometry, and the scoring is a model whose outputs are predictions requiring confirmation. The hardest engineering here is the geometry and the lighting, not the model.',
    {
      geom: [
        ['Camera height', '2.6 m above the walkway floor, looking vertically down', 'A fixed vertical geometry is what makes an image comparable to another image. A hand-held or angled camera is not a measuring instrument.'],
        ['Field of view', 'Covers 2.2 m × 1.4 m at floor level', 'A whole mature cow in frame with margin, so that a partial animal is detectable rather than silently cropped.'],
        ['Calibration target', 'A fixed scale bar of known length in the field of view at floor level', 'In every frame, so a mounting shift is visible in the data rather than discovered later.'],
        ['Lighting', 'Diffuse LED panels, constant, above and to both sides', 'Shadow is the enemy of shape measurement. Constant artificial light removes the time of day from the measurement.'],
        ['EID antenna', 'Panel antenna at the walkway side, centre 900 mm, read zone aligned to the camera field', 'The read zone and the camera field must coincide or the identity and the image belong to different animals.'],
        ['Capture trigger', 'Presence beams at both ends of the camera field, one animal in frame', 'The same single-animal logic as the race reader, for the same reason.'],
        ['Storage', 'Local disk with a stated retention period and an automatic purge', 'Images are personal data when people walk under the camera, and are a storage problem either way.']
      ],
      mats: [
        ['Single-board computer', 'Raspberry Pi class single-board computer with 4 GB memory', '1', 'Captures, stores and queues; the ESP32 class part cannot handle images'],
        ['RGB camera', 'Fixed-focus camera module with a global shutter', '1', 'A rolling shutter distorts a moving animal, which is exactly what is being measured'],
        ['Depth camera', 'Stereo or time-of-flight depth camera, 0.5–4 m range', '1', 'Depth is what turns a silhouette into a surface, and a surface into a volume'],
        ['Lighting', 'Diffuse LED panels with a constant-current driver', '2', 'Constant illumination; the mains side of the driver is an electrician\'s work'],
        ['EID reader module', 'ISO 11784/11785 reader with a panel antenna', '1', 'Identity for the capture'],
        ['Presence beams', 'Through-beam photoelectric pair, PNP, IP67', '2', 'Single-animal detection'],
        ['Optocoupler input board', '4-channel optoisolated input board', '1', 'Field devices to a 3.3 V computer'],
        ['Calibration bar', 'Machined bar of known length, fixed in the field of view', '1', 'Makes a geometry change visible in every frame'],
        ['Enclosure', 'IP65 enclosure with a heated optical window', '1', 'A cold window in a warm barn fogs, and a fogged window produces plausible wrong measurements'],
        ['Storage', 'Industrial microSD or SSD with a stated endurance', '1', 'Image capture will wear out a consumer card']
      ],
      ch: [
        ['cam', 'RGB capture', 'A colour image with the calibration bar in frame'],
        ['depth', 'Depth capture', 'A depth frame registered to the colour image'],
        ['eid', 'Tag identification', 'Which animal is under the camera'],
        ['din', 'Entry beam', 'Start of the capture window'],
        ['din', 'Exit beam', 'End of the capture window; both broken means two animals'],
        ['an:light', 'Illumination level', 'Proves the lighting was on and constant; a capture under a failed panel is excluded'],
        ['sht', 'Enclosure temperature and humidity', 'Predicts window fogging before it happens'],
        ['an:batt', 'Supply rail', 'The usual early warning']
      ],
      out: [
        ['dout', 'Capture indicator', 'A capture was taken and queued'],
        ['dout', 'Fault beacon', 'No identification, two animals, failed lighting or a calibration bar that has moved'],
        ['dout', 'Window heater enable', 'Enabled from the enclosure humidity, to keep the optical window above dew point']
      ],
      steps: [
        'Mount and fix the geometry first, then photograph the calibration bar and record its pixel length as the commissioning baseline.',
        'Prove the single-animal logic with the beams before any image is kept.',
        'Build the capture pipeline: trigger, capture colour and depth, attach the identification, measure the calibration bar, store, queue.',
        'Reject any capture whose calibration bar length differs from the baseline by more than the stated tolerance, and raise the fault.',
        'Set the retention period and the purge, and write down why that period was chosen.',
        'Record a dataset with a human score beside every capture, because the labels are the project and they have to be collected deliberately.',
        'Stop. Scoring is a model, and a model needs the evaluation discipline of Module 25 before any output reaches a record.'
      ],
      tests: [
        ['Calibration bar in every frame', 'Measured length within tolerance of the baseline', 'A mounting shift becomes visible in the data on the day it happens.'],
        ['Two animals in frame', 'Capture discarded, fault raised', 'A capture containing two animals scored as one is a silently wrong measurement.'],
        ['Lighting panel failed', 'Illumination channel drops, capture excluded', 'Shadow changes shape, and shape is what is being measured.'],
        ['Window fogged', 'Enclosure humidity rises, heater enables, and captures during the fogged period are marked', 'Fogged captures look plausible, which is what makes them dangerous.'],
        ['Storage near full', 'Purge runs, and if it cannot, capture stops and alarms rather than overwriting', 'Store and forward, never discard.'],
        ['Identification missing', 'Capture stored as unidentified rather than attached to the previous animal', 'Attaching a capture to the wrong animal is the one error this build must not make.']
      ],
      safety: [
        'The post captures images of people as well as animals. Treat the footage as personal data: a stated retention period, access restricted by role, and a recorded purpose. This build does not decide what that period should be; the farm does, and writes it down.',
        'Lighting drivers are mains equipment and are an electrician\'s work.',
        'Nothing here scores, diagnoses or decides. It captures.'
      ],
      hazard: [
        ['A capture attached to the wrong animal', 'Coincident read zone and camera field, single-animal beams, and unidentified captures stored as unidentified.'],
        ['Silent geometry drift', 'A calibration bar measured in every frame against a commissioning baseline.'],
        ['Images of people retained indefinitely', 'A stated retention period, an automatic purge, and role-restricted access.']
      ],
      calc: ['lia-girth-weight', 'lia-pig-weight'],
      ref: ['bewley2008', 'kashiha2014', 'edmonson1989', 'halachmi2019'],
      lessons: ['LIA-C08-03', 'LIA-C08-06', 'LIA-C08-05']
    });

  /* ------------------------------------------------------------------ P6 */
  P('LIA-P6', 'isolation-pen', 'Isolation and Quarantine Pen Monitor', 'bi-shield-exclamation', '60 s sampling', 'Biosecurity',
    'Intermediate', '3 weeks',
    'The build that supports Module 19. A quarantine pen with its own identification at the gate, door contacts that record every entry, climate at animal height, and a water meter, so that an animal in isolation has a record of who went in, when, and what the pen was like. It enforces nothing: a quarantine breach is recorded and alarmed, not prevented, because preventing it is a gate and a procedure rather than a node.',
    {
      geom: [
        ['Gate antenna', 'Panel antenna at the pen gate, centre 900 mm', 'Records which animals entered and left the pen and when.'],
        ['Door contacts', 'Magnetic contacts on the pen gate and on the personnel door', 'Every entry by a person is a biosecurity event and belongs in the record.'],
        ['Climate position', 'One temperature and humidity at 1.0 m at the centre', 'A quarantine pen is small enough that one position is defensible, which is stated rather than assumed.'],
        ['Water meter', 'Pulse-output meter on the pen supply, 1 L/pulse', 'A sick animal\'s water intake changes before most other signs do.'],
        ['Sampling', 'Climate every 60 s; events as they occur', 'Events are the point of this build; the climate is context.'],
        ['Enclosure', 'IP66 outside the pen, 1.6 m', 'Outside the pen so servicing it is not an entry.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Events and climate'],
        ['EID reader module', 'ISO 11784/11785 reader with a panel antenna at the gate', '1', 'Which animals are in the pen'],
        ['Temperature and humidity sensor', 'SHT31, I²C', '1', 'Pen climate at animal height'],
        ['Radiation shield', 'Multi-plate naturally ventilated', '1', 'Even indoors, a sensor near a heater reads the heater'],
        ['Door contacts', 'Magnetic reed contacts, IP67', '2', 'Gate and personnel door'],
        ['Water meter', 'Pulse-output water meter, 1 L/pulse', '1', 'Water intake as an early health signal'],
        ['Optocoupler input board', '4-channel optoisolated input board', '1', 'Field devices'],
        ['External ADC', 'ADS1115, 16-bit, I²C', '1', 'Supply rail'],
        ['Indicator', '24 V beacon, red', '1', 'Lights when the pen is occupied, so nobody enters it casually'],
        ['Enclosure', 'IP66, 200 × 150 × 100 mm', '1', 'Washed-down area']
      ],
      ch: [
        ['eid', 'Gate identification', 'Animals entering and leaving the quarantine pen'],
        ['din', 'Gate contact', 'Gate opened, with the time'],
        ['din', 'Personnel door contact', 'A person entered; a biosecurity event in its own right'],
        ['sht', 'Pen temperature and humidity', 'Context for any health observation recorded during the stay'],
        ['pulse', 'Water meter', 'Pen water intake, hardware counted'],
        ['din', 'Operator acknowledge', 'Confirms an authorised entry so that unacknowledged entries stand out'],
        ['an:batt', 'Supply rail', 'Early warning'],
        ['din', 'Beacon test', 'Proves the occupied indicator works, because a failed indicator is worse than none']
      ],
      out: [
        ['dout', 'Occupied beacon', 'Red when the pen holds a quarantined animal'],
        ['dout', 'Unacknowledged entry alarm', 'An entry with no operator acknowledgement within the configured time'],
        ['dout', 'Sounder', 'Audible with the unacknowledged entry alarm']
      ],
      steps: [
        'Record the pen\'s purpose and its entry rule first, in writing, because the node records against that rule and cannot invent it.',
        'Install the gate antenna and prove the read as in LIA-P1.',
        'Add the door contacts and verify that every open produces exactly one event with a time.',
        'Implement the acknowledgement window as a parameter, and prove an unacknowledged entry alarms after it.',
        'Add the climate and water channels with their quality flags.',
        'Test the occupied beacon, including the failure case: a blown lamp must be detectable.',
        'Write the record format into the biosecurity procedure, so the data has a use before it has a dashboard.'
      ],
      tests: [
        ['Animal entering the pen', 'One identification event with a direction and a time', 'The basic function.'],
        ['Person entering', 'One door event, and an alarm if unacknowledged within the window', 'Unrecorded human movement is the gap in most farm biosecurity records.'],
        ['Gate left open', 'Continuous open state recorded, not a single event', 'A gate open for an hour is a different fact from a gate opened once.'],
        ['Beacon lamp failed', 'Detected by the beacon test and alarmed', 'An occupied pen with a dark beacon is the condition this build exists to prevent.'],
        ['Water meter disconnected', 'Channel goes missing rather than reading zero', 'Zero water would be read as a sick animal; missing is read as a broken meter.'],
        ['Power loss', 'Events before the loss are retained and forwarded on recovery', 'Store and forward.']
      ],
      safety: [
        'This node does not lock, interlock or prevent anything. A quarantine is a procedure enforced by people and a gate; the node records and alarms.',
        'A quarantine pen may hold an animal with a transmissible disease. The build is designed so that servicing the electronics never requires entering the pen.',
        'All wiring is extra-low voltage; the supply is an electrician\'s work.'
      ],
      hazard: [
        ['Mistaking a record for an enforcement', 'The node is explicitly a recorder; the trace, the page and the procedure all say so.'],
        ['An unnoticed quarantine breach', 'Door contacts, an acknowledgement window and an alarm on unacknowledged entries.'],
        ['Servicing requiring entry to the pen', 'Enclosure and all serviceable parts mounted outside the pen.']
      ],
      calc: ['lia-thi', 'lia-mortality'],
      ref: ['rutten2013', 'dolecheck2018'],
      lessons: ['LIA-C06-13', 'LIA-C06-12', 'LIA-C06-05']
    });

  /* ------------------------------------------------------------------ P7 */
  P('LIA-P7', 'farm-server', 'Farm Server: Application, Database and AI Service', 'bi-server', 'Continuous', 'Server',
    'Advanced', '4 weeks',
    'The machine everything else talks to, and the one the specification\'s legacy baseline makes genuinely awkward. A local server on a private LAN running the Node 12 application, the MySQL 5.6 database and the Python AI service as three separately confined units, with monitoring for the things that take a farm server down: the disk, the backup, the power and the temperature.',
    {
      geom: [
        ['Location', 'Farm office, on a shelf above flood level, not in a plant room', 'Dust, humidity and vibration are what kill farm servers, and a plant room has all three.'],
        ['Network', 'One LAN interface, bound explicitly; no route to the internet from this machine', 'An unpatched Node 12 and MySQL 5.6 are not software to expose.'],
        ['Storage', 'Mirrored disks for the database, a separate disk for images, and backups written to a device the server cannot delete from', 'The backup target is the part most often got wrong.'],
        ['Power', 'Uninterruptible supply sized for a clean shutdown, with its state read by the server', 'A database killed mid-write by a power cut is the failure that costs a herd record.'],
        ['Environment', 'Temperature and humidity at the shelf, logged', 'A farm office in summer reaches temperatures that shorten a disk\'s life, and nobody notices until it fails.'],
        ['Access', 'Physically locked, with the key held by a named person', 'The audit trail means nothing if anyone can take the disk.']
      ],
      mats: [
        ['Server', 'Small-form-factor server or industrial PC, 16 GB memory', '1', 'Runs the three units; sized for 240 cows and seven field nodes, not for a data centre'],
        ['Storage', 'Two mirrored SSDs for the system and database, one HDD for images', '3', 'Mirroring survives one disk, not a fire or a mistake; that is what backups are for'],
        ['Backup device', 'Removable disk or a network target the server has write-only access to', '2', 'Two, rotated, so one is always off the machine'],
        ['Uninterruptible power supply', 'Line-interactive UPS with a USB status link', '1', 'Sized to shut down cleanly rather than to ride through an outage'],
        ['Environment sensor', 'SHT31 on a USB or I²C bridge at the shelf', '1', 'Logged alongside the server metrics'],
        ['Network switch', 'Managed switch with a separate VLAN for field nodes', '1', 'Field nodes on their own segment, so a compromised node does not reach the database'],
        ['Enclosure', 'Lockable cabinet with ventilation and a dust filter', '1', 'Dust is the farm office\'s contribution to hardware failure']
      ],
      ch: [
        ['din', 'UPS on battery', 'Starts the clean-shutdown timer'],
        ['din', 'UPS battery low', 'Shuts down now rather than at the timer'],
        ['sht', 'Cabinet temperature and humidity', 'Logged; an alarm before the disks are in trouble'],
        ['an:current', 'Server supply current', 'A rising baseline is usually a fan that has stopped'],
        ['din', 'Cabinet door', 'Physical access is an audit event'],
        ['din', 'Backup media present', 'A backup schedule with no media is a backup that did not happen'],
        ['an:batt', 'UPS battery voltage', 'Predicts a battery that will not hold the shutdown window'],
        ['din', 'Filter service due', 'A blocked dust filter is a thermal failure in waiting']
      ],
      out: [
        ['dout', 'Status beacon', 'Green when all three units are healthy and the last backup verified'],
        ['dout', 'Fault beacon', 'Any unit down, backup failed, disk above threshold, or temperature above threshold'],
        ['dout', 'Sounder', 'Audible with the fault beacon, because a beacon in a locked cabinet is not seen']
      ],
      steps: [
        'Install the operating system and confine the three units separately, each with its own account and its own file permissions.',
        'Bind the application to the LAN interface explicitly and prove with a scan from another machine that nothing else is listening.',
        'Create the database accounts at least privilege: application, reporting read-only, backup, and nothing with DROP.',
        'Deploy the schema and the versioned reference data as a numbered migration, not by hand.',
        'Deploy the AI service on its own supported Python, talking over a local socket with a pinned message schema.',
        'Configure the backup to a target the server cannot delete from, verify the backup by restoring it to a scratch database, and schedule that verification.',
        'Wire the UPS status, the environment sensor and the monitoring, with alarms set before failure rather than at it.',
        'Rehearse a full recovery onto a different machine and record how long it took.'
      ],
      tests: [
        ['Port scan from another machine', 'Only the expected LAN port answers', 'The control the whole legacy-stack design depends on.'],
        ['Application account tries to DROP a table', 'Refused by the database', 'Least privilege verified rather than assumed.'],
        ['Power cut', 'Clean shutdown within the UPS window, database consistent on restart', 'The failure that most often costs a farm its records.'],
        ['Backup verification', 'The scheduled restore to a scratch database succeeds and row counts match', 'A backup that has never been restored is not a backup.'],
        ['Disk at the warning threshold', 'Alarm raised with the disk still writable', 'Alarm before failure, not at it.'],
        ['Full recovery drill', 'A different machine runs the system from the backup alone, with the elapsed time recorded', 'The only honest test of a disaster recovery plan.']
      ],
      safety: [
        'The server runs software that is past end of life and receives no security patches: Node 12 ended on 30 April 2022, MySQL 5.6 on 5 February 2021, and the pinned 5.6.3-M6 was never a supported release at all. It is confined to a private LAN with no internet route, and that confinement is the control the rest of the design assumes.',
        'Mains supply, the UPS installation and the cabinet circuit are an electrician\'s work.',
        'Camera images and staff records on this machine are personal data; access is role-restricted and retention is stated.'
      ],
      hazard: [
        ['Exposure of an unpatched stack', 'One bound LAN interface, no internet route, field nodes on a separate VLAN, and a port scan in the commissioning test.'],
        ['Backup unusable when needed', 'Two rotated media, a write-only target, and a scheduled verified restore.'],
        ['Data loss on power failure', 'A UPS sized for a clean shutdown with its state read by the server, and a tested shutdown.']
      ],
      calc: ['lia-db-growth', 'lia-backup-size', 'lia-index-depth', 'lia-payback'],
      ref: ['wathes2008', 'borchers2015'],
      lessons: ['LIA-C09-05', 'LIA-C09-06', 'LIA-C05-08']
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
    eid: ['ISO 11784/11785 electronic identification reader', 'A serial device returning a 64-bit code as fifteen decimal digits. The code is validated for length, digits and country before it is trusted, because a truncated read can coincidentally match another animal.'],
    load: ['Load cell bridge through an HX711', 'A strain-gauge bridge read by a 24-bit amplifier. The calibration belongs to the installed assembly, not to the cells, and a weight is recorded as a settled-window statistic with its spread.'],
    sht: ['SHT31 temperature and humidity', 'I²C digital sensor; the conversion happens in the sensor, so the node reads engineering units and there is no analogue calibration to drift.'],
    'an:nh3': ['Electrochemical ammonia sensor', 'An electrochemical cell with a service life of months to a couple of years. It reads low as it ages, which is the dangerous direction, so every cell carries a replacement date and reads uncalibrated after it.'],
    'an:co2': ['NDIR carbon dioxide sensor', 'Infrared absorption. Automatic baseline correction must be disabled in a stocked barn, because it assumes regular exposure to outside air that a stocked barn never gets.'],
    'an:air': ['Hot-wire air speed sensor', 'Measures air speed at animal height, the variable that moves perceived heat stress fastest and the one a fan changes quickly.'],
    'an:light': ['Illumination sensor', 'Proves the lighting was on and constant during a vision capture; a capture under a failed panel is excluded rather than scored.'],
    'an:current': ['Current measurement', 'Proves a thing is actually drawing power — an antenna driven, a bridge excited, a fan turning — where a command state proves only that something was asked for.'],
    'an:batt': ['Supply rail voltage', 'A divided voltage read through the external converter; the channel that predicts a node\'s death a week in advance.'],
    pulse: ['Pulse counter input', 'Counted by the hardware counter, never in software, so that pulses during a sleep or a busy loop are not lost.'],
    din: ['Digital input', 'An isolated contact or sensor output; a 24 V field signal reaches a 3.3 V pin only through an optocoupler.'],
    cam: ['Fixed RGB camera', 'A measuring instrument only because its geometry is fixed and a calibration bar of known length appears in every frame. A hand-held camera is not this.'],
    depth: ['Depth camera', 'A depth frame registered to the colour image, which is what turns a silhouette into a surface and a surface into a volume.'],
    dout: ['Digital output', 'A driven output through an isolating driver. The mains side of anything it operates is an electrician\'s work and is not designed here.'],
    pwm: ['Advisory analogue setpoint', 'A filtered PWM output forming a 0–10 V advisory setpoint into a panel somebody else configured. It is not a control loop and not a safety function.']
  };

  G.projectNote = 'Every project record here is a teaching design. Nothing has been built, nothing has been installed, and no reading anywhere on this site came from any of them. The dimensions are arithmetically consistent with the reference holding stated above and with the worked examples in the courses, and that is the whole of the claim. Every project stops at the mains boundary: gate drives, fan panels, lighting drivers, cabinet supplies and protection are named as a licensed electrician’s work and are designed nowhere on this site. LIA-P3 emits an advisory setpoint and owns no ventilation safety function; LIA-P6 records and alarms and enforces no quarantine; LIA-P5 captures and scores nothing.';
})();
