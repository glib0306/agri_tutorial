/* Course: Build a Bluetooth sensor node (Arduino Uno + HC-05 + DHT22). Original content, CC BY 4.0 */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.courses = AR.courses || [];

  var BUILD = 'PASS 2026-12-14 PlatformIO 6.1.19 atmelavr 4.2.0';
  var DHT_LIBS = ['adafruit/DHT sensor library@1.4.7', 'adafruit/Adafruit Unified Sensor@1.2.0'];

  /* The finished firmware, shown in lesson 6 and exported in lesson 7. */
  var FIRMWARE = [
    '// Bluetooth sensor node: Arduino Uno + HC-05 + DHT22',
    '// Streams CSV lines over Bluetooth SPP. Protocol version 1.',
    '//   H,<ver>,<node>,seq,uptime_ms,temp_c,rh_pct,status*CS   (header)',
    '//   D,<ver>,<seq>,<uptime_ms>,<temp_c>,<rh_pct>,<status>*CS (data)',
    '// CS = XOR of all characters before the *, as two hex digits.',
    '#include <Arduino.h>',
    '#include <SoftwareSerial.h>',
    '#include <DHT.h>',
    '#include <avr/wdt.h>',
    '',
    'const uint8_t PIN_BT_RX    = 10;  // Uno receives from HC-05 TXD',
    'const uint8_t PIN_BT_TX    = 11;  // Uno sends to HC-05 RXD via 1k/2k divider',
    'const uint8_t PIN_DHT      = 2;   // DHT22 data, 10k pull-up to 5V',
    'const uint8_t PIN_BT_STATE = 4;   // optional: HC-05 STATE, HIGH when connected',
    '',
    'const unsigned long SAMPLE_MS = 5000;   // must be >= 2000 for the DHT22',
    'const unsigned long HEADER_MS = 60000;  // repeat header for late listeners',
    'const uint8_t PROTO_VERSION = 1;',
    'const char NODE_ID[] = "node01";',
    '',
    'SoftwareSerial bt(PIN_BT_RX, PIN_BT_TX);',
    'DHT dht(PIN_DHT, DHT22);',
    '',
    'unsigned long lastSample = 0;',
    'unsigned long lastHeader = 0;',
    'uint32_t seq = 0;',
    'bool wasConnected = false;',
    '',
    'uint8_t xorChecksum(const char *s) {',
    '  uint8_t cs = 0;',
    '  while (*s) cs ^= (uint8_t)*s++;',
    '  return cs;',
    '}',
    '',
    '// Sends body + "*CS" + CRLF to Bluetooth and mirrors it on USB.',
    'void sendLine(const char *body) {',
    '  char tail[4];',
    '  snprintf(tail, sizeof(tail), "*%02X", xorChecksum(body));',
    '  bt.print(body);',
    '  bt.println(tail);',
    '  Serial.print(body);',
    '  Serial.println(tail);',
    '}',
    '',
    'void sendHeader() {',
    '  char buf[64];',
    '  snprintf(buf, sizeof(buf), "H,%u,%s,seq,uptime_ms,temp_c,rh_pct,status",',
    '           PROTO_VERSION, NODE_ID);',
    '  sendLine(buf);',
    '  lastHeader = millis();',
    '}',
    '',
    'void sendReading() {',
    '  float t = dht.readTemperature();   // deg C, NaN on failure',
    '  float h = dht.readHumidity();      // %RH, NaN on failure',
    '  char tStr[8] = "";',
    '  char hStr[8] = "";',
    '  const char *status = "OK";',
    '  if (isnan(t) || isnan(h)) {',
    '    status = "ERR_SENSOR";          // leave the value fields empty, never 0',
    '  } else {',
    '    dtostrf(t, 1, 1, tStr);         // AVR printf has no %f',
    '    dtostrf(h, 1, 1, hStr);',
    '  }',
    '  char buf[64];',
    '  snprintf(buf, sizeof(buf), "D,%u,%lu,%lu,%s,%s,%s", PROTO_VERSION,',
    '           (unsigned long)seq, millis(), tStr, hStr, status);',
    '  sendLine(buf);',
    '  seq++;',
    '}',
    '',
    '// Single-character commands from the phone: "?" = send header now.',
    'void handleCommands() {',
    '  while (bt.available() > 0) {',
    '    char c = bt.read();',
    '    if (c == \'?\') sendHeader();',
    '  }',
    '}',
    '',
    'void setup() {',
    '  Serial.begin(9600);',
    '  bt.begin(9600);                    // HC-05 data-mode default',
    '  pinMode(PIN_BT_STATE, INPUT);',
    '  dht.begin();',
    '  wdt_enable(WDTO_4S);               // reset if the loop ever hangs',
    '  sendHeader();',
    '  lastSample = millis();',
    '}',
    '',
    'void loop() {',
    '  wdt_reset();',
    '  unsigned long now = millis();',
    '',
    '  // A new connection gets a header straight away (only if STATE is wired).',
    '  bool connected = digitalRead(PIN_BT_STATE) == HIGH;',
    '  if (connected && !wasConnected) sendHeader();',
    '  wasConnected = connected;',
    '',
    '  // Subtraction keeps working when millis() wraps after about 49.7 days.',
    '  if (now - lastSample >= SAMPLE_MS) {',
    '    lastSample += SAMPLE_MS;',
    '    sendReading();',
    '  }',
    '  if (millis() - lastHeader >= HEADER_MS) sendHeader();',
    '',
    '  handleCommands();',
    '}'
  ].join('\n');

  /* ------------------------------------------------------------------ */
  var L1 = {
    id: 'ls-bts-parts-wiring',
    slug: 'parts-and-wiring',
    title: 'Parts and wiring',
    minutes: 40,
    objectives: [
      'List the parts of the sensor node and what each one does.',
      'Wire the HC-05 with a 1 kΩ / 2 kΩ divider on its RXD input.',
      'Wire the DHT22 with a 10 kΩ pull-up on its data line.',
      'Power up and check the wiring with a first test sketch.'
    ],
    body: [
      '<p>In this course you build a small, battery- or USB-powered sensor node that measures air temperature and humidity and streams the readings to an Android phone over Bluetooth. At the end you export it as a tidy, reproducible project that someone else can build.</p>',
      '<div class="diagram">DHT22 ──(1-wire-style data, D2)──► Arduino Uno ──(SoftwareSerial D10/D11, 9600 baud)──► HC-05 ))) Bluetooth SPP ))) Android phone</div>',
      '<h3>Parts</h3>',
      '<div class="table-wrap"><table>',
      '<tr><th>Part</th><th>Qty</th><th>Notes</th></tr>',
      '<tr><td>Arduino Uno R3 (or compatible)</td><td>1</td><td>5 V, ATmega328P</td></tr>',
      '<tr><td>HC-05 Bluetooth module on a carrier board</td><td>1</td><td>6-pin version with EN/KEY and STATE</td></tr>',
      '<tr><td>DHT22 (AM2302) temperature/humidity sensor</td><td>1</td><td>Bare 4-pin sensor, or a 3-pin module with built-in pull-up</td></tr>',
      '<tr><td>Resistor 1 kΩ</td><td>1</td><td>Divider top</td></tr>',
      '<tr><td>Resistor 2 kΩ (or 2.2 kΩ)</td><td>1</td><td>Divider bottom</td></tr>',
      '<tr><td>Resistor 10 kΩ</td><td>1</td><td>DHT22 data pull-up (skip if the module already has one)</td></tr>',
      '<tr><td>Breadboard and jumper wires</td><td>1 set</td><td></td></tr>',
      '<tr><td>USB cable / 5 V supply</td><td>1</td><td>A USB power bank works for field tests</td></tr>',
      '</table></div>',
      '<h3>Wiring table</h3>',
      '<div class="table-wrap"><table>',
      '<tr><th>From</th><th>To</th><th>Why</th></tr>',
      '<tr><td>HC-05 VCC</td><td>Uno 5V</td><td>Carrier board regulates down to 3.3 V</td></tr>',
      '<tr><td>HC-05 GND</td><td>Uno GND</td><td>Common reference</td></tr>',
      '<tr><td>HC-05 TXD</td><td>Uno D10</td><td>3.3 V signal into the Uno: safe (input HIGH threshold 3.0 V at 5 V)</td></tr>',
      '<tr><td>Uno D11</td><td>1 kΩ → junction → HC-05 RXD</td><td>Top of the divider</td></tr>',
      '<tr><td>Junction (HC-05 RXD)</td><td>2 kΩ → GND</td><td>Bottom of the divider: 5 V × 2/3 = 3.33 V at RXD</td></tr>',
      '<tr><td>HC-05 STATE (optional)</td><td>Uno D4</td><td>HIGH while a phone is connected</td></tr>',
      '<tr><td>DHT22 pin 1 (VDD)</td><td>Uno 5V</td><td>3.3–6 V supply range</td></tr>',
      '<tr><td>DHT22 pin 2 (DATA)</td><td>Uno D2</td><td>Plus 10 kΩ from DATA to 5V</td></tr>',
      '<tr><td>DHT22 pin 3</td><td>not connected</td><td></td></tr>',
      '<tr><td>DHT22 pin 4 (GND)</td><td>Uno GND</td><td></td></tr>',
      '</table></div>',
      '<p>DHT22 pins are numbered 1–4 from left to right with the grille facing you and the pins pointing down. Three-pin modules print the labels (+, out, −) on the board.</p>',
      '<div class="warning">Do not connect Uno D11 directly to HC-05 RXD. The module’s logic is 3.3 V; 5 V on its input can damage it over time, even if it seems to work at first.</div>',
      '<div class="note">Keep the HC-05 away from pins 0 and 1. Those belong to the USB connection, and sharing them blocks uploads and the Serial Monitor.</div>',
      '<h3>First power-up</h3>',
      '<p>Connect USB. The HC-05 LED should blink fast (about twice per second): it is powered and waiting for a connection. Upload the test sketch below; the Uno’s built-in LED blinks once per second and the module sends “hello” lines that you will see on the phone in lesson 5.</p>'
    ].join('\n'),
    examples: [
      {
        title: 'First-light test: blink and say hello over Bluetooth',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          '#include <SoftwareSerial.h>',
          '',
          'SoftwareSerial bt(10, 11);   // RX = D10 (from HC-05 TXD), TX = D11 (via divider)',
          'unsigned long last = 0;',
          'unsigned int n = 0;',
          '',
          'void setup() {',
          '  pinMode(LED_BUILTIN, OUTPUT);',
          '  Serial.begin(9600);',
          '  bt.begin(9600);',
          '}',
          '',
          'void loop() {',
          '  if (millis() - last >= 1000) {',
          '    last = millis();',
          '    digitalWrite(LED_BUILTIN, !digitalRead(LED_BUILTIN));',
          '    bt.print(F("hello "));',
          '    bt.println(n);',
          '    Serial.print(F("sent hello "));',
          '    Serial.println(n);',
          '    n++;',
          '  }',
          '}'
        ].join('\n')
      }
    ],
    mistakes: [
      'Swapping the divider resistors (2 kΩ on top gives only 1.67 V, which the HC-05 may not read as HIGH).',
      'Connecting HC-05 TXD to D11 and RXD to D10 (TX must go to RX).',
      'Adding a second pull-up to a DHT22 module that already has one (harmless but unnecessary) or forgetting it on a bare sensor (unreliable readings).',
      'Powering the bare 3.3 V HC-05 radio board (without carrier) from 5 V.'
    ],
    summary: 'The node is an Uno, an HC-05 on D10/D11 and a DHT22 on D2. HC-05 RXD gets 3.33 V through a 1 kΩ/2 kΩ divider; DHT22 DATA has a 10 kΩ pull-up to 5 V. A fast-blinking HC-05 LED means powered and waiting.',
    references: [
      { title: 'Adafruit: DHT humidity sensing (DHT11/DHT22 guide)', url: 'https://learn.adafruit.com/dht' },
      { title: 'Arduino Docs: SoftwareSerial library', url: 'https://docs.arduino.cc/learn/built-in-libraries/software-serial/' }
    ],
    exercises: [
      {
        id: 'ex-bts-wiring-1', type: 'numeric',
        prompt: 'With the divider wired correctly (1 kΩ from D11, 2 kΩ to GND), what voltage reaches HC-05 RXD when D11 is HIGH at 5.0 V?',
        answer: 3.33, tolerance: 0.02, unit: 'V',
        explanation: '5.0 V × 2 kΩ / (1 kΩ + 2 kΩ) = 3.33 V.'
      },
      {
        id: 'ex-bts-wiring-2', type: 'numeric',
        prompt: 'If the resistors are swapped by mistake (2 kΩ from D11, 1 kΩ to GND), what voltage reaches RXD?',
        answer: 1.67, tolerance: 0.02, unit: 'V',
        explanation: '5.0 V × 1 kΩ / (2 kΩ + 1 kΩ) = 1.67 V, too low for a reliable logic HIGH at 3.3 V.'
      },
      {
        id: 'ex-bts-wiring-3', type: 'mc',
        prompt: 'Which DHT22 pin needs the 10 kΩ pull-up resistor to VDD?',
        options: ['Pin 1 (VDD)', 'Pin 2 (DATA)', 'Pin 3 (NC)', 'Pin 4 (GND)'],
        answer: 1,
        explanation: 'The data line is open-drain style and needs a pull-up to VDD.'
      },
      {
        id: 'ex-bts-wiring-4', type: 'fill',
        prompt: 'HC-05 TXD connects to Uno pin D___ in this course.',
        accept: ['10'],
        explanation: 'D10 is the SoftwareSerial RX pin, so the module’s TXD goes there.'
      }
    ],
    glossary: ['g-hc05', 'g-dht22', 'g-voltage-divider', 'g-pull-up']
  };

  /* ------------------------------------------------------------------ */
  var L2 = {
    id: 'ls-bts-read-dht22',
    slug: 'reading-the-dht22',
    title: 'Reading the DHT22',
    minutes: 35,
    objectives: [
      'Install and use the Adafruit DHT sensor library.',
      'Respect the DHT22’s 2-second minimum sampling interval.',
      'Detect and report failed readings instead of printing nonsense.'
    ],
    body: [
      '<p>The DHT22 (also sold as AM2302) contains a capacitive humidity element, a thermistor and a small controller that sends a 40-bit result over a single data wire using its own timing-based protocol. The Adafruit <em>DHT sensor library</em> handles that timing for you.</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>Property (Aosong AM2302/DHT22 datasheet)</th><th>Value</th></tr>',
      '<tr><td>Supply</td><td>3.3–6 V</td></tr>',
      '<tr><td>Temperature range / accuracy</td><td>−40 to 80 °C, ±0.5 °C typical</td></tr>',
      '<tr><td>Humidity range / accuracy</td><td>0–100 %RH, ±2 %RH typical (up to ±5 %RH)</td></tr>',
      '<tr><td>Resolution</td><td>0.1 °C, 0.1 %RH</td></tr>',
      '<tr><td>Minimum interval between readings</td><td>2 s</td></tr>',
      '</table></div>',
      '<h3>Library setup</h3>',
      '<p>In PlatformIO add <code>adafruit/DHT sensor library@1.4.7</code> and its dependency <code>adafruit/Adafruit Unified Sensor@1.2.0</code> to <code>lib_deps</code>. In the Arduino IDE, install “DHT sensor library” by Adafruit from the Library Manager and accept the dependency.</p>',
      '<p>Create the object with the pin and type: <code>DHT dht(2, DHT22);</code>, call <code>dht.begin()</code> in <code>setup()</code>, then use <code>readTemperature()</code> (°C) and <code>readHumidity()</code> (%RH).</p>',
      '<h3>The 2-second rule</h3>',
      '<p>The sensor needs about 2 s between measurements. The library enforces this: if you ask again within 2 s it does not talk to the sensor and simply returns the previous values. So reading every 500 ms does not give you faster data, only repeated data. Also, the first reading after power-up can be stale; discard it or wait 2 s after <code>begin()</code>.</p>',
      '<h3>Failed readings</h3>',
      '<p>When the sensor does not answer (loose wire, missing pull-up, wrong type in the constructor) the library returns <code>NaN</code> (“not a number”). Test with <code>isnan()</code>. Never replace NaN with 0: 0 °C and 0 %RH are plausible values and would silently corrupt your log.</p>',
      '<div class="note">The DHT22 is a good teaching sensor but not a precision instrument. Readings near 100 %RH (condensation in a greenhouse) and long-term drift are known weaknesses. For critical decisions, compare against a reference hygrometer.</div>'
    ].join('\n'),
    examples: [
      {
        title: 'Read temperature and humidity every 2.5 s',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: DHT_LIBS,
        build: BUILD,
        code: [
          '#include <DHT.h>',
          '',
          'const uint8_t PIN_DHT = 2;',
          'DHT dht(PIN_DHT, DHT22);',
          'unsigned long last = 0;',
          '',
          'void setup() {',
          '  Serial.begin(9600);',
          '  dht.begin();',
          '  delay(2000);   // let the sensor settle before the first reading',
          '}',
          '',
          'void loop() {',
          '  if (millis() - last < 2500) return;   // at most one reading per 2.5 s',
          '  last = millis();',
          '',
          '  float h = dht.readHumidity();',
          '  float t = dht.readTemperature();',
          '  if (isnan(h) || isnan(t)) {',
          '    Serial.println(F("DHT22 read failed: check wiring and pull-up"));',
          '    return;',
          '  }',
          '  float hi = dht.computeHeatIndex(t, h, false);   // false = Celsius',
          '  Serial.print(F("T="));',
          '  Serial.print(t, 1);',
          '  Serial.print(F(" C  RH="));',
          '  Serial.print(h, 1);',
          '  Serial.print(F(" %  heat index="));',
          '  Serial.print(hi, 1);',
          '  Serial.println(F(" C"));',
          '}'
        ].join('\n')
      }
    ],
    mistakes: [
      'Declaring DHT11 for a DHT22 sensor: readings come back wrong or NaN.',
      'Reading faster than every 2 s and believing the repeated values are fresh.',
      'Converting NaN to 0 for logging.',
      'Forgetting the Adafruit Unified Sensor dependency, which causes a compile error about Adafruit_Sensor.h.'
    ],
    summary: 'Use the Adafruit DHT library with DHT dht(pin, DHT22), wait at least 2 s between readings, and check every value with isnan(). Report failures explicitly rather than as zeros.',
    references: [
      { title: 'Adafruit DHT sensor library (GitHub)', url: 'https://github.com/adafruit/DHT-sensor-library' },
      { title: 'Adafruit: DHT humidity sensing guide', url: 'https://learn.adafruit.com/dht' }
    ],
    exercises: [
      {
        id: 'ex-bts-dht-1', type: 'numeric',
        prompt: 'What is the maximum number of genuinely new DHT22 readings you can get per minute?',
        answer: 30, tolerance: 0, unit: 'readings/min',
        explanation: 'One reading per 2 s: 60 s / 2 s = 30 readings per minute.'
      },
      {
        id: 'ex-bts-dht-2', type: 'mc',
        prompt: 'dht.readTemperature() returns NaN. What should the sketch do?',
        options: [
          'Send 0.0 so the phone still gets a number.',
          'Repeat the previous good value without telling anyone.',
          'Report an error status and leave the value empty.',
          'Call dht.begin() in a tight loop until it works.'
        ],
        answer: 2,
        explanation: 'A clear error status keeps the data honest. Zeros and silent repeats look like real measurements.'
      },
      {
        id: 'ex-bts-dht-3', type: 'short',
        prompt: 'Which C/C++ function tests whether a float is “not a number”?',
        accept: ['isnan', 'isnan()'],
        explanation: 'isnan(x) is true when x is NaN.'
      }
    ],
    glossary: ['g-dht22', 'g-nan']
  };

  /* ------------------------------------------------------------------ */
  var L3 = {
    id: 'ls-bts-softwareserial-hc05',
    slug: 'softwareserial-to-hc05',
    title: 'SoftwareSerial to the HC-05',
    minutes: 35,
    objectives: [
      'Create a SoftwareSerial port on pins 10 and 11 at the HC-05 default of 9600 baud.',
      'Send text to the phone and receive single-character commands from it.',
      'Keep USB Serial free for debugging at the same time.'
    ],
    body: [
      '<p>The Uno’s only hardware UART is busy with USB, so the HC-05 goes on a software port: <code>SoftwareSerial bt(10, 11);</code> — the first argument is the Uno’s RX pin, the second its TX pin. In data mode the HC-05 talks at 9600 baud 8N1 by default, so call <code>bt.begin(9600)</code>.</p>',
      '<p>To the sketch the Bluetooth link is just a stream: <code>bt.print()</code> and <code>bt.println()</code> send, <code>bt.available()</code> and <code>bt.read()</code> receive. When no phone is connected, the HC-05 simply discards what you send — the sketch does not need to know.</p>',
      '<h3>Timing cost</h3>',
      '<p>SoftwareSerial transmits by bit-banging with interrupts disabled, and <code>print()</code> returns only after the last byte is out. At 9600 baud with 8N1 each byte costs 10 bit times ≈ 1.04 ms. A 40-character line therefore blocks the sketch for about 42 ms. That is fine for a reading every few seconds, but it is why you should not print hundreds of characters per loop.</p>',
      '<h3>Receiving commands</h3>',
      '<p>Keep incoming commands short and handle them without waiting: read whatever is available, act on each character, return. Avoid <code>bt.readString()</code> and <code>bt.parseInt()</code>, which block until a timeout (1 s by default).</p>',
      '<div class="info">Need a different baud rate? Change it once in AT mode (<code>AT+UART=19200,0,0</code>, see the Communication protocols course) and then use the same value in <code>bt.begin()</code>. For this project 9600 is plenty.</div>'
    ].join('\n'),
    examples: [
      {
        title: 'Counter to the phone, LED control from the phone',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          '#include <SoftwareSerial.h>',
          '',
          'SoftwareSerial bt(10, 11);     // RX, TX',
          'unsigned long last = 0;',
          'unsigned long count = 0;',
          '',
          'void setup() {',
          '  pinMode(LED_BUILTIN, OUTPUT);',
          '  Serial.begin(9600);            // USB debug',
          '  bt.begin(9600);                // HC-05 data-mode default',
          '  bt.println(F("ready: send 1 = LED on, 0 = LED off"));',
          '}',
          '',
          'void loop() {',
          '  // Non-blocking receive: handle every byte that has arrived.',
          '  while (bt.available() > 0) {',
          '    char c = bt.read();',
          '    if (c == \'1\') { digitalWrite(LED_BUILTIN, HIGH); bt.println(F("LED on")); }',
          '    if (c == \'0\') { digitalWrite(LED_BUILTIN, LOW);  bt.println(F("LED off")); }',
          '    Serial.print(F("rx: "));',
          '    Serial.println((int)c);       // show the byte value, incl. CR/LF',
          '  }',
          '',
          '  if (millis() - last >= 2000) {',
          '    last = millis();',
          '    bt.print(F("count="));',
          '    bt.println(count++);',
          '  }',
          '}'
        ].join('\n')
      }
    ],
    mistakes: [
      'Writing SoftwareSerial bt(11, 10) and swapping RX/TX in software.',
      'Using bt.begin(38400) in data mode (38400 is the AT-mode rate).',
      'Using readString() or parseInt() and wondering why the node freezes for a second.',
      'Printing long debug strings to both USB and Bluetooth in every loop.'
    ],
    summary: 'SoftwareSerial bt(10, 11) at 9600 baud makes the HC-05 a serial stream. Sending blocks about 1 ms per byte; receive non-blockingly by processing whatever bt.available() reports.',
    references: [
      { title: 'Arduino Docs: SoftwareSerial library', url: 'https://docs.arduino.cc/learn/built-in-libraries/software-serial/' }
    ],
    exercises: [
      {
        id: 'ex-bts-ss-1', type: 'numeric',
        prompt: 'How long does SoftwareSerial block while sending a 40-byte line at 9600 baud, 8N1? Answer in milliseconds.',
        answer: 41.67, tolerance: 0.1, unit: 'ms',
        explanation: '40 bytes × 10 bits = 400 bits; 400 / 9600 = 0.04167 s = 41.67 ms.'
      },
      {
        id: 'ex-bts-ss-2', type: 'mc',
        prompt: 'In SoftwareSerial bt(10, 11), what is pin 10?',
        options: ['The Uno’s TX pin', 'The Uno’s RX pin', 'The HC-05 KEY pin', 'The STATE input'],
        answer: 1,
        explanation: 'The constructor is SoftwareSerial(rxPin, txPin). D10 receives from HC-05 TXD.'
      },
      {
        id: 'ex-bts-ss-3', type: 'multi',
        prompt: 'Which calls can block the sketch for up to the stream timeout (1 s by default)?',
        options: ['bt.available()', 'bt.readString()', 'bt.parseInt()', 'bt.read()'],
        answer: [1, 2],
        explanation: 'readString() and parseInt() wait for more data until the timeout. available() and read() return immediately.'
      }
    ],
    glossary: ['g-softwareserial', 'g-baud-rate', 'g-hc05']
  };

  /* ------------------------------------------------------------------ */
  var L4 = {
    id: 'ls-bts-line-protocol',
    slug: 'a-simple-line-protocol',
    title: 'A simple line protocol',
    minutes: 40,
    objectives: [
      'Design a CSV line format with a record type, a version field and a header line.',
      'Compute and verify an optional XOR checksum.',
      'Explain why versioning the format saves trouble later.'
    ],
    body: [
      '<p>“Just print the numbers” works until someone opens the log three months later, or until you add a sensor and every old parser breaks. A few rules make the stream self-describing and safe to evolve.</p>',
      '<h3>The format used in this course</h3>',
      '<div class="diagram">H,1,node01,seq,uptime_ms,temp_c,rh_pct,status*64\nD,1,0,2013,21.4,55.2,OK*44\nD,1,1,7013,,,ERR_SENSOR*4D</div>',
      '<ul>',
      '<li>One record per line, ending in CR LF. Fields are separated by commas (CSV). Values never contain commas.</li>',
      '<li>Field 1 is the <strong>record type</strong>: <code>H</code> = header, <code>D</code> = data. Receivers ignore types they do not know.</li>',
      '<li>Field 2 is the <strong>protocol version</strong>. If the meaning of fields changes, the version goes up, and a parser can refuse or convert old data instead of misreading it.</li>',
      '<li>The header names the columns and identifies the node. It is sent at start-up, every 60 s and on request (<code>?</code>), so a phone that connects late still learns the layout.</li>',
      '<li><code>seq</code> counts records. A gap in the sequence reveals lost lines; a reset to 0 reveals a reboot.</li>',
      '<li>Units are in the column names (<code>temp_c</code>, <code>rh_pct</code>) — never make the reader guess.</li>',
      '<li>Missing values are <em>empty</em> fields plus a <code>status</code>, never fake zeros.</li>',
      '</ul>',
      '<h3>Optional checksum</h3>',
      '<p>Bluetooth SPP already protects data on the radio link, but a checksum still catches corruption elsewhere (a glitchy UART, a buffer overflow that drops characters in the middle of a line). The format borrows the NMEA style: XOR all characters <em>before</em> the <code>*</code> and append the result as two upper-case hex digits. A receiver recomputes it and discards lines that do not match. Because it is optional, a human reading the terminal can simply ignore the <code>*hh</code> tail.</p>',
      '<p>Worked example: the body <code>D,1</code> consists of the bytes 0x44 (<code>D</code>), 0x2C (<code>,</code>), 0x31 (<code>1</code>). 0x44 XOR 0x2C = 0x68; 0x68 XOR 0x31 = 0x59. The line is sent as <code>D,1*59</code>.</p>',
      '<div class="note">An 8-bit XOR checksum detects every single-bit error but misses some multi-byte errors (for example two identical bit flips in different characters). It is a sanity check, not a guarantee. Modbus uses a 16-bit CRC for this reason.</div>'
    ].join('\n'),
    examples: [
      {
        title: 'Format and checksum helpers (prints to the Serial Monitor)',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: [],
        build: BUILD,
        code: [
          'const uint8_t PROTO_VERSION = 1;',
          '',
          'uint8_t xorChecksum(const char *s) {',
          '  uint8_t cs = 0;',
          '  while (*s) cs ^= (uint8_t)*s++;',
          '  return cs;',
          '}',
          '',
          'void printWithChecksum(const char *body) {',
          '  char tail[4];',
          '  snprintf(tail, sizeof(tail), "*%02X", xorChecksum(body));',
          '  Serial.print(body);',
          '  Serial.println(tail);',
          '}',
          '',
          'void setup() {',
          '  Serial.begin(9600);',
          '  char line[64];',
          '  snprintf(line, sizeof(line), "H,%u,node01,seq,uptime_ms,temp_c,rh_pct,status", PROTO_VERSION);',
          '  printWithChecksum(line);',
          '',
          '  char t[8], h[8];',
          '  dtostrf(21.5, 1, 1, t);         // AVR snprintf cannot format floats',
          '  dtostrf(55.0, 1, 1, h);',
          '  snprintf(line, sizeof(line), "D,%u,%u,%lu,%s,%s,%s", PROTO_VERSION, 7, 14000UL, t, h, "OK");',
          '  printWithChecksum(line);        // D,1,7,14000,21.5,55.0,OK*75',
          '  printWithChecksum("D,1");       // D,1*59',
          '}',
          '',
          'void loop() {}'
        ].join('\n')
      }
    ],
    mistakes: [
      'Using %f in snprintf on AVR: it prints “?” because float formatting is not linked by default. Use dtostrf().',
      'Changing the column order without changing the version number.',
      'Including the * or the line ending in the checksum calculation.',
      'Using a comma as decimal separator because of the phone’s locale.'
    ],
    summary: 'Each line is a CSV record: type, version, then fields, with an optional *hh XOR checksum. A header names the columns with units, sequence numbers reveal gaps and reboots, and missing values are empty fields with a status.',
    references: [],
    exercises: [
      {
        id: 'ex-bts-proto-1', type: 'short',
        prompt: 'Compute the XOR checksum of the body "AB" (A = 0x41, B = 0x42) as two hex digits.',
        accept: ['03', '0x03', '3'],
        explanation: '0x41 XOR 0x42 = 0x03, sent as *03.'
      },
      {
        id: 'ex-bts-proto-2', type: 'numeric',
        prompt: 'Compute the XOR checksum of the body "D,1" and give it as a decimal number.',
        answer: 89, tolerance: 0, unit: '(decimal value)',
        explanation: '0x44 XOR 0x2C = 0x68; 0x68 XOR 0x31 = 0x59 = 89 decimal.'
      },
      {
        id: 'ex-bts-proto-3', type: 'fill',
        prompt: 'The second field of every line holds the protocol ___ so that parsers can detect format changes.',
        accept: ['version', 'version number'],
        explanation: 'A version field lets old and new parsers recognise which layout they are reading.'
      },
      {
        id: 'ex-bts-proto-4', type: 'mc',
        prompt: 'The phone receives D,1,41,... followed by D,1,44,... What does this tell you?',
        options: ['The Arduino rebooted', 'Two records (seq 42 and 43) were lost', 'The checksum failed', 'Nothing; sequence numbers are random'],
        answer: 1,
        explanation: 'seq increases by one per record, so 42 and 43 are missing. A reboot would restart at 0.'
      }
    ],
    glossary: ['g-csv', 'g-checksum']
  };

  /* ------------------------------------------------------------------ */
  var L5 = {
    id: 'ls-bts-android-receive',
    slug: 'receiving-on-android',
    title: 'Receiving on Android',
    minutes: 30,
    objectives: [
      'Pair an Android phone with the HC-05.',
      'Choose a suitable Bluetooth serial-terminal app (Classic SPP support).',
      'Connect, view, log and send commands; troubleshoot common failures.'
    ],
    body: [
      '<p>You do not need to write an app to see the data. Several free “Bluetooth serial terminal” apps exist for Android. This course does not recommend a particular one; pick any that meets the criteria below.</p>',
      '<h3>Choosing an app</h3>',
      '<ul>',
      '<li>It must support <strong>Bluetooth Classic / SPP</strong>. Apps that only mention “BLE” will not find the HC-05.</li>',
      '<li>It should allow choosing the newline handling (LF or CR+LF) for sending.</li>',
      '<li>Logging to a file is useful for exporting data later.</li>',
      '<li>Check the permissions it asks for; a terminal needs Bluetooth (“Nearby devices” on Android 12 and later) and possibly storage for logs, not contacts or location history.</li>',
      '</ul>',
      '<h3>Step by step</h3>',
      '<ol>',
      '<li>Power the node. The HC-05 LED blinks fast.</li>',
      '<li>On the phone open <em>Settings → Connected devices → Pair new device</em> (wording varies by manufacturer). Select <code>HC-05</code> (or the name you set).</li>',
      '<li>Enter the PIN, <code>1234</code> by default (<code>0000</code> on some modules). The phone now lists it as paired; the HC-05 LED still blinks fast because pairing is not the same as connecting.</li>',
      '<li>Open the terminal app, grant the Bluetooth permission, open its device list and choose the HC-05.</li>',
      '<li>Connect. The HC-05 LED changes to short double blinks every couple of seconds, and lines start to appear.</li>',
      '<li>Send <code>?</code> to request the header line. Enable logging if you want to keep the data.</li>',
      '</ol>',
      '<h3>Troubleshooting</h3>',
      '<div class="table-wrap"><table>',
      '<tr><th>Symptom</th><th>Likely cause</th></tr>',
      '<tr><td>HC-05 not in the scan list</td><td>Already paired (look under paired devices); module in AT mode (slow blink); phone too far away</td></tr>',
      '<tr><td>Paired, but “connection failed”</td><td>Another phone or PC is already connected (the HC-05 accepts one connection); app is BLE-only</td></tr>',
      '<tr><td>Connected, garbage characters</td><td>Sketch baud does not match the module’s data-mode baud</td></tr>',
      '<tr><td>Connected, nothing arrives</td><td>HC-05 TXD/RXD swapped, or divider missing so RXD sees nothing; sketch not running</td></tr>',
      '<tr><td>Phone-to-node commands ignored</td><td>Divider wired wrong (RXD sees too low a voltage), or app sends nothing until newline</td></tr>',
      '</table></div>',
      '<div class="info">Writing your own app later? Android connects to SPP devices with an RFCOMM socket using the standard SPP UUID <code>00001101-0000-1000-8000-00805F9B34FB</code>.</div>',
      '<div class="note">iPhones cannot use SPP modules like the HC-05 from ordinary apps. For iOS, replace the HC-05 with a BLE module or a BLE-capable board.</div>'
    ].join('\n'),
    examples: [
      {
        title: 'What a healthy session looks like in the terminal',
        lang: 'text',
        runnable: false,
        code: [
          'Connected to HC-05',
          'H,1,node01,seq,uptime_ms,temp_c,rh_pct,status*64',
          'D,1,0,2013,21.4,55.2,OK*44',
          'D,1,1,7013,21.4,55.3,OK*41',
          '> ?',
          'H,1,node01,seq,uptime_ms,temp_c,rh_pct,status*64',
          'D,1,2,12013,21.5,55.3,OK*77'
        ].join('\n')
      }
    ],
    mistakes: [
      'Expecting pairing alone to start the data flow; an app must open the connection.',
      'Using a BLE-only scanner app.',
      'Leaving a laptop connected to the HC-05 and then trying to connect the phone.',
      'Forgetting to grant the Nearby devices permission on Android 12+.'
    ],
    summary: 'Pair the HC-05 (PIN 1234), then open the connection from a Bluetooth serial terminal that supports Classic SPP. Fast blink = waiting, double blink = connected. Most problems are BLE-only apps, a second connected device, or baud/wiring mistakes.',
    references: [
      { title: 'Android Developers: Bluetooth overview', url: 'https://developer.android.com/develop/connectivity/bluetooth' }
    ],
    exercises: [
      {
        id: 'ex-bts-android-1', type: 'mc',
        prompt: 'Your phone lists the HC-05 as paired, but its LED is still blinking fast. Why?',
        options: [
          'The PIN was wrong.',
          'Pairing stores keys; no app has opened a connection yet.',
          'The module is in AT mode.',
          'The baud rate is wrong.'
        ],
        answer: 1,
        explanation: 'Pairing only exchanges keys. The LED changes once an app connects.'
      },
      {
        id: 'ex-bts-android-2', type: 'multi',
        prompt: 'Which features should a terminal app have for this project?',
        options: [
          'Bluetooth Classic SPP support',
          'BLE-only operation',
          'Selectable line ending for sending',
          'Logging received data to a file'
        ],
        answer: [0, 2, 3],
        explanation: 'The HC-05 is Classic SPP. Line-ending control and logging are useful. BLE-only apps cannot connect.'
      },
      {
        id: 'ex-bts-android-3', type: 'fill',
        prompt: 'The default pairing PIN of most HC-05 modules is ___.',
        accept: ['1234'],
        explanation: '1234 on most modules; some batches use 0000.'
      }
    ],
    glossary: ['g-spp', 'g-pairing', 'g-hc05']
  };

  /* ------------------------------------------------------------------ */
  var L6 = {
    id: 'ls-bts-robustness',
    slug: 'robustness',
    title: 'Robustness: timing, reconnection and errors',
    minutes: 45,
    objectives: [
      'Replace delay() with millis()-based scheduling that survives the 49.7-day rollover.',
      'Handle phones that disconnect and reconnect at any time.',
      'Report sensor errors explicitly and recover from hangs with the watchdog.'
    ],
    body: [
      '<p>A sketch that works on the bench for ten minutes can still fail after a week in a shed. This lesson turns the pieces into firmware that keeps running.</p>',
      '<h3>Non-blocking timing</h3>',
      '<p><code>delay(5000)</code> freezes everything: no commands are read, no connection changes are noticed. Instead, check elapsed time on every pass through <code>loop()</code>:</p>',
      '<p><code>if (now - lastSample &gt;= SAMPLE_MS) { lastSample += SAMPLE_MS; … }</code></p>',
      '<p><code>millis()</code> is an <code>unsigned long</code> that overflows to 0 after 2<sup>32</sup> ms ≈ 49.7 days. Because the subtraction is done in unsigned arithmetic, <code>now − lastSample</code> is still correct across the wrap. Comparing <code>now &gt;= lastSample + SAMPLE_MS</code> is <em>not</em> safe. Adding the interval to <code>lastSample</code> (rather than setting it to <code>now</code>) keeps the average rate exact.</p>',
      '<h3>Reconnection</h3>',
      '<p>The HC-05 handles the radio link itself. When the phone leaves, the module drops the connection and becomes connectable again; the sketch keeps sending, and the bytes are discarded. Two things help the phone side:</p>',
      '<ul>',
      '<li>Repeat the header regularly (every 60 s) and on request, so a late listener knows the format.</li>',
      '<li>If the STATE pin is wired, detect the LOW→HIGH change and send the header immediately on a new connection. Not every carrier board breaks out STATE, so the periodic header is the fallback.</li>',
      '</ul>',
      '<h3>Sensor errors</h3>',
      '<p>A failed DHT22 read produces an empty value and <code>status=ERR_SENSOR</code>. The sequence number still increments, so the receiver sees that the node is alive but the sensor is not. Persistent errors point to wiring; occasional errors are normal and should simply be filtered.</p>',
      '<h3>Watchdog</h3>',
      '<p>The ATmega328P watchdog resets the chip if the sketch fails to call <code>wdt_reset()</code> within the configured time. With <code>wdt_enable(WDTO_4S)</code> any hang longer than about 4 s causes a clean reboot; the receiver notices it because <code>seq</code> restarts at 0. Keep every blocking operation well below the timeout.</p>',
      '<div class="warning">Some Uno-compatible and Nano clones ship with an old bootloader that does not handle watchdog resets and gets stuck in a reset loop. Genuine Uno R3 boards use Optiboot, which is fine. Test the watchdog on your board (temporarily add a <code>while (1) {}</code>) before deploying.</div>',
      '<p>The complete firmware below combines everything from lessons 1–6.</p>'
    ].join('\n'),
    formulas: [
      {
        id: 'f-millis-rollover',
        name: 'millis() rollover period',
        expression: 'T = 2^32 ms',
        variables: [{ symbol: 'T', meaning: 'Time until millis() wraps to 0', unit: 'ms' }],
        assumptions: ['millis() is a 32-bit unsigned counter incremented every millisecond.'],
        validity: 'AVR Arduino boards (Uno, Nano, Mega).',
        example: '4 294 967 296 ms / 86 400 000 ms per day ≈ 49.71 days.'
      }
    ],
    examples: [
      {
        title: 'Complete sensor-node firmware (protocol version 1)',
        lang: 'cpp',
        runnable: false,
        board: 'uno',
        libs: DHT_LIBS,
        build: BUILD,
        code: FIRMWARE
      }
    ],
    mistakes: [
      'Using delay() for the sample interval, so commands are ignored for seconds at a time.',
      'Writing if (millis() > last + interval), which breaks at rollover.',
      'Stopping transmission when no phone is connected and forgetting to restart it.',
      'Enabling the watchdog with a timeout shorter than the longest blocking call.'
    ],
    summary: 'Schedule with unsigned millis() differences, keep loop() short, repeat the header so reconnecting phones can parse the stream, report sensor failures with a status field, and use the watchdog to recover from hangs.',
    references: [
      { title: 'Arduino Docs: millis()', url: 'https://www.arduino.cc/reference/en/language/functions/time/millis/' }
    ],
    exercises: [
      {
        id: 'ex-bts-robust-1', type: 'numeric',
        prompt: 'After how many days does millis() on an Uno wrap back to zero? (two decimals)',
        answer: 49.71, tolerance: 0.01, unit: 'days',
        explanation: '2^32 ms = 4 294 967 296 ms; divided by 86 400 000 ms/day = 49.71 days.'
      },
      {
        id: 'ex-bts-robust-2', type: 'mc',
        prompt: 'Which comparison is safe across the millis() rollover?',
        options: [
          'if (millis() > last + 5000)',
          'if (millis() - last >= 5000)',
          'if (millis() >= 5000)',
          'if (last + millis() > 5000)'
        ],
        answer: 1,
        explanation: 'Unsigned subtraction yields the correct elapsed time even after the counter wraps.'
      },
      {
        id: 'ex-bts-robust-3', type: 'multi',
        prompt: 'The node sends D,1,0,... after D,1,812,... with no gap in time. Which explanations fit?',
        options: [
          'The watchdog reset the board',
          'A brown-out (supply dip) rebooted the board',
          'The phone app reconnected',
          'The DHT22 returned NaN'
        ],
        answer: [0, 1],
        explanation: 'seq only restarts at 0 when the firmware restarts. Reconnecting the app or a sensor error does not reset it.'
      }
    ],
    glossary: ['g-non-blocking', 'g-watchdog']
  };

  /* ------------------------------------------------------------------ */
  var L7 = {
    id: 'ls-bts-export-project',
    slug: 'exporting-the-project',
    title: 'Exporting the project',
    minutes: 35,
    objectives: [
      'Lay out a project folder that someone else can build.',
      'Pin the platform and library versions in platformio.ini.',
      'Write a README with wiring, protocol and build instructions, and choose a licence.'
    ],
    body: [
      '<p>A project is finished when someone else can rebuild it from the folder alone. That means: exact versions, a wiring table, a description of the data format and a licence that says what others may do with it.</p>',
      '<h3>Folder layout</h3>',
      '<div class="diagram">bt-sensor-node/\n├── platformio.ini      build settings, pinned versions\n├── src/\n│   └── main.cpp        the firmware from lesson 6\n├── docs/\n│   ├── wiring.md       wiring table, photo of the breadboard\n│   └── protocol.md     line format, version history\n├── README.md           what it is, how to build, how to use\n├── LICENSE             licence text\n└── .gitignore          contains .pio/</div>',
      '<h3>Pinned versions</h3>',
      '<p>Libraries change. A sketch that compiles today may not compile against next year’s release. In <code>platformio.ini</code>, pin the platform (<code>atmelavr@4.2.0</code>) and each library with an exact version (<code>@1.4.7</code>, not <code>^1.4.7</code>). The <code>.pio/</code> folder is a build cache: never include it in the export.</p>',
      '<p>Arduino IDE users can still build the project: create a folder <code>bt_sensor_node</code>, copy <code>main.cpp</code> into it as <code>bt_sensor_node.ino</code>, and install the two libraries in the versions listed in the README.</p>',
      '<h3>README checklist</h3>',
      '<ul>',
      '<li>One-sentence purpose and a photo or diagram.</li>',
      '<li>Bill of materials with part names (DHT22/AM2302, HC-05) — numbers in the README depend on these parts.</li>',
      '<li>The wiring table from lesson 1, including both divider resistors and the pull-up.</li>',
      '<li>Build and upload commands.</li>',
      '<li>The line protocol with its version and an example line.</li>',
      '<li>Known limitations (DHT22 accuracy, Android only, default PIN must be changed).</li>',
      '<li>Licence and author.</li>',
      '</ul>',
      '<h3>Licences</h3>',
      '<p>Without a licence, others legally may not reuse your work. A common choice is a permissive software licence such as MIT for the code and CC BY 4.0 for the documentation and photos. Third-party libraries keep their own licences (the Adafruit DHT library is MIT-licensed); you are not relicensing them, only listing them as dependencies.</p>',
      '<div class="note">This node is an educational design, not a validated instrument. Say so in the README if others might use its readings to make decisions.</div>'
    ].join('\n'),
    examples: [
      {
        title: 'platformio.ini with pinned versions',
        lang: 'ini',
        runnable: false,
        code: [
          '; Bluetooth sensor node: Arduino Uno + HC-05 + DHT22',
          '[env:uno]',
          'platform = atmelavr@4.2.0',
          'board = uno',
          'framework = arduino',
          'monitor_speed = 9600',
          'lib_deps =',
          '  adafruit/DHT sensor library@1.4.7',
          '  adafruit/Adafruit Unified Sensor@1.2.0'
        ].join('\n')
      },
      {
        title: 'README.md skeleton',
        lang: 'text',
        runnable: false,
        code: [
          '# Bluetooth sensor node (Uno + HC-05 + DHT22)',
          '',
          'Streams air temperature and humidity to an Android phone over Bluetooth SPP.',
          'Educational design; not a calibrated instrument.',
          '',
          '## Parts',
          '- Arduino Uno R3, HC-05 on carrier board, DHT22 (AM2302)',
          '- Resistors: 1 kOhm, 2 kOhm (HC-05 RXD divider), 10 kOhm (DHT22 pull-up)',
          '',
          '## Wiring',
          '| From | To |',
          '|---|---|',
          '| HC-05 VCC / GND | 5V / GND |',
          '| HC-05 TXD | D10 |',
          '| D11 -> 1k -> HC-05 RXD; RXD -> 2k -> GND | divider |',
          '| HC-05 STATE (optional) | D4 |',
          '| DHT22 VDD / DATA / GND | 5V / D2 (+10k to 5V) / GND |',
          '',
          '## Build',
          '    pio run -e uno -t upload',
          '',
          '## Protocol v1',
          '    H,1,node01,seq,uptime_ms,temp_c,rh_pct,status*64',
          '    D,1,0,2013,21.4,55.2,OK*44',
          'Checksum: XOR of all characters before *, two hex digits.',
          '',
          '## Security',
          'Change the HC-05 PIN from the default 1234 before deployment.',
          '',
          '## Licence',
          'Code: MIT (see LICENSE). Documentation and images: CC BY 4.0.'
        ].join('\n')
      }
    ],
    mistakes: [
      'Exporting the .pio build folder (hundreds of MB, machine-specific).',
      'Writing lib_deps without versions.',
      'Publishing code with no licence file.',
      'Documenting the wiring only in a photo where the resistor values cannot be read.'
    ],
    summary: 'Export a folder with platformio.ini (platform and libraries pinned to exact versions), src/main.cpp, docs for wiring and protocol, a README with build steps and limitations, a LICENSE, and a .gitignore for .pio/.',
    references: [
      { title: 'PlatformIO: platformio.ini project configuration', url: 'https://docs.platformio.org/en/latest/projectconf/index.html' },
      { title: 'Creative Commons Attribution 4.0 International', url: 'https://creativecommons.org/licenses/by/4.0/' },
      { title: 'Open Source Initiative: The MIT License', url: 'https://opensource.org/license/mit' }
    ],
    exercises: [
      {
        id: 'ex-bts-export-1', type: 'mc',
        prompt: 'Which lib_deps line pins the DHT library to one exact version?',
        options: [
          'adafruit/DHT sensor library',
          'adafruit/DHT sensor library@^1.4.7',
          'adafruit/DHT sensor library@1.4.7',
          'adafruit/DHT sensor library@latest'
        ],
        answer: 2,
        explanation: '@1.4.7 requests exactly that version; ^1.4.7 accepts any compatible 1.x release ≥ 1.4.7.'
      },
      {
        id: 'ex-bts-export-2', type: 'multi',
        prompt: 'Which items belong in the exported project folder?',
        options: ['platformio.ini', 'src/main.cpp', '.pio/ build folder', 'LICENSE', 'README.md with wiring table'],
        answer: [0, 1, 3, 4],
        explanation: '.pio/ is a generated build cache and should be excluded (list it in .gitignore).'
      },
      {
        id: 'ex-bts-export-3', type: 'fill',
        prompt: 'In PlatformIO, libraries are listed under the ___ option in platformio.ini.',
        accept: ['lib_deps'],
        explanation: 'lib_deps lists library dependencies, optionally with version specifiers.'
      }
    ],
    glossary: ['g-platformio', 'g-licence']
  };

  AR.courses.push({
    id: 'crs-arduino-bluetooth-sensor',
    slug: 'arduino-bluetooth-sensor',
    title: 'Build a Bluetooth sensor node: Arduino Uno + HC-05 + DHT22',
    subject: 'embedded',
    level: 'beginner',
    hours: 5,
    summary: 'A guided build: wire an Arduino Uno, an HC-05 Bluetooth module and a DHT22 sensor, stream temperature and humidity to an Android phone with a versioned line protocol, make it robust, and export it as a reproducible project.',
    prerequisites: ['arduino-programming'],
    revision: '1.0.0',
    updated: '2026-12-14',
    license: 'CC BY 4.0 (original content)',
    review: { status: 'draft', reviewer: null, date: null },
    safetyCritical: false,
    modules: [
      { title: 'Hardware', lessons: [L1, L2, L3] },
      { title: 'Data to the phone', lessons: [L4, L5] },
      { title: 'Finishing the project', lessons: [L6, L7] }
    ]
  });
})();
