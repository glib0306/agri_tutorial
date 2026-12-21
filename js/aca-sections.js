/* AgroRobot Academy — AgriMaker Academy: the 25 tutorial sections of ACA-TMP-001 §4, rendered for one
   equipment record. Everything here is generated from the catalog record (js/data-aca-catalog.js), its
   measurement archetype (js/data-aca-arch.js), the plan (js/data-aca-plan.js) and the engineering files
   (js/aca-engineering.js), so no section can disagree with the firmware, the netlist or the CSV header.
   No DOM code and no page layout: js/aca-ui.js decides where these sections go. */
(function () {
  'use strict';
  var AR = window.AR, A = AR.aca, E = AR.acaEng, esc = AR.esc;
  if (!A || !E) return;

  /* ------------------------------------------------------------------ helpers */
  function ul(items) { return '<ul class="tight">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
  function ol(items) { return '<ol class="tight">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ol>'; }
  function table(head, rows) {
    return '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr>' + head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i === 0 ? ' class="fw-semibold"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function codeBox(title, lang, src, meta) {
    return '<div class="code-box"><div class="code-head"><span><strong>' + esc(title) + '</strong> · ' + esc(lang) + (meta ? ' · <span class="text-secondary">' + esc(meta) + '</span>' : '') +
      '</span><span class="text-nowrap"><button type="button" class="btn btn-sm btn-light" data-copy><i class="bi bi-clipboard"></i> Copy</button>' + AR.downloadBtnHtml(title) +
      '</span></div><pre><code>' + esc(src) + '</code></pre></div>';
  }
  function box(cls, title, html) { return '<div class="' + cls + '"><strong>' + esc(title) + '</strong> ' + html + '</div>'; }
  function p(text) { return '<p>' + esc(text) + '</p>'; }
  function h(text) { return '<h4 class="h6 mt-4">' + esc(text) + '</h4>'; }
  function refChips(ids) {
    var out = (ids || []).map(function (id) {
      var r = A.ref(id); if (!r) return '';
      return '<a class="chip" href="agrimaker.html?t=refs#ref-' + id + '"><i class="bi bi-journal-bookmark"></i> ' + esc(r.a.split(',')[0].split(' ')[0] + ' ' + r.y) + '</a>';
    }).filter(Boolean);
    return out.length ? '<div class="chips mb-2">' + out.join('') + '</div>' : '';
  }
  function quiz(list) {
    return '<div class="learn-box"><div class="fw-semibold mb-2"><i class="bi bi-patch-question"></i> Check your understanding</div>' +
      list.map(function (q, k) {
        return '<details class="quiz"><summary><span class="me-1 fw-semibold">Q' + (k + 1) + '.</span> ' + esc(q.q) + '</summary><div class="quiz-a">' +
          '<div class="mb-1">' + q.o.map(function (o, i) { return '<div' + (i === q.a ? ' class="fw-semibold"' : '') + '>' + (i === q.a ? '<i class="bi bi-check-circle-fill text-success"></i> ' : '<i class="bi bi-circle"></i> ') + esc(o) + '</div>'; }).join('') + '</div>' +
          '<div class="small text-secondary">' + esc(q.why) + '</div></div></details>';
      }).join('') + '</div>';
  }

  /* What each channel kind is, and what has to sit between the sensor and the pin. */
  var KIND = {
    an: ['Analog input', 'A sensor whose output is a voltage the board reads directly on an analog pin.',
      'A 10 kΩ series resistor at the terminal and a 100 nF capacitor to ground: the series resistor limits the current into the protection diodes if the input is ever over-driven, the capacitor gives the sample-and-hold something to charge from.'],
    ads: ['ADS1115 channel', 'A sensor that needs more resolution or a smaller range than the board’s own 10-bit converter can give.',
      'An ADS1115 16-bit converter on the I2C bus, with a programmable gain stage. The board’s own ADC is left for coarse channels.'],
    ow: ['1-Wire temperature', 'A DS18B20 digital temperature probe on a shared two-wire bus.',
      'One 4.7 kΩ pull-up resistor for the whole bus, fitted once at the board end, not at every probe.'],
    pulse: ['Pulse input', 'A switch or sensor that closes a contact once per unit — a tipping bucket, an anemometer, a flow wheel.',
      'A pull-up to the supply, a 100 nF capacitor at the terminal and a software debounce window, because a mechanical contact bounces for a few milliseconds and would otherwise count several times.'],
    hx: ['Load cell channel', 'A strain-gauge bridge whose output is a few millivolts at full load.',
      'An HX711 24-bit bridge amplifier with its own excitation output. Nothing else shares its supply.'],
    us: ['Ultrasonic distance', 'A transducer pair measuring the time for a pulse to return from a surface.',
      'Nothing but the trigger and echo lines, and a temperature reading nearby: the speed of sound changes by about 0.17 % per °C and the firmware corrects for it.'],
    'uart:nmea': ['GNSS receiver', 'A satellite receiver that sends position sentences as text.',
      'A hardware serial port of its own. The antenna, not the box, is where the position is measured.'],
    'uart:ndir': ['NDIR gas sensor', 'An infrared gas sensor that answers a short command frame with a nine-byte reply.',
      'A hardware serial port and a stable supply: the lamp current is what the measurement depends on.'],
    'uart:modbus': ['Modbus RTU device', 'An industrial sensor or meter that answers register reads over a two-wire bus.',
      'A MAX3485-class RS485 transceiver with a direction pin, and exactly two 120 Ω terminations on the whole line.'],
    din: ['Digital input', 'A volt-free contact: a lid switch, a guard interlock, an end stop.',
      'The internal pull-up and a contact to ground, so a broken wire reads the safe state.'],
    dout: ['Switched output', 'A pump, valve, heater, lamp or fan the instrument turns on.',
      'A low-side MOSFET or a relay board with a flyback diode across the load. The load never shares the sensor supply.'],
    pi: ['Raspberry Pi side', 'Work the microcontroller cannot do: a camera, a disk, a screen, a model.',
      'A USB or ribbon connection to the Pi, which keeps the database and serves the local pages.']
  };
  function kindName(k) { return (KIND[k] || [k])[0]; }

  function levelWords(level) {
    var s = String(level || '');
    if (s.indexOf('B1') === 0) return ['Beginner', 'two to four evenings', 'Able to strip a wire, solder a header and open a terminal window.'];
    if (s.indexOf('B2') === 0) return ['Intermediate', 'one to two weekends', 'Comfortable with a breadboard, a multimeter and uploading a sketch; one earlier B1 project finished.'];
    if (s.indexOf('B3') === 0) return ['Advanced', 'two to four weekends', 'Able to read a schematic, calibrate against a reference, and debug a serial protocol.'];
    return ['Expert', 'several weeks, with a workshop', 'Machine-shop access, mains wiring competence where relevant, and a supervisor for the first power-up.'];
  }

  /* ------------------------------------------------------------------ sections */
  function sec00(e, c, sch) {
    var lw = levelWords(e.level), arch = c.arch;
    var out = p(e.purpose + ' This is project ' + e.n + ' of ' + A.count() + ' in the master catalog, and belongs to ' + sch.title + ' (' + sch.sch + ').');
    out += box('info', 'What it measures.', esc(e.params.map(function (q) { return q[0] + ' in ' + q[1]; }).join(', ')) + '. Measurement principle: ' + esc(arch ? arch.title : e.arch) + '.');
    out += h('What you build');
    out += p('A working instrument: ' + (c.board.mcu) + ' firmware that reads ' + e.ch.length + ' channel' + (e.ch.length === 1 ? '' : 's') + ' and prints raw values as CSV, a Raspberry Pi service that converts, stores and serves them, a printable enclosure, a schematic netlist and a circuit simulation you can run before you buy anything.');
    out += h('Learning objectives');
    out += ol(['Explain the physical or chemical effect the measurement rests on, and the limits it puts on the result.',
      'Justify the measurement method against the alternatives, in writing.',
      'Choose the front-end circuit each sensor needs, and say why a bare pin will not do.',
      'Build and wire the instrument from the generated schematic and wiring table.',
      'Calibrate against a reference and record the calibration, not just the result.',
      'Say what the instrument cannot tell you.']);
    out += h('Before you start');
    out += ul(['<strong>Difficulty:</strong> ' + esc(lw[0]) + ' (catalog development level ' + esc(e.level) + ').',
      '<strong>Time:</strong> about ' + esc(lw[1]) + ', once the parts are on the bench.',
      '<strong>Prerequisites:</strong> ' + esc(lw[2]),
      '<strong>Status:</strong> ' + esc(e.status) + '.']);
    out += box('warning', 'No budget figure is printed.', 'ACA-TMP-001 §4 asks every tutorial for an estimated budget, and ACA-CAT-001 §4 for an estimated cost per line. Supplier prices differ by country and change through the year, and this site has not bought these parts, so a figure here would be invention. The bill of materials in section 05 gives quantities and reasons; price it with your own supplier.');
    if (e.note) out += box('note', 'Note on this record.', esc(e.note));
    return out;
  }

  function sec01(e, c) {
    var arch = c.arch;
    if (!arch) return p('No measurement archetype is recorded for this item.');
    var out = refChips(A.archRefs[e.arch]);
    out += h('The effect being used');
    out += p(arch.science);
    out += h('Quantities and units');
    out += table(['Quantity', 'Unit', 'Why this unit'], e.params.map(function (q) {
      return [esc(q[0]), esc(q[1]), esc('Reported in ' + q[1] + ' because that is the unit the agricultural literature and the comparison instruments use.')];
    }));
    out += h('What moves the reading other than the thing you are measuring');
    out += p(arch.drift);
    out += box('note', 'Where the numbers came from.', 'The physics above is written for this site from the cited literature. The ranges and targets in section 02 come from this catalog record and are design targets: no instrument built from this page has been measured against a standard.');
    return out;
  }

  function sec02(e, c) {
    var out = p(e.purpose + ' The functional requirements below follow from that purpose and from the channel list this build is generated from.');
    out += h('Measurement requirements');
    out += table(['Quantity', 'Unit', 'Range', 'Resolution', 'Accuracy target'], e.params.map(function (q) {
      return [esc(q[0]), esc(q[1]), esc(q[2]), esc(q[3]), esc(q[4])];
    }));
    out += box('warning', 'Targets, not specifications.', 'Every figure in the accuracy column is a design target written for this site. ACA-CAT-001 §4 requires the field; it supplies no values. An accuracy claim only becomes a specification after the validation in section 17, which has not been carried out.');
    out += h('Functional requirements');
    out += ol(['Read every channel in the list below at a fixed interval and print one CSV line per interval.',
      'Print raw values only — volts, counts, millimetres, register values — and leave every conversion to the Raspberry Pi service, so a recalibration never means reflashing the board.',
      'Mark a missing or implausible reading as NA with a quality status, never substitute a guess.',
      'Keep the reading when the network is down: the Pi writes to local disk first.',
      'Survive a power cut without corrupting the day’s file.']);
    out += h('Channels this instrument has');
    out += table(['Channel', 'What it reads', 'Kind', 'Note'], e.ch.map(function (ch) {
      return [esc(ch[0]), esc(ch[1]), esc(kindName(ch[2])), esc(ch[3] || '')];
    }));
    out += h('Operating environment and power');
    out += ul(['Operating range 0 °C to 50 °C, non-condensing inside the enclosure, which is the range ACA-HAD-001 §15 sets for indoor and sheltered equipment.',
      'Supplied from 5 V USB or a 12 V supply with a regulator, drawing ' + (c.board.dout.length ? 'more when outputs are switched — the load current is separate and does not pass through the board' : 'well under 500 mA'),
      'No mains wiring inside the sensor enclosure.']);
    out += h('Safety requirements');
    out += ul((c.arch && c.arch.safety ? c.arch.safety : []).concat(['Everything inside the sensor enclosure runs at extra-low voltage.']).map(esc));
    return out;
  }

  function sec03(e, c) {
    var arch = c.arch;
    if (!arch) return p('No method comparison is recorded for this item.');
    var out = h('The methods available');
    out += table(['Method', 'Advantages', 'Disadvantages'], arch.methods.map(function (m) {
      return [esc(m.m), esc(m.pro), esc(m.con)];
    }));
    out += box('info', 'The method this build follows.', esc(e.principle) + ' It is the first method in the table, chosen because it is the one that can be built from parts a learner can buy, calibrated against a reference a learner can obtain, and explained end to end on one page.');
    out += h('What the choice costs you');
    out += p('Every method in the table measures the same quantity by a different route, and the ones this build does not use are not worse — they are harder to obtain, harder to calibrate, or they answer a different question. Read the disadvantages column as the list of things this instrument will get wrong.');
    out += box('warning', 'Cost comparison.', 'ACA-TMP-001 §4 asks for one. Prices are not printed anywhere on this site, so compare the methods on parts count and calibration effort instead, which are the costs that do not change with the exchange rate.');
    return out;
  }

  function sec04(e, c) {
    var b = c.board;
    var out = h('What each channel needs in front of the pin');
    out += table(['Channel', 'Kind', 'Why', 'Front end'], e.ch.map(function (ch) {
      var k = KIND[ch[2]] || [ch[2], '', ''];
      return [esc(ch[1]), esc(k[0]), esc(k[1]), esc(k[2])];
    }));
    out += h('Why this board');
    out += p('The generator picks the ' + b.mcu + '. The rule is fixed: a Mega 2560 as soon as the instrument needs a hardware serial port, more than four analog channels, more than four digital inputs, more than three outputs, more than two pulse inputs, or more than nine channels in total; otherwise an Uno. ' +
      'This record has ' + e.ch.length + ' channels — ' + [b.an.length + ' analog', b.ads.length + ' on the external converter', b.ow.length + ' 1-Wire', b.pulse.length + ' pulse', b.uart.length + ' serial', b.din.length + ' digital in', b.dout.length + ' switched out'].join(', ') + ' — so the rule gives the ' + (b.mega ? 'Mega.' : 'Uno.'));
    out += h('Converter');
    out += p(b.adsCount ? 'The board’s own 10-bit converter gives about 4.9 mV per step on a 5 V reference, which is too coarse for ' + b.ads.length + ' of these channels. ' + b.adsCount + ' ADS1115 board' + (b.adsCount > 1 ? 's are' : ' is') + ' fitted on the I2C bus at address' + (b.adsCount > 1 ? 'es ' : ' ') + E.adsAddr.slice(0, b.adsCount).map(function (a) { return '0x' + a.toString(16); }).join(' and ') + ', giving 16 bits and a programmable gain stage.'
      : 'No external converter is needed: the channels here are digital, or coarse enough for the board’s own 10-bit converter.');
    out += h('The rest of the parts');
    out += ul(['<strong>Display:</strong> none is fitted. The reading is read from the Pi’s local page or the serial line, because a two-line display cannot show a quality status and an instrument that hides its quality status teaches the wrong habit.',
      '<strong>Power:</strong> ' + (b.dout.length ? 'a 12 V supply for the loads and a 5 V regulator for the logic, with the two grounds meeting at one point only.' : '5 V from USB, which is also the data link.'),
      '<strong>Connectors:</strong> screw terminals for every field cable, so a probe can be replaced without a soldering iron.',
      '<strong>Cable:</strong> screened cable for every analog and high-impedance channel, with the screen grounded at the instrument end only.',
      '<strong>Enclosure:</strong> the printed box in section 06, with cable glands sized in that section.']);
    out += box('note', 'Datasheets.', 'ACA-TMP-001 §4 asks for component datasheets. They are not reproduced here: they belong to their manufacturers, and the exact part you buy will not be the exact part someone else buys. Download the datasheet for the part number on your own invoice and check the pinout against the wiring table in section 07 before powering anything.');
    return out;
  }

  function sec05(e, c) {
    var out = p('Generated from the same channel list as the firmware and the netlist, so the three cannot drift apart.');
    out += table(['Item', 'Qty', 'Group', 'What it is for'], c.bom.map(function (r) {
      return [esc(r[0]), String(r[1]), esc(r[2]), esc(r[3])];
    }));
    out += box('warning', 'No manufacturer, part number or price.', 'ACA-CAT-001 §4 asks for all three. This site has not sourced these parts, and inventing a part number would send you to a shop with a number that buys nothing. Fill the columns in from your own supplier, and keep the invoice with the build record — that is what makes a bill of materials traceable.');
    out += h('Alternatives');
    out += p('Any part in the table can be substituted as long as the substitute keeps the electrical function described in the "what it is for" column. A substitution that changes a range, a supply voltage or a bus address changes the firmware too: check section 08 before you order it.');
    return out;
  }

  function sec06(e, c) {
    var out = p(e.mech);
    out += h('Parts list');
    out += table(['Part number', 'Made by', 'What it is'], c.cad.parts.map(function (r) { return [esc(r[0]), esc(r[1]), esc(r[2])]; }));
    out += h('Dimensions');
    out += p('The enclosure is not a fixed size: it is computed from the board outline and the number of field terminals, so adding a channel widens the box instead of leaving you without a gland position.');
    out += table(['Parameter', 'Value (mm unless stated)'], c.cad.params.map(function (r) { return [esc(r[0]), esc(String(r[1]))]; }));
    out += codeBox(c.cad.file, 'FreeCAD macro (Python)', c.cad.macro, 'Opens in FreeCAD: Macro → Macros → Execute');
    out += box('info', 'How to use it.', 'The macro builds a spreadsheet called Params first and drives every solid from it. Change a cell, press recompute, and the box, the plate, the standoffs and the gland row all follow. Nothing is hard-coded in the geometry.');
    out += box('note', 'SolidWorks.', 'ACA-HAD-001 §11 lists SolidWorks as an alternative. The parameter table above is the whole design: enter those values in a SolidWorks design table and the same box comes out. The macro is given in FreeCAD form because FreeCAD runs offline with no licence.');
    return out;
  }

  function sec07(e, c) {
    var out = h('Architecture');
    out += codeBox('architecture.txt', 'text', c.architecture, 'What is measured, what it travels through, where it arrives');
    out += h('Schematic connectivity');
    out += codeBox(c.pcb.file, 'KiCad netlist (s-expression)', c.pcb.netlist, 'File → Import → Netlist in Pcbnew, or read it as a connection list');
    out += h('Layout rules');
    out += ol(c.pcb.rules.map(esc));
    out += h('Wiring');
    out += table(['Channel', 'Cable', 'Lands on', 'Note'], c.pcb.wiring.map(function (r) { return [esc(r[0]), esc(r[1]), esc(r[2]), esc(r[3] || '')]; }));
    out += h('Pin assignment');
    out += table(['Pin', 'Channel', 'Direction', 'Unit'], c.pcb.pins.map(function (r) { return [esc(r[0]), esc(r[1]), esc(r[2]), esc(r[3])]; }));
    out += h('Power');
    out += p('Work the current out before choosing the supply, not after. Add the board (about 50 mA for an Uno, 80 mA for a Mega), 1.5 mA for each ADS1115, 1.5 mA for each 1-Wire probe while it converts, 1.4 mA for each HX711, 15 mA for an ultrasonic pair, 25 mA for a GNSS receiver tracking, up to 120 mA for an NDIR lamp while it is lit, and 1 mA for an idle RS485 transceiver. ' +
      'Then add every switched load separately: ' + (c.board.dout.length ? 'this instrument switches ' + c.board.dout.length + ' load' + (c.board.dout.length === 1 ? '' : 's') + ', and that current must come from the load supply, never through the board.' : 'this instrument switches nothing, so the logic supply is the whole load.') +
      ' Size the supply for at least twice the total, because a supply running at its limit sags, and a sagging supply shows up as noise on every analog channel at once.');
    out += box('note', 'One ground point.', 'Sensor grounds, converter grounds and load grounds meet at one star point at the regulator and nowhere else. A ground loop is the most common cause of a reading that drifts when something else switches on, and no amount of software filtering fixes it.');
    return out;
  }

  /* Drivers the generated firmware carries, by channel kind — only the libraries the core already has. */
  var DRIVERS = {
    ads: ['ADS1115 over I2C', 'Single-ended conversion written against the register map with the Wire library: config register written, conversion register read, gain and data rate set in code. No third-party library, so nothing to install and nothing to go out of date.'],
    ow: ['DS18B20 on 1-Wire', 'Bit-banged with timed digital writes, including the full ROM SEARCH algorithm, so the firmware finds the probes on the bus instead of needing their addresses typed in.'],
    hx: ['HX711 bridge amplifier', 'Clocked out 24 bits at a time with the gain selected by the number of extra clock pulses, and a median of three readings to throw out the single-sample spikes a bridge gives when something knocks the frame.'],
    us: ['Ultrasonic time of flight', 'pulseIn with a timeout, and the speed of sound computed from the measured air temperature rather than assumed to be 343 m/s.'],
    'uart:nmea': ['NMEA sentence parser', 'GGA sentences only, with the checksum verified before any field is believed, and the fix quality and satellite count carried through so a bad fix can be rejected downstream.'],
    'uart:ndir': ['NDIR frame reader', 'The nine-byte request and reply frame with its checksum, read with a timeout so a silent sensor becomes NA rather than a stale number.'],
    'uart:modbus': ['Modbus RTU master', 'Function 3 and function 4 reads with a CRC-16 computed in code, the direction pin driven around the transmission, and the 3.5-character silent interval respected between frames.'],
    pulse: ['Debounced pulse counting', 'An interrupt per pulse input with a minimum interval between accepted edges, and the counter read with interrupts briefly disabled so a count is never torn in half.']
  };

  function sec08(e, c) {
    var b = c.board, used = [];
    e.ch.forEach(function (ch) { if (DRIVERS[ch[2]] && used.indexOf(ch[2]) < 0) used.push(ch[2]); });
    var out = h('The microcontroller’s job');
    out += p('The ' + b.mcu + ' does one thing: read every channel and print the raw numbers. It holds no calibration, keeps no history and makes no decisions, so a recalibration never means reflashing the board and a firmware bug can never silently rewrite a measurement.');
    out += h('Development environment');
    out += ul(['Arduino IDE 2.x or PlatformIO — both compile the same file.',
      'Board: ' + esc(b.mcu) + '. Port: whichever serial port appears when the board is plugged in.',
      'Only core libraries are used (' + (b.adsCount || b.uart.length ? 'Wire for I2C' : 'none beyond the core') + '), so there is nothing to install and nothing that can break when a library updates.',
      'Serial monitor at 115 200 baud, line ending: none.']);
    if (used.length) {
      out += h('Drivers written out in full');
      out += table(['Device', 'How it is driven'], used.map(function (k) { return [esc(DRIVERS[k][0]), esc(DRIVERS[k][1])]; }));
    }
    out += h('Output format');
    out += p('One header line, then one CSV line per interval. The columns are generated from the same channel list as the wiring table:');
    out += table(['Column', 'Unit', 'What it is'], c.fw.cols.map(function (col) { return [esc(col[0]), esc(col[1]), esc(col[2])]; }));
    out += codeBox('src/main.cpp', 'C++ (Arduino)', c.fw.src, 'Compiles with -Wall -Wextra; see section 24 for the recorded build');
    out += codeBox('platformio.ini', 'INI', c.fw.ini, 'Includes a simulation environment that needs no sensors attached');
    return out;
  }

  function sec09(e, c) {
    var out = h('Software architecture');
    out += p('Three layers, each able to fail without taking the others down: the firmware prints raw values; the Raspberry Pi service converts, stores and serves them; the browser reads from the service. Everything runs on the machine in front of you — ACA-HAD-001 §1 requires fully local operation, and nothing here contacts the internet.');
    out += h('What the service does');
    out += ol(['Reads one CSV line from the serial port, or replays a recorded file when no board is attached.',
      'Applies the calibration from <code>calibration.json</code> and keeps the raw value alongside the processed one.',
      'Decides a quality status from the limits table, and writes NA where a reading is missing or outside the physically possible range.',
      'Appends to a daily CSV file and flushes after every line, so a power cut costs one reading rather than a day.',
      'Writes one database row per reading, with the eleven mandatory fields of ACA-ICD-001 §6.',
      'Serves a plain HTML table and a JSON endpoint on the local network.']);
    out += h('Database');
    out += p('SQLite, in one file on the Pi, created by the service on first run. One row per reading, never overwritten: a recalibration adds rows with a new calibration version rather than changing old ones, which is the only way a measurement history stays honest.');
    out += codeBox(c.pi.file, 'Python 3 (standard library only)', c.pi.src, 'Runs on Raspberry Pi OS with no pip install');
    out += codeBox('agrimaker-' + e.id.toLowerCase() + '.service', 'systemd unit', c.pi.unit, 'Starts the service at boot and restarts it if it stops');
    out += codeBox('install.sh', 'shell', c.pi.install, 'One-time setup; nothing is downloaded after this step');
    return out;
  }

  function sec10(e, c) {
    var b = c.board, rows = [];
    rows.push(['USB serial', 'Board to Raspberry Pi, 115 200 baud, 8N1', 'ACA-ICD-001 §5', 'Carries the CSV lines. It is also the programming link, so unplugging it mid-upload is the usual cause of a board that will not answer.']);
    if (b.adsCount) rows.push(['I2C', 'Board to the ADS1115 converter' + (b.adsCount > 1 ? ' boards' : ''), 'ACA-ICD-001 §3', 'Two pull-ups on the whole bus, addresses fixed in hardware by the ADDR pin, 100 kHz.']);
    if (b.ow.length) rows.push(['1-Wire', 'Board to the DS18B20 probes', 'ACA-ICD-001 §3', 'One data line and one pull-up for every probe; each probe answers to its own 64-bit ROM code.']);
    if (b.uart.length) rows.push(['UART', 'Board to ' + b.uart.map(function (m) { return m.label; }).join(', '), 'ACA-ICD-001 §3', 'A hardware port per device, because software serial drops characters while interrupts are busy.']);
    if (b.uart.filter(function (m) { return m.sub === 'modbus'; }).length) rows.push(['RS485 / Modbus RTU', 'Board to the industrial sensor', 'ACA-ICD-001 §3 and §4', 'Differential pair, one direction pin, CRC-16 on every frame, exactly two terminations.']);
    rows.push(['Local HTTP', 'Raspberry Pi to the browser', 'ACA-ICD-001 §8', 'A table at <code>/</code> and JSON at <code>/api</code>, served on the local network only.']);
    rows.push(['MQTT', 'Optional, if you run a broker on the same network', 'ACA-ICD-001 §4', 'Topic <code>agrimaker/' + esc(e.id.toLowerCase()) + '/telemetry</code>. Not required: the instrument is complete without it.']);
    var out = h('Interfaces this instrument actually uses');
    out += table(['Interface', 'Between', 'Specified in', 'What it needs to work'], rows);
    out += h('The serial frame');
    out += p('ACA-ICD-001 §5 defines a framed form for device messages: START, version, device ID, sequence, type, payload, checksum, END. This build prints plain CSV lines instead, because a learner has to be able to read the output in a serial monitor and see what is wrong. The framed form is written out on the interfaces page, with the checksum rule, for when you move an instrument onto a shared bus where a stray line would be ambiguous.');
    out += h('Testing the link');
    out += ol(['Open the serial monitor at 115 200 and confirm the header line appears once at reset.',
      'Count the columns in a data line against the table in section 08 — a missing column means a channel failed to initialise, not a formatting problem.',
      'Unplug one sensor and confirm its column becomes NA while the others keep reporting.',
      'Stop the Pi service and confirm the board carries on printing: the board must not depend on anything downstream.']);
    return out;
  }

  function sec11(e, c) {
    var out = h('From raw to reported');
    out += ol(['<strong>Raw.</strong> The firmware prints what the converter returned: volts, counts, millimetres, register values. This number is kept forever.',
      '<strong>Filter.</strong> Where a sensor is noisy the firmware takes a median of three samples, not a mean: a median throws out a single spike, a mean spreads it over the result.',
      '<strong>Convert.</strong> The Pi applies the sensor conversion — the calibration curve for this instrument, from <code>calibration.json</code>.',
      '<strong>Compensate.</strong> ' + (c.board.ow.length ? 'A temperature channel is read with the measurement and the correction is applied from it, not from an assumed room temperature.' : 'No temperature compensation is applied, because this measurement does not need one.'),
      '<strong>Qualify.</strong> The result is checked against the limits table; outside them it is marked, not discarded and not clipped.',
      '<strong>Store.</strong> Raw and processed values, the unit, the calibration version, the quality status and the source go into the same row.']);
    out += h('Quality statuses');
    out += table(['Status', 'What it means'], [['VALID', 'Inside the limits, from a calibrated instrument.'],
      ['UNCALIBRATED', 'The reading is real but <code>calibration.json</code> still holds the default, so the processed value is not trustworthy.'],
      ['OUT_OF_RANGE', 'The sensor answered, but with a value the quantity cannot physically take.'],
      ['NA', 'The sensor did not answer. Nothing is invented in its place.'],
      ['SIMULATED', 'The value came from a replay file, not from hardware.']]);
    out += box('info', 'The rule that matters.', 'A missing reading is written as NA and marked. It is never filled in by repeating the last value, interpolating, or substituting a plausible number. An instrument that quietly invents data is worse than one that stops.');
    out += h('Calibration coefficients');
    out += p('They live in one JSON file on the Pi, with a version string. The firmware never sees them. Change the file, restart the service, and every reading from that moment carries the new version — and every earlier reading still carries the old one, so you can always tell which calibration produced which number.');
    return out;
  }

  function sec12(e, c) {
    var out = h('Why simulate first');
    out += p('A simulation costs nothing and tells you whether the front end can reach the range in section 02 before you buy a sensor. It cannot tell you whether the sensor is any good.');
    out += h('Circuit simulation');
    out += codeBox(c.sim.file, 'ngspice netlist', c.sim.spice, 'Run: ngspice ' + c.sim.file);
    out += p('The netlist runs an operating point, a transient, and a sweep of the source resistance. The sweep is the one that matters: it shows what happens to the reading when the sensor’s own output impedance is higher than you assumed, which is the failure that looks like a calibration error.');
    out += h('Proteus');
    out += ol(c.sim.proteus.map(esc));
    out += h('Simulating the instrument without hardware');
    out += p('The firmware has a simulation build (<code>-DACA_SIM_ANALOG</code> in platformio.ini) that prints plausible values with no sensors attached, and the Pi service takes <code>--replay</code> with a recorded CSV file. Both mark their output as SIMULATED in the quality status, so a simulated reading can never be mistaken for a measurement — in the database or on the page.');
    out += box('warning', 'What a simulation is not.', 'ACA-TMP-001 §12 is explicit, and so is this site: a finished simulation does not validate a project. Nothing on this page has been built or measured.');
    return out;
  }

  function sec13(e, c) {
    var b = c.board;
    var tools = ['Soldering iron with a fine tip and leaded or lead-free solder', 'Side cutters and wire strippers', 'Small screwdriver set', 'Digital multimeter', 'Computer with the Arduino IDE or PlatformIO'];
    if (b.hx.length) tools.push('Known masses for the load cell: at least one near the top of the range');
    if (b.ow.length) tools.push('A reference thermometer, or a stirred ice bath');
    if (e.mech.toLowerCase().indexOf('print') >= 0) tools.push('A 3D printer, or a print service for the enclosure');
    var out = h('Before you start');
    out += ul(['Read section 19 first. It is short.',
      'Check every part in section 05 against the wiring table in section 07 — especially the supply voltage of each sensor.',
      'Work with the supply disconnected and plug it in only when a step says to.']);
    out += h('Tools');
    out += ul(tools.map(esc));
    out += h('Order of work');
    out += ol(['Print or make the enclosure from section 06 and check the board fits before drilling anything.',
      'Fit the glands and the terminals, then the board on its standoffs.',
      (b.adsCount ? 'Solder the headers on the ADS1115 board' + (b.adsCount > 1 ? 's and set their ADDR pins to different addresses' : ' and leave its ADDR pin at the default') + ', then fit ' + (b.adsCount > 1 ? 'them' : 'it') + '.' : 'Fit the signal conditioning parts listed in the netlist: series resistors and filter capacitors at the terminals, not at the board.'),
      (b.ow.length ? 'Fit the single 4.7 kΩ pull-up for the 1-Wire bus at the board end. One, not one per probe.' : 'Fit the pull-ups and filter parts the netlist shows at each terminal.'),
      (b.dout.length ? 'Fit the output drivers with their flyback diodes, and keep the load wiring on the opposite side of the box from the sensor wiring.' : 'Dress the sensor cables so none of them crosses the supply wiring.'),
      'Wire every channel from the table in section 07, one at a time, checking it off as you go.',
      'With the supply still disconnected, check continuity from each terminal to the pin it should reach, and check that no terminal is shorted to ground or to the supply.',
      'Upload the firmware from section 08 with no sensors in contact with anything.',
      'Install the Pi service from section 09 only once the board prints a sensible header line.']);
    out += box('note', 'Photographs.', 'None are shown. This instrument has not been built, and a photograph of a different instrument captioned as this one would be a lie about evidence. The wiring table and the netlist are the build record.');
    return out;
  }

  function sec14(e, c) {
    var out = h('Power-on');
    out += ol(['Disconnect every sensor. Power the board alone and confirm the heartbeat on D' + E.pins.led + ' blinks.',
      'Measure the 5 V rail at the board and at the far end of the sensor supply wiring: a drop of more than 0.2 V between them means the supply wiring is too thin.',
      'Open the serial monitor at 115 200. The header line must appear once, with the columns from section 08.',
      'Connect the sensors one at a time, watching the line after each: the column for the sensor you just connected should change from NA to a number.']);
    out += h('What a healthy first reading looks like');
    out += table(['Channel', 'Expected at the bench', 'If you see this instead'], e.ch.filter(function (ch) { return ch[2] !== 'pi' && ch[2] !== 'dout'; }).map(function (ch) {
      var k = ch[2];
      var exp = k === 'ow' ? 'Room temperature, within a degree of a thermometer beside it'
        : k === 'ads' || k === 'an' ? 'A steady voltage inside the sensor’s stated output range'
          : k === 'pulse' ? 'Zero, rising by one each time you trip the contact by hand'
            : k === 'hx' ? 'A large steady count that changes when you press on the frame'
              : k === 'us' ? 'A distance that tracks a hand held in front of the transducer'
                : k === 'din' ? 'State 1 with the contact open, 0 when you close it'
                  : k === 'uart:nmea' ? 'Fix 0 indoors; take it to a window for a fix'
                    : k === 'uart:ndir' ? 'Around 400–600 ppm in a ventilated room; your breath should push it up sharply'
                      : 'A plausible register value that repeats';
      var bad = k === 'ow' ? '85.0 °C exactly: the probe powered up but never completed a conversion — check the pull-up.'
        : k === 'ads' || k === 'an' ? 'Rail voltage or zero: an open circuit or a short in the sensor cable, not a calibration problem.'
          : k === 'pulse' ? 'Counts climbing with nothing moving: no debounce capacitor, or the cable is picking up interference.'
            : k === 'hx' ? 'A count that does not change: the bridge is not powered, or A+ and A− are swapped with E+ and E−.'
              : k === 'us' ? 'A fixed maximum distance: the echo never returns — check the transducer pair is not blocked.'
                : k === 'din' ? 'Always 0: the contact is wired to the supply instead of to ground.'
                  : k === 'uart:nmea' ? 'Nothing at all: TX and RX swapped, or the wrong baud rate.'
                    : k === 'uart:ndir' ? 'NA: the frame checksum failed, or the sensor is still warming up.'
                      : 'A CRC error: the A and B pair is swapped, or the termination is missing or doubled.';
      return [esc(ch[1]), esc(exp), esc(bad)];
    }));
    out += box('warning', 'Do not calibrate yet.', 'Until every channel reads something sensible with the sensors at rest, a calibration only records the fault. Section 15 assumes the instrument is already behaving.');
    return out;
  }

  function sec15(e, c) {
    var arch = c.arch;
    var out = h('What calibration is');
    out += p('Calibration is not adjustment. It is a measurement of the instrument against something whose value is known better, recorded with the date, the reference used and the conditions, so that a reading taken months later can still be interpreted.');
    if (arch && arch.cal.length) { out += h('Procedure'); out += ol(arch.cal.map(esc)); }
    if (arch && arch.drift) { out += h('How long it holds'); out += p(arch.drift); }
    out += h('What goes in the record');
    out += ul(['The reference material or instrument, and its own uncertainty.',
      'Every raw value, not only the fitted coefficients.',
      'The temperature and the time.',
      'The resulting calibration version string, which the service then stamps on every reading.']);
    out += box('info', 'Until then.', 'The service ships with calibration version UNCALIBRATED, and every reading it produces is marked UNCALIBRATED in the quality status. That is deliberate: an instrument should say that it has never been calibrated rather than quietly report a default curve as though it were a measurement.');
    return out;
  }

  function sec16(e, c) {
    var out = h('Test plan');
    out += table(['Test', 'How to run it', 'Pass target'], [
      ['Range', 'Present the lowest and highest values in the range column of section 02 and confirm both are reported without saturating.', esc(e.params[0][2])],
      ['Resolution', 'Change the input by one step of the resolution column and confirm the reported value changes.', esc(e.params[0][3])],
      ['Accuracy', 'Compare against the reference from section 15 at five points across the range.', esc(e.params[0][4])],
      ['Repeatability', 'Ten readings of the same sample without touching anything between them; report the standard deviation.', 'Within the accuracy target'],
      ['Reproducibility', 'Remove and refit the probe between readings, five times.', 'Within twice the accuracy target — handling is part of the measurement'],
      ['Response time', 'Step the input and record how long the reading takes to settle within the accuracy target.', 'Stated in your own record; no target is set here'],
      ['Stability', 'Leave it running on one stable sample for 24 hours and plot the drift.', 'Drift smaller than the accuracy target over the calibration interval'],
      ['Temperature effect', 'Repeat one reading at the two ends of the operating range.', 'Compensated channels within target; uncompensated channels: record the coefficient']
    ]);
    out += box('warning', 'Not performed.', 'This table is a plan. No instrument from this record has been built, so no row has a result. When you run them, write the numbers down beside the targets — including the ones that fail, which are the ones that teach you something.');
    return out;
  }

  function sec17(e, c) {
    var out = h('Validation is not testing');
    out += p('Section 16 asks whether the instrument does what its own design intended. Validation asks a harder question: does it agree with an independent measurement of the same thing, made by someone who did not build it?');
    out += h('How to validate this instrument');
    out += ol(['Obtain the same quantity measured on the same sample by an instrument of known accuracy — a laboratory service, an extension office, or a calibrated commercial meter.',
      'Measure at least ten samples spanning the working range, not ten repeats of one sample.',
      'Plot your reading against the reference and fit a line. Report the slope, the intercept and the residual spread, not the correlation coefficient alone: a high correlation with a slope of 0.7 is a broken instrument.',
      'State the measurement uncertainty, combining the reference’s own uncertainty with your repeatability from section 16.',
      'Keep the samples and the raw data. A validation nobody can re-examine is an assertion.']);
    out += h('Acceptance criteria');
    out += ul(['Slope between 0.95 and 1.05 against the reference, intercept small compared with the accuracy target.',
      'Residual spread no larger than the accuracy target in section 02.',
      'No systematic pattern in the residuals across the range — a curve means the conversion is the wrong shape, not that the sensor is noisy.']);
    out += box('warning', 'Status of this record: ' + e.status + '.', 'ACA-CAT-001 §19 allows PRACTICALLY_VALIDATED only after physical construction and documented test evidence, and ACA-TMP-001 §12 says the same about a tutorial. Neither exists for this record, which is why its state stops where it does and no accuracy figure anywhere on this page is presented as measured.');
    return out;
  }

  function sec18(e, c) {
    var arch = c.arch, rows = (arch && arch.troubles ? arch.troubles : []).map(function (t) { return [esc(t[0]), esc(t[1])]; });
    var out = h('Faults specific to this measurement');
    out += rows.length ? table(['Symptom', 'Usual cause'], rows) : p('No archetype-specific faults are recorded.');
    out += h('Faults any instrument on this site can have');
    out += table(['Symptom', 'Where to look'], [
      ['No serial output at all', 'Wrong board selected, wrong port, or the board is being held in reset by something wired to the reset pin.'],
      ['Header line repeats over and over', 'The board is resetting: almost always a supply that sags when a load switches, or a sensor drawing more than the board’s regulator can give.'],
      ['One column permanently NA', 'That sensor failed to initialise. Check it alone, with the others disconnected.'],
      ['All columns NA at once', 'A shared bus is down — the I2C pull-ups, the 1-Wire pull-up, or the sensor supply.'],
      ['Readings fine until a pump or heater runs', 'Ground loop or supply sag. Fix the wiring; software filtering hides the symptom and keeps the fault.'],
      ['Service shows nothing but the board prints', 'The Pi is holding the port, or two copies of the service are running. Check with <code>systemctl status</code>.'],
      ['Values in the database but not on the page', 'The service is writing and serving from different directories; check the working directory in the systemd unit.'],
      ['Readings stop at midnight', 'The daily file rolled over and the disk is full. Check free space before blaming the code.']
    ]);
    out += box('info', 'Work from the pin outwards.', 'In order: supply voltage at the sensor, continuity to the pin, the raw column in the CSV, then the processed value. Most faults that look like software are visible in the raw column, and most faults that look like a sensor are visible with a multimeter first.');
    return out;
  }

  function sec19(e, c) {
    var arch = c.arch, b = c.board;
    var out = '';
    var heavy = /sorter|sieving|oven|dryer|mill|crusher|press/i.test(e.title);
    if (heavy) out += box('warning', 'This machine can injure you.', 'It has moving parts, heat, or both. It must not be powered with the guarding off, it needs a hard-wired stop that cuts the load supply directly rather than asking the firmware to, and the thermal cut-out must be independent of the controller. Do not build it alone and do not leave it running unattended.');
    out += h('Electrical');
    out += ul(['Everything inside the sensor enclosure is extra-low voltage. Nothing on this page asks you to wire mains.',
      (b.dout.length ? 'The switched loads have their own supply and their own fusing. A relay board switching mains is beyond the scope of this tutorial: have that part wired by someone qualified in your jurisdiction.' : 'There are no switched loads in this build.'),
      'Fuse the supply at the battery or the adaptor, not at the board.']);
    if (arch && arch.safety && arch.safety.length) { out += h('Specific to this measurement'); out += ul(arch.safety.map(esc)); }
    out += h('Mechanical');
    out += ul(['Deburr every drilled hole: a cable gland cuts the insulation off a cable on a sharp edge, and the fault appears weeks later.',
      'Strain-relieve every cable at the enclosure. A probe must never take the weight of its own cable.']);
    out += h('Environmental');
    out += ul(['Dispose of electrodes, batteries and reagents through the proper waste route, not the bin.',
      'Keep calibration solutions out of drains and soil.']);
    return out;
  }

  function sec20(e, c) {
    var arch = c.arch;
    var out = table(['When', 'What to do'], [
      ['Every use', 'Check the quality status column before you trust a number. Check the calibration version is the one you think it is.'],
      ['Weekly', 'Open the enclosure and look: water, insects, a cable pulled out of a terminal, corrosion at a terminal screw.'],
      ['Monthly', 'Verify against one reference point. If it has moved more than the accuracy target, recalibrate and record both the before and after readings.'],
      ['Each season', 'Full recalibration from section 15, and a copy of the database off the Pi. A card that holds the only copy of a season’s data will eventually fail.'],
      ['Yearly', 'Reflash the firmware from source and confirm the version string and hash in section 24 match what is on the bench.']
    ]);
    if (arch && arch.maint && arch.maint.length) { out += h('Specific to this measurement'); out += ul(arch.maint.map(esc)); }
    out += box('note', 'Spare parts.', 'Keep a spare of whatever is consumed or exposed: the probe, the electrode, the gland, the fuse. The part that fails in the field is almost never the microcontroller.');
    return out;
  }

  function sec21(e, c) {
    var out = h('From one to several');
    out += p('Everything up to here builds one instrument. Making more than one changes what matters: the parts have to be orderable again, the assembly has to be repeatable by someone who did not design it, and each unit has to be testable in a few minutes rather than an afternoon.');
    out += ol(['<strong>Production design.</strong> Move the signal conditioning from the terminals onto a printed board. The netlist in section 07 is already the connectivity for it, so the schematic capture is a transcription, not a redesign.',
      '<strong>Procurement.</strong> Fix one part number per line in section 05, with a second source for anything with a long lead time. Record the manufacturer against each line: that is the column this site cannot fill for you.',
      '<strong>PCB manufacture.</strong> Two layers are enough. Keep the analog ground pour continuous under the front end, and keep the switched-load tracks off it entirely.',
      '<strong>Enclosure production.</strong> Printing is fine up to a handful of units; beyond that the gland positions and the board plate from section 06 transfer to a standard moulded box.',
      '<strong>Assembly sequence.</strong> Write the order from section 13 down as a checklist with a tick box per unit, and keep the completed sheets.',
      '<strong>Test jig.</strong> A resistor network and a reference probe that lets one person check every channel of a finished unit in five minutes. Without it, quality control is a hope.',
      '<strong>Serial numbers.</strong> One per unit, written into the device ID the firmware prints, so a measurement can always be traced to the instrument that made it.',
      '<strong>Documentation set.</strong> The files in section 24, frozen at a version number, with the checksums beside them.']);
    out += box('warning', 'Quality control is not a section you can generate.', 'A production process needs measured results from real units. This site has none. Treat the list above as the plan to start from, not as a validated process.');
    return out;
  }

  function sec22(e, c) {
    var out = '';
    if (e.adv && e.adv.length) { out += h('Advanced features the catalog lists for this item'); out += ul(e.adv.map(esc)); }
    out += h('Where to take it next');
    out += ul(['<strong>Accuracy.</strong> The cheapest improvement is almost never a better sensor: it is a better reference and a more careful calibration. Do that first and measure what it gained.',
      '<strong>Lower power.</strong> Sleep the microcontroller between readings and power the sensors through a switched rail. An instrument that runs a season on a battery is worth more than one that reads every second.',
      '<strong>Wireless.</strong> Keep the local file as the primary record and treat radio as a copy. A telemetry link that is also the only store loses data every time it drops.',
      '<strong>Logging.</strong> The database already keeps raw and processed values; add a second instrument and compare them against each other over a season. Two cheap instruments that agree tell you more than one that you trust.',
      '<strong>Enclosure.</strong> Weatherproofing is mostly about the gland and the vent, not the box. A sealed box without a breather fills with condensate.',
      '<strong>Automation.</strong> ' + (c.board.dout.length ? 'This instrument already switches a load; the step up is a control law with a safe state that the firmware falls back to when a reading goes NA.' : 'Adding a switched output turns a meter into a controller, which means the firmware now needs a defined safe state for every failure in section 18.')]);
    out += box('note', 'Machine learning.', 'ACA-HAD-001 §4 provides for a workstation with a GPU, and the AI school builds on it. Nothing on this page needs it. A model trained on an uncalibrated instrument learns that instrument’s faults.');
    return out;
  }

  function sec23(e, c) {
    var b = c.board;
    var out = h('Exercises');
    out += ol(['<strong>Component identification.</strong> Take the bill of materials in section 05 and the netlist in section 07, and mark on the netlist which line each part appears in. Anything you cannot place is a part you do not yet understand the purpose of.',
      '<strong>Wiring.</strong> Hide the wiring table and redraw it from the pin table alone, then compare. The differences are where you have been guessing.',
      '<strong>Programming.</strong> Add one channel — any kind — to the firmware by hand: the pin, the read, the column in the header, the column in the data line. Then check whether the Pi service still parses the line. This is how you learn why the generator derives all four from one list.',
      '<strong>Calculation.</strong> Work out the smallest change this instrument can resolve from the converter resolution and the front-end gain, and compare it with the resolution column in section 02. If your number is larger, the target is not achievable with these parts.',
      '<strong>Calibration.</strong> Calibrate, then deliberately calibrate badly — one point instead of two, or buffers at different temperatures — and record how far the reading moves. The size of that error is the value of doing it properly.',
      '<strong>Troubleshooting.</strong> Have someone unplug one wire while you are out of the room, then find it from the serial output alone before touching a meter.']);
    out += quiz([
      { q: 'Why does the firmware print raw values instead of converted ones?', o: ['To save program memory', 'So a recalibration never needs the board reflashed, and the original number is always recoverable', 'Because the microcontroller cannot do floating-point arithmetic', 'To make the CSV smaller'], a: 1, why: 'The raw value is the evidence. Converting on the Pi keeps it, and keeps the calibration in one editable file with a version string.' },
      { q: 'A channel reads NA. What must the service never do?', o: ['Write NA to the database', 'Mark the row with a quality status', 'Substitute the previous reading so the series has no gaps', 'Carry on reading the other channels'], a: 2, why: 'Filling a gap with a plausible number turns a known unknown into a false measurement. NA is the honest answer.' },
      { q: 'This instrument is built on ' + b.mcu + '. What decided that?', o: ['It is the cheapest board', 'A fixed rule applied to the channel list: serial ports, analog count, inputs, outputs, pulses and total channels', 'The catalog names the board', 'Whichever board was in the drawer'], a: 1, why: 'The board follows from the channel list by rule, which is why the pin table can be generated and cannot contradict the firmware.' },
      { q: 'The simulation in section 12 runs and the expected values come out. What has that proved?', o: ['The instrument is validated', 'The accuracy target in section 02 is met', 'That the front end can reach the range on paper — nothing about the sensor or the build', 'That the calibration is correct'], a: 2, why: 'ACA-TMP-001 §12 and this site agree: a simulation is not evidence about a physical instrument.' }
    ]);
    return out;
  }

  function sec24(e, c) {
    var list = E.files(c), rec = (AR.acaBuilds && AR.acaBuilds.equipment) ? AR.acaBuilds.equipment[e.id] : null;
    var out = h('The file set');
    out += p('Seven files make up the complete documentation for this instrument. Each hash below is computed in your browser from the file content on this page, so if the generator changes, the hash changes with it.');
    out += table(['File', 'What it is', 'Bytes', 'SHA-256 (first 16)'], list.map(function (f) {
      return [esc(f[0]), esc(f[2]), String(f[1].length), '<code>' + esc(E.sha256(f[1]).slice(0, 16)) + '</code>'];
    }));
    out += h('Recorded build');
    if (rec) {
      out += table(['Check', 'Result'], [
        ['Firmware compiled', rec.fw.ok ? 'Yes — ' + esc(rec.fw.board === 'mega' ? 'Mega 2560' : 'Uno') + ', ' + rec.fw.errors + ' errors, ' + rec.fw.warnings + ' warnings, with <code>-Wall -Wextra</code>' : 'No'],
        ['Program size', rec.fw.flash.toLocaleString() + ' bytes of flash (' + rec.fw.flashPct + ' % of the board) and ' + rec.fw.ram.toLocaleString() + ' bytes of static RAM (' + rec.fw.ramPct + ' %)'],
        ['Firmware source hash at build time', '<code>' + esc(rec.fw.hash) + '</code>' + (E.sha256(c.fw.src).slice(0, 16) === rec.fw.hash ? ' — matches the file above' : ' — <strong>does not match the file above: the record is stale</strong>')],
        ['Raspberry Pi program', rec.py.ok ? 'Parsed by <code>py_compile</code> without error' : 'Failed to parse'],
        ['Pi source hash at build time', '<code>' + esc(rec.py.hash) + '</code>' + (E.sha256(c.pi.src).slice(0, 16) === rec.py.hash ? ' — matches the file above' : ' — <strong>does not match the file above: the record is stale</strong>')],
        ['Tools', esc(AR.acaBuilds.tools['avr-gcc'] + ', ' + AR.acaBuilds.tools.python)],
        ['Date', esc(AR.acaBuilds.date)]
      ]);
      out += box('warning', 'Compiling is not testing.', 'The record above says the generated code is well formed and fits on the board. It says nothing about whether the instrument measures anything: no board was flashed, no sensor was connected, and no reading was taken.');
    } else {
      out += box('note', 'No build record.', 'This record has no entry in js/data-aca-builds.js. The test suite reports that as a failure.');
    }
    out += h('What is still missing');
    out += ul(['Manufacturer and part numbers in the bill of materials — yours to fill in.',
      'Measured performance figures from section 16, and the validation in section 17.',
      'Photographs of a built unit.',
      'A technical and an educational review by someone other than the author (ACA-TMP-001 QA gates 12 and 13).']);
    out += box('info', 'Version.', 'Generator ' + esc(E.version) + ', content revision ' + esc(E.revision) + ', catalog record ' + esc(e.id) + ' (project ' + e.n + ' of ' + A.count() + '). The files above are regenerated from the record every time this page opens, so there is no separate copy to go out of date.');
    return out;
  }

  /* ------------------------------------------------------------------ assembly */
  var FN = { '00': sec00, '01': sec01, '02': sec02, '03': sec03, '04': sec04, '05': sec05, '06': sec06, '07': sec07,
    '08': sec08, '09': sec09, '10': sec10, '11': sec11, '12': sec12, '13': sec13, '14': sec14, '15': sec15,
    '16': sec16, '17': sec17, '18': sec18, '19': sec19, '20': sec20, '21': sec21, '22': sec22, '23': sec23, '24': sec24 };

  var ICONS = { '00': 'bi-flag', '01': 'bi-book', '02': 'bi-list-check', '03': 'bi-signpost-split', '04': 'bi-cpu',
    '05': 'bi-basket', '06': 'bi-box', '07': 'bi-diagram-3', '08': 'bi-memory', '09': 'bi-code-slash',
    '10': 'bi-ethernet', '11': 'bi-funnel', '12': 'bi-activity', '13': 'bi-tools', '14': 'bi-power',
    '15': 'bi-rulers', '16': 'bi-speedometer2', '17': 'bi-patch-check', '18': 'bi-wrench-adjustable',
    '19': 'bi-shield-exclamation', '20': 'bi-calendar-check', '21': 'bi-building-gear', '22': 'bi-rocket-takeoff',
    '23': 'bi-pencil-square', '24': 'bi-folder-check' };

  /** All 25 sections for one equipment record: [{ id, title, icon, html }]. */
  function sections(item) {
    var e = typeof item === 'string' ? A.item(item) : item;
    if (!e) return [];
    var c = E.build(e), sch = A.school(e.school) || { title: e.school, sch: '' };
    return A.sections.map(function (s) {
      var fn = FN[s.id];
      return { id: s.id, title: s.title, icon: ICONS[s.id] || 'bi-dot', html: fn ? fn(e, c, sch) : '' };
    });
  }

  AR.acaSec = { sections: sections, icons: ICONS, kinds: KIND, kindName: kindName, levelWords: levelWords,
    h: { ul: ul, ol: ol, table: table, codeBox: codeBox, box: box, p: p, head: h, quiz: quiz, refChips: refChips } };
})();
