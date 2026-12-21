/* Course: Communication protocols for sensor nodes (original content, CC BY 4.0) */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.courses = AR.courses || [];

  var BUILD = 'PASS 2026-12-14 PlatformIO 6.1.19 atmelavr 4.2.0';

  /* ------------------------------------------------------------------ */
  /* Lesson 1: UART                                                      */
  /* ------------------------------------------------------------------ */
  var uart = {
    id: 'ls-com-uart',
    slug: 'uart',
    title: 'UART serial: frames, baud rate and voltage levels',
    minutes: 45,
    objectives: [
      'Draw a UART frame (start bit, data bits, optional parity, stop bits) and name the idle level.',
      'Calculate bit time and useful byte throughput for a given baud rate and frame format.',
      'Decide when a 5 V and a 3.3 V UART can be connected directly and when a level shifter or divider is needed.',
      'Explain the practical limits of SoftwareSerial on an Arduino Uno.'
    ],
    body: [
      '<p>A UART (universal asynchronous receiver-transmitter) sends bytes one bit at a time over a single wire per direction. There is no clock wire: both ends agree in advance on the <strong>baud rate</strong> and the <strong>frame format</strong>, and the receiver re-synchronises on every byte using the start bit.</p>',
      '<h3>The frame</h3>',
      '<p>When nothing is being sent, the TX line rests at the <em>idle</em> level, which is logic HIGH for TTL-level UARTs. Each byte is then framed like this:</p>',
      '<ol>',
      '<li><strong>Start bit</strong>: one bit time at LOW. The falling edge tells the receiver “a byte begins now”.</li>',
      '<li><strong>Data bits</strong>: usually 8, sent <em>least significant bit first</em>.</li>',
      '<li><strong>Parity bit</strong> (optional): even or odd parity lets the receiver detect a single flipped bit. It cannot correct it.</li>',
      '<li><strong>Stop bit(s)</strong>: one or two bit times at HIGH, returning the line to idle.</li>',
      '</ol>',
      '<p>The common short-hand <code>8N1</code> means 8 data bits, no parity, 1 stop bit: 10 bit times per byte. <code>8E1</code> (used by Modbus RTU by default) is 11 bit times per byte.</p>',
      '<div class="diagram">idle ‾‾‾|_S_|b0|b1|b2|b3|b4|b5|b6|b7|‾P‾|‾Stop‾|‾‾‾ idle\n(S = start bit LOW, P = optional parity, b0 = LSB sent first)</div>',
      '<h3>Baud rate and throughput</h3>',
      '<p>For a plain two-level UART the baud rate equals bits per second. One bit lasts <code>1 / baud</code> seconds, so at 9600 baud a bit is about 104.2 µs. Because every byte carries framing overhead, the payload rate is <code>baud / bits-per-frame</code>: 9600 baud with 8N1 gives at most 960 bytes per second.</p>',
      '<p>Both ends must be within a few percent of the same rate. The ATmega328P on the Uno derives its UART clock from the 16 MHz crystal; some standard rates (for example 57600 and 115200) cannot be generated exactly and carry an error of about 2 % with the Arduino core’s settings, which is why 115200 occasionally misbehaves with other devices while 9600 and 38400 are very close to exact.</p>',
      '<h3>Voltage levels: 5 V, 3.3 V and RS-232</h3>',
      '<div class="table-wrap"><table>',
      '<tr><th>Signal family</th><th>Logic 1 (idle)</th><th>Logic 0</th><th>Typical devices</th></tr>',
      '<tr><td>5 V TTL/CMOS UART</td><td>≈ 5 V</td><td>≈ 0 V</td><td>Arduino Uno (ATmega328P at 5 V)</td></tr>',
      '<tr><td>3.3 V CMOS UART</td><td>≈ 3.3 V</td><td>≈ 0 V</td><td>HC-05 module logic, ESP32, most GPS and BLE modules</td></tr>',
      '<tr><td>RS-232</td><td>−3 to −15 V</td><td>+3 to +15 V</td><td>Old PC COM ports, some industrial instruments</td></tr>',
      '</table></div>',
      '<p>Two rules cover most cases:</p>',
      '<ul>',
      '<li><strong>5 V output into a 3.3 V input</strong>: not safe for most 3.3 V parts, whose input pins are rated only a few tenths of a volt above their own supply. Use a resistor divider (for slow signals such as 9600 baud) or a level-shifter IC.</li>',
      '<li><strong>3.3 V output into a 5 V input</strong>: the ATmega328P datasheet gives a minimum input-HIGH threshold of 0.6 × V<sub>CC</sub> = 3.0 V at 5 V supply. A 3.3 V signal therefore usually works, but the margin is small; keep wires short.</li>',
      '</ul>',
      '<div class="warning">Never connect an RS-232 port (for example a DB9 COM port) directly to an Arduino pin. The voltages are inverted and can reach ±15 V. Use a MAX3232-style converter.</div>',
      '<h3>Hardware serial versus SoftwareSerial on the Uno</h3>',
      '<p>The Uno has exactly one hardware UART, on pins 0 (RX) and 1 (TX). It is also wired to the USB-to-serial chip, so anything attached to pins 0/1 shares the line with the Serial Monitor and with sketch uploads. To talk to a second device, sketches often use the <code>SoftwareSerial</code> library, which generates and samples the bits in software. It has real limits:</p>',
      '<ul>',
      '<li>Only <strong>one</strong> SoftwareSerial port can receive at a time; you choose it with <code>listen()</code>. Bytes arriving on the other ports are lost.</li>',
      '<li>Interrupts are disabled while each byte is transmitted or received, which can disturb other timing-sensitive code (servo pulses, other serial ports, the <code>millis()</code> tick at high rates).</li>',
      '<li>It supports only 8N1 frames: no parity, no 2 stop bits. That rules it out for Modbus RTU devices that require even parity.</li>',
      '<li>Reliable speeds are roughly 9600–38400 baud on a 16 MHz board; higher rates are possible but error-prone, especially when receiving.</li>',
      '<li>The receive buffer is 64 bytes. If <code>loop()</code> is blocked for longer than 64 byte-times, data is dropped.</li>',
      '</ul>',
      '<div class="note">Disconnect anything wired to pins 0 and 1 while uploading a sketch, otherwise the upload can fail.</div>'
    ].join('\n'),
    formulas: [
      {
        id: 'f-uart-throughput',
        name: 'UART payload throughput',
        expression: 'bytes/s = baud / (1 + data bits + parity bits + stop bits)',
        variables: [
          { symbol: 'baud', meaning: 'Symbol rate (equals bit rate for a UART)', unit: 'bit/s' },
          { symbol: 'data bits', meaning: 'Usually 8', unit: 'bit' },
          { symbol: 'parity bits', meaning: '0 or 1', unit: 'bit' },
          { symbol: 'stop bits', meaning: '1 or 2', unit: 'bit' }
        ],
        assumptions: ['The transmitter sends back-to-back frames with no idle gap.'],
        validity: 'Upper bound; real throughput is lower when the sender pauses between bytes.',
        example: '9600 baud, 8E1: 9600 / (1 + 8 + 1 + 1) = 9600 / 11 ≈ 872.7 bytes/s.'
      }
    ],
    examples: [
      {
        title: 'Read whole lines from the Serial Monitor (hardware UART, 8N1)',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          '// Collects characters until a newline, then echoes the whole line.',
          '// Serial Monitor: 9600 baud, line ending "Newline" or "Both NL & CR".',
          'const unsigned long BAUD = 9600;   // default frame format is 8N1',
          'char line[32];',
          'byte len = 0;',
          '',
          'void setup() {',
          '  Serial.begin(BAUD);',
          '  Serial.println(F("Type a line and press Enter"));',
          '}',
          '',
          'void loop() {',
          '  while (Serial.available() > 0) {',
          '    char c = Serial.read();',
          '    if (c == \'\\r\') continue;            // ignore carriage return',
          '    if (c == \'\\n\') {                    // end of line',
          '      line[len] = 0;                     // terminate the C string',
          '      Serial.print(F("Got: "));',
          '      Serial.println(line);',
          '      len = 0;',
          '    } else if (len < sizeof(line) - 1) {',
          '      line[len++] = c;                   // store, but never overflow',
          '    }',
          '  }',
          '}'
        ].join('\n')
      },
      {
        title: 'Two SoftwareSerial ports: only the listening one receives',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          '#include <SoftwareSerial.h>',
          '',
          '// Two 3.3 V or 5 V UART devices on software ports.',
          'SoftwareSerial portA(10, 11);  // RX, TX',
          'SoftwareSerial portB(8, 9);    // RX, TX',
          '',
          'void copyFor(SoftwareSerial &port, unsigned long ms) {',
          '  port.listen();                 // switch the single receiver to this port',
          '  unsigned long start = millis();',
          '  while (millis() - start < ms) {',
          '    while (port.available() > 0) {',
          '      Serial.write(port.read());',
          '    }',
          '  }',
          '}',
          '',
          'void setup() {',
          '  Serial.begin(115200);',
          '  portA.begin(9600);',
          '  portB.begin(9600);',
          '}',
          '',
          'void loop() {',
          '  copyFor(portA, 500);  // bytes sent by B during these 500 ms are lost',
          '  copyFor(portB, 500);',
          '}'
        ].join('\n')
      }
    ],
    mistakes: [
      'Not crossing the lines: TX must go to the other device’s RX, and RX to its TX. GND must be shared.',
      'Mismatched baud rate or frame format, which shows up as random characters rather than no characters.',
      'Feeding the Uno’s 5 V TX straight into a 3.3 V module’s RX.',
      'Using pins 0/1 for a module and then wondering why uploads fail or the Serial Monitor shows garbage.',
      'Expecting two SoftwareSerial ports to receive simultaneously.'
    ],
    summary: 'A UART frame is a LOW start bit, usually 8 data bits LSB first, optional parity and one or two HIGH stop bits. Throughput is baud divided by bits per frame. Match baud, format and voltage level, and treat SoftwareSerial on the Uno as a slow, one-receiver-at-a-time, 8N1-only port.',
    references: [
      { title: 'Arduino Docs: Universal Asynchronous Receiver-Transmitter (UART)', url: 'https://docs.arduino.cc/learn/communication/uart/' },
      { title: 'Arduino Docs: SoftwareSerial library', url: 'https://docs.arduino.cc/learn/built-in-libraries/software-serial/' }
    ],
    exercises: [
      {
        id: 'ex-com-uart-1', type: 'numeric',
        prompt: 'A sensor sends continuously at 19200 baud with 8N1 framing. What is the maximum number of payload bytes per second?',
        answer: 1920, tolerance: 1, unit: 'bytes/s',
        explanation: '8N1 uses 1 start + 8 data + 1 stop = 10 bits per byte. 19200 / 10 = 1920 bytes/s.'
      },
      {
        id: 'ex-com-uart-2', type: 'numeric',
        prompt: 'How long is one bit at 9600 baud? Give the answer in microseconds.',
        answer: 104.17, tolerance: 0.1, unit: 'µs',
        explanation: '1 / 9600 s = 0.00010417 s = 104.17 µs.'
      },
      {
        id: 'ex-com-uart-3', type: 'multi',
        prompt: 'Which statements about SoftwareSerial on an Arduino Uno are true?',
        options: [
          'Only one SoftwareSerial instance can receive at a time.',
          'It supports 8E1 frames for Modbus RTU.',
          'It disables interrupts while a byte is being sent or received.',
          'It can share pins 0 and 1 with the USB connection without conflict.'
        ],
        answer: [0, 2],
        explanation: 'SoftwareSerial receives on one port at a time (selected with listen()) and blocks interrupts during each byte. It supports only 8N1, and pins 0/1 belong to the hardware UART and USB bridge.'
      },
      {
        id: 'ex-com-uart-4', type: 'fill',
        prompt: 'When a TTL UART line is idle it rests at logic ___.',
        accept: ['high', '1', 'logic high'],
        explanation: 'The idle (and stop-bit) level is HIGH; the start bit pulls the line LOW.'
      },
      {
        id: 'ex-com-uart-5', type: 'mc',
        prompt: 'A 3.3 V GPS module must receive commands from an Arduino Uno TX pin. What is the correct approach?',
        options: [
          'Connect directly; UARTs are voltage-independent.',
          'Insert a resistor divider or level shifter between Uno TX and module RX.',
          'Swap TX and RX so the module transmits instead.',
          'Raise the baud rate so the voltage averages lower.'
        ],
        answer: 1,
        explanation: 'The Uno drives about 5 V. Most 3.3 V parts cannot accept that on an input, so the level must be reduced.'
      }
    ],
    glossary: ['g-uart', 'g-baud-rate', 'g-start-bit', 'g-parity', 'g-logic-level', 'g-softwareserial']
  };

  /* ------------------------------------------------------------------ */
  /* Lesson 2: I2C                                                       */
  /* ------------------------------------------------------------------ */
  var i2c = {
    id: 'ls-com-i2c',
    slug: 'i2c',
    title: 'I²C: a shared two-wire bus with addresses',
    minutes: 50,
    objectives: [
      'Explain why I²C lines are open-drain and why pull-up resistors are required.',
      'Size pull-up resistors from bus capacitance and the rise-time limit.',
      'Find device addresses with a scanner and resolve address conflicts.',
      'Read a register with the Arduino Wire library.'
    ],
    body: [
      '<p>I²C (Inter-Integrated Circuit) connects many chips with two shared wires: <strong>SDA</strong> (data) and <strong>SCL</strong> (clock). One controller (the Arduino) generates the clock; each target device has an address. On the Uno, SDA is A4 and SCL is A5 (also duplicated on the two pins next to AREF on R3 boards).</p>',
      '<h3>Open-drain and pull-ups</h3>',
      '<p>No device ever drives an I²C line HIGH. Each device can only pull the line LOW (open-drain) or let go. A <strong>pull-up resistor</strong> to the supply brings the line HIGH when everyone has let go. This is what makes it safe for several devices to share a wire, and what allows a slow target to hold SCL LOW (“clock stretching”).</p>',
      '<p>The AVR Wire library enables the ATmega328P’s internal pull-ups (roughly 20–50 kΩ). These are far too weak for anything but very short buses at 100 kHz. Most breakout boards carry their own pull-ups (often 4.7 kΩ or 10 kΩ); when you connect several boards those resistors are in parallel, and the total can become too strong.</p>',
      '<h3>Bus capacitance and pull-up size</h3>',
      '<p>Every wire, connector and chip input adds capacitance. The I²C specification (NXP UM10204) limits total bus capacitance to <strong>400 pF</strong> in Standard-mode (100 kHz) and Fast-mode (400 kHz). The rising edge is an RC charge, so a large resistor with a large capacitance makes edges too slow. The specification gives:</p>',
      '<ul>',
      '<li>Maximum pull-up: <code>R<sub>p(max)</sub> = t<sub>r</sub> / (0.8473 × C<sub>b</sub>)</code>, with t<sub>r</sub> = 1000 ns (Standard-mode) or 300 ns (Fast-mode).</li>',
      '<li>Minimum pull-up: <code>R<sub>p(min)</sub> = (V<sub>DD</sub> − V<sub>OL(max)</sub>) / I<sub>OL</sub></code>, with V<sub>OL(max)</sub> = 0.4 V at I<sub>OL</sub> = 3 mA.</li>',
      '</ul>',
      '<p>At 5 V the minimum is (5 − 0.4) / 0.003 ≈ 1.53 kΩ. Long cables to a sensor at the far end of a greenhouse quickly exceed 400 pF; use a bus extender (for example a P82B715-type buffer or a differential I²C extender) or move to RS-485 instead.</p>',
      '<h3>7-bit addresses</h3>',
      '<p>Most devices use a 7-bit address. Addresses 0x00–0x07 and 0x78–0x7F are reserved, leaving 0x08–0x77 for ordinary devices. On the wire, the 7 address bits are followed by a read/write bit, which is why some datasheets quote an 8-bit “write address” (for example 0xEC) for a device whose 7-bit address is 0x76. The Arduino Wire library always expects the 7-bit value.</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>Part (example)</th><th>7-bit address</th><th>How to change</th></tr>',
      '<tr><td>Bosch BME280</td><td>0x76 or 0x77</td><td>SDO pin LOW → 0x76, HIGH → 0x77</td></tr>',
      '<tr><td>DS3231 real-time clock</td><td>0x68</td><td>Fixed</td></tr>',
      '<tr><td>SSD1306 OLED display</td><td>0x3C or 0x3D</td><td>Solder jumper on most modules</td></tr>',
      '</table></div>',
      '<p>Two devices with the same address cannot share a bus. Options: change the address pin, use a second bus, or use an I²C multiplexer such as the TCA9548A, which switches between eight downstream buses.</p>',
      '<h3>The Wire library</h3>',
      '<p>A register read is a write of the register number followed by a read: <code>beginTransmission(addr)</code>, <code>write(reg)</code>, <code>endTransmission(false)</code> (repeated start, keep the bus), then <code>requestFrom(addr, n)</code> and <code>read()</code>. <code>endTransmission()</code> returns 0 on success and 2 when the address was not acknowledged. On AVR boards the Wire buffer is 32 bytes, so longer transfers must be split.</p>',
      '<div class="warning">Many cheap BME280 boards are 3.3 V only, with no regulator or level shifter. Check the board before connecting it to the Uno’s 5 V and 5 V-pulled SDA/SCL lines.</div>'
    ].join('\n'),
    formulas: [
      {
        id: 'f-i2c-rp-max',
        name: 'Maximum I²C pull-up resistance',
        expression: 'Rp(max) = tr / (0.8473 · Cb)',
        variables: [
          { symbol: 'tr', meaning: 'Maximum rise time (1000 ns Standard-mode, 300 ns Fast-mode)', unit: 's' },
          { symbol: 'Cb', meaning: 'Total bus capacitance', unit: 'F' },
          { symbol: 'Rp(max)', meaning: 'Largest pull-up that still meets the rise time', unit: 'Ω' }
        ],
        assumptions: ['Rise time measured from 30 % to 70 % of VDD, as in NXP UM10204.'],
        validity: 'Standard-mode and Fast-mode, Cb ≤ 400 pF.',
        example: 'Fast-mode, Cb = 100 pF: 300 ns / (0.8473 × 100 pF) ≈ 3.54 kΩ.'
      }
    ],
    examples: [
      {
        title: 'I²C address scanner',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          '#include <Wire.h>',
          '',
          'void setup() {',
          '  Serial.begin(115200);',
          '  Wire.begin();            // Uno: SDA = A4, SCL = A5',
          '  Wire.setClock(100000);   // Standard-mode, 100 kHz',
          '  Serial.println(F("Scanning 0x08..0x77"));',
          '  byte found = 0;',
          '  for (byte addr = 0x08; addr <= 0x77; addr++) {',
          '    Wire.beginTransmission(addr);',
          '    byte err = Wire.endTransmission();  // 0 = ACK received',
          '    if (err == 0) {',
          '      Serial.print(F("Device at 0x"));',
          '      if (addr < 16) Serial.print("0");',
          '      Serial.println(addr, HEX);',
          '      found++;',
          '    } else if (err == 4) {',
          '      Serial.print(F("Bus error at 0x"));',
          '      Serial.println(addr, HEX);',
          '    }',
          '  }',
          '  Serial.print(F("Devices found: "));',
          '  Serial.println(found);',
          '}',
          '',
          'void loop() {}'
        ].join('\n')
      },
      {
        title: 'Read the BME280 chip-ID register (0xD0) with Wire',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          '#include <Wire.h>',
          '',
          'const byte BME_ADDR = 0x76;   // 0x77 if SDO is tied HIGH',
          'const byte REG_CHIP_ID = 0xD0;',
          '',
          '// Returns the register value, or 0xFF if the device did not answer.',
          'byte readRegister(byte addr, byte reg) {',
          '  Wire.beginTransmission(addr);',
          '  Wire.write(reg);',
          '  if (Wire.endTransmission(false) != 0) return 0xFF;  // repeated start',
          '  if (Wire.requestFrom(addr, (byte)1) != 1) return 0xFF;',
          '  return Wire.read();',
          '}',
          '',
          'void setup() {',
          '  Serial.begin(115200);',
          '  Wire.begin();',
          '  byte id = readRegister(BME_ADDR, REG_CHIP_ID);',
          '  Serial.print(F("Chip ID = 0x"));',
          '  Serial.println(id, HEX);',
          '  if (id == 0x60) Serial.println(F("BME280 found"));',
          '  else if (id == 0x58) Serial.println(F("This is a BMP280 (no humidity)"));',
          '  else Serial.println(F("No BME280 at this address"));',
          '}',
          '',
          'void loop() {}'
        ].join('\n')
      }
    ],
    mistakes: [
      'Relying on the internal pull-ups for a bus with long wires.',
      'Stacking many breakout boards, each with its own pull-ups, until the parallel resistance is below the minimum.',
      'Using the 8-bit “write address” from a datasheet in Wire.beginTransmission().',
      'Running an I²C bus several metres through a polytunnel; I²C is a board-level bus.',
      'Confusing a BMP280 (chip ID 0x58, no humidity) with a BME280 (chip ID 0x60).'
    ],
    summary: 'I²C shares SDA and SCL between many addressed devices using open-drain outputs and pull-ups. Keep total capacitance below 400 pF, size pull-ups between Rp(min) and Rp(max), use 7-bit addresses 0x08–0x77 with Wire, and resolve duplicate addresses with address pins or a multiplexer.',
    references: [
      { title: 'NXP UM10204: I2C-bus specification and user manual', url: 'https://www.nxp.com/docs/en/user-guide/UM10204.pdf' },
      { title: 'Arduino Docs: Inter-Integrated Circuit (I2C) Protocol', url: 'https://docs.arduino.cc/learn/communication/wire/' }
    ],
    exercises: [
      {
        id: 'ex-com-i2c-1', type: 'numeric',
        prompt: 'A Standard-mode (100 kHz) bus has Cb = 200 pF. What is the maximum pull-up resistance? Answer in kΩ.',
        answer: 5.90, tolerance: 0.05, unit: 'kΩ',
        explanation: 'Rp(max) = 1000 ns / (0.8473 × 200 pF) = 1e-6 / 1.6946e-10 ≈ 5901 Ω ≈ 5.90 kΩ.'
      },
      {
        id: 'ex-com-i2c-2', type: 'numeric',
        prompt: 'Three breakout boards on one bus each have 10 kΩ pull-ups on SDA. What is the effective SDA pull-up? Answer in kΩ.',
        answer: 3.33, tolerance: 0.02, unit: 'kΩ',
        explanation: 'Equal resistors in parallel: 10 kΩ / 3 ≈ 3.33 kΩ.'
      },
      {
        id: 'ex-com-i2c-3', type: 'mc',
        prompt: 'You need two BME280 sensors on one Uno I²C bus. What is the simplest fix for the address conflict?',
        options: [
          'Give both the same address; the bus arbitrates.',
          'Tie SDO HIGH on one board so it answers at 0x77 and the other at 0x76.',
          'Increase the clock to 400 kHz.',
          'Remove the pull-up resistors from one board.'
        ],
        answer: 1,
        explanation: 'The BME280 address is 0x76 with SDO LOW and 0x77 with SDO HIGH, so two sensors can share a bus.'
      },
      {
        id: 'ex-com-i2c-4', type: 'fill',
        prompt: 'I²C outputs can only pull a line LOW; this output type is called ___.',
        accept: ['open-drain', 'open drain', 'open-collector', 'open collector'],
        explanation: 'Open-drain (open-collector for bipolar parts) outputs need a pull-up to create the HIGH level.'
      },
      {
        id: 'ex-com-i2c-5', type: 'short',
        prompt: 'What is the maximum total bus capacitance allowed by the I²C specification for Standard-mode and Fast-mode? (number and unit, e.g. "100 pf")',
        accept: ['400 pf', '400pf', '400 picofarads', '400'],
        explanation: 'UM10204 limits Cb to 400 pF in Standard-mode and Fast-mode.'
      }
    ],
    glossary: ['g-i2c', 'g-open-drain', 'g-pull-up', 'g-i2c-address']
  };

  /* ------------------------------------------------------------------ */
  /* Lesson 3: SPI                                                       */
  /* ------------------------------------------------------------------ */
  var spi = {
    id: 'ls-com-spi',
    slug: 'spi',
    title: 'SPI: clock modes, chip select and bit order',
    minutes: 40,
    objectives: [
      'Name the four SPI signals and the Uno pins that carry them.',
      'Choose the correct SPI mode (0–3) from a datasheet’s clock polarity and phase.',
      'Use SPI.beginTransaction() with chip select to read a register.'
    ],
    body: [
      '<p>SPI (Serial Peripheral Interface) is a fast, full-duplex, clocked bus. The controller drives the clock and selects one target at a time with a dedicated <strong>chip-select</strong> line.</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>Signal</th><th>Also called</th><th>Direction</th><th>Uno pin</th></tr>',
      '<tr><td>SCK</td><td>SCLK</td><td>Controller → target</td><td>D13</td></tr>',
      '<tr><td>COPI</td><td>MOSI</td><td>Controller → target</td><td>D11</td></tr>',
      '<tr><td>CIPO</td><td>MISO</td><td>Target → controller</td><td>D12</td></tr>',
      '<tr><td>CS</td><td>SS, CSB, nCS</td><td>Controller → target, active LOW</td><td>Any pin; D10 by convention</td></tr>',
      '</table></div>',
      '<p>Each clock edge moves one bit in each direction at the same time, so every <code>SPI.transfer()</code> both sends and receives one byte. To read a register you send the register address and then send a dummy byte while the target shifts the answer out.</p>',
      '<h3>Modes 0–3</h3>',
      '<p>Two settings describe the clock: <strong>CPOL</strong> (idle level of SCK) and <strong>CPHA</strong> (whether data is sampled on the first or second edge after CS goes LOW).</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>Mode</th><th>CPOL</th><th>CPHA</th><th>SCK idle</th><th>Data sampled on</th></tr>',
      '<tr><td>0</td><td>0</td><td>0</td><td>LOW</td><td>Rising edge</td></tr>',
      '<tr><td>1</td><td>0</td><td>1</td><td>LOW</td><td>Falling edge</td></tr>',
      '<tr><td>2</td><td>1</td><td>0</td><td>HIGH</td><td>Falling edge</td></tr>',
      '<tr><td>3</td><td>1</td><td>1</td><td>HIGH</td><td>Rising edge</td></tr>',
      '</table></div>',
      '<p>The target’s datasheet states the mode (sometimes only as a timing diagram). The Bosch BME280, for example, accepts mode 0 and mode 3. Most sensors send the <strong>most significant bit first</strong> (MSBFIRST).</p>',
      '<h3>Chip select and sharing the bus</h3>',
      '<ul>',
      '<li>Each target has its own CS pin; SCK, COPI and CIPO are shared.</li>',
      '<li>Keep every unused CS HIGH. Make every CS pin an OUTPUT and drive it HIGH in <code>setup()</code> before the first transfer.</li>',
      '<li>A target that does not release CIPO when deselected (some SD-card modules with poor level shifters) will corrupt reads from other targets.</li>',
      '<li>On the Uno, pin D10 must stay an OUTPUT while the SPI hardware is in controller mode, even if you use another pin for CS.</li>',
      '</ul>',
      '<p><code>SPISettings(clockHz, bitOrder, mode)</code> bundles speed, order and mode. Wrap each exchange in <code>SPI.beginTransaction()</code> / <code>SPI.endTransaction()</code> so that libraries using different settings can share the bus. The Uno’s SPI clock can reach 8 MHz (half the 16 MHz system clock); long jumper wires usually need 1 MHz or less.</p>'
    ].join('\n'),
    examples: [
      {
        title: 'Read the BME280 chip ID over SPI (mode 0, MSB first)',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          '#include <SPI.h>',
          '',
          '// BME280 in SPI mode: CSB -> D10, SCK -> D13, SDI -> D11, SDO -> D12.',
          '// Use a 5 V-tolerant breakout or a level shifter.',
          'const byte CS_PIN = 10;',
          'SPISettings bmeSpi(1000000, MSBFIRST, SPI_MODE0);  // 1 MHz',
          '',
          'byte readRegister(byte reg) {',
          '  SPI.beginTransaction(bmeSpi);',
          '  digitalWrite(CS_PIN, LOW);           // select the target',
          '  SPI.transfer(reg | 0x80);            // bit 7 = 1 means "read"',
          '  byte value = SPI.transfer(0x00);     // dummy byte clocks the answer out',
          '  digitalWrite(CS_PIN, HIGH);          // deselect',
          '  SPI.endTransaction();',
          '  return value;',
          '}',
          '',
          'void setup() {',
          '  Serial.begin(115200);',
          '  pinMode(CS_PIN, OUTPUT);',
          '  digitalWrite(CS_PIN, HIGH);          // idle: not selected',
          '  SPI.begin();',
          '  byte id = readRegister(0xD0);',
          '  Serial.print(F("Chip ID = 0x"));',
          '  Serial.println(id, HEX);             // 0x60 for a BME280',
          '}',
          '',
          'void loop() {}'
        ].join('\n')
      }
    ],
    mistakes: [
      'Choosing the mode by trial and error instead of reading CPOL/CPHA from the datasheet.',
      'Leaving a second target’s CS floating so two devices drive CIPO at once.',
      'Forgetting that SPI.transfer() returns the byte received during that transfer.',
      'Running 8 MHz over 30 cm jumper wires.'
    ],
    summary: 'SPI uses SCK, COPI, CIPO and one active-LOW chip select per target. The mode number encodes clock polarity and phase; most parts are MSB first. Use SPISettings inside beginTransaction()/endTransaction(), and keep all unused chip selects HIGH.',
    references: [
      { title: 'Arduino Docs: Serial Peripheral Interface (SPI)', url: 'https://docs.arduino.cc/learn/communication/spi/' }
    ],
    exercises: [
      {
        id: 'ex-com-spi-1', type: 'mc',
        prompt: 'A datasheet says: SCK idles HIGH and data is sampled on the rising edge. Which SPI mode is this?',
        options: ['Mode 0', 'Mode 1', 'Mode 2', 'Mode 3'],
        answer: 3,
        explanation: 'Idle HIGH means CPOL = 1. With CPOL = 1, the first edge is falling; sampling on the second (rising) edge means CPHA = 1. CPOL 1 + CPHA 1 = mode 3.'
      },
      {
        id: 'ex-com-spi-2', type: 'multi',
        prompt: 'Which lines are shared between all targets on an SPI bus?',
        options: ['SCK', 'COPI (MOSI)', 'CIPO (MISO)', 'CS'],
        answer: [0, 1, 2],
        explanation: 'Clock and both data lines are shared. Each target has its own chip-select line.'
      },
      {
        id: 'ex-com-spi-3', type: 'numeric',
        prompt: 'At an SPI clock of 1 MHz, how long does transferring one byte take (ignoring gaps)? Answer in microseconds.',
        answer: 8, tolerance: 0, unit: 'µs',
        explanation: 'One bit per clock period: 8 bits × 1 µs = 8 µs.'
      },
      {
        id: 'ex-com-spi-4', type: 'fill',
        prompt: 'The SPISettings argument MSBFIRST means the ___ significant bit is sent first.',
        accept: ['most'],
        explanation: 'MSB = most significant bit.'
      }
    ],
    glossary: ['g-spi', 'g-chip-select', 'g-spi-mode']
  };

  /* ------------------------------------------------------------------ */
  /* Lesson 4: RS-485 and Modbus RTU                                     */
  /* ------------------------------------------------------------------ */
  var modbus = {
    id: 'ls-com-rs485-modbus',
    slug: 'rs485-modbus-rtu',
    title: 'RS-485 and Modbus RTU',
    minutes: 70,
    objectives: [
      'Wire a two-wire RS-485 bus with correct termination and driver-enable control.',
      'Build a Modbus RTU “read holding registers” (0x03) request frame byte by byte.',
      'Compute CRC-16/MODBUS by hand and in code, and transmit it in the right byte order.',
      'Convert between documented register numbers (4xxxx) and on-the-wire addresses.'
    ],
    body: [
      '<p>Sensors in a barn, a borehole or along an irrigation line are often tens or hundreds of metres from the controller. I²C cannot do that and a plain UART becomes unreliable. <strong>RS-485</strong> solves the electrical problem; <strong>Modbus RTU</strong> is the most common protocol run over it in agriculture and industry (soil probes, energy meters, VFDs, weather sensors).</p>',
      '<h3>RS-485 electrical layer</h3>',
      '<ul>',
      '<li><strong>Differential pair</strong>: data is the voltage difference between lines A and B. Noise picked up equally on both wires cancels. Receivers must resolve a difference as small as ±200 mV.</li>',
      '<li><strong>Twisted pair cable</strong> with about 120 Ω characteristic impedance, run as a single daisy-chain (line), not a star.</li>',
      '<li><strong>Termination</strong>: one 120 Ω resistor across A–B at <em>each physical end</em> of the line — two in total, none in the middle. Very short, slow buses can work without, but long runs reflect and corrupt data.</li>',
      '<li><strong>Fail-safe biasing</strong>: a pull-up on A and pull-down on B (often fitted on one node) keeps the idle bus at a defined level.</li>',
      '<li>The standard allows 32 “unit loads”; modern 1/8-load transceivers allow up to 256 nodes. Around 1200 m is practical at low baud rates.</li>',
      '<li><strong>Share a ground/reference</strong> wire as well. “Two-wire” RS-485 still needs a common reference to stay within the receivers’ common-mode range.</li>',
      '</ul>',
      '<h3>Half duplex: DE and RE</h3>',
      '<p>Two-wire RS-485 is <strong>half-duplex</strong>: only one node may drive the pair at a time. A transceiver such as the MAX485 has a Driver Enable (DE, active HIGH) and a Receiver Enable (RE, active LOW). Tying DE and /RE together gives one control pin: HIGH = transmit, LOW = listen. The controller must raise it before sending and lower it <em>only after the last stop bit has left the UART</em>. With hardware Serial, <code>Serial.flush()</code> waits until transmission is complete.</p>',
      '<h3>Modbus RTU framing</h3>',
      '<p>Modbus is a request–response protocol: one client (historically “master”) asks, one server (“slave”) at a given address answers. In RTU mode the frame is binary:</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>Field</th><th>Size</th><th>Notes</th></tr>',
      '<tr><td>Address</td><td>1 byte</td><td>1–247 for servers; 0 = broadcast (no reply)</td></tr>',
      '<tr><td>Function code</td><td>1 byte</td><td>0x03 read holding registers, 0x04 read input registers, 0x06 write single register, 0x10 write multiple registers</td></tr>',
      '<tr><td>Data</td><td>0–252 bytes</td><td>Depends on the function; 16-bit values are big-endian (high byte first)</td></tr>',
      '<tr><td>CRC</td><td>2 bytes</td><td>CRC-16/MODBUS, sent <strong>low byte first</strong></td></tr>',
      '</table></div>',
      '<p>Frames are separated by at least 3.5 character times of silence; inside a frame, gaps must not exceed 1.5 character times. The specification’s default serial format is 8E1 (even parity); 8N1 is only allowed with 2 stop bits, although many devices accept 8N1 anyway — always check the device manual. At 9600 baud and 11-bit characters, 3.5 characters ≈ 4.0 ms. Above 19200 baud the specification fixes the gap at 1.75 ms.</p>',
      '<h3>Function 0x03: read holding registers</h3>',
      '<p>Request: <code>address, 0x03, start-address (2 bytes), quantity (2 bytes), CRC (2 bytes)</code>. Up to 125 registers may be requested. Response: <code>address, 0x03, byte-count, register values (2 bytes each), CRC</code>. If the server rejects the request it answers with the function code plus 0x80 (0x83) and an exception code (e.g. 0x02 illegal data address).</p>',
      '<div class="note">Device manuals often list registers as “40001, 40002 …”. The leading 4 means holding register and the numbering starts at 1, so register 40001 is sent on the wire as address <code>0x0000</code>. Being off by one here is the most common Modbus bug.</div>',
      '<h3>CRC-16/MODBUS</h3>',
      '<p>The CRC is computed over every byte from the address to the end of the data:</p>',
      '<ol>',
      '<li>Start with CRC = 0xFFFF.</li>',
      '<li>For each byte: CRC = CRC XOR byte.</li>',
      '<li>Repeat 8 times: if the lowest bit of CRC is 1, shift right by one and XOR with <strong>0xA001</strong>; otherwise just shift right by one.</li>',
      '<li>After the last byte, transmit the low byte of CRC, then the high byte.</li>',
      '</ol>',
      '<p>0xA001 is the bit-reversed (“reflected”) form of the polynomial 0x8005; shifting right instead of left processes each byte LSB first, which matches the UART bit order.</p>',
      '<h4>Worked example</h4>',
      '<p>Read 2 holding registers starting at address 0x0000 from server 1. Message bytes: <code>01 03 00 00 00 02</code>. The CRC register after each byte is:</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>Byte processed</th><th>CRC after the byte</th></tr>',
      '<tr><td>(start)</td><td>0xFFFF</td></tr>',
      '<tr><td>0x01</td><td>0x807E</td></tr>',
      '<tr><td>0x03</td><td>0x2140</td></tr>',
      '<tr><td>0x00</td><td>0xF020</td></tr>',
      '<tr><td>0x00</td><td>0xD8F1</td></tr>',
      '<tr><td>0x00</td><td>0x8419</td></tr>',
      '<tr><td>0x02</td><td>0x0BC4</td></tr>',
      '</table></div>',
      '<p>Final CRC = 0x0BC4. Low byte first, so the complete frame on the wire is <code>01 03 00 00 00 02 C4 0B</code>. A second check value from the Modbus application protocol specification: <code>11 03 00 6B 00 03</code> (server 17, read 3 registers from 0x006B) has CRC 0x8776, sent as <code>76 87</code>.</p>',
      '<div class="info">A quick self-test: running the same CRC algorithm over a complete frame <em>including</em> its two CRC bytes gives 0x0000. Receivers can use this to validate frames.</div>'
    ].join('\n'),
    formulas: [
      {
        id: 'f-modbus-gap',
        name: 'Modbus RTU inter-frame silence',
        expression: 't(3.5 char) = 3.5 × bits per character / baud',
        variables: [
          { symbol: 'bits per character', meaning: '11 for 8E1, 8O1 or 8N2', unit: 'bit' },
          { symbol: 'baud', meaning: 'Line speed', unit: 'bit/s' }
        ],
        assumptions: ['Baud rate ≤ 19200; above that the specification recommends a fixed 1.75 ms.'],
        validity: 'Modbus over Serial Line V1.02, RTU mode.',
        example: '9600 baud, 8E1: 3.5 × 11 / 9600 = 0.00401 s ≈ 4.01 ms.'
      }
    ],
    examples: [
      {
        title: 'Build a 0x03 request and its CRC, print it in hex',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          '// CRC-16/MODBUS: init 0xFFFF, reflected polynomial 0xA001.',
          'uint16_t modbusCrc(const uint8_t *data, uint8_t len) {',
          '  uint16_t crc = 0xFFFF;',
          '  for (uint8_t i = 0; i < len; i++) {',
          '    crc ^= data[i];',
          '    for (uint8_t bit = 0; bit < 8; bit++) {',
          '      if (crc & 0x0001) crc = (crc >> 1) ^ 0xA001;',
          '      else crc = crc >> 1;',
          '    }',
          '  }',
          '  return crc;',
          '}',
          '',
          '// Fills frame[0..7]; returns the frame length (8).',
          'uint8_t buildReadHolding(uint8_t *frame, uint8_t server, uint16_t start, uint16_t qty) {',
          '  frame[0] = server;',
          '  frame[1] = 0x03;                 // read holding registers',
          '  frame[2] = highByte(start);',
          '  frame[3] = lowByte(start);',
          '  frame[4] = highByte(qty);',
          '  frame[5] = lowByte(qty);',
          '  uint16_t crc = modbusCrc(frame, 6);',
          '  frame[6] = lowByte(crc);          // CRC low byte goes first',
          '  frame[7] = highByte(crc);',
          '  return 8;',
          '}',
          '',
          'void setup() {',
          '  Serial.begin(115200);',
          '  uint8_t frame[8];',
          '  uint8_t n = buildReadHolding(frame, 1, 0x0000, 2);',
          '  for (uint8_t i = 0; i < n; i++) {',
          '    if (frame[i] < 16) Serial.print("0");',
          '    Serial.print(frame[i], HEX);',
          '    Serial.print(" ");',
          '  }',
          '  Serial.println();                  // expected: 01 03 00 00 00 02 C4 0B',
          '  Serial.print(F("CRC over whole frame = "));',
          '  Serial.println(modbusCrc(frame, n), HEX);  // expected: 0',
          '}',
          '',
          'void loop() {}'
        ].join('\n')
      },
      {
        title: 'Poll a Modbus RTU sensor through a MAX485 (hardware Serial, 8E1)',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          '// MAX485 module: RO -> D0 (RX), DI -> D1 (TX), DE + /RE tied -> D2.',
          '// Debug text goes out on D9 (SoftwareSerial TX) to a USB-serial adapter,',
          '// because the hardware UART is busy with RS-485.',
          '// Unplug the module from D0/D1 while uploading.',
          '#include <SoftwareSerial.h>',
          '',
          'const uint8_t PIN_DE_RE = 2;',
          'SoftwareSerial dbg(8, 9);   // RX unused, TX = D9',
          '',
          'uint16_t modbusCrc(const uint8_t *data, uint8_t len) {',
          '  uint16_t crc = 0xFFFF;',
          '  for (uint8_t i = 0; i < len; i++) {',
          '    crc ^= data[i];',
          '    for (uint8_t b = 0; b < 8; b++) crc = (crc & 1) ? (crc >> 1) ^ 0xA001 : crc >> 1;',
          '  }',
          '  return crc;',
          '}',
          '',
          '// Reads qty (1..4) holding registers. Returns true on a valid reply.',
          'bool readHolding(uint8_t server, uint16_t start, uint8_t qty, uint16_t *out) {',
          '  uint8_t req[8] = { server, 0x03, highByte(start), lowByte(start), 0, qty, 0, 0 };',
          '  uint16_t crc = modbusCrc(req, 6);',
          '  req[6] = lowByte(crc);',
          '  req[7] = highByte(crc);',
          '',
          '  while (Serial.available()) Serial.read();   // discard stale bytes',
          '  digitalWrite(PIN_DE_RE, HIGH);              // driver on',
          '  Serial.write(req, 8);',
          '  Serial.flush();                             // wait for the last stop bit',
          '  digitalWrite(PIN_DE_RE, LOW);               // back to receive',
          '',
          '  const uint8_t expected = 5 + 2 * qty;       // addr, fc, count, data, crc(2)',
          '  uint8_t resp[13];',
          '  uint8_t n = 0;',
          '  unsigned long t0 = millis();',
          '  while (n < expected && millis() - t0 < 200) {  // 200 ms reply timeout',
          '    if (Serial.available()) resp[n++] = Serial.read();',
          '  }',
          '  if (n != expected) return false;',
          '  if (modbusCrc(resp, n) != 0) return false;  // CRC over whole frame must be 0',
          '  if (resp[0] != server || resp[1] != 0x03 || resp[2] != 2 * qty) return false;',
          '  for (uint8_t i = 0; i < qty; i++) {',
          '    out[i] = ((uint16_t)resp[3 + 2 * i] << 8) | resp[4 + 2 * i];',
          '  }',
          '  return true;',
          '}',
          '',
          'void setup() {',
          '  pinMode(PIN_DE_RE, OUTPUT);',
          '  digitalWrite(PIN_DE_RE, LOW);',
          '  Serial.begin(9600, SERIAL_8E1);   // Modbus default: even parity',
          '  dbg.begin(9600);',
          '}',
          '',
          'void loop() {',
          '  uint16_t regs[2];',
          '  if (readHolding(1, 0x0000, 2, regs)) {',
          '    dbg.print(F("reg0="));',
          '    dbg.print(regs[0]);',
          '    dbg.print(F(" reg1="));',
          '    dbg.println(regs[1]);',
          '  } else {',
          '    dbg.println(F("no valid reply"));',
          '  }',
          '  delay(1000);',
          '}'
        ].join('\n')
      }
    ],
    mistakes: [
      'Sending the CRC high byte first. Modbus RTU sends the CRC low byte first, unlike the register values.',
      'Requesting register 40001 as address 40001 (0x9C41) instead of 0x0000.',
      'Dropping DE before the UART has finished shifting out the last byte, which truncates the CRC.',
      'Fitting a 120 Ω terminator at every node instead of only at the two ends.',
      'Swapping A and B. Manufacturers do not agree on the naming; if nothing answers, try swapping them.',
      'Using SoftwareSerial for a device that requires even parity.'
    ],
    summary: 'RS-485 carries a UART signal differentially over a terminated twisted pair; two-wire buses are half-duplex and need DE/RE control. A Modbus RTU frame is address, function code, data and a CRC-16/MODBUS (init 0xFFFF, reflected polynomial 0xA001) sent low byte first. Reading 2 registers from 0x0000 on server 1 is 01 03 00 00 00 02 C4 0B.',
    references: [
      { title: 'Modbus Organization: specifications page', url: 'https://www.modbus.org/specs.php' },
      { title: 'Modbus Application Protocol Specification V1.1b3 (PDF)', url: 'https://www.modbus.org/docs/Modbus_Application_Protocol_V1_1b3.pdf' },
      { title: 'Modbus over Serial Line Specification and Implementation Guide V1.02 (PDF)', url: 'https://www.modbus.org/docs/Modbus_over_serial_line_V1_02.pdf' }
    ],
    exercises: [
      {
        id: 'ex-com-modbus-1', type: 'mc',
        prompt: 'What is the complete Modbus RTU frame to read 2 holding registers starting at address 0x0000 from server 1?',
        options: [
          '01 03 00 00 00 02 0B C4',
          '01 03 00 00 00 02 C4 0B',
          '01 04 00 00 00 02 71 CB',
          '03 01 00 00 00 02 C4 0B'
        ],
        answer: 1,
        explanation: 'Address 01, function 03, start 00 00, quantity 00 02. CRC-16/MODBUS over those six bytes is 0x0BC4, transmitted low byte first: C4 0B.'
      },
      {
        id: 'ex-com-modbus-2', type: 'fill',
        prompt: 'In the bitwise CRC-16/MODBUS algorithm, when the lowest bit is 1 the register is shifted right and XORed with 0x___.',
        accept: ['a001'],
        explanation: '0xA001 is the reflected form of polynomial 0x8005.'
      },
      {
        id: 'ex-com-modbus-3', type: 'numeric',
        prompt: 'An RS-485 line runs from the controller to the last sensor. How many 120 Ω termination resistors should be fitted in total?',
        answer: 2, tolerance: 0, unit: 'resistors',
        explanation: 'One at each physical end of the line: 2 in total.'
      },
      {
        id: 'ex-com-modbus-4', type: 'numeric',
        prompt: 'Calculate the minimum inter-frame silence (3.5 characters) for Modbus RTU at 9600 baud, 8E1. Answer in milliseconds.',
        answer: 4.01, tolerance: 0.02, unit: 'ms',
        explanation: '8E1 = 11 bits per character. 3.5 × 11 / 9600 = 0.004010 s = 4.01 ms.'
      },
      {
        id: 'ex-com-modbus-5', type: 'short',
        prompt: 'A manual lists “40011” for the moisture value. What on-the-wire register address (decimal) do you put in a 0x03 request?',
        accept: ['10', '0x000a', '0x0a', '0xa'],
        explanation: '4xxxx numbering is 1-based: 40011 − 40001 = 10 (0x000A).'
      },
      {
        id: 'ex-com-modbus-6', type: 'multi',
        prompt: 'Which statements about two-wire RS-485 are true?',
        options: [
          'It is half-duplex: one node transmits at a time.',
          'The data is the voltage difference between A and B.',
          'A star wiring topology is preferred.',
          'A common reference (ground) wire is still recommended.'
        ],
        answer: [0, 1, 3],
        explanation: 'RS-485 is differential and, on two wires, half-duplex. It should be wired as a daisy-chain line, not a star, and a reference conductor keeps nodes within the common-mode range.'
      }
    ],
    glossary: ['g-rs485', 'g-differential-signalling', 'g-termination', 'g-half-duplex', 'g-modbus-rtu', 'g-function-code', 'g-holding-register', 'g-crc']
  };

  /* ------------------------------------------------------------------ */
  /* Lesson 5: Bluetooth Classic SPP with HC-05                          */
  /* ------------------------------------------------------------------ */
  var hc05 = {
    id: 'ls-com-hc05-spp',
    slug: 'bluetooth-classic-hc05',
    title: 'Bluetooth Classic SPP with the HC-05',
    minutes: 50,
    objectives: [
      'Explain what the Serial Port Profile (SPP) provides and which phones support it.',
      'Wire an HC-05 to a 5 V Uno with a voltage divider on the module’s RX.',
      'Enter AT command mode and read or change name, PIN and baud rate.'
    ],
    body: [
      '<p>The <strong>HC-05</strong> is a low-cost Bluetooth Classic (BR/EDR) module that implements the <strong>Serial Port Profile (SPP)</strong>. Once a phone or PC connects, whatever the Arduino writes to the module’s RX pin appears as a serial stream on the other side, and vice versa. To the sketch it is just a UART.</p>',
      '<div class="note">SPP is a Bluetooth Classic profile. Android phones support it. iPhones do not let ordinary apps use SPP with modules like the HC-05; for iOS you need a BLE module instead (see the next lesson). The HC-05 does not do BLE.</div>',
      '<h3>Pins and levels</h3>',
      '<p>The bare HC-05 radio board runs at 3.3 V. Most hobby modules mount it on a carrier with a regulator, so VCC accepts about 3.6–6 V, but the <strong>RXD/TXD logic stays 3.3 V</strong>.</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>HC-05 pin</th><th>Connect to (Uno)</th><th>Notes</th></tr>',
      '<tr><td>VCC</td><td>5V</td><td>Via the carrier board’s regulator</td></tr>',
      '<tr><td>GND</td><td>GND</td><td>Common ground</td></tr>',
      '<tr><td>TXD</td><td>D10 (SoftwareSerial RX)</td><td>3.3 V output; the Uno reads it as HIGH (threshold 3.0 V)</td></tr>',
      '<tr><td>RXD</td><td>D11 (SoftwareSerial TX) through a divider</td><td>D11 → 1 kΩ → RXD; RXD → 2 kΩ → GND</td></tr>',
      '<tr><td>EN / KEY</td><td>3.3 V only when entering AT mode</td><td>Or hold the small button on the carrier</td></tr>',
      '<tr><td>STATE</td><td>Optional input</td><td>HIGH while a connection is active (on most carrier boards)</td></tr>',
      '</table></div>',
      '<p>The divider output is 5 V × 2 kΩ / (1 kΩ + 2 kΩ) = 3.33 V, a safe HIGH for the module. A 1 kΩ / 2.2 kΩ or 10 kΩ / 20 kΩ pair works too; keep the values low enough that edges at 38400 baud remain sharp.</p>',
      '<h3>Data mode and AT mode</h3>',
      '<ul>',
      '<li><strong>Data mode</strong> (normal power-up): the module is discoverable and passes data through. Most modules ship at <strong>9600 baud, 8N1</strong>, name “HC-05”, pairing <strong>PIN 1234</strong> (some batches use 0000). The LED blinks fast while waiting and gives short double blinks when connected.</li>',
      '<li><strong>AT mode</strong>: hold KEY/EN HIGH (or press the button) while applying power. The LED blinks slowly (about once every 2 s) and the module accepts commands at a fixed <strong>38400 baud</strong>, regardless of the data-mode setting. Commands end with CR LF.</li>',
      '</ul>',
      '<div class="table-wrap"><table>',
      '<tr><th>Command</th><th>Purpose</th></tr>',
      '<tr><td><code>AT</code></td><td>Test; answers <code>OK</code></td></tr>',
      '<tr><td><code>AT+NAME?</code> / <code>AT+NAME=FIELD-NODE-01</code></td><td>Read / set the Bluetooth name</td></tr>',
      '<tr><td><code>AT+PSWD?</code></td><td>Read the pairing PIN (some firmware uses <code>AT+PIN</code> or needs quotes when setting)</td></tr>',
      '<tr><td><code>AT+UART?</code> / <code>AT+UART=9600,0,0</code></td><td>Read / set data-mode baud, stop bits, parity</td></tr>',
      '<tr><td><code>AT+ROLE?</code></td><td>0 = slave (default), 1 = master</td></tr>',
      '<tr><td><code>AT+ORGL</code></td><td>Restore factory settings</td></tr>',
      '</table></div>',
      '<p>Command sets differ slightly between firmware versions and clones; if a command returns <code>ERROR(0)</code>, check the module’s own command sheet.</p>',
      '<div class="warning">Change the default PIN on anything deployed in the field. With PIN 1234, anyone within range can pair and send commands to your node.</div>'
    ].join('\n'),
    examples: [
      {
        title: 'USB ↔ HC-05 bridge for AT commands (38400 baud)',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          '// Power the HC-05 with KEY/EN held HIGH to enter AT mode.',
          '// Serial Monitor: 9600 baud, line ending "Both NL & CR".',
          '#include <SoftwareSerial.h>',
          '',
          'SoftwareSerial bt(10, 11);  // RX <- HC-05 TXD, TX -> divider -> HC-05 RXD',
          '',
          'void setup() {',
          '  Serial.begin(9600);',
          '  bt.begin(38400);           // AT mode uses 38400 baud on the HC-05',
          '  Serial.println(F("Type AT and press Enter; expect OK"));',
          '}',
          '',
          'void loop() {',
          '  if (bt.available()) Serial.write(bt.read());',
          '  if (Serial.available()) bt.write(Serial.read());',
          '}'
        ].join('\n')
      },
      {
        title: 'Typical AT session',
        lang: 'text',
        runnable: false,
        code: [
          '> AT',
          'OK',
          '> AT+NAME?',
          '+NAME:HC-05',
          'OK',
          '> AT+NAME=FIELD-NODE-01',
          'OK',
          '> AT+UART?',
          '+UART:9600,0,0',
          'OK'
        ].join('\n')
      }
    ],
    mistakes: [
      'Talking to the module in AT mode at 9600 baud (AT mode is 38400).',
      'Sending AT commands without CR LF line endings.',
      'Connecting Uno TX straight to HC-05 RXD with no divider.',
      'Trying to find the HC-05 from an iPhone or from a BLE-only scanner app.',
      'Leaving the module wired to pins 0/1 during upload.'
    ],
    summary: 'The HC-05 is a Bluetooth Classic SPP module: a wireless UART for Android and PCs. Its logic is 3.3 V, so feed its RXD through a 1 kΩ/2 kΩ divider. Data mode defaults to 9600 8N1 and PIN 1234; AT mode (KEY HIGH at power-up) runs at 38400 baud.',
    references: [
      { title: 'Bluetooth SIG: Specifications', url: 'https://www.bluetooth.com/specifications/specs/' },
      { title: 'Android Developers: Bluetooth overview', url: 'https://developer.android.com/develop/connectivity/bluetooth' }
    ],
    exercises: [
      {
        id: 'ex-com-hc05-1', type: 'numeric',
        prompt: 'An Uno TX pin at 5.0 V feeds a divider of 1 kΩ (top) and 2 kΩ (bottom). What voltage reaches HC-05 RXD?',
        answer: 3.33, tolerance: 0.02, unit: 'V',
        explanation: 'Vout = 5.0 × 2 / (1 + 2) = 3.33 V.'
      },
      {
        id: 'ex-com-hc05-2', type: 'mc',
        prompt: 'At what baud rate does an HC-05 accept AT commands after powering up with KEY held HIGH?',
        options: ['9600', '19200', '38400', '115200'],
        answer: 2,
        explanation: 'Full AT mode on the HC-05 uses 38400 baud regardless of the data-mode setting.'
      },
      {
        id: 'ex-com-hc05-3', type: 'short',
        prompt: 'Name the Bluetooth Classic profile the HC-05 uses to emulate a serial cable (abbreviation).',
        accept: ['spp', 'serial port profile'],
        explanation: 'SPP, the Serial Port Profile, built on RFCOMM.'
      },
      {
        id: 'ex-com-hc05-4', type: 'multi',
        prompt: 'Which are typical factory defaults of an HC-05 module?',
        options: ['Data mode 9600 baud 8N1', 'PIN 1234', 'BLE advertising enabled', 'Role = slave'],
        answer: [0, 1, 3],
        explanation: 'Most modules ship at 9600 8N1, PIN 1234 (some 0000), slave role. The HC-05 has no BLE.'
      }
    ],
    glossary: ['g-hc05', 'g-spp', 'g-voltage-divider', 'g-at-command']
  };

  /* ------------------------------------------------------------------ */
  /* Lesson 6: BLE GATT concepts                                         */
  /* ------------------------------------------------------------------ */
  var ble = {
    id: 'ls-com-ble-gatt',
    slug: 'ble-gatt-concepts',
    title: 'Bluetooth Low Energy: GATT concepts',
    minutes: 40,
    objectives: [
      'Distinguish central/peripheral (GAP roles) from client/server (GATT roles).',
      'Describe a GATT database of services, characteristics and descriptors.',
      'Tell 16-bit SIG-assigned UUIDs from 128-bit custom UUIDs.',
      'Explain how notifications are enabled and why they save energy.'
    ],
    body: [
      '<p>Bluetooth Low Energy (BLE) is not a faster or newer SPP. It is a different protocol stack designed for small, infrequent data exchanges on very little power. It has no built-in “serial cable”; instead, devices expose a small <strong>database of values</strong>.</p>',
      '<div class="note">This lesson is conceptual. The Arduino Uno has no BLE radio; boards such as the Arduino Nano 33 BLE or ESP32 do. The HC-05 is Classic-only.</div>',
      '<h3>Roles</h3>',
      '<ul>',
      '<li><strong>GAP roles</strong> (who connects): a <strong>peripheral</strong> advertises and accepts a connection (the sensor node); a <strong>central</strong> scans and initiates it (the phone).</li>',
      '<li><strong>GATT roles</strong> (who holds the data): the <strong>server</strong> owns the attribute table (usually the peripheral); the <strong>client</strong> reads, writes and subscribes (usually the phone).</li>',
      '</ul>',
      '<h3>The GATT hierarchy</h3>',
      '<div class="diagram">Peripheral (GATT server)\n└─ Service: Environmental Sensing (0x181A)\n   ├─ Characteristic: Temperature (0x2A6E)  properties: Read, Notify\n   │   └─ Descriptor: CCCD (0x2902)   ← client writes 0x0001 to enable notify\n   └─ Characteristic: Humidity (0x2A6F)     properties: Read, Notify\n└─ Service: Battery (0x180F)\n   └─ Characteristic: Battery Level (0x2A19) properties: Read, Notify</div>',
      '<ul>',
      '<li>A <strong>service</strong> groups related data.</li>',
      '<li>A <strong>characteristic</strong> is one value plus <em>properties</em> that say what a client may do: Read, Write, Write Without Response, Notify, Indicate.</li>',
      '<li>A <strong>descriptor</strong> adds metadata. The Client Characteristic Configuration Descriptor (CCCD, 0x2902) is where a client switches notifications or indications on.</li>',
      '</ul>',
      '<h3>UUIDs</h3>',
      '<p>Every service and characteristic is identified by a UUID. Types defined by the Bluetooth SIG use short 16-bit values (listed in the SIG’s Assigned Numbers document) that expand into the base UUID <code>0000xxxx-0000-1000-8000-00805F9B34FB</code>. Your own custom services must use a full random 128-bit UUID that you generate once and never change.</p>',
      '<p>SIG characteristics also fix the data format. The Temperature characteristic (0x2A6E), for example, is a signed 16-bit integer in units of 0.01 °C, little-endian: 23.45 °C is sent as 2345 = 0x0929, bytes <code>29 09</code>.</p>',
      '<h3>Notify versus polling</h3>',
      '<p>A client could read the temperature every second, but each read costs a request and a response. With <strong>notify</strong>, the client subscribes once (writes the CCCD) and the server pushes a new value only when it changes or on its own schedule. <strong>Indicate</strong> is the same but each value is acknowledged by the client. With the default ATT MTU of 23 bytes, one notification carries up to 20 bytes of value; larger MTUs can be negotiated.</p>'
    ].join('\n'),
    examples: [
      {
        title: 'Planning a GATT table for a soil node (design sketch)',
        lang: 'text',
        runnable: false,
        code: [
          'Service  Environmental Sensing        0x181A',
          '  Char   Temperature                  0x2A6E  sint16, 0.01 degC   Read | Notify',
          '  Char   Humidity                     0x2A6F  uint16, 0.01 %RH    Read | Notify',
          'Service  Custom "Soil node config"    6b1f0001-3c2e-4a7d-9d0e-5f2a8c41b7e3',
          '  Char   Sample interval (s)          6b1f0002-3c2e-4a7d-9d0e-5f2a8c41b7e3  uint16  Read | Write',
          '  Char   Soil moisture raw            6b1f0003-3c2e-4a7d-9d0e-5f2a8c41b7e3  uint16  Read | Notify',
          '',
          '(The custom UUIDs above are random examples; generate your own.)'
        ].join('\n')
      }
    ],
    mistakes: [
      'Assuming a BLE module can be read like an SPP serial port by any terminal app.',
      'Inventing 16-bit UUIDs for custom data; only the Bluetooth SIG assigns those.',
      'Expecting notifications without the client first writing the CCCD.',
      'Sending floating-point text where a SIG characteristic defines a fixed binary format.'
    ],
    summary: 'BLE exposes data through GATT: services contain characteristics with properties, identified by 16-bit SIG UUIDs or 128-bit custom UUIDs. The peripheral usually acts as GATT server, the phone as central and client. Notifications, enabled through the CCCD, let the server push values efficiently.',
    references: [
      { title: 'Bluetooth SIG: Assigned Numbers', url: 'https://www.bluetooth.com/specifications/assigned-numbers/' },
      { title: 'Android Developers: Bluetooth Low Energy overview', url: 'https://developer.android.com/develop/connectivity/bluetooth/ble/ble-overview' }
    ],
    exercises: [
      {
        id: 'ex-com-ble-1', type: 'mc',
        prompt: 'A phone scans, connects to a sensor and subscribes to its temperature. In GAP terms the phone is the…',
        options: ['peripheral', 'central', 'broadcaster', 'GATT server'],
        answer: 1,
        explanation: 'The central scans and initiates connections; the sensor is the peripheral (and usually the GATT server).'
      },
      {
        id: 'ex-com-ble-2', type: 'fill',
        prompt: 'To receive notifications, a client writes to the characteristic’s ___ descriptor (UUID 0x2902).',
        accept: ['cccd', 'client characteristic configuration', 'client characteristic configuration descriptor'],
        explanation: 'The Client Characteristic Configuration Descriptor (CCCD) enables notify (0x0001) or indicate (0x0002).'
      },
      {
        id: 'ex-com-ble-3', type: 'numeric',
        prompt: 'The Temperature characteristic (0x2A6E) uses sint16 in 0.01 °C units. What integer is sent for 18.75 °C?',
        answer: 1875, tolerance: 0, unit: 'counts (0.01 °C)',
        explanation: '18.75 °C / 0.01 °C = 1875 counts.'
      },
      {
        id: 'ex-com-ble-4', type: 'multi',
        prompt: 'Which are characteristic properties in GATT?',
        options: ['Read', 'Notify', 'Baud', 'Indicate', 'Parity'],
        answer: [0, 1, 3],
        explanation: 'Read, Write, Write Without Response, Notify and Indicate are properties. Baud and parity are UART settings.'
      }
    ],
    glossary: ['g-ble', 'g-gatt', 'g-uuid', 'g-characteristic', 'g-notify']
  };

  /* ------------------------------------------------------------------ */
  /* Lesson 7: Local networking basics                                    */
  /* ------------------------------------------------------------------ */
  var net = {
    id: 'ls-com-local-networking',
    slug: 'local-networking-basics',
    title: 'Local networking basics for farm devices',
    minutes: 45,
    objectives: [
      'Read an IPv4 address with a prefix length or subnet mask and count usable hosts.',
      'Choose between DHCP, DHCP reservations and static addresses.',
      'Explain what a port is and name a few well-known ports.',
      'Justify keeping controllers and sensors on an isolated LAN.'
    ],
    body: [
      '<p>As soon as a sensor node talks to a Raspberry Pi gateway, an MQTT broker or a laptop over Wi-Fi or Ethernet, it lives on an IP network. A few concepts are enough to plan a reliable farm network.</p>',
      '<h3>IPv4 addresses and subnets</h3>',
      '<p>An IPv4 address is 32 bits written as four decimal bytes, e.g. <code>192.168.50.20</code>. The <strong>subnet mask</strong> (or prefix length) says how many leading bits identify the network. <code>192.168.50.0/24</code> = mask <code>255.255.255.0</code>: the first 24 bits are the network, the last 8 bits number the hosts. Of the 256 combinations, the all-zeros address names the network and the all-ones address (<code>.255</code>) is broadcast, leaving <strong>254 usable hosts</strong>. In general, usable hosts = 2<sup>(32 − prefix)</sup> − 2.</p>',
      '<p>Devices on the same subnet talk directly. To reach anything else they send traffic to the <strong>default gateway</strong> (the router). Private ranges reserved for local networks by RFC 1918 are <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code> and <code>192.168.0.0/16</code>; they are not routed on the public internet.</p>',
      '<h3>DHCP versus static</h3>',
      '<div class="table-wrap"><table>',
      '<tr><th>Method</th><th>How</th><th>Good for</th></tr>',
      '<tr><td>DHCP</td><td>The device asks; the server leases an address, mask, gateway and DNS for a set time</td><td>Phones, laptops</td></tr>',
      '<tr><td>DHCP reservation</td><td>The DHCP server always gives the same address to a given MAC address</td><td>Brokers, gateways, cameras — fixed address, central management</td></tr>',
      '<tr><td>Static</td><td>Address typed into the device itself</td><td>Devices without DHCP, or the router itself. Choose an address <em>outside</em> the DHCP pool to avoid conflicts</td></tr>',
      '</table></div>',
      '<h3>Ports</h3>',
      '<p>An IP address finds the device; a <strong>port</strong> number (0–65535) finds the program on it. TCP and UDP each have their own port space. Ports 0–1023 are “well-known”: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS. Others used in this course: 1883 MQTT, 8883 MQTT over TLS, 502 Modbus TCP.</p>',
      '<h3>Why an isolated LAN</h3>',
      '<p>Microcontroller firmware rarely gets security updates, often uses no encryption, and frequently has hard-coded or default passwords. A device that can switch irrigation pumps or ventilation fans should not be reachable from the internet. Good practice:</p>',
      '<ul>',
      '<li>Put sensors, controllers and the broker on their own network (a separate router, or a VLAN and separate Wi-Fi SSID) with no port forwarding from the internet.</li>',
      '<li>If remote access is needed, go through one well-maintained gateway (a VPN on the router or gateway), not through the devices themselves.</li>',
      '<li>Block traffic from the device network to the office/home network; allow only what is needed in the other direction.</li>',
      '<li>Keep a written address plan: which device, which IP, which MAC, which ports.</li>',
      '</ul>',
      '<div class="note">An isolated LAN also keeps the farm working when the internet link is down. A local broker on the LAN means sensors, dashboards and alarms do not depend on a cloud service.</div>'
    ].join('\n'),
    formulas: [
      {
        id: 'f-ipv4-hosts',
        name: 'Usable IPv4 hosts in a subnet',
        expression: 'hosts = 2^(32 − prefix) − 2',
        variables: [{ symbol: 'prefix', meaning: 'Prefix length (number of network bits)', unit: 'bit' }],
        assumptions: ['Network and broadcast addresses are not assigned to hosts.'],
        validity: 'IPv4, prefixes /1 to /30.',
        example: '/24: 2^8 − 2 = 254 hosts.'
      }
    ],
    examples: [
      {
        title: 'An address plan for a small farm device LAN',
        lang: 'text',
        runnable: false,
        code: [
          'Network       192.168.50.0/24   (mask 255.255.255.0)',
          'Gateway       192.168.50.1      router, no port forwarding',
          'DHCP pool     192.168.50.100 - 192.168.50.199',
          'Reserved      192.168.50.10     Raspberry Pi gateway + Mosquitto  (TCP 1883)',
          'Static        192.168.50.20     Modbus TCP gateway                (TCP 502)',
          'Static        192.168.50.21     greenhouse controller',
          'Broadcast     192.168.50.255'
        ].join('\n')
      }
    ],
    mistakes: [
      'Giving a device a static address inside the DHCP pool, causing an address conflict later.',
      'Forwarding port 1883 from the internet to a broker with anonymous access.',
      'Forgetting the gateway or mask on a static device, so it works locally but cannot reach other subnets.',
      'Relying on a cloud service for alarms that must work during an internet outage.'
    ],
    summary: 'An IPv4 subnet is defined by address and mask; usable hosts = 2^(32−prefix) − 2. Use DHCP reservations or static addresses outside the pool for infrastructure. Ports identify services (1883 MQTT, 502 Modbus TCP). Keep controllers on an isolated LAN without inbound internet access.',
    references: [
      { title: 'RFC 1918: Address Allocation for Private Internets', url: 'https://www.rfc-editor.org/rfc/rfc1918' },
      { title: 'RFC 2131: Dynamic Host Configuration Protocol', url: 'https://www.rfc-editor.org/rfc/rfc2131' }
    ],
    exercises: [
      {
        id: 'ex-com-net-1', type: 'numeric',
        prompt: 'How many usable host addresses does a /26 subnet provide?',
        answer: 62, tolerance: 0, unit: 'hosts',
        explanation: '2^(32 − 26) − 2 = 64 − 2 = 62 hosts.'
      },
      {
        id: 'ex-com-net-2', type: 'mc',
        prompt: 'The DHCP pool is 192.168.50.100–199. Which static address is the safest choice for a new controller?',
        options: ['192.168.50.150', '192.168.50.30', '192.168.50.255', '192.168.51.30'],
        answer: 1,
        explanation: '.30 is in the subnet but outside the pool. .150 may be leased to another device, .255 is broadcast and 192.168.51.30 is in a different /24 subnet.'
      },
      {
        id: 'ex-com-net-3', type: 'fill',
        prompt: 'The default TCP port for unencrypted MQTT is ___.',
        accept: ['1883'],
        explanation: 'MQTT uses 1883; MQTT over TLS uses 8883.'
      },
      {
        id: 'ex-com-net-4', type: 'multi',
        prompt: 'Which measures help keep farm controllers safe?',
        options: [
          'A separate network or VLAN for devices',
          'Port forwarding the broker to the internet for convenience',
          'Remote access only through a maintained VPN gateway',
          'Keeping default passwords so technicians can log in'
        ],
        answer: [0, 2],
        explanation: 'Isolation and a single maintained entry point reduce exposure. Port forwarding and default passwords increase it.'
      }
    ],
    glossary: ['g-ip-address', 'g-subnet-mask', 'g-dhcp', 'g-port', 'g-vlan']
  };

  /* ------------------------------------------------------------------ */
  /* Lesson 8: MQTT                                                      */
  /* ------------------------------------------------------------------ */
  var mqtt = {
    id: 'ls-com-mqtt',
    slug: 'mqtt',
    title: 'MQTT: publish/subscribe with a local broker',
    minutes: 55,
    objectives: [
      'Explain the broker, publish and subscribe model.',
      'Design a topic hierarchy and use the + and # wildcards.',
      'Choose QoS 0, 1 or 2 and use retained messages and a last will correctly.',
      'Run a Mosquitto broker on a LAN and test it from the command line.'
    ],
    body: [
      '<p>MQTT is a lightweight publish/subscribe protocol over TCP. Clients never talk to each other directly: they connect to a <strong>broker</strong>, <em>publish</em> messages to named <strong>topics</strong>, and <em>subscribe</em> to the topics they care about. The broker forwards each message to every matching subscriber. A sensor node does not need to know who reads its data, and new dashboards can be added without touching the nodes.</p>',
      '<div class="note">An Arduino Uno has no network interface. Typical patterns are an Uno sending serial or Bluetooth data to a gateway (a Raspberry Pi or PC) that publishes to MQTT, or a network-capable board such as an ESP32 publishing directly.</div>',
      '<h3>Topics</h3>',
      '<p>Topics are UTF-8 strings with levels separated by <code>/</code>, for example <code>farm/greenhouse1/air/temperature</code>. They are created implicitly by publishing. Subscribers can use wildcards:</p>',
      '<ul>',
      '<li><code>+</code> matches exactly one level: <code>farm/+/air/temperature</code> matches every greenhouse.</li>',
      '<li><code>#</code> matches any number of levels and must be last: <code>farm/greenhouse1/#</code> matches everything from that greenhouse.</li>',
      '</ul>',
      '<p>Publishers may not use wildcards. Avoid a leading <code>/</code>, spaces and personal data in topics. Topics beginning with <code>$</code> (such as <code>$SYS/</code>) are reserved for broker statistics.</p>',
      '<h3>Quality of Service</h3>',
      '<div class="table-wrap"><table>',
      '<tr><th>QoS</th><th>Guarantee</th><th>Packets</th><th>Use for</th></tr>',
      '<tr><td>0</td><td>At most once (may be lost)</td><td>PUBLISH</td><td>Frequent readings where the next one replaces a lost one</td></tr>',
      '<tr><td>1</td><td>At least once (may be duplicated)</td><td>PUBLISH, PUBACK</td><td>Alarms, events; receivers must tolerate duplicates</td></tr>',
      '<tr><td>2</td><td>Exactly once</td><td>PUBLISH, PUBREC, PUBREL, PUBCOMP</td><td>Commands that must not repeat (e.g. “dispense 5 L”)</td></tr>',
      '</table></div>',
      '<p>QoS applies separately to each hop: publisher → broker and broker → subscriber. A subscriber receives at the lower of the publish QoS and its subscription QoS.</p>',
      '<h3>Retained messages and last will</h3>',
      '<ul>',
      '<li>A <strong>retained</strong> message is stored by the broker as the last known value of that topic and delivered immediately to every new subscriber. Use it for state (“pump is ON”, “node online”). Publishing an empty retained message clears it.</li>',
      '<li>The <strong>last will and testament</strong> (LWT) is a message a client registers when it connects. If the client disappears without a clean DISCONNECT (power cut, Wi-Fi loss, keep-alive timeout), the broker publishes the will. Combined with retain: connect with will <code>farm/gh1/status = offline</code> (retained), then publish <code>online</code> (retained). Any dashboard then always sees the true state.</li>',
      '</ul>',
      '<h3>A local broker: Mosquitto</h3>',
      '<p>Eclipse Mosquitto is a small open-source broker that runs well on a Raspberry Pi. Since version 2.0 it listens only on the local machine and refuses anonymous clients unless configured otherwise. A minimal LAN configuration with a password file is shown in the examples below.</p>',
      '<div class="warning">Even on an isolated LAN, use a password file (and TLS on port 8883 if the network is shared). Never expose an anonymous broker to the internet.</div>'
    ].join('\n'),
    examples: [
      {
        title: 'mosquitto.conf for a LAN broker',
        lang: 'text',
        runnable: false,
        code: [
          '# /etc/mosquitto/conf.d/lan.conf',
          'listener 1883 192.168.50.10',
          'allow_anonymous false',
          'password_file /etc/mosquitto/passwd',
          'persistence true',
          '',
          '# create a user once (prompts for the password):',
          '#   sudo mosquitto_passwd -c /etc/mosquitto/passwd gh1node'
        ].join('\n')
      },
      {
        title: 'Testing with the command-line clients',
        lang: 'text',
        runnable: false,
        code: [
          '# Terminal 1: watch everything from greenhouse 1, show topic names',
          'mosquitto_sub -h 192.168.50.10 -u gh1node -P secret -t "farm/gh1/#" -v',
          '',
          '# Terminal 2: publish a reading (QoS 0) and a retained status (QoS 1)',
          'mosquitto_pub -h 192.168.50.10 -u gh1node -P secret -t farm/gh1/air/temperature -m 23.4',
          'mosquitto_pub -h 192.168.50.10 -u gh1node -P secret -t farm/gh1/status -m online -r -q 1'
        ].join('\n')
      }
    ],
    mistakes: [
      'Publishing every reading as retained QoS 2 “to be safe”, which adds traffic and latency without benefit.',
      'Using # in the middle of a subscription (farm/#/temperature is invalid).',
      'Forgetting that QoS 1 can deliver duplicates; commands must be idempotent or use QoS 2.',
      'Setting no last will, so dashboards keep showing a dead node’s last value as if it were live.',
      'Upgrading to Mosquitto 2.x and wondering why remote clients cannot connect (no listener configured).'
    ],
    summary: 'MQTT clients publish to and subscribe from topics on a broker. Use + and # wildcards in subscriptions, QoS 0 for routine readings, QoS 1 for events and QoS 2 for non-repeatable commands. Retained messages hold the latest state and the last will reports unexpected disconnects. Mosquitto on the LAN keeps everything local.',
    references: [
      { title: 'MQTT.org', url: 'https://mqtt.org/' },
      { title: 'OASIS: MQTT Version 3.1.1 specification', url: 'https://docs.oasis-open.org/mqtt/mqtt/v3.1.1/os/mqtt-v3.1.1-os.html' },
      { title: 'OASIS: MQTT Version 5.0 specification', url: 'https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html' },
      { title: 'Eclipse Mosquitto documentation', url: 'https://mosquitto.org/documentation/' }
    ],
    exercises: [
      {
        id: 'ex-com-mqtt-1', type: 'multi',
        prompt: 'Which topics match the subscription farm/+/air/#?',
        options: [
          'farm/gh1/air/temperature',
          'farm/gh2/air',
          'farm/gh1/soil/moisture',
          'farm/gh1/zone2/air/humidity'
        ],
        answer: [0, 1],
        explanation: '+ matches exactly one level (gh1, gh2); # matches zero or more remaining levels, so farm/gh2/air also matches. The soil topic differs at level 3, and zone2 adds an extra level before air.'
      },
      {
        id: 'ex-com-mqtt-2', type: 'mc',
        prompt: 'A dashboard opened at 09:00 should immediately show whether the pump is on, even though the pump state last changed at 06:30. What should the publisher use?',
        options: ['QoS 2', 'A retained message', 'A last will', 'A shorter keep-alive'],
        answer: 1,
        explanation: 'The broker stores the last retained message per topic and sends it to new subscribers immediately.'
      },
      {
        id: 'ex-com-mqtt-3', type: 'short',
        prompt: 'Which QoS level guarantees delivery exactly once? (give the number)',
        accept: ['2', 'qos 2', 'qos2'],
        explanation: 'QoS 2 uses a four-packet handshake (PUBLISH, PUBREC, PUBREL, PUBCOMP).'
      },
      {
        id: 'ex-com-mqtt-4', type: 'fill',
        prompt: 'The message the broker publishes on behalf of a client that disconnects unexpectedly is called the last ___.',
        accept: ['will', 'will and testament'],
        explanation: 'Last Will and Testament (LWT), registered in the CONNECT packet.'
      }
    ],
    glossary: ['g-mqtt', 'g-broker', 'g-topic', 'g-qos', 'g-retained-message', 'g-last-will', 'g-port']
  };

  AR.courses.push({
    id: 'crs-communication-protocols',
    slug: 'communication-protocols',
    title: 'Communication protocols for sensor nodes',
    subject: 'communication',
    level: 'intermediate',
    hours: 8,
    summary: 'From the wires on the board (UART, I²C, SPI) to field buses (RS-485, Modbus RTU), Bluetooth Classic and BLE, local IP networks and MQTT — what each protocol is good for and how to use it correctly from an Arduino.',
    prerequisites: ['arduino-programming'],
    revision: '1.0.0',
    updated: '2026-12-14',
    license: 'CC BY 4.0 (original content)',
    review: { status: 'draft', reviewer: null, date: null },
    safetyCritical: false,
    modules: [
      { title: 'Board-level serial buses', lessons: [uart, i2c, spi] },
      { title: 'Field buses and Bluetooth', lessons: [modbus, hc05, ble] },
      { title: 'IP networks and MQTT', lessons: [net, mqtt] }
    ]
  });
})();
