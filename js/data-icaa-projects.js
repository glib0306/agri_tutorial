/* AgroRobot Academy — ICAA: the seven practical engineering projects.

   ICAA-SRS-001 names its hardware in clause 14 — MAX485 and isolated transceivers, SX1276 and
   SX1278 radios, Arduino and ESP32 boards, S7-1200 class PLCs, sensors and actuators — but it
   specifies simulators rather than builds. These seven projects are this site's own. Each was
   chosen on one test: can the thing be built from the parts clause 14 lists, bench-tested at
   extra-low voltage, and used to answer a question the document actually asks?

   What that leaves out matters as much as what it keeps. There is no project that controls a
   machine, because a machine is not a bench. There is no safety-rated project, because a safety
   function is certified equipment and a validation process, not a design on a page, and the
   document says so itself. There is no gateway or network-server build, because a LoRaWAN network
   server is infrastructure and this academy has none. Every project stops at the extra-low voltage
   boundary: contactor coils, motor supplies, panel mains and anything above 50 V is named as a
   licensed electrician's work and is designed nowhere here.

   Every value, pin, register and step below is a worked teaching design. Nothing has been built,
   nothing has been wired, no radio has transmitted and no number anywhere on this site came from
   an instrument. What was compiled, byte-compiled, self-tested and replayed is recorded file by
   file in data-icaa-builds.js, with hashes, and a step that could not run is recorded as not run.

   Exposes AR.icaaProj. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = {};

  var PROJECTS = [];
  function P(id, slug, name, icon, cap, kind, level, weeks, about, o) {
    o = o || {};
    o.id = id; o.slug = slug; o.name = name; o.icon = icon; o.cap = cap; o.kind = kind;
    o.level = level; o.weeks = weeks; o.about = about;
    o.ch = o.ch || []; o.out = o.out || []; o.design = o.design || []; o.mats = o.mats || [];
    o.steps = o.steps || []; o.tests = o.tests || []; o.safety = o.safety || [];
    o.calc = o.calc || []; o.ref = o.ref || []; o.lessons = o.lessons || []; o.srs = o.srs || [];
    o.limits = o.limits || [];
    PROJECTS.push(o);
    return o;
  }

  /* The reference bench every project is dimensioned against, stated once so that seven builds
     cannot quietly assume seven different benches. Every worked figure in the projects uses these,
     which is why a number computed for build 1 reappears in build 7 without being re-derived. */
  G.bench = {
    supply: '24 V DC from a listed and current-limited supply for field loops and digital inputs, and 5 V from the USB host for the boards. Nothing on this bench is above 50 V, and nothing on it is connected to a machine.',
    segment: 'One RS-485 trunk of 50 m of 120 Ohm twisted pair with a drain, terminated at both ends, with six device drops of no more than 0.3 m each',
    boards: 'Three ATmega328P boards at 16 MHz and 5 V, which is the one architecture the machine that generated these files has a compiler for',
    radios: 'Two SX1276 modules on 868 MHz with quarter-wave whip antennas, used on the bench at the lowest power the module allows, into attenuators rather than into the air',
    host: 'One low-power host running Python 3.7 and SQLite from the standard library, on the bench, with no connection to anything outside the room',
    plc: 'No PLC. The scan-cycle engine of build 5 is a program that behaves like one, written so that its timing and its evaluation order can be inspected, and it is not a PLC and is not offered as one.',
    note: 'This reference bench is a teaching figure. It exists so the seven projects are dimensioned ' +
      'consistently with each other and with the worked examples in the sixty-two lessons. No ' +
      'measurement anywhere on this site came from it, because it does not exist.'
  };

  /* ------------------------------------------------------------------ P1 */
  P('ICA-P1', 'rs485-segment-bench', 'RS-485 Segment, Termination and Bias Bench', 'bi-diagram-2',
    'Making a bus that works before anything is sent on it', 'Communication', 'Beginner', '2 weeks',
    'The first project, because every later one that uses a bus depends on the bus being right, and ' +
    'a bus that is wrong fails intermittently rather than plainly. A segment with measurable ' +
    'termination, a bias network sized from the unit-load budget rather than copied from a forum, a ' +
    'failsafe idle level that is computed and then checked, and a board that reports the segment ' +
    'state rather than guessing at it. The hard part is not wiring the transceiver; it is that an ' +
    'unbiased idle bus floats, so the first character after a quiet period is received as noise and ' +
    'the fault appears to be in the software.',
    {
      ch: [
        ['A', 'rs485', 'Transceiver A line, through the terminal block to the trunk',
          'The non-inverting line. Naming it consistently matters more than it sounds: half of all first-day bus faults are A and B swapped on one drop.'],
        ['B', 'rs485', 'Transceiver B line, through the terminal block to the trunk',
          'The inverting line. The pair carries the signal as a difference, which is why the bus survives a noisy panel at all.'],
        ['de', 'dout', 'Driver enable, tied to receiver enable, from a general-purpose pin',
          'The direction control of a half-duplex bus. The turnaround timing of this pin is the single commonest source of lost first bytes.'],
        ['vdiff', 'vdiff', 'Differential voltage across A and B at the far terminator, into a divider and the converter',
          'The idle differential voltage is the measurement that tells whether the bias network is doing its job. Without it, a failsafe bias is an assumption.'],
        ['vrail', 'vdiv', '24 V field rail through a 100 kOhm over 10 kOhm divider with a 100 nF filter',
          'A sagging rail changes the bias voltage and therefore the idle level, and explains more apparent bus faults than any bus fault does.'],
        ['tamb', 'rhT', 'Panel air temperature at the mid-height of the enclosure, on I2C',
          'Resistance and driver thresholds both move with temperature, and a segment that works at 20 C and fails at 45 C is a temperature story told as a software story.']
      ],
      out: [
        ['term', 'relay', 'Dry contact that switches the far-end 120 Ohm terminator in and out',
          'So the effect of termination can be seen rather than described. Switching it in software is also the only honest way to demonstrate what a missing terminator does.'],
        ['bias', 'relay', 'Dry contact that switches the bias network in and out',
          'Same reason. A bench where the bias can be removed is a bench where the floating-idle fault can be produced on demand.'],
        ['led', 'led', 'Status indicator on the board',
          'Three states only: segment idle and biased, segment active, segment idle and floating. An indicator with more states than that is not read.']
      ],
      design: [
        ['Termination', '120 Ohm at each physical end of the trunk, and nowhere else',
          'The value matches the cable characteristic impedance so that the line does not reflect. Two is correct; one gives reflections from the unterminated end, and three loads the drivers beyond their rating for no benefit.'],
        ['Bias network', '560 Ohm pull-up to 5 V and 560 Ohm pull-down to ground, at one point on the segment only',
          'Computed in the lessons from the unit-load budget: the pair must hold at least 200 mV across the parallel combination of both terminators and every receiver on the bus. A second bias network halves the idle voltage and defeats the first.'],
        ['Unit loads', 'Six drops of one unit load each, out of the 32 a standard driver supports',
          'Counting them is the step that is skipped. A segment of 40 quarter-unit-load devices is legitimate; a segment of 40 full-unit-load devices is not, and the symptom is a driver that cannot reach the threshold.'],
        ['Stub length', '0.3 m maximum from the trunk to any device',
          'Computed from the driver rise time: a stub longer than about a tenth of the rise-time length behaves as a transmission line of its own and reflects. The calculator on this site gives the limit for a stated rise time.'],
        ['Isolation', 'Isolated transceiver on the two drops that leave the bench',
          'A ground potential difference between two panels is a current through the bus common, and the isolated transceiver is the only measure that addresses it rather than hoping.'],
        ['Direction turnaround', 'Driver disabled within one character time of the last stop bit, enabled one character time before the first start bit',
          'Early disable truncates the last byte and late enable loses the first. The firmware computes both from the baud rate rather than using a fixed delay, because a fixed delay is wrong at every baud rate but one.'],
        ['Failsafe', 'Receiver with a guaranteed failsafe threshold, plus the external bias',
          'Belt and braces, deliberately. The internal failsafe of a modern receiver handles an open circuit; the external bias handles the idle level on a loaded bus. Neither replaces the other.']
      ],
      mats: [
        ['Transceiver, non-isolated', 'MAX485-class half-duplex RS-485 transceiver, 5 V, slew-limited variant', '2',
          'Slew-limited because the bench runs at 9600 to 115200 baud, where a slow edge reduces reflections and radiated noise and costs nothing.'],
        ['Transceiver, isolated', 'Isolated RS-485 transceiver module with an integrated isolated supply', '2',
          'For the two drops that leave the bench. The integrated supply is the point: an isolator with a shared ground is decoration.'],
        ['Microcontroller board', 'ATmega328P board, 16 MHz, 5 V, with hardware serial and I2C', '1',
          'Chosen because its toolchain is the one this academy can actually compile with, and the compile appears in the build record.'],
        ['Termination resistors', '120 Ohm, 1 per cent, 0.25 W', '4',
          'Two in use and two spare. The tolerance matters less than having the right value, and 1 per cent costs nothing.'],
        ['Bias resistors', '560 Ohm, 1 per cent, 0.25 W', '4',
          'The value computed from the unit-load budget for this segment. A different segment needs a different pair, which is why the calculation is in the lessons.'],
        ['Trunk cable', 'Twisted pair, 120 Ohm characteristic impedance, with a drain and foil screen, 50 m', '1',
          'Characteristic impedance is the specification; the screen is for the panel. Ordinary alarm cable will often work and will fail at the length or the speed where it matters.'],
        ['Terminal blocks', 'DIN-rail screw terminals with a test point per line', '8',
          'A test point per line is why the idle voltage can be measured at all. A bus with no accessible terminals is a bus that is diagnosed by substitution.'],
        ['Signal relays', 'Dry-contact signal relay, 24 V coil, with a flyback diode', '2',
          'To switch the terminator and the bias in and out. Signal relays rather than power relays: these contacts carry a bus, not a load.'],
        ['Divider resistors', '100 kOhm and 10 kOhm, 1 per cent, with 100 nF', '2 sets',
          'A 1:11 divider for the 24 V rail. The capacitor is the anti-alias filter the lessons insist on.'],
        ['Temperature and humidity sensor', 'Digital sensor on I2C, plus or minus 2 per cent relative humidity, plus or minus 0.3 C', '1',
          'Panel temperature, so the drift story can be told with a measurement rather than asserted.'],
        ['USB-to-RS485 adapter', 'Isolated adapter with automatic direction control', '1',
          'The second end of the segment, and a known-good reference. An adapter with automatic direction control removes one variable from every test.'],
        ['DIN-rail enclosure', 'Enclosure with DIN rail, cable glands and a clear lid', '1',
          'The clear lid is not cosmetic: a bench whose state can be seen is a bench on which somebody notices the terminator is switched out.']
      ],
      steps: [
        ['Lay out the trunk and the drops', 'Trunk end to end with the two terminators at the physical ends, drops of no more than 0.3 m. Record the length of every drop, because this is the number that nobody records and that later explains a reflection.'],
        ['Fit one bias network at one point', 'Pull-up and pull-down at a single point on the segment, through the relay contact so it can be removed. Mark the location on the drawing: the next engineer will add a second one otherwise.'],
        ['Wire the transceivers', 'A to A and B to B on every drop, with the isolated units on the two drops that leave the bench. Then check continuity before any power is applied, because a reversed pair on one drop is a fault that looks like software.'],
        ['Bring up the board', 'Compile and flash the firmware, verify the direction pin toggles with the correct timing at the chosen baud rate, and confirm the idle differential reading is stable.'],
        ['Measure the idle differential voltage', 'With the bias in and with it out, at the far terminator and at the bias point. Record four numbers. The difference between them is the whole lesson.'],
        ['Produce the floating-idle fault deliberately', 'Switch the bias out, leave the bus quiet for a second, then send a character and record what the receiver reports. This is the fault that is otherwise met for the first time in a panel at midnight.'],
        ['Produce the missing-terminator fault deliberately', 'Switch one terminator out and raise the baud rate until errors appear. Record the rate at which it starts, because it is far higher than expected and that is the reason this fault survives in service.'],
        ['Record the segment', 'The wiring table, the pin table, the drop lengths, the resistor values, the measured idle voltages and the baud rates at which each fault appeared. This is the document build 2 starts from.']
      ],
      tests: [
        ['Idle differential with bias fitted', 'At least 200 mV across the parallel terminators, computed before it is measured',
          'This is the specification the bias network exists to meet. Computing it first and then measuring is what distinguishes a design from a lucky arrangement.'],
        ['Idle differential with bias removed', 'Indeterminate, drifting, and below the receiver threshold',
          'The floating idle. Being able to produce it on demand means it can be recognised in the field, which is the point of the exercise.'],
        ['Unit-load budget', 'Six drops at one unit load each against a 32 unit load driver: within budget with margin',
          'Recorded rather than assumed, because the budget is the thing that is silently exceeded when a segment grows device by device over years.'],
        ['Stub limit', 'Every drop at or below the computed limit for the stated driver rise time',
          'Computed with this site&rsquo;s cable-length calculator from the rise time on the transceiver data sheet. Over the limit the stub reflects, and the symptom is rate dependent.'],
        ['Direction turnaround', 'Last byte complete before the driver is disabled; first byte complete after it is enabled, at every tested baud rate',
          'Tested at three baud rates, because a fixed turnaround delay passes at one rate and fails at the others, which is exactly how this fault reaches production.'],
        ['Reversed pair on one drop', 'That drop receives nothing intelligible; the rest of the segment is unaffected',
          'Worth producing once so that the symptom is recognised. It is the commonest first-day fault on any new bus.']
      ],
      safety: [
        'Everything on this bench is extra-low voltage: 24 V DC for the field rail and 5 V for the boards, from a listed, current-limited supply.',
        'The relays switch bus resistors and nothing else. No contactor coil, motor or mains circuit is switched anywhere in this project.',
        'The isolated transceivers exist because a ground potential difference between two panels is a real current through a real conductor. On a bench inside one room there is no such difference, and the isolation is there to be taught rather than to be needed.',
        'A bus is not a safety function. Nothing in this project is suitable for carrying a stop command or an interlock, and the lessons state the reason: a protective function must not depend on a protocol with no authentication and no guaranteed delivery.'
      ],
      limits: [
        'No segment was ever wired. The idle voltages in the tests above are the values the design is required to meet, computed from the resistor values, not readings from an instrument.',
        'The firmware compiles for the ATmega328P and has never been flashed to a board.',
        'The clause 8.1 requirement is an interactive bus simulator with several virtual devices, a frame display and injected faults. This build is a segment engine and a firmware, which is less.'
      ],
      calc: ['icaa-rs485-load', 'icaa-rs485-length', 'icaa-bias', 'icaa-divider', 'icaa-ohm'],
      ref: ['decotignie2005', 'felser2005', 'galloway2013', 'sauter2010'],
      lessons: ['why-differential', 'two-wire-four-wire', 'topology-termination-biasing', 'grounding-isolation-protection', 'integration-and-commissioning'],
      srs: ['FR-057', 'FR-058', 'FR-059', 'FR-060', 'SAF-013', 'TR-011']
    });

  /* ------------------------------------------------------------------ P2 */
  P('ICA-P2', 'modbus-frame-engine', 'Modbus RTU Frame Engine and Register Server', 'bi-cpu',
    'A protocol implemented from its specification, not from a library', 'Communication', 'Intermediate', '3 weeks',
    'Modbus RTU in full: the CRC-16 with its reversed polynomial, function codes 01, 03, 06 and 16, ' +
    'exception responses with the correct codes, the three-and-a-half character silent interval that ' +
    'delimits a frame, and a register map that means something. It is built from the protocol ' +
    'specification rather than from a library because the point is to be able to read a frame on an ' +
    'analyser and say what is wrong with it. The CRC is checked against the specification own worked ' +
    'example, which is the one external fact that makes the whole implementation checkable.',
    {
      ch: [
        ['A', 'rs485', 'Transceiver A line to the segment of build 1',
          'This build sits on the bus the previous one established. That order is deliberate: debugging a protocol on an unproven bus is debugging two things at once.'],
        ['B', 'rs485', 'Transceiver B line to the segment of build 1',
          'The pair. The frame engine is indifferent to which line is which; the receiver is not.'],
        ['de', 'dout', 'Driver enable, computed from the baud rate',
          'The turnaround that build 1 measured. Here it carries real frames, and a wrong turnaround shows as a CRC error on the first or last byte rather than as a timing fault.'],
        ['loop', 'loop420', '4 to 20 mA input through a 165 Ohm sense resistor into the converter',
          'A real measurement to serve in the register map, so the server holds values that mean something rather than counters. The sense resistor value comes from the current-loop lesson.'],
        ['rtd', 'rtd', 'Pt100 in a three-wire connection to a dedicated front end',
          'The second real measurement, and the one whose conversion has a published standard behind it, so the register value can be checked against IEC 60751 rather than against itself.'],
        ['din1', 'din', '24 V digital input through an optocoupler and a 4.7 kOhm series resistor',
          'A discrete input to serve through function code 01, so the coil and discrete-input space is exercised rather than described.']
      ],
      out: [
        ['coil1', 'relay', 'Dry contact driven by a coil write, function code 05 or 06 path',
          'A written coil that does something visible. A register server with no observable effect teaches nothing about what a write means.'],
        ['led', 'led', 'Frame activity indicator',
          'One flash per valid frame, and a distinguishable pattern for a CRC failure. On a bench this is the fastest diagnosis available.']
      ],
      design: [
        ['CRC-16', 'Reversed polynomial 0xA001, initial value 0xFFFF, low byte transmitted first',
          'Every element of that sentence is a decision that is wrong in some other CRC and right in this one. The engine is checked against the worked example in the protocol specification, 11 03 00 6B 00 03 giving 76 87, which is the only way to be sure all three are right at once.'],
        ['Frame delimiting', 'Three and a half character times of silence, computed from the baud rate, with 1.75 ms fixed above 19200 baud',
          'The specification itself fixes the figure above 19200 baud rather than scaling it, which is the detail that catches implementations that compute it from the baud rate at every speed.'],
        ['Function codes', '01 read coils, 03 read holding registers, 06 write single register, 16 write multiple registers',
          'Four codes, chosen because they cover the read and write paths for both the bit and the register space. Implementing twenty codes badly teaches less than four implemented exactly.'],
        ['Exception responses', 'Function code with the high bit set, then exception code 01, 02, 03 or 04',
          'The exception path is the half of the protocol that libraries hide and that field work depends on. An illegal data address is code 02 and an illegal value is code 03, and confusing them makes a fault undiagnosable from the frame.'],
        ['Register map', 'Published as a table: address, type, unit, scaling, range and whether it is writable',
          'The map is the deliverable. A register server whose map lives in somebody&rsquo;s memory is the fault the Modbus lessons spend their time on.'],
        ['Scaling', 'Integers with an explicit scale factor, documented per register, never a bare raw count',
          'A temperature as tenths of a degree in a signed 16-bit register, declared as such. The alternative is a number whose meaning is a convention nobody wrote down.'],
        ['Byte and word order', 'Big-endian within a register, and the word order of any 32-bit pair stated explicitly in the map',
          'The register itself is big-endian by specification; the order of two registers making a 32-bit value is not specified at all, which is why it must be in the map.'],
        ['Address space', 'Zero-based on the wire, with the one-based data model offset stated in the map',
          'The off-by-one that has cost more field hours than any other feature of this protocol. Stating both in the map is the whole remedy.']
      ],
      mats: [
        ['Transceiver, isolated', 'Isolated RS-485 transceiver module with an integrated isolated supply', '1',
          'Isolated, because this node is the one that will be taken to another bench and plugged into somebody else&rsquo;s segment.'],
        ['Microcontroller board', 'ATmega328P board, 16 MHz, 5 V', '1',
          'The frame engine and the register server both fit in it, which is itself a useful demonstration of how small this protocol is.'],
        ['Current loop front end', '165 Ohm, 0.1 per cent sense resistor with a 100 nF filter and a clamp diode pair', '1',
          'The value is from the 4 to 20 mA lesson: it puts 20 mA at 3.3 V, inside a 5 V converter&rsquo;s range with headroom for an over-range reading to be seen rather than clipped.'],
        ['RTD front end', 'Three-wire Pt100 front end with a matched current source and an instrumentation amplifier', '1',
          'Three-wire because two-wire adds the lead resistance to the measurement, which at Pt100 sensitivity is several degrees over any useful cable run.'],
        ['Optocoupler input', 'Optocoupler with a 4.7 kOhm series resistor and a reverse-protection diode, 24 V input', '2',
          'The series resistor sets about 5 mA through the diode at 24 V, which is within the device rating and above its guaranteed transfer threshold.'],
        ['Signal relay', 'Dry-contact relay, 5 V coil, with a flyback diode', '1',
          'The flyback diode is not optional. Switching an inductive coil without one puts a reverse spike across the driving pin.'],
        ['Communication analyser', 'USB RS-485 analyser or a second adapter in listen-only mode', '1',
          'The instrument that makes this project teachable: a frame you can see is a frame you can argue about.'],
        ['DIN-rail enclosure', 'Enclosure with DIN rail and terminal blocks', '1',
          'Terminals so the node can join the segment of build 1 without being rewired each time.']
      ],
      steps: [
        ['Implement and check the CRC first', 'Before any frame handling. Check it against the worked example in the specification; if that one value is right, the polynomial, the initial value and the byte order are all right together.'],
        ['Build the frame parser', 'Address, function, data, CRC, with the silent interval as the delimiter. Reject rather than guess: a frame with a bad CRC is discarded silently, as the specification requires, and counted.'],
        ['Implement the four function codes', 'Read coils, read holding registers, write single, write multiple. Then the exception path for each, with the correct code for each kind of refusal.'],
        ['Write the register map down', 'Address, type, unit, scaling, range, writable. Publish it before connecting anything, because a map written afterwards describes the implementation rather than specifying it.'],
        ['Wire the real inputs', 'The current loop, the RTD and the optocoupler input, so the registers carry measurements rather than counters.'],
        ['Serve on the bus of build 1', 'Join the proven segment. A protocol problem on a proven bus is a protocol problem; on an unproven one it is a coin toss.'],
        ['Exercise the exception paths deliberately', 'Request an address outside the map, write an illegal value, write to a read-only register, and read 126 registers. Record the exception code returned in each case against the one the specification requires.'],
        ['Record the node', 'The register map, the wiring and pin tables, the CRC check against the specification example, the exception results, and the frame counts.']
      ],
      tests: [
        ['CRC against the specification worked example', '11 03 00 6B 00 03 gives 76 87, low byte first',
          'The one external fact in the whole build. It is checked in the self-test, in the host test and in this site&rsquo;s CRC calculator, which agree.'],
        ['Read holding registers, normal path', 'A correct response of the requested length, with a valid CRC',
          'The base case. Everything else is a deviation from it.'],
        ['Read beyond the map', 'Exception code 02, illegal data address',
          'Not 03, and not silence. The distinction is what lets a field engineer tell a wrong address from a wrong value by reading the frame.'],
        ['Write an out-of-range value', 'Exception code 03, illegal data value',
          'The server validates against the range in its own map, which is the reason the map has a range column at all.'],
        ['Bad CRC', 'Discarded silently and counted; no response of any kind',
          'A responding server with a bad CRC would turn a corrupted frame into a corrupted action. The silence is the protection.'],
        ['Short inter-frame gap', 'The two frames are treated as one and fail the CRC; both are discarded and counted',
          'This is what the three-and-a-half character interval is for, and producing the fault is the only way to understand why the figure is not arbitrary.'],
        ['Write multiple registers across the map boundary', 'Exception code 02, and no register written at all',
          'Partial writes are the worst outcome: the atomicity requirement is what makes a failed write safe.']
      ],
      safety: [
        'Extra-low voltage throughout: 24 V DC for the inputs and the relay coil, 5 V for the board.',
        'The written coil drives a dry signal contact on the bench. Nothing in this project switches a load, and the lessons state why a Modbus write must never be the only thing standing between a command and a machine.',
        'Modbus RTU has no authentication of any kind. Any station on the segment can write any register of any server, and this build demonstrates that rather than pretending otherwise. It is a bench protocol on a bench bus.',
        'No register in this map commands motion. The one writable coil lights a lamp and closes a signal contact, which is the limit of what a protocol with no authentication should be allowed to do.'
      ],
      limits: [
        'The frame engine was compiled and its self-tests ran. No frame has ever been on a wire.',
        'The RTD and current-loop front ends are designs. No transmitter was ever connected and no conversion was ever checked against a calibrator.',
        'Clause 8.2 asks for a client and server workspace with a frame display and fault injection. This build is a library, a firmware and a service, which is less.'
      ],
      calc: ['icaa-crc16', 'icaa-modbus-reg', 'icaa-modbus-poll', 'icaa-uartframe', 'icaa-loop420', 'icaa-rtd'],
      ref: ['galloway2013', 'huitsing2008', 'fovino2009', 'shahzad2015', 'decotignie2005'],
      lessons: ['modbus-architecture', 'addressing-and-data-model', 'function-codes-and-crc', 'register-mapping-and-order', 'timeouts-troubleshooting-code'],
      srs: ['FR-069', 'FR-073', 'FR-074', 'FR-075', 'FR-076', 'FR-077', 'FR-079', 'TR-011']
    });

  /* ------------------------------------------------------------------ P3 */
  P('ICA-P3', 'lora-link-node', 'LoRa Link Budget and Airtime Node', 'bi-broadcast',
    'The arithmetic that decides whether a radio link exists', 'Radio', 'Intermediate', '3 weeks',
    'An SX1276 node whose point is the arithmetic rather than the radio: the symbol time from the ' +
    'spreading factor and the bandwidth, the payload symbol count from the expression in the data ' +
    'sheet, the time on air that follows, the duty cycle that the airtime and the regulation ' +
    'together allow, and the link budget from the transmit power, the losses and the sensitivity. ' +
    'Every one of those is computed and checked against Semtech&rsquo;s published figures, because a link ' +
    'budget that is not checked against a published number is an opinion with units.',
    {
      ch: [
        ['radio', 'lora', 'SX1276 module on SPI, with the reset and DIO0 lines to general-purpose pins',
          'DIO0 carries transmit-done and receive-done, which is how the firmware measures its own airtime rather than estimating it.'],
        ['vbat', 'vdiv', 'Battery or supply rail through a 100 kOhm over 10 kOhm divider',
          'A radio that transmits at high spreading factor draws a long current pulse, and the resulting rail sag is the commonest cause of a node that works on the bench and not in the field.'],
        ['tamb', 'rhT', 'Ambient temperature and humidity on I2C',
          'A real payload to carry, and the temperature coefficient of the crystal matters at the narrow bandwidths this radio uses.'],
        ['soil', 'adcgen', 'Capacitive soil moisture probe into the converter, with its own divider',
          'The agricultural payload the field lessons use. It is also an honest example of a sensor whose calibration is specific to a soil and cannot be taken from a data sheet.']
      ],
      out: [
        ['led', 'led', 'Transmit indicator, lit for the duration of the transmission',
          'An indicator whose on-time is the airtime. On a bench with a stopwatch it is the cheapest airtime measurement available, and it agrees with the calculation to within the eye.']
      ],
      design: [
        ['Spreading factor', 'SF10 as the working point, SF7 to SF12 selectable',
          'SF10 because it is the point where the range is useful and the airtime, 288.8 ms for a 12-byte payload, still allows about 124 messages an hour at a 1 per cent duty cycle. The lessons compute all six.'],
        ['Bandwidth and coding rate', '125 kHz and 4/5',
          'The regional default for this band. Both appear in the airtime expression, so changing either changes every number downstream, which is why they are stated with the spreading factor rather than assumed.'],
        ['Payload', '12 bytes, binary, packed: temperature, humidity, soil moisture, battery, a counter and flags',
          'Binary rather than JSON. The same information as JSON in roughly a third of the airtime, and at SF10 the airtime is the budget.'],
        ['Duty cycle', 'One message every ten minutes at the working point: six an hour against about 124 allowed',
          'Computed rather than chosen, and with margin so that a retry does not breach the limit. A design sized to the limit has no room for the retry that the first lost message demands.'],
        ['Link budget', 'Transmit power, cable and connector losses, antenna gains, path loss and the stated receiver sensitivity, with the margin stated explicitly',
          'The sensitivity figure comes from the data sheet for the exact spreading factor and bandwidth in use. Quoting a sensitivity without those two numbers is quoting nothing.'],
        ['Antenna', 'Quarter-wave whip with a ground plane, on the bench into an attenuator',
          'A quarter-wave whip needs a ground plane to be a quarter-wave anything, and this is the single commonest reason a field node has far less range than its budget promised.'],
        ['Bench operation', 'Lowest power the module allows, into an attenuator and a dummy load, never into the air',
          'A bench is not a licensed transmitting site. The attenuator is not a nicety.'],
        ['Low data rate optimisation', 'Enabled automatically when the symbol time exceeds 16 ms',
          'Which happens at SF11 and SF12 on 125 kHz. It changes the payload symbol count, so an airtime calculation that ignores it is wrong by a visible margin exactly where the airtime matters most.']
      ],
      mats: [
        ['LoRa module', 'SX1276 module, 868 MHz, with a U.FL or SMA connector', '2',
          'Two, because a radio link needs two ends. The connector matters: a module with a soldered wire antenna cannot be attenuated for bench work.'],
        ['Antennas', 'Quarter-wave 868 MHz whip with a ground plane', '2',
          'With the ground plane specified, because without it the antenna is not the one in the budget.'],
        ['Attenuators', '30 dB and 20 dB SMA attenuators, rated for the module output', '2',
          'So the bench link can be made to fail at a known attenuation, which is how a link budget gets checked rather than believed.'],
        ['Microcontroller board', 'ATmega328P board, 16 MHz, with SPI available', '2',
          'One per end. The radio is on SPI, which on this part is fixed to specific pins and therefore constrains everything else on the board.'],
        ['Temperature and humidity sensor', 'Digital sensor on I2C', '2',
          'The payload, and the crystal temperature story.'],
        ['Soil moisture probe', 'Capacitive probe with an analogue output', '1',
          'Capacitive rather than resistive: a resistive probe electrolyses and reads its own corrosion within weeks.'],
        ['Divider resistors', '100 kOhm and 10 kOhm, 1 per cent, with 100 nF', '2 sets',
          'Battery monitoring at both ends.'],
        ['Reservoir capacitor', '470 microfarad low-ESR electrolytic across the module supply', '2',
          'A transmission at SF12 is more than a second of continuous current draw. Without the reservoir the rail sags and the node resets mid-transmission, which presents as a radio fault.']
      ],
      steps: [
        ['Compute the airtime before building anything', 'For the payload and the settings intended, at every spreading factor. If the duty cycle does not permit the reporting interval, the design changes now rather than after the node is in a field.'],
        ['Check the airtime implementation against the published figure', 'Semtech&rsquo;s worked example for a 51-byte payload at SF12 is reproduced to within rounding before any other value is trusted.'],
        ['Bring up the radio on the bench', 'SPI, reset, DIO0, with the reservoir capacitor fitted. Confirm transmit-done arrives when the calculated airtime says it should.'],
        ['Measure the airtime against the calculation', 'From the DIO0 edges. Agreement here validates the whole arithmetic chain, and disagreement usually means the low data rate optimisation or the implicit header.'],
        ['Pack the payload', 'Twelve bytes, binary, with the scaling for each field written in the map. Then unpack it at the far end and compare field by field.'],
        ['Make the link fail deliberately', 'Add attenuation until packets are lost, and compare the attenuation at which it fails against the computed margin. This is the only honest check of a link budget available on a bench.'],
        ['Record the node', 'The settings, the payload map, the computed and measured airtimes, the attenuation at failure, the computed margin and the discrepancy between them.']
      ],
      tests: [
        ['Airtime against the published worked example', '51 bytes at SF12, 125 kHz, CR 4/5 gives about 2466 ms',
          'The external check. This site airtime calculator reproduces it, and the core and the service are checked against the same value.'],
        ['Airtime at the working point', '12 bytes at SF10 gives 288.8 ms; at SF9, 144.4 ms; at SF12, 1155.1 ms',
          'Computed with this site&rsquo;s airtime calculator. The ratio across the range is about 28 to 1, which is the fact that makes the spreading factor a design decision rather than a setting.'],
        ['Duty cycle budget', 'At 1 per cent, 288.8 ms allows about 124 messages an hour with 28.6 s of off-time after each',
          'The off-time is the part that surprises people: a node cannot retry immediately, so the retry strategy is part of the radio design rather than of the application.'],
        ['Low data rate optimisation threshold', 'Enabled at SF11 and SF12 on 125 kHz, where the symbol time exceeds 16 ms',
          'Checked explicitly, because an airtime calculation that misses it is wrong by a large margin exactly at the settings where airtime is scarcest.'],
        ['Link budget against measured failure', 'The attenuation at which packets are lost, compared against the computed margin, with the discrepancy recorded rather than explained away',
          'A discrepancy of several decibels is normal and informative. One of thirty means the budget used the wrong sensitivity figure.'],
        ['Payload round trip', 'Every field unpacks to the value that was packed, including the negative temperature case',
          'The negative case is the one that fails: a signed value packed as unsigned is a fault that only appears in the first frost.']
      ],
      safety: [
        'Bench operation only, at the lowest power the module allows, into attenuators and a dummy load. A radio transmitting into the air is a licensing question and this bench does not answer it.',
        'Extra-low voltage throughout: 5 V boards and a battery or 24 V supply through a regulator.',
        'The duty cycle limit is a legal limit on the band, not a performance setting. The node enforces it in software and the lessons state that the enforcement is the stack working correctly rather than a limitation.',
        'Nothing in this project controls anything. A radio link with second-scale latency and a legally mandated off-time cannot carry a control loop, and the lessons say so with the numbers.'
      ],
      limits: [
        'No radio has transmitted. The measured airtimes and attenuation figures in the tests above are the values the design is required to produce, not observations.',
        'The firmware compiles for the ATmega328P and has never been flashed.',
        'Clause 8.3 asks for a simulator with packet loss, interference and antenna scenarios. This build computes the arithmetic those scenarios would need and simulates none of them.'
      ],
      calc: ['icaa-lora-airtime', 'icaa-lora-link', 'icaa-lora-duty', 'icaa-divider'],
      ref: ['bor2016', 'augustin2016', 'adelantado2017', 'petajajarvi2015', 'friis1946'],
      lessons: ['rf-and-chirp', 'sf-bandwidth-power-antenna', 'link-budget-rssi-snr', 'chips-boards-and-packets'],
      srs: ['FR-085', 'FR-086', 'FR-091', 'FR-092', 'SAF-014', 'TR-011']
    });
  /* ------------------------------------------------------------------ P4 */
  P('ICA-P4', 'lorawan-uplink-scheduler', 'LoRaWAN Class A Uplink Scheduler', 'bi-clock-history',
    'Deciding when a node is allowed to speak, and proving it over a day', 'Radio', 'Advanced', '3 weeks',
    'The part of LoRaWAN that is arithmetic rather than radio: a Class A node that schedules its own ' +
    'uplinks against a per-sub-band duty cycle, keeps its frame counters, holds an adaptive data-rate ' +
    'table, opens its two receive windows at the specified times and refuses to transmit when the ' +
    'band owes it off-time. It replays a day of traffic into a database so the schedule can be ' +
    'inspected rather than asserted. There is no gateway and no network server here: those are ' +
    'infrastructure, and this academy has neither.',
    {
      ch: [
        ['radio', 'lora', 'SX1276 module on SPI with reset and DIO0, DIO1 for the receive timeout',
          'DIO1 is the receive-window timeout, which is how the node learns that a downlink did not arrive without waiting indefinitely.'],
        ['tamb', 'rhT', 'Ambient temperature and humidity on I2C',
          'The payload. An environmental monitor is the application the document names, and it is also one whose reporting interval is genuinely negotiable, which is what makes the scheduling interesting.'],
        ['press', 'env', 'Barometric pressure from a combined sensor',
          'Pressure changes slowly and compresses extremely well, which makes it the ideal demonstration of why a deadband belongs in the node rather than in the historian.'],
        ['vbat', 'vdiv', 'Supply rail through a 100 kOhm over 10 kOhm divider',
          'Battery state is the one field diagnostic that cannot be inferred from anything else, and it is the first field to go into a payload and the last to be remembered.']
      ],
      out: [
        ['led', 'led', 'Transmit and receive-window indicator',
          'Three distinguishable patterns: uplink, first receive window, second receive window. Watching them is how the Class A timing stops being a diagram.']
      ],
      design: [
        ['Class', 'Class A only',
          'A Class A node transmits when it chooses and listens only afterwards, which is why it is the only class that can run for years on a battery. Class B and C are taught and are not built here, because both need infrastructure this bench does not have.'],
        ['Receive windows', 'The first window one second after the end of the uplink, the second one second later, both on the specified data rate',
          'The timing is fixed by the specification and is the reason a downlink can only follow an uplink. A node that misses its window has not lost the message; it has refused to hear it.'],
        ['Duty cycle accounting', 'Per sub-band, in the node, with the off-time owed tracked as a running figure',
          'Per sub-band rather than per device, because that is how the regulation works. A node that has used its allowance in one sub-band may still be allowed to speak in another, and a scheduler that does not model that is either illegal or needlessly slow.'],
        ['Frame counters', 'Separate uplink and downlink counters, persisted across a restart',
          'The counters are what makes a replay attack detectable and what makes a restart visible. A node that resets its counter on every power cycle will be rejected by a network server, which is the correct behaviour on both sides.'],
        ['Adaptive data rate', 'A table from data rate to spreading factor and maximum payload, with the airtime for each',
          'The table is the useful part. It shows that the maximum payload falls as the spreading factor rises, which is why a payload sized at the best data rate fails to send at the worst one.'],
        ['Payload sizing', '12 bytes, so that it fits at every data rate in the table including the smallest',
          'The design rule that prevents the field failure where a node moved to a higher spreading factor and silently stopped reporting because its payload no longer fits.'],
        ['Confirmed uplinks', 'Unconfirmed by default; confirmation reserved for messages that genuinely need it',
          'The published energy models show confirmed traffic dominating the energy budget, because each confirmation costs a receive window and a possible retry. Confirming everything is the commonest way to turn a five-year battery into a five-month one.'],
        ['Keys', 'The key material is named and its handling is described; no key is generated, stored or used here',
          'Two layers of encryption are specified, with separate network and application keys. This build schedules; it does not join, derive or encrypt, and the specification page says which clause that leaves unmet.']
      ],
      mats: [
        ['LoRa module', 'SX1276 module, 868 MHz, with an SMA connector', '1',
          'One node. The other end of a LoRaWAN link is a gateway, which is bought rather than built and which this bench does not have.'],
        ['Antenna and attenuator', 'Quarter-wave 868 MHz whip plus a 30 dB attenuator', '1 each',
          'Bench work only, as in build 3.'],
        ['Microcontroller board', 'ATmega328P board, 16 MHz, with SPI', '1',
          'The scheduler fits, which is worth noticing: the arithmetic of a duty cycle is a few hundred bytes of code and a few timers.'],
        ['Non-volatile store', 'I2C EEPROM, 32 kbit, for the frame counters and the off-time ledger', '1',
          'The counters must survive a restart. Keeping them in flash wears it out; keeping them in RAM makes every power cycle a protocol violation.'],
        ['Combined environment sensor', 'Temperature, humidity and pressure on I2C', '1',
          'The payload, and three quantities whose rates of change differ by orders of magnitude, which is what makes the deadband exercise real.'],
        ['Host', 'The bench host running Python 3.7 and SQLite', '1',
          'For the replay. A day of scheduled traffic in a database is the only way to inspect a schedule that would otherwise take a day to observe.'],
        ['Divider resistors', '100 kOhm and 10 kOhm, 1 per cent, with 100 nF', '1 set',
          'Battery monitoring.']
      ],
      steps: [
        ['Build the duty-cycle ledger first', 'Per sub-band, with the off-time owed as a running figure. Everything else in the scheduler is a consumer of this one structure.'],
        ['Add the data-rate table', 'Spreading factor, bandwidth, maximum payload and computed airtime for each data rate in the regional plan being used.'],
        ['Size the payload against the smallest maximum', 'Twelve bytes fits at every data rate. Confirm it rather than assuming it, because this is the check that prevents a silent stop after an adaptive data-rate change.'],
        ['Implement the receive windows', 'Opened at the specified delays after the uplink ends, closed on timeout from the radio. Watch the indicator patterns until the sequence is obvious.'],
        ['Persist the counters', 'To the EEPROM, written only on change, with a wear budget stated. Then power-cycle the node and confirm the counters continue rather than restart.'],
        ['Replay a day', 'Twenty-four hours of scheduled traffic into SQLite, with every transmission, every refusal and the reason for each. The refusals are the interesting rows.'],
        ['Interrogate the replay', 'Count the messages actually sent against the messages requested, total the airtime per sub-band, and confirm no hour breached the limit. This is the test that a schedule is correct.'],
        ['Record the node', 'The data-rate table, the payload map, the replay counts, the per-sub-band airtime totals and the number of refusals with their reasons.']
      ],
      tests: [
        ['Duty cycle never breached', 'Over a replayed day, the airtime in each sub-band stays within its permitted fraction of every hour',
          'The central claim of the build, and the one the replay exists to check. A scheduler that is right on average and wrong in one hour is wrong.'],
        ['Off-time enforced after each transmission', 'A transmission request inside the owed off-time is refused and recorded, not queued silently',
          'Refusing visibly is the design decision. A silent queue turns a regulatory limit into unexplained latency.'],
        ['Payload fits at every data rate', 'Twelve bytes is within the maximum payload for every row of the table',
          'Checked against the table in the self-test, because this is the failure that appears only after an adaptive data-rate change in the field.'],
        ['Frame counters survive a restart', 'After a power cycle the uplink counter continues from the stored value',
          'Checked by the service self-test against the persisted store. A restart that resets the counter is a restart that a network server will reject.'],
        ['Receive windows at the specified delays', 'First window one second after the uplink ends, second one second after that',
          'The timing that makes Class A work. Checked in the host test against the specified delays, and visible on the indicator.'],
        ['Replay reproducibility', 'The same input schedule replayed twice produces identical rows',
          'FR-132 asks for reproducible scenarios. A schedule with any dependence on wall-clock time is not reproducible, and the test is what finds that.']
      ],
      safety: [
        'Bench operation into an attenuator only, at the lowest power the module allows.',
        'The duty cycle is a legal limit on the band. The scheduler enforces it and the lessons state that the enforcement is correct behaviour rather than an obstacle, which is SAF-014 in practice.',
        'Extra-low voltage throughout.',
        'Nothing in this project controls anything, and a Class A node cannot be commanded: a downlink can only follow an uplink the node chose to send. That property is a limitation for control and a protection for a battery.'
      ],
      limits: [
        'No join was performed, no key was derived and nothing was encrypted. This is a scheduler, not a LoRaWAN stack.',
        'There is no gateway and no network server, so no uplink has ever been received by anything.',
        'Clause 9 asks for end-device, gateway and network-server simulation with OTAA and ABP. This build covers the scheduling and the counters, and the specification page says what that leaves out.'
      ],
      calc: ['icaa-lora-airtime', 'icaa-lora-duty', 'icaa-lora-link'],
      ref: ['adelantado2017', 'casals2017', 'augustin2016', 'eldefrawy2019', 'magrin2017'],
      lessons: ['lora-versus-lorawan', 'joining-keys-identifiers', 'classes-and-uplink', 'downlink-adr-payload', 'deployment-and-troubleshooting'],
      srs: ['FR-093', 'FR-098', 'FR-099', 'FR-100', 'FR-132', 'SAF-014', 'TR-011']
    });

  /* ------------------------------------------------------------------ P5 */
  P('ICA-P5', 'plc-scan-engine', 'Scan-Cycle Engine with Timers, Counters and Interlocks', 'bi-cpu-fill',
    'Why a controller reads its inputs once and what follows from that', 'Control', 'Intermediate', '3 weeks',
    'A program that behaves the way a PLC behaves: inputs frozen into an image at the start of the ' +
    'scan, rungs evaluated in order against that frozen copy, outputs written at the end, and the ' +
    'whole thing repeated. On top of it the constructs that make up most industrial logic: TON and ' +
    'TOF timers, up and down counters, interlocks and a sequence state machine. A determinism test ' +
    'replays the same input trace twice and compares the output traces, because a controller whose ' +
    'behaviour depends on anything but its inputs is not a controller. It is not a PLC and is not ' +
    'offered as one.',
    {
      ch: [
        ['din1', 'din', 'Start pushbutton, 24 V through an optocoupler',
          'Momentary, and therefore the thing that the scan cycle can miss. A press shorter than one scan is a press that did not happen, which is the first lesson this engine exists to make concrete.'],
        ['din2', 'din', 'Stop pushbutton, normally closed, 24 V through an optocoupler',
          'Normally closed, so a broken wire stops the machine. The single most important wiring decision in industrial control, and the one that is reversed most often by people reasoning from the software.'],
        ['din3', 'din', 'Guard or interlock position switch, 24 V through an optocoupler',
          'Positively opened, in the real version. On this bench it is a switch, and the lesson states the difference rather than pretending there is none.'],
        ['din4', 'din', 'Proximity sensor marking a position in the sequence, 24 V PNP through an optocoupler',
          'The sequence needs a real event to advance on. A state machine that advances on a timer alone is a timed machine, not a sequenced one.'],
        ['enc', 'enc', 'Quadrature encoder on the two external interrupt pins',
          'Counting in a scan cycle is the lesson here: a counter in the program misses edges between scans, which is why fast counting belongs to hardware and the engine demonstrates both.'],
        ['level', 'loop420', '4 to 20 mA level transmitter through a 165 Ohm sense resistor',
          'An analogue process value for the tank sequence, with the under-range and over-range detection that makes a broken transmitter visible rather than plausible.']
      ],
      out: [
        ['pump', 'relay', 'Dry contact representing the pump contactor coil circuit',
          'Representing it. The coil itself, its contactor and its supply are a licensed electrician&rsquo;s work and are designed nowhere here.'],
        ['valve', 'relay', 'Dry contact representing a solenoid valve circuit',
          'The second output, so the interlock between two outputs can be demonstrated rather than described.'],
        ['lamp', 'led', 'Sequence state indicator',
          'One pattern per state. A state machine whose state cannot be seen is a state machine that gets debugged by guessing.']
      ],
      design: [
        ['Scan structure', 'Read all inputs into an image, evaluate rungs in order against the image, write all outputs, repeat',
          'The structure is the whole subject. Everything about a PLC that surprises a programmer coming from ordinary software follows from the inputs being frozen and the outputs being deferred.'],
        ['Scan time', '4000 instructions at 0.08 microseconds, 1.2 ms of image update and 0.5 ms of housekeeping: 2.02 ms',
          'Computed with this site&rsquo;s scan-time calculator. The worst-case response to an input change is 15.04 ms once the 3 ms input filter and an 8 ms output device are included, which is the number that matters and is seven times the scan time.'],
        ['Shortest pulse seen', 'One scan plus the filter: 4.04 ms at the figures above',
          'Any input pulse shorter than this may be missed entirely. This is why a momentary pushbutton is latched in hardware or caught by an interrupt rather than polled, and the engine demonstrates the miss.'],
        ['Timers', 'TON and TOF, with the accumulated value updated once per scan from the scan time',
          'Updating from the scan time rather than from a wall clock is what makes the behaviour reproducible, and it is also what makes a timer in a long scan inaccurate in a way worth seeing.'],
        ['Counters', 'Up and down counters with an explicit reset, counting rung transitions rather than levels',
          'Transitions, because a counter that counts levels counts once per scan for as long as the condition holds, which is the classic first counter bug.'],
        ['Interlocks', 'Enforced in the engine, evaluated before the outputs are written, and never in the display',
          'The rule from the SCADA school: the controller is the authority. An interlock that lives in the screen is an interlock that is absent whenever the screen is.'],
        ['Sequence', 'An explicit state machine with a state variable, entry conditions and a timeout on every state',
          'A timeout on every state is the difference between a sequence that stops and reports and one that waits forever for an event that is not coming.'],
        ['Determinism', 'The same input trace replayed twice produces identical output traces, checked automatically',
          'The property that makes a controller a controller. The test is cheap and catches every accidental dependence on wall-clock time, on uninitialised memory and on evaluation order.']
      ],
      mats: [
        ['Microcontroller board', 'ATmega328P board, 16 MHz', '1',
          'The engine fits with room to spare, which makes the point that a scan cycle is a structure rather than a product.'],
        ['Optocoupler inputs', 'Optocoupler with a 4.7 kOhm series resistor and reverse protection, 24 V', '4',
          'Four inputs: start, stop, guard, position. The optocoupler is the isolation between a 24 V field and a 5 V board.'],
        ['Quadrature encoder', 'Incremental encoder, 600 pulses per revolution, 5 V push-pull output', '1',
          'On the two external interrupt pins, because they are the only two the part has, which is a hardware constraint that shapes the design rather than a preference.'],
        ['Current loop front end', '165 Ohm 0.1 per cent sense resistor with filter and clamp', '1',
          'The analogue level input, with under-range detection.'],
        ['Signal relays', 'Dry-contact relay, 24 V coil, with flyback diode', '2',
          'Representing the pump and valve circuits. Dry contacts on a bench, not loads.'],
        ['Pushbuttons', 'Momentary start, normally closed stop, panel mount', '2',
          'The normally closed stop is a specification, not a preference.'],
        ['Position switch', 'Inductive proximity sensor, 24 V PNP', '1',
          'The sequence event.'],
        ['DIN-rail enclosure', 'Enclosure with DIN rail, terminals and a clear lid', '1',
          'So the indicator can be seen, which is how the state machine is followed.']
      ],
      steps: [
        ['Build the scan loop before any logic', 'Image in, rungs, image out, repeat, with the scan time measured and published. Logic written before the loop exists will assume it can read an input when it likes.'],
        ['Add the rung evaluator', 'In order, against the frozen image. Then demonstrate the order dependence deliberately by writing two rungs that disagree and observing which wins.'],
        ['Implement the timers', 'TON and TOF, accumulating from the scan time. Compare a 5 s timer against a stopwatch and record the error, which is a function of the scan time and is worth seeing.'],
        ['Implement the counters', 'Counting transitions. Then write the level-counting version deliberately and watch it count thousands, which is the fastest way to learn the distinction.'],
        ['Add the interlocks', 'Evaluated before the outputs are written. Then try to defeat one from outside the engine and confirm it cannot be done.'],
        ['Write the sequence', 'An explicit state machine with a timeout on every state. Then hold the position sensor off and confirm the sequence times out and reports rather than waiting.'],
        ['Run the determinism test', 'The same input trace twice, output traces compared byte for byte. Any difference is a dependency that should not exist, and finding one here is the point.'],
        ['Record the engine', 'The scan time, the worst-case response, the shortest pulse seen, the rung list, the state table, the timer accuracy and the determinism result.']
      ],
      tests: [
        ['Scan time and worst-case response', '2.02 ms scan; 15.04 ms worst-case response to an input change at the stated filter and output delay',
          'Computed with this site&rsquo;s scan-time calculator from the stated assumptions. The gap between the two is the number that gets forgotten, and it is seven times the scan time.'],
        ['Shortest pulse certain to be seen', '4.04 ms at the stated figures',
          'Demonstrated by generating a shorter pulse and confirming it is missed. A fault that is reproduced on purpose is a fault that is recognised in the field.'],
        ['Rung order dependence', 'Two contradicting rungs: the later one determines the output, every time',
          'The behaviour is not a bug and is not arbitrary; it follows from the outputs being written at the end of the scan. Demonstrating it is more convincing than stating it.'],
        ['Timer accuracy against scan time', 'A 5 s TON completes within one scan time of 5 s',
          'And the error grows with the scan time, which is why a long scan and a short timer do not mix.'],
        ['Counter counts transitions, not levels', 'One count per rung transition regardless of how many scans the condition holds',
          'The level-counting version is written once deliberately so the difference is visible.'],
        ['Interlock cannot be defeated from outside', 'An output command that violates an interlock is refused and recorded',
          'The authority rule. The engine refuses; it does not warn.'],
        ['State timeout', 'A state whose event never arrives times out, reports and enters the defined state rather than waiting',
          'The difference between a sequence that fails safely and one that hangs.'],
        ['Determinism', 'The same input trace replayed twice gives identical output traces',
          'Checked automatically in the self-test and in the host test. This is the property the whole build exists to demonstrate.']
      ],
      safety: [
        'Extra-low voltage throughout: 24 V field inputs and relay coils, 5 V board.',
        'The relay contacts are dry signal contacts representing a pump and a valve circuit. No contactor coil, motor or mains circuit is switched here, and the real versions of both are a licensed electrician&rsquo;s work.',
        'This engine is not a PLC and not a safety controller. SAF-008 of the specification requires the distinction between ordinary and safety-rated control to be made, and every page of this build makes it: nothing here is certified, redundant, monitored or validated.',
        'The normally closed stop input is the one wiring decision in this project that is a safety decision. A broken wire must stop the machine, and the engine treats a lost stop input as a stop.',
        'No simulator run in this project energises anything, which is FR-129 and SAF-009 applied to a bench.'
      ],
      limits: [
        'There is no PLC. This is a program that behaves like one, written to be inspected, and the scan times are computed for the stated assumptions rather than measured on a controller.',
        'The firmware compiles for the ATmega328P and has never been flashed to a board, so no input has ever been read and no relay has ever operated.',
        'Clause 10 asks for a ladder editor and a graphical rung display. This build has a rung list in text and no editor at all.'
      ],
      calc: ['icaa-plc-scan', 'icaa-plc-timer', 'icaa-encoder', 'icaa-loop420'],
      ref: ['frey2000', 'ljungkrantz2008', 'formalverification2013', 'vyatkin2013', 'thramboulidis2013'],
      lessons: ['memory-scan-addressing', 'timers-counters-interlocks', 'structure-state-machines-debugging', 'tasks-interrupts-counters'],
      srs: ['FR-105', 'FR-106', 'FR-109', 'FR-113', 'FR-114', 'FR-115', 'SAF-008', 'SAF-009', 'TR-011']
    });

  /* ------------------------------------------------------------------ P6 */
  P('ICA-P6', 'pid-safe-state', 'PID Loop with a Defined Safe State on Loss of Communication', 'bi-shield-check',
    'What a controller does when it stops being told anything', 'Control', 'Advanced', '3 weeks',
    'A PID loop on a real process variable, with anti-windup, a bumpless transfer between manual and ' +
    'automatic, output limits and a derivative that acts on the measurement rather than on the error. ' +
    'Its purpose, though, is the requirement most control projects leave implicit: SAF-012 asks that ' +
    'loss of communication produce a defined safe response, and this build defines it, implements it ' +
    'and proves it. The self-test cuts the measurement, cuts the set point source and cuts the host ' +
    'link in turn, and asserts that the outputs drop and the alarm is raised in each case.',
    {
      ch: [
        ['pv', 'loop420', 'Process variable from a 4 to 20 mA transmitter through a 165 Ohm sense resistor',
          'With under-range and over-range detection, because a transmitter reading 3.2 mA is a broken transmitter and not a low value, and a loop that treats it as a measurement will drive the output to a limit.'],
        ['pvrtd', 'rtd', 'Second process variable from a three-wire Pt100',
          'A second input with a different failure signature: an open RTD reads high, a shorted one reads low, and both are detectable because the conversion has a defined valid range.'],
        ['sp', 'rs485', 'Set point received over Modbus RTU from the host or from build 2',
          'The set point arrives over a protocol, which is what makes loss of communication a real event rather than an abstraction.'],
        ['din1', 'din', 'Manual and automatic mode selector, 24 V through an optocoupler',
          'A hardware selector, so the bumpless transfer can be exercised by a person rather than by a command over the link being tested.'],
        ['vrail', 'vdiv', '24 V rail through a 100 kOhm over 10 kOhm divider',
          'A sagging rail during a transmission burst looks exactly like a measurement disturbance, and distinguishing them is a diagnostic the loop can make for itself.']
      ],
      out: [
        ['ctrl', 'pwm', 'Control output as a filtered PWM on a hardware timer pin, 0 to 100 per cent',
          'A real continuous output, so the limits, the rate limit and the drop to the safe state can be observed rather than inferred from a variable.'],
        ['enable', 'relay', 'Dry contact representing the final element enable circuit',
          'The safe state is both outputs: the control signal goes to its defined value and the enable contact opens. Either alone is a partial safe state, which is the failure this build exists to avoid.'],
        ['led', 'led', 'Loop state indicator: automatic, manual, safe state',
          'Three states, distinguishable at a glance. A loop in its safe state must be visibly in its safe state.']
      ],
      design: [
        ['Algorithm', 'Parallel PID with the derivative acting on the measurement, not on the error',
          'Derivative on measurement removes the kick when the set point steps, which is the single change that makes a derivative term usable at all on a real process.'],
        ['Anti-windup', 'Integral accumulation halted whenever the output is at a limit and the error would drive it further',
          'Without it, a loop that saturates for a minute carries the accumulated integral for a minute after the condition clears, and the overshoot is blamed on the tuning.'],
        ['Bumpless transfer', 'On entering automatic, the integral term is initialised so the computed output equals the current manual output',
          'A transfer that is not bumpless is a step disturbance applied deliberately at the moment an operator hands over, which is exactly when nobody wants one.'],
        ['Output limits and rate limit', 'Absolute limits, plus a maximum rate of change per second',
          'The rate limit is what prevents a step from the algorithm reaching a final element that cannot take one, and it must be in the controller rather than in the drive.'],
        ['Tuning', 'Started from a documented method, with the resulting parameters and the method named',
          'The published tuning rules are starting points with stated assumptions about the process model. A set of parameters with no method and no model behind it cannot be reasoned about when the process changes.'],
        ['Safe state definition', 'Control output to 0 per cent, enable contact open, alarm raised and latched, manual reset required',
          'Defined once, in writing, before it is implemented. SAF-012 asks for a defined safe response, and a response that is not written down is not defined.'],
        ['Loss detection', 'Three independent watchdogs: measurement validity, set-point staleness and host link timeout',
          'Three, because the three failures are different: a broken transmitter, a stale set point from a stopped master, and a dead host. Treating them as one event loses the diagnosis.'],
        ['Thresholds', 'Measurement invalid immediately on an out-of-range reading; set point stale after 3 s; host link lost after 10 s',
          'Each threshold is a judgement with a reason: an out-of-range current is unambiguous, a 3 s set-point gap is three missed polls at the designed poll rate, and 10 s on the host link allows a restart without a trip.'],
        ['Recovery', 'No automatic restart. The alarm latches and an operator reset is required, with the loop re-entering manual at 0 per cent',
          'A loop that resumes automatically after a communication fault resumes with an unknown process state. Re-entering in manual at zero puts the decision back where it belongs.']
      ],
      mats: [
        ['Microcontroller board', 'ATmega328P board, 16 MHz, with a hardware timer available for PWM', '1',
          'The PWM must come from a hardware timer. A software PWM in a loop with a watchdog is a jittering output whose jitter is read as a process disturbance.'],
        ['Current loop front end', '165 Ohm 0.1 per cent sense resistor with 100 nF filter and clamp diodes', '1',
          'The process variable, with the range that makes a broken transmitter detectable.'],
        ['RTD front end', 'Three-wire Pt100 front end with a matched current source and instrumentation amplifier', '1',
          'The second process variable, with its own characteristic failure signatures.'],
        ['Isolated transceiver', 'Isolated RS-485 transceiver module', '1',
          'The set point arrives over the bus of build 1 and the protocol of build 2.'],
        ['Output filter', 'Second-order RC filter on the PWM output, with an op-amp buffer', '1',
          'A PWM is not an analogue output until it has been filtered, and an unbuffered filter is loaded by whatever it drives.'],
        ['Signal relay', 'Dry-contact relay, 24 V coil, with flyback diode', '1',
          'The enable contact. Dry, on a bench.'],
        ['Mode selector', 'Two-position panel switch, 24 V through an optocoupler', '1',
          'Hardware, deliberately: the mode selection must not depend on the link whose loss is being tested.'],
        ['Divider resistors', '100 kOhm and 10 kOhm, 1 per cent, with 100 nF', '1 set',
          'Rail monitoring.']
      ],
      steps: [
        ['Write the safe state down before any code', 'Outputs, alarm, latch, reset path and the state the loop re-enters. SAF-012 asks for a defined response; this step is the definition.'],
        ['Implement the loop with limits first', 'Output limits and rate limit before any tuning, so that a wrong parameter cannot produce an output that a final element could not survive.'],
        ['Add anti-windup and check it', 'Saturate the output for a minute, clear the condition, and confirm the output comes off the limit immediately rather than after the accumulated integral unwinds.'],
        ['Add the bumpless transfer and check it', 'Switch from manual to automatic at three different manual outputs and confirm no step appears in any of them.'],
        ['Implement the three watchdogs separately', 'Measurement validity, set-point staleness, host link. Separately, so the alarm says which one acted.'],
        ['Cut each source in turn', 'Open the transmitter loop, stop the Modbus master, stop the host. Record the time to the safe state and the alarm text for each, and confirm the outputs dropped.'],
        ['Confirm there is no automatic restart', 'Restore each source and confirm the loop stays in its safe state until a deliberate reset, then re-enters manual at zero.'],
        ['Record the loop', 'The safe-state definition, the three thresholds with their reasons, the measured time to safe state for each fault, the tuning method and parameters, and the anti-windup and transfer results.']
      ],
      tests: [
        ['Measurement out of range', 'Output to 0 per cent, enable contact open, alarm identifying the measurement, within one control period',
          'Checked by the service self-test, which drives an out-of-range reading in and asserts both outputs. This is the SAF-012 case for a broken transmitter.'],
        ['Set point stale', 'Safe state after 3 s with an alarm identifying the set point source',
          'Three missed polls at the designed rate. The threshold is a judgement and the record states it as one.'],
        ['Host link lost', 'Safe state after 10 s with an alarm identifying the host link',
          'Longer, so that a host restart does not trip a process. The reason for the asymmetry between the three thresholds is written into the record.'],
        ['Outputs actually drop', 'Control output 0 per cent AND enable contact open, asserted together in every safe-state case',
          'Asserted together, because a partial safe state is the failure mode this build exists to prevent. The service self-test checks both in all three cases.'],
        ['No automatic restart', 'After the fault clears, the loop remains in its safe state until a deliberate reset and then re-enters manual at 0 per cent',
          'A loop that restarts itself after a communication fault restarts into an unknown process state.'],
        ['Anti-windup', 'After a minute of saturation, the output leaves the limit within one control period of the error reversing',
          'Checked against the independent reference in the self-test, not by eye on a trend.'],
        ['Bumpless transfer', 'Transfer from manual to automatic produces no step in the output at any manual value tested',
          'Three values tested, because a transfer that is bumpless at 50 per cent and not at 5 per cent has an initialisation bug.'],
        ['Derivative on measurement', 'A set-point step produces no derivative contribution; a measurement step does',
          'The behavioural difference that makes the derivative term usable, checked directly rather than assumed from the structure of the code.']
      ],
      safety: [
        'Extra-low voltage throughout: 24 V inputs and relay coil, 5 V board, filtered PWM into a buffer and nothing else.',
        'This loop is not a safety function and the enable contact is not a safety contact. SAF-008 requires the distinction and this build makes it: the safe state here is a well-engineered ordinary control behaviour, not a validated safety function, and a real protective function would be a separate, certified, monitored device as the safety school describes.',
        'The safe state is defined in writing before it is implemented, which is what SAF-012 asks for. It is also tested by causing each fault rather than by inspection.',
        'No part of this project commands motion. The enable contact is a dry signal contact on a bench, and the final element it represents is designed nowhere here.'
      ],
      limits: [
        'The service self-test runs on the bench host and proves the outputs drop in the logic. No transmitter was ever cut, because no transmitter was ever connected.',
        'The host C++ test asserts the same behaviour and has never been compiled or run: the only compiler on the machine that generated these files is avr-g++, which has no host standard library.',
        'The tuning parameters are a worked starting point from a documented method, not values obtained on a process.'
      ],
      calc: ['icaa-pid', 'icaa-loop420', 'icaa-rtd', 'icaa-plc-scan'],
      ref: ['astrom2004', 'astrom1984', 'ziegler1942', 'tuningrules2006', 'basicspid2006', 'skogestad2003'],
      lessons: ['pid-and-tuning', 'analog-processing', 'electrical-machine-safety-estop', 'risk-assessment-functional-safety'],
      srs: ['FR-107', 'FR-108', 'SAF-008', 'SAF-012', 'NFR-022', 'TR-011']
    });

  /* ------------------------------------------------------------------ P7 */
  P('ICA-P7', 'historian-alarms', 'Historian, Alarm Engine and a Restore That Was Actually Performed', 'bi-database-check',
    'Keeping the data, and proving the backup works', 'Data', 'Advanced', '4 weeks',
    'The supervisory half: a historian that stores tags with a deadband, a schema whose constraints ' +
    'make a duplicate impossible rather than unlikely, an alarm engine with priorities, deadbands and ' +
    'acknowledgement states, and the step that is almost always skipped — a backup taken with the ' +
    'database own backup call, restored into a fresh file, and compared row for row against the ' +
    'original. That comparison is the only evidence a backup works, and the build record carries the ' +
    'output of the run rather than an assurance.',
    {
      ch: [
        ['bus', 'rs485', 'Collector port reading the register servers of builds 2 and 6 over Modbus RTU',
          'The historian collects from the nodes the earlier builds made, which is what makes this a system rather than a seventh unrelated project.'],
        ['host', 'hostlink', 'Serial link from the boards to the host, for the service that stores',
          'The service does the storing. A microcontroller is not a historian and should not pretend to be one.']
      ],
      out: [
        ['led', 'led', 'Collector state indicator: collecting, degraded, stopped',
          'Three states. The degraded state is the one that matters: a collector that is still running but has lost half its devices must not look healthy.']
      ],
      design: [
        ['Schema', 'A tag definition table and a measurement table, with a foreign key between them and a unique key on (tag, timestamp)',
          'The unique key is what makes a replay idempotent and a duplicate impossible rather than unlikely. DBR-001 and DBR-002 of the specification ask for exactly this, and here they do real work.'],
        ['Quality', 'A not-null quality column on every measurement',
          'A reading with no quality is a reading whose provenance is lost. A collector reading a dead device must be able to say so in the row rather than by omitting it.'],
        ['Timestamps', 'From the source, in UTC, stored as an integer, with the collector timestamp kept separately',
          'Both, because the difference between them is the latency of the path and is diagnostic. One of them alone cannot tell a buffered replay from a live reading.'],
        ['Deadband', 'Per tag, with a maximum interval that forces a row even when nothing changed',
          'The maximum interval is what distinguishes a quiet tag from a dead one. A deadband without it makes silence ambiguous.'],
        ['Alarm engine', 'Priorities, per-alarm deadband and on-delay, and explicit acknowledgement states',
          'The deadband and the on-delay are the whole remedy for alarm floods, which are the reason operators stop reading alarms. The priority is meaningless unless the highest level is rare.'],
        ['Alarm states', 'Active unacknowledged, active acknowledged, cleared unacknowledged, cleared acknowledged',
          'Four states, because an alarm that cleared before anybody saw it still happened and still has to be seen. Collapsing them to two loses exactly that case.'],
        ['Backup', 'Taken with the database driver&rsquo;s own online backup call, never a file copy',
          'A file copy of an open database can be captured mid-write. The driver&rsquo;s backup produces a consistent snapshot, and this is the difference between a backup and a file-shaped object.'],
        ['Restore proof', 'Restored into a fresh file, then compared row for row and by aggregate against the original',
          'DBR-010 asks for backup and recovery. The only evidence of recovery is a recovery that was performed, and the build record carries the counts from the run.'],
        ['Retention', 'Raw data for a stated period, then a stated downsampling, with both written in the schema documentation',
          'A retention policy decided in advance is a decision; one decided when the disk fills is an incident.']
      ],
      mats: [
        ['Host', 'Low-power host running Python 3.7 with SQLite from the standard library', '1',
          'SQLite because it is in the standard library, needs no server and has a real online backup call, which is exactly the feature this build is about. A server database is what a real deployment would use and is not needed to teach the principle.'],
        ['USB-to-RS485 adapter', 'Isolated adapter with automatic direction control', '1',
          'The collector port onto the segment of build 1.'],
        ['Storage', 'Solid-state storage with a stated endurance, plus a second device for the backup target', '2',
          'Two devices, because a backup on the same device as the original is a copy, not a backup.'],
        ['Microcontroller board', 'ATmega328P board for the collector state indicator', '1',
          'A small part of this build, and honestly so: the historian is software and the board is an indicator.'],
        ['Uninterruptible supply', 'Small UPS sized for a clean shutdown, not for continued operation', '1',
          'Sized for a shutdown. A database interrupted mid-write is the fault that makes a restore test matter, and the UPS exists to avoid producing it weekly.']
      ],
      steps: [
        ['Write the schema with its constraints first', 'Tag table, measurement table, foreign key, unique key, not-null quality. Constraints written afterwards are constraints that the existing data already violates.'],
        ['Prove the constraints refuse what they should', 'Offer a duplicate, offer a measurement for an undefined tag, offer a row with no quality. All three must be refused by the database, not by the code.'],
        ['Build the collector with a deadband and a maximum interval', 'Per tag. Then stop a device and confirm the rows stop and the quality changes rather than the series simply ending.'],
        ['Build the alarm engine', 'Priorities, deadband, on-delay, four acknowledgement states. Then produce a flood deliberately with a chattering input and confirm the deadband stops it.'],
        ['Replay a day of traffic', 'Into the real database, with the duplicate path exercised, and record the rows stored and the rows refused.'],
        ['Back up with the driver&rsquo;s own call', 'Online, while the database is open, into a separate file on a separate device.'],
        ['Restore into a fresh file and compare', 'Row for row and by aggregate. Record the counts, the comparison result and the date, because a backup with no recorded successful restore has never been shown to work.'],
        ['Record the historian', 'The schema with its constraints, the refusal results, the replay counts, the backup and restore counts, the comparison result and the retention policy.']
      ],
      tests: [
        ['Duplicate refused by the database', 'A second row with the same tag and timestamp is refused by the unique key, and the count of refusals is reported',
          'By the database, not by the code. Correctness that depends on the service never being interrupted is not correctness.'],
        ['Measurement for an undefined tag refused', 'Refused by the foreign key',
          'A value for a tag nobody defined is a value with no unit, no range and no meaning.'],
        ['Row with no quality refused', 'Refused by the not-null constraint',
          'Quality is not optional. A reading without it cannot be distinguished from a reading taken from a dead device.'],
        ['Replay is idempotent', 'Replaying the same buffer twice stores the rows once and refuses the rest, with both counts reported',
          'Which is what makes a gateway able to resend everything after an outage without any cleverness.'],
        ['Deadband with maximum interval', 'A tag that has not moved still produces a row at the maximum interval',
          'So that silence means dead rather than unchanged.'],
        ['Alarm flood suppressed', 'A chattering input at the threshold produces one alarm, not hundreds',
          'The deadband and on-delay together. The flood is produced deliberately to show that they work.'],
        ['Alarm that cleared before acknowledgement is still visible', 'The cleared unacknowledged state exists and is reported',
          'The case that a two-state model loses, and it is the case an investigation most often needs.'],
        ['Backup, restore and row-for-row comparison', 'A database written, backed up with the driver&rsquo;s online backup call, restored into a fresh file, and every row compared: counts equal, contents equal',
          'The run is in the build record with its counts. This is the only acceptance criterion about backup that this site claims, and it is claimed for this build only.']
      ],
      safety: [
        'This build switches nothing and commands nothing. Its only output is an indicator.',
        'The collector reads. It does not write to any register on any device, which is deliberate: a historian with write access is a historian that can be the cause of an incident it is recording.',
        'Extra-low voltage throughout.',
        'The alarm engine raises alarms. It does not act on them, and the lessons state why: an alarm is information for a person, and the protective action belongs to the controller or to a safety device, not to the supervisory layer.'
      ],
      limits: [
        'SQLite, not the platform database of clause 19 with its 47 tables, which does not exist here at all.',
        'No device was ever polled: the replayed traffic is synthetic, generated by the service itself.',
        'The alarm engine has no display beyond a text listing, and clause 11 asks for an HMI and SCADA workspace that this build does not provide.'
      ],
      calc: ['icaa-modbus-poll', 'icaa-modbus-reg'],
      ref: ['galloway2013', 'sisinni2018', 'stouffer2015', 'gold2009'],
      lessons: ['scada-architecture', 'permissions-reports-offline', 'code-databases-timeseries', 'recipes-logging-alarms'],
      srs: ['FR-120', 'FR-123', 'DBR-001', 'DBR-002', 'DBR-010', 'TR-003', 'TR-009', 'TR-010']
    });

  /* ---------------------------------------------------------------- exports */

  G.projects = PROJECTS;
  G.count = PROJECTS.length;

  G.project = function (key) {
    for (var i = 0; i < PROJECTS.length; i += 1) {
      if (PROJECTS[i].slug === key || PROJECTS[i].id === key) return PROJECTS[i];
    }
    return null;
  };

  G.byKind = function (kind) {
    return PROJECTS.filter(function (p) { return p.kind === kind; });
  };

  G.kinds = function () {
    var seen = {}, out = [];
    PROJECTS.forEach(function (p) { if (!seen[p.kind]) { seen[p.kind] = 1; out.push(p.kind); } });
    return out;
  };

  G.forLesson = function (slug) {
    return PROJECTS.filter(function (p) { return p.lessons.indexOf(slug) >= 0; });
  };

  G.calcIds = function () {
    var seen = {}, out = [];
    PROJECTS.forEach(function (p) {
      p.calc.forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(id); } });
    });
    return out;
  };

  G.refIds = function () {
    var seen = {}, out = [];
    PROJECTS.forEach(function (p) {
      p.ref.forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(id); } });
    });
    return out;
  };

  G.srsIds = function () {
    var seen = {}, out = [];
    PROJECTS.forEach(function (p) {
      p.srs.forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(id); } });
    });
    return out;
  };

  G.totals = function () {
    return {
      projects: PROJECTS.length,
      channels: PROJECTS.reduce(function (n, p) { return n + p.ch.length; }, 0),
      outputs: PROJECTS.reduce(function (n, p) { return n + p.out.length; }, 0),
      decisions: PROJECTS.reduce(function (n, p) { return n + p.design.length; }, 0),
      parts: PROJECTS.reduce(function (n, p) { return n + p.mats.length; }, 0),
      steps: PROJECTS.reduce(function (n, p) { return n + p.steps.length; }, 0),
      tests: PROJECTS.reduce(function (n, p) { return n + p.tests.length; }, 0),
      limits: PROJECTS.reduce(function (n, p) { return n + p.limits.length; }, 0)
    };
  };

  AR.icaaProj = G;
}());
