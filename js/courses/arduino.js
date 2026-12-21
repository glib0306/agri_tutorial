/* Course: Arduino Programming
   Original content, CC BY 4.0. Educational material, not a validated engineering design. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.courses = AR.courses || [];

  function j(a) { return a.join(''); }
  function code(a) { return a.join('\n'); }
  var BUILD = 'PASS 2026-12-14 PlatformIO 6.1.19 atmelavr 4.2.0';
  var REF_UNO = { title: 'Arduino Docs – Arduino Uno Rev3', url: 'https://docs.arduino.cc/hardware/uno-rev3/' };
  var REF_328 = { title: 'Microchip – ATmega328P product page and datasheet', url: 'https://www.microchip.com/en-us/product/atmega328p' };

  /* ------------------------------------------------------------------ */
  var L1 = {
    id: 'ls-ard-board-first-sketch',
    slug: 'board-and-first-sketch',
    title: 'The board and your first sketch',
    minutes: 40,
    objectives: [
      'Name the main parts of an Arduino Uno R3 and Nano and the limits of their ATmega328P microcontroller.',
      'Explain the roles of setup() and loop().',
      'Upload a sketch that blinks the built-in LED and prints to the Serial Monitor.'
    ],
    body: j([
      '<h3>What is on the board</h3>',
      '<p>The <strong>Arduino Uno R3</strong> and the classic <strong>Arduino Nano</strong> are both built around the <strong>ATmega328P</strong>, an 8-bit AVR microcontroller running at 16 MHz from a 5 V supply. The boards add a USB-to-serial interface for uploading and printing, a voltage regulator, a reset button and an LED on pin 13.</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>Resource (ATmega328P)</th><th>Amount</th><th>What it means for you</th></tr>',
      '<tr><td>Flash (program memory)</td><td>32 KB</td><td>Your compiled sketch. The Uno’s bootloader uses 0.5 KB, leaving 32 256 bytes; classic Nano boards with the older bootloader reserve 2 KB.</td></tr>',
      '<tr><td>SRAM</td><td>2 KB (2048 bytes)</td><td>All variables, the stack and the heap. This runs out long before flash does.</td></tr>',
      '<tr><td>EEPROM</td><td>1 KB</td><td>Small settings that survive power-off.</td></tr>',
      '<tr><td>Digital I/O</td><td>14 pins on the Uno (D0–D13)</td><td>D0/D1 are shared with USB serial; avoid them while debugging.</td></tr>',
      '<tr><td>Analog inputs</td><td>6 on the Uno (A0–A5), 8 on the Nano</td><td>The Nano’s A6 and A7 are analog-input only.</td></tr>',
      '<tr><td>Current per I/O pin</td><td>40 mA absolute maximum, about 20 mA recommended</td><td>Enough for an LED, not for a motor, relay coil or pump.</td></tr>',
      '</table></div>',
      '<p>The values come from the ATmega328P datasheet and the Arduino board documentation. The chip also has a limit on the <em>total</em> current through its supply pins (see the datasheet notes), so ten pins at 20 mA each is not acceptable.</p>',
      '<div class="warning">Pins exceeding 40 mA, or receiving more than 5 V, can be permanently damaged. Use a transistor, MOSFET module or motor driver for anything larger than an indicator LED.</div>',
      '<h3>The shape of every sketch</h3>',
      '<p>An Arduino program is called a <strong>sketch</strong>. It is C++ with a small library of helper functions. Two functions are required:</p>',
      '<ul>',
      '<li><code>setup()</code> runs <strong>once</strong> after power-up or reset. Configure pins, start Serial, initialise sensors.</li>',
      '<li><code>loop()</code> runs <strong>again and again</strong> forever. Read inputs, decide, set outputs.</li>',
      '</ul>',
      '<p>Behind the scenes the Arduino core provides a <code>main()</code> that calls <code>setup()</code> once and then calls <code>loop()</code> in an endless cycle. There is no operating system: if your <code>loop()</code> is stuck, the whole board is stuck.</p>',
      '<h3>Uploading</h3>',
      '<ol>',
      '<li>Select the board (Arduino Uno, or Arduino Nano with the right processor/bootloader option) and the serial port.</li>',
      '<li>Click Verify to compile. Read the memory report: it tells you flash and SRAM use.</li>',
      '<li>Click Upload. The board resets and starts your new sketch.</li>',
      '<li>Open the Serial Monitor and set the same baud rate as in <code>Serial.begin()</code>.</li>',
      '</ol>',
      '<div class="note">Opening the Serial Monitor resets an Uno (the USB chip pulses the reset line), so <code>setup()</code> runs again. This is normal.</div>'
    ]),
    examples: [
      {
        title: 'Blink the built-in LED and say hello',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '// Runs once after reset.',
          'void setup() {',
          '  pinMode(LED_BUILTIN, OUTPUT);   // pin 13 on Uno and Nano',
          '  Serial.begin(9600);',
          '  Serial.println("Hello from the field robot!");',
          '}',
          '',
          '// Runs forever.',
          'void loop() {',
          '  digitalWrite(LED_BUILTIN, HIGH);',
          '  delay(250);',
          '  digitalWrite(LED_BUILTIN, LOW);',
          '  delay(750);',
          '}'
        ])
      }
    ],
    mistakes: [
      'Wrong board or port selected, so the upload fails or times out.',
      'Baud rate in the Serial Monitor different from Serial.begin(), giving garbage characters.',
      'Using D0/D1 for sensors and then wondering why uploads fail.',
      'Driving a motor or relay coil directly from a pin.',
      'Forgetting that SRAM (2 KB) is far smaller than flash (32 KB).'
    ],
    summary: 'The Uno R3 and Nano use the ATmega328P: 16 MHz, 32 KB flash, 2 KB SRAM, 1 KB EEPROM, 40 mA absolute maximum per pin (about 20 mA in practice). Every sketch has setup(), run once, and loop(), run forever.',
    references: [
      REF_UNO,
      { title: 'Arduino Docs – Arduino Nano', url: 'https://docs.arduino.cc/hardware/nano/' },
      REF_328
    ],
    exercises: [
      {
        id: 'ex-ard-board-1', type: 'mc',
        prompt: 'How much SRAM does the ATmega328P on an Arduino Uno R3 have?',
        options: ['512 bytes', '2 KB', '32 KB', '256 KB'],
        answer: 1,
        explanation: '2 KB (2048 bytes) of SRAM. 32 KB is the flash, and 1 KB is the EEPROM.'
      },
      {
        id: 'ex-ard-board-2', type: 'numeric',
        prompt: 'The ATmega328P has 32 KB (32 768 bytes) of flash and the Uno’s bootloader occupies 512 bytes. How many bytes are left for your sketch?',
        answer: 32256, tolerance: 0, unit: 'bytes',
        explanation: '32 768 − 512 = 32 256 bytes, which is the maximum the Arduino IDE reports for the Uno.'
      },
      {
        id: 'ex-ard-board-3', type: 'fill',
        prompt: 'The function ___ runs only once, after power-up or reset.',
        accept: ['setup', 'setup()'],
        explanation: 'setup() runs once; loop() then runs repeatedly.'
      },
      {
        id: 'ex-ard-board-4', type: 'multi',
        prompt: 'Which loads may be connected directly to a Uno output pin (through a suitable resistor where needed)?',
        options: ['A red indicator LED with a 330 Ω resistor', 'A 12 V water pump', 'A small DC hobby motor', 'The signal input of a motor driver module'],
        answer: [0, 3],
        explanation: 'An LED at about 9 mA and a logic-level driver input are fine. Pumps and motors need far more than 20 mA and create voltage spikes; drive them through a driver.'
      }
    ],
    glossary: ['g-microcontroller', 'g-atmega328p', 'g-flash-memory', 'g-sram', 'g-eeprom', 'g-sketch', 'g-bootloader']
  };

  /* ------------------------------------------------------------------ */
  var L2 = {
    id: 'ls-ard-variables-types',
    slug: 'variables-and-types',
    title: 'Variables and data types on AVR',
    minutes: 40,
    prerequisites: ['ls-ard-board-first-sketch'],
    objectives: [
      'Choose a suitable type (bool, byte, int, unsigned int, long, unsigned long, float) for a value.',
      'Predict when a 16-bit int overflows and avoid it.',
      'Explain integer division and type promotion in expressions.',
      'Use const for fixed values such as pin numbers.'
    ],
    body: j([
      '<p>A <strong>variable</strong> is a named piece of memory. In C++ every variable has a <strong>type</strong> that fixes its size and range. On the 8-bit AVR boards (Uno, Nano, Mega) some sizes differ from a PC, which catches many beginners.</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>Type</th><th>Size on AVR</th><th>Range</th><th>Typical use</th></tr>',
      '<tr><td><code>bool</code></td><td>1 byte</td><td>true / false</td><td>flags</td></tr>',
      '<tr><td><code>byte</code> (= <code>uint8_t</code>)</td><td>1 byte</td><td>0 … 255</td><td>pin numbers, PWM duty</td></tr>',
      '<tr><td><code>int</code></td><td><strong>2 bytes</strong></td><td>−32 768 … 32 767</td><td>ADC readings, small counters</td></tr>',
      '<tr><td><code>unsigned int</code></td><td>2 bytes</td><td>0 … 65 535</td><td>non-negative counts</td></tr>',
      '<tr><td><code>long</code></td><td>4 bytes</td><td>−2 147 483 648 … 2 147 483 647</td><td>large products, sums</td></tr>',
      '<tr><td><code>unsigned long</code></td><td>4 bytes</td><td>0 … 4 294 967 295</td><td>millis() timestamps</td></tr>',
      '<tr><td><code>float</code> / <code>double</code></td><td>4 bytes (both)</td><td>about 6–7 significant digits</td><td>voltages, temperatures</td></tr>',
      '</table></div>',
      '<div class="note">On 32-bit boards such as the ESP32, <code>int</code> is 4 bytes and <code>double</code> is 8 bytes. Use fixed-width types (<code>int16_t</code>, <code>uint32_t</code>) when the size matters for portability.</div>',
      '<h3>Overflow</h3>',
      '<p>If a result does not fit, it <strong>overflows</strong>. For <em>unsigned</em> types this is well defined: the value wraps around, so a <code>byte</code> at 255 plus 1 becomes 0. For <em>signed</em> types overflow is <em>undefined behaviour</em> in C++: on AVR you will usually see a wrap to a large negative number, but the compiler is allowed to assume it never happens, so never rely on it.</p>',
      '<p>The classic trap is a multiplication: <code>int a = 200; long p = a * 200;</code>. Both operands are <code>int</code>, so the product is computed in 16 bits (40 000 does not fit) <em>before</em> being stored in the <code>long</code>. Fix it by promoting one operand: <code>(long)a * 200</code> or <code>a * 200L</code>.</p>',
      '<h3>Integer division</h3>',
      '<p>Dividing two integers discards the fraction: <code>7 / 2</code> is 3. Write <code>7 / 2.0</code> to get 3.5. In sensor code, <code>raw * 5 / 1024</code> gives whole volts only; use <code>raw * 5.0 / 1024.0</code>.</p>',
      '<h3>Constants and scope</h3>',
      '<ul>',
      '<li>Use <code>const int PUMP_PIN = 7;</code> instead of writing 7 throughout the code. The compiler usually stores no extra RAM for it.</li>',
      '<li>Variables declared inside a function are <em>local</em> and are recreated on each call. Add <code>static</code> to keep the value between calls.</li>',
      '<li>Global variables live for the whole run and are visible everywhere; keep them few and clearly named.</li>',
      '</ul>'
    ]),
    examples: [
      {
        title: 'Sizes, overflow and integer division',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          'void setup() {',
          '  Serial.begin(9600);',
          '',
          '  int a = 200;',
          '  long product16 = a * 200;      // computed as 16-bit int: does not fit!',
          '  long product32 = a * 200L;     // 200L forces 32-bit arithmetic',
          '  Serial.print(F("16-bit product: "));',
          '  Serial.println(product16);      // wrong value (signed overflow)',
          '  Serial.print(F("32-bit product: "));',
          '  Serial.println(product32);      // 40000',
          '',
          '  unsigned int u = 65535;',
          '  u = u + 1;                      // unsigned wrap-around is well defined',
          '  Serial.print(F("65535 + 1 as unsigned int = "));',
          '  Serial.println(u);              // 0',
          '',
          '  Serial.print(F("sizeof(int) = "));',
          '  Serial.println(sizeof(int));    // 2 on AVR',
          '  Serial.print(F("sizeof(double) = "));',
          '  Serial.println(sizeof(double)); // 4 on AVR',
          '',
          '  Serial.print(F("7 / 2 = "));',
          '  Serial.println(7 / 2);          // 3',
          '  Serial.print(F("7 / 2.0 = "));',
          '  Serial.println(7 / 2.0);        // 3.50',
          '}',
          '',
          'void loop() {',
          '}'
        ])
      }
    ],
    mistakes: [
      'Storing millis() in an int, which overflows after about 32 seconds.',
      'Multiplying two ints and expecting a long result.',
      'Expecting double to be more precise than float on an Uno.',
      'Writing magic numbers for pins instead of named constants.',
      'Relying on signed overflow behaviour.'
    ],
    summary: 'On AVR, int is 16-bit (−32 768 … 32 767), long is 32-bit and double is the same as float. Unsigned types wrap predictably; signed overflow is undefined. Promote operands before multiplying, and use floating-point literals to avoid integer division.',
    references: [
      { title: 'Arduino Language Reference – int', url: 'https://www.arduino.cc/reference/en/language/variables/data-types/int/' },
      { title: 'Arduino Language Reference', url: 'https://www.arduino.cc/reference/en/' }
    ],
    exercises: [
      {
        id: 'ex-ard-var-1', type: 'mc',
        prompt: 'What is the largest value an int can hold on an Arduino Uno?',
        options: ['255', '32 767', '65 535', '2 147 483 647'],
        answer: 1,
        explanation: 'int is 16-bit signed on AVR: −32 768 … 32 767.'
      },
      {
        id: 'ex-ard-var-2', type: 'numeric',
        prompt: 'A byte variable holds 250. You add 10 to it. What value does it hold afterwards?',
        answer: 4, tolerance: 0, unit: 'count',
        explanation: 'byte is unsigned 8-bit (0–255), so it wraps modulo 256: 260 − 256 = 4.'
      },
      {
        id: 'ex-ard-var-3', type: 'numeric',
        prompt: 'What does the expression 17 / 5 evaluate to in Arduino C++ (both are int)?',
        answer: 3, tolerance: 0, unit: 'count',
        explanation: 'Integer division discards the remainder: 17 / 5 = 3 (remainder 2, available with 17 % 5).'
      },
      {
        id: 'ex-ard-var-4', type: 'fill',
        prompt: 'To store the value returned by millis() you should use the type unsigned ___.',
        accept: ['long'],
        explanation: 'millis() returns unsigned long (32-bit).'
      },
      {
        id: 'ex-ard-var-5', type: 'short',
        prompt: 'How many bytes is a double on an Arduino Uno?',
        accept: ['4', 'four', '4 bytes', 'four bytes'],
        explanation: 'On AVR, double is implemented as a 4-byte float.'
      }
    ],
    glossary: ['g-data-type', 'g-overflow', 'g-integer-division', 'g-undefined-behaviour']
  };

  /* ------------------------------------------------------------------ */
  var L3 = {
    id: 'ls-ard-control-functions',
    slug: 'control-flow-and-functions',
    title: 'Control flow and functions',
    minutes: 40,
    prerequisites: ['ls-ard-variables-types'],
    objectives: [
      'Use if / else if / else, comparison and logical operators.',
      'Write for and while loops and know when each fits.',
      'Use switch for a small state machine.',
      'Split a sketch into functions with parameters and return values.'
    ],
    body: j([
      '<h3>Decisions</h3>',
      '<p><code>if</code> runs a block only when a condition is true. Chain alternatives with <code>else if</code> and finish with <code>else</code>. Comparison operators: <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. Combine conditions with <code>&amp;&amp;</code> (and), <code>||</code> (or) and <code>!</code> (not).</p>',
      '<div class="warning"><code>if (level = 5)</code> <em>assigns</em> 5 and is always true. Use <code>==</code> to compare. Turning on compiler warnings helps catch this.</div>',
      '<h3>Loops</h3>',
      '<ul>',
      '<li><code>for (int i = 0; i &lt; 8; i++) { … }</code> repeats a known number of times, here 8 (i = 0 … 7).</li>',
      '<li><code>while (condition) { … }</code> repeats while a condition holds. Beware: a <code>while</code> that waits for a sensor blocks everything else.</li>',
      '<li><code>break</code> leaves a loop early; <code>continue</code> skips to the next iteration.</li>',
      '</ul>',
      '<h3>switch and simple state machines</h3>',
      '<p>A robot or irrigation controller is often in one of a few <strong>states</strong>: IDLE, WATERING, COOLDOWN. Store the state in a variable and handle each case with <code>switch</code>. Every <code>case</code> normally ends with <code>break</code>; forgetting it lets execution “fall through” into the next case.</p>',
      '<h3>Functions</h3>',
      '<p>A <strong>function</strong> groups code under a name. It may take <em>parameters</em> and may <em>return</em> a value (<code>void</code> means it returns nothing). Good functions do one job and have a name that says what that job is, for example <code>readMoistureAverage()</code> or <code>pumpOn()</code>. Short functions are easier to test and reuse.</p>',
      '<p>Parameters are copies: changing them inside the function does not change the caller’s variable (unless you pass a reference, written <code>int &amp;x</code>, which you will meet later).</p>'
    ]),
    examples: [
      {
        title: 'Averaging and classifying a soil-moisture reading',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '// Thresholds are raw ADC counts for a capacitive probe on A0.',
          '// They are examples only: calibrate in dry and wet soil for your probe.',
          'const int DRY_LIMIT = 600;   // at or above: dry (these probes read higher when dry)',
          'const int WET_LIMIT = 350;   // at or below: wet',
          '',
          'int readAverage(int pin, int samples) {',
          '  long sum = 0;                // long: 64 x 1023 would overflow an int',
          '  for (int i = 0; i < samples; i++) {',
          '    sum += analogRead(pin);',
          '    delay(2);',
          '  }',
          '  return (int)(sum / samples);',
          '}',
          '',
          'const char* moistureLabel(int raw) {',
          '  if (raw >= DRY_LIMIT) {',
          '    return "dry";',
          '  } else if (raw <= WET_LIMIT) {',
          '    return "wet";',
          '  } else {',
          '    return "ok";',
          '  }',
          '}',
          '',
          'void setup() {',
          '  Serial.begin(9600);',
          '}',
          '',
          'void loop() {',
          '  int raw = readAverage(A0, 16);',
          '  Serial.print(raw);',
          '  Serial.print(" -> ");',
          '  Serial.println(moistureLabel(raw));',
          '  delay(1000);',
          '}'
        ])
      },
      {
        title: 'A three-state pump controller with switch',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '// Educational state machine. Pin 7 drives a relay/MOSFET MODULE, never the pump directly.',
          'enum PumpState { IDLE, WATERING, COOLDOWN };',
          '',
          'const int PUMP_PIN = 7;',
          'PumpState state = IDLE;',
          'unsigned long stateStart = 0;',
          '',
          'bool soilIsDry() {',
          '  return analogRead(A0) >= 600;   // example threshold',
          '}',
          '',
          'void enterState(PumpState next) {',
          '  state = next;',
          '  stateStart = millis();',
          '}',
          '',
          'void setup() {',
          '  pinMode(PUMP_PIN, OUTPUT);',
          '  digitalWrite(PUMP_PIN, LOW);',
          '}',
          '',
          'void loop() {',
          '  unsigned long inState = millis() - stateStart;',
          '  switch (state) {',
          '    case IDLE:',
          '      if (soilIsDry()) {',
          '        digitalWrite(PUMP_PIN, HIGH);',
          '        enterState(WATERING);',
          '      }',
          '      break;',
          '    case WATERING:',
          '      if (inState >= 5000UL) {         // water for 5 s',
          '        digitalWrite(PUMP_PIN, LOW);',
          '        enterState(COOLDOWN);',
          '      }',
          '      break;',
          '    case COOLDOWN:',
          '      if (inState >= 60000UL) {        // let water soak in for 60 s',
          '        enterState(IDLE);',
          '      }',
          '      break;',
          '  }',
          '}'
        ])
      }
    ],
    mistakes: [
      'Using = instead of == in a condition.',
      'Forgetting break in a switch case.',
      'Off-by-one loops: i <= 8 runs 9 times.',
      'Huge loop() functions with no helper functions.',
      'Busy-waiting in while loops that block the rest of the program.'
    ],
    summary: 'if/else chooses, for/while repeat, switch handles states. Functions with clear names, parameters and return values keep a sketch readable. A state variable plus switch is the backbone of most robot controllers.',
    references: [
      { title: 'Arduino Language Reference (structure: control structures)', url: 'https://www.arduino.cc/reference/en/' }
    ],
    exercises: [
      {
        id: 'ex-ard-ctl-1', type: 'numeric',
        prompt: 'How many times does the body of for (int i = 2; i < 11; i += 3) run?',
        answer: 3, tolerance: 0, unit: 'iterations',
        explanation: 'i takes the values 2, 5 and 8. The next value, 11, fails i < 11. So 3 iterations.'
      },
      {
        id: 'ex-ard-ctl-2', type: 'mc',
        prompt: 'What is wrong with if (moisture = 400) { … }?',
        options: ['Nothing', 'It assigns 400 to moisture and the condition is always true', 'It compares but with the wrong type', 'It will not compile'],
        answer: 1,
        explanation: '= is assignment. The expression has the value 400, which is non-zero and therefore true. Use == to compare.'
      },
      {
        id: 'ex-ard-ctl-3', type: 'fill',
        prompt: 'A function that returns no value is declared with the return type ___.',
        accept: ['void'],
        explanation: 'void means “no value”, as in void setup().'
      },
      {
        id: 'ex-ard-ctl-4', type: 'multi',
        prompt: 'In the pump state machine example, which statements are true?',
        options: ['The pump pin drives a relay or MOSFET module, not the pump directly', 'The sketch uses delay() to time watering', 'After watering it waits 60 s before checking again', 'millis() is used to measure time in a state'],
        answer: [0, 2, 3],
        explanation: 'It uses millis() differences instead of delay(), so loop() keeps running. The cool-down state lasts 60 000 ms.'
      }
    ],
    glossary: ['g-function', 'g-state-machine', 'g-scope']
  };

  /* ------------------------------------------------------------------ */
  var L4 = {
    id: 'ls-ard-digital-io',
    slug: 'digital-io-pullups-debouncing',
    title: 'Digital I/O, INPUT_PULLUP and debouncing',
    minutes: 45,
    prerequisites: ['ls-ard-control-functions'],
    objectives: [
      'Configure pins with pinMode() and use digitalWrite() and digitalRead().',
      'Explain why a floating input gives random readings and fix it with INPUT_PULLUP.',
      'Debounce a mechanical button in software without blocking.'
    ],
    body: j([
      '<h3>Outputs</h3>',
      '<p><code>pinMode(pin, OUTPUT)</code> makes a pin drive its voltage: <code>digitalWrite(pin, HIGH)</code> gives about 5 V on an Uno, <code>LOW</code> about 0 V. Remember the current limits from the first lesson.</p>',
      '<h3>Inputs and floating pins</h3>',
      '<p><code>pinMode(pin, INPUT)</code> makes the pin a high-impedance input. If nothing drives it, it is <strong>floating</strong>: it picks up noise from your hand or nearby wires and reads random HIGH/LOW values. An input must always be pulled to a defined level.</p>',
      '<h3>INPUT_PULLUP</h3>',
      '<p>The ATmega328P has a built-in pull-up resistor on each I/O pin, between 20 kΩ and 50 kΩ according to its datasheet. <code>pinMode(pin, INPUT_PULLUP)</code> switches it on. Wire the button between the pin and <strong>GND</strong>:</p>',
      '<ul>',
      '<li>Button released: the pull-up holds the pin HIGH.</li>',
      '<li>Button pressed: the pin is connected to GND and reads LOW.</li>',
      '</ul>',
      '<p>So the logic is <em>inverted</em>: <code>LOW</code> means pressed. This wiring needs no extra resistor and no 5 V wire to the button, which makes it robust. For long cables outdoors, a stronger external pull-up (for example 4.7 kΩ to 10 kΩ) improves noise immunity.</p>',
      '<h3>Bounce</h3>',
      '<p>Mechanical contacts do not close cleanly. For a few milliseconds the contact chatters, producing several rapid HIGH/LOW transitions. A sketch that counts presses may count 3 or 4 for one press. <strong>Debouncing</strong> means accepting a new state only after it has been stable for a short time, typically 10–50 ms.</p>',
      '<p>The non-blocking approach: remember when the raw reading last changed; when it has stayed the same for longer than the debounce time and differs from the accepted (stable) state, accept it. This uses <code>millis()</code>, which is covered in detail later.</p>',
      '<div class="info">Hardware debouncing with an RC filter (for example 10 kΩ and 100 nF) is also possible, and reed switches on rain gauges or flow meters bounce too.</div>'
    ]),
    examples: [
      {
        title: 'Toggle an LED with a debounced button',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '// Button between pin 2 and GND. Uses the internal pull-up.',
          'const int BUTTON_PIN = 2;',
          'const int LED_PIN = LED_BUILTIN;',
          'const unsigned long DEBOUNCE_MS = 30;',
          '',
          'int stableState = HIGH;        // released = HIGH with INPUT_PULLUP',
          'int lastReading = HIGH;',
          'unsigned long lastChange = 0;',
          'bool ledOn = false;',
          '',
          'void setup() {',
          '  pinMode(BUTTON_PIN, INPUT_PULLUP);',
          '  pinMode(LED_PIN, OUTPUT);',
          '}',
          '',
          'void loop() {',
          '  int reading = digitalRead(BUTTON_PIN);',
          '',
          '  if (reading != lastReading) {      // raw input changed (maybe bounce)',
          '    lastChange = millis();',
          '    lastReading = reading;',
          '  }',
          '',
          '  if (millis() - lastChange > DEBOUNCE_MS && reading != stableState) {',
          '    stableState = reading;           // stable long enough: accept it',
          '    if (stableState == LOW) {        // a new press',
          '      ledOn = !ledOn;',
          '      digitalWrite(LED_PIN, ledOn ? HIGH : LOW);',
          '    }',
          '  }',
          '}'
        ])
      }
    ],
    mistakes: [
      'Leaving an input floating (INPUT with nothing attached).',
      'Wiring a button to 5 V while using INPUT_PULLUP, so it never changes.',
      'Forgetting that LOW means pressed with a pull-up.',
      'Using delay(200) as “debouncing”, which blocks everything.',
      'Acting while the button is held instead of on the change (edge) from released to pressed.'
    ],
    summary: 'Use pinMode, digitalWrite and digitalRead. Never leave inputs floating: INPUT_PULLUP with the button to GND reads HIGH released and LOW pressed. Debounce by accepting a new state only after it has been stable for 10–50 ms, using millis().',
    references: [
      { title: 'Arduino Docs – Digital pins', url: 'https://docs.arduino.cc/learn/microcontrollers/digital-pins/' },
      { title: 'Arduino Docs – Debounce built-in example', url: 'https://docs.arduino.cc/built-in-examples/digital/Debounce/' },
      REF_328
    ],
    exercises: [
      {
        id: 'ex-ard-dio-1', type: 'mc',
        prompt: 'A button is wired between pin 4 and GND, with pinMode(4, INPUT_PULLUP). What does digitalRead(4) return while the button is pressed?',
        options: ['HIGH', 'LOW', 'A random value', '1023'],
        answer: 1,
        explanation: 'Pressing connects the pin to GND, overriding the weak pull-up, so it reads LOW.'
      },
      {
        id: 'ex-ard-dio-2', type: 'short',
        prompt: 'What is the term for an input pin that is not connected to any defined voltage?',
        accept: ['floating', 'a floating input', 'floating input', 'floating pin'],
        explanation: 'A floating input picks up noise and reads unpredictably.'
      },
      {
        id: 'ex-ard-dio-3', type: 'numeric',
        prompt: 'Assume the internal pull-up is 30 kΩ to 5 V. When the button is pressed (pin to GND), how much current flows through the pull-up? Answer in µA.',
        answer: 166.7, tolerance: 0.5, unit: 'µA',
        explanation: 'I = V / R = 5 V / 30 000 Ω = 0.0001667 A = 166.7 µA.'
      },
      {
        id: 'ex-ard-dio-4', type: 'fill',
        prompt: 'Rapid unwanted transitions when a mechanical switch closes are called contact ___.',
        accept: ['bounce', 'bouncing'],
        explanation: 'Contact bounce lasts a few milliseconds and is handled by debouncing.'
      }
    ],
    glossary: ['g-gpio', 'g-pull-up-resistor', 'g-floating-input', 'g-debouncing']
  };

  /* ------------------------------------------------------------------ */
  var L5 = {
    id: 'ls-ard-analog-pwm',
    slug: 'analogread-analogwrite',
    title: 'analogRead() and analogWrite() (PWM)',
    minutes: 40,
    prerequisites: ['ls-ard-digital-io'],
    objectives: [
      'Read an analog sensor with analogRead() and convert the count to volts.',
      'Explain PWM duty cycle and generate it with analogWrite().',
      'Name the PWM pins of an Uno and their default frequencies.',
      'Scale values with map() and know its integer limits.'
    ],
    body: j([
      '<h3>analogRead()</h3>',
      '<p>On an Uno or Nano, <code>analogRead(A0)</code> returns a 10-bit value from 0 to 1023 (see the ADC lesson in Electricity Foundations). One conversion takes roughly 100 µs, so you can read thousands of samples per second, far more than slow signals such as soil moisture need. Averaging several readings reduces noise.</p>',
      '<h3>analogWrite() is not analog</h3>',
      '<p>The ATmega328P has no digital-to-analog converter. <code>analogWrite(pin, value)</code> produces <strong>PWM</strong> (pulse-width modulation): the pin switches fully on and off at a fixed frequency, and <code>value</code> (0–255) sets the fraction of time it is on, the <strong>duty cycle</strong>. 0 is always off, 255 always on, 127 about half.</p>',
      '<div class="note">Duty cycle = value / 255. The <em>average</em> voltage is about duty × 5 V, which is why an LED looks dimmer and a motor (through a driver) runs slower.</div>',
      '<div class="table-wrap"><table>',
      '<tr><th>Board</th><th>PWM pins (marked ~)</th><th>Default frequency</th></tr>',
      '<tr><td>Uno R3 / Nano (ATmega328P)</td><td>3, 9, 10, 11</td><td>about 490 Hz</td></tr>',
      '<tr><td>Uno R3 / Nano (ATmega328P)</td><td>5, 6</td><td>about 980 Hz</td></tr>',
      '</table></div>',
      '<p>The PWM pins come from the chip’s three hardware timers. Some libraries take over a timer: on the Uno the Servo library disables PWM on pins 9 and 10, and <code>tone()</code> interferes with PWM on pins 3 and 11. You do <em>not</em> need <code>pinMode(pin, OUTPUT)</code> before <code>analogWrite()</code>, though it does no harm.</p>',
      '<h3>map()</h3>',
      '<p><code>map(x, inLow, inHigh, outLow, outHigh)</code> rescales a value linearly with <em>integer</em> arithmetic, so fractions are truncated. It does not clamp: values outside the input range give results outside the output range. Use <code>constrain()</code> when needed.</p>',
      '<div class="warning">Never drive a motor or pump directly from a PWM pin. Use a MOSFET or a motor driver, and for motors a flyback diode (many driver boards include one).</div>'
    ]),
    examples: [
      {
        title: 'Potentiometer dims an LED',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '// Potentiometer: ends to 5 V and GND, wiper to A0.',
          '// LED + 330 ohm resistor on PWM pin 9.',
          'const int POT_PIN = A0;',
          'const int LED_PIN = 9;',
          '',
          'void setup() {',
          '  Serial.begin(9600);',
          '}',
          '',
          'void loop() {',
          '  int raw = analogRead(POT_PIN);             // 0..1023',
          '  int duty = map(raw, 0, 1023, 0, 255);      // 0..255',
          '  analogWrite(LED_PIN, duty);',
          '',
          '  float volts = raw * 5.0 / 1024.0;',
          '  Serial.print(volts, 2);',
          '  Serial.print(" V  duty=");',
          '  Serial.print(duty * 100L / 255);            // percent, integer',
          '  Serial.println(" %");',
          '  delay(100);',
          '}'
        ])
      }
    ],
    mistakes: [
      'Calling analogWrite() on a pin without PWM (for example pin 7) and getting only on/off.',
      'Expecting a smooth DC voltage from a PWM pin without a filter.',
      'Using the Servo library and PWM on pins 9/10 at the same time on an Uno.',
      'Forgetting that map() uses integers and does not clamp.'
    ],
    summary: 'analogRead returns 0–1023 on the Uno. analogWrite(0–255) produces PWM on pins 3, 5, 6, 9, 10, 11 (about 490 Hz, or about 980 Hz on 5 and 6). Duty = value / 255. Drive power loads through a driver.',
    references: [
      { title: 'Arduino Language Reference – analogWrite()', url: 'https://docs.arduino.cc/language-reference/en/functions/analog-io/analogWrite/' },
      { title: 'Arduino Docs – Analog input pins', url: 'https://docs.arduino.cc/learn/microcontrollers/analog-input/' }
    ],
    exercises: [
      {
        id: 'ex-ard-an-1', type: 'numeric',
        prompt: 'analogWrite(9, 64) is called on an Uno. What is the duty cycle in percent?',
        answer: 25.1, tolerance: 0.1, unit: '%',
        explanation: 'Duty = 64 / 255 = 0.251 = 25.1 %.'
      },
      {
        id: 'ex-ard-an-2', type: 'multi',
        prompt: 'Which Uno pins support analogWrite() PWM?',
        options: ['2', '3', '5', '7', '10', '13'],
        answer: [1, 2, 4],
        explanation: 'The Uno PWM pins are 3, 5, 6, 9, 10 and 11. From the list: 3, 5 and 10.'
      },
      {
        id: 'ex-ard-an-3', type: 'mc',
        prompt: 'On an Uno, which PWM pins run at about 980 Hz by default?',
        options: ['3 and 11', '5 and 6', '9 and 10', 'All PWM pins'],
        answer: 1,
        explanation: 'Pins 5 and 6 use Timer0 at about 980 Hz; the others run at about 490 Hz.'
      },
      {
        id: 'ex-ard-an-4', type: 'numeric',
        prompt: 'What does map(512, 0, 1023, 0, 255) return? (Integer arithmetic.)',
        answer: 127, tolerance: 0, unit: 'count',
        explanation: 'map computes (512 − 0) × (255 − 0) / (1023 − 0) + 0 = 130 560 / 1023 = 127.6, truncated to 127.'
      }
    ],
    glossary: ['g-adc', 'g-pwm', 'g-duty-cycle', 'g-timer']
  };

  /* ------------------------------------------------------------------ */
  var L6 = {
    id: 'ls-ard-millis',
    slug: 'timing-with-millis',
    title: 'Non-blocking timing with millis()',
    minutes: 40,
    prerequisites: ['ls-ard-analog-pwm'],
    objectives: [
      'Explain why delay() blocks a sketch.',
      'Schedule several periodic tasks with millis().',
      'Write rollover-safe time comparisons with unsigned subtraction.'
    ],
    body: j([
      '<h3>The problem with delay()</h3>',
      '<p><code>delay(1000)</code> stops your code for one second. During that second the sketch cannot read a button, stop a motor or respond to a sensor. In a robot, a long delay can mean driving into an obstacle.</p>',
      '<h3>millis()</h3>',
      '<p><code>millis()</code> returns the number of milliseconds since the board started, as an <code>unsigned long</code>. Instead of waiting, a non-blocking sketch asks on each pass through <code>loop()</code>: “has enough time passed since I last did this task?”</p>',
      '<div class="note"><code>if (millis() - lastRun &gt;= INTERVAL) { lastRun += INTERVAL; doTask(); }</code></div>',
      '<p>Adding <code>INTERVAL</code> to <code>lastRun</code> (instead of setting it to <code>millis()</code>) keeps a fixed rhythm without drift; setting <code>lastRun = millis()</code> is fine when you just want “at least this long between runs”.</p>',
      '<h3>Rollover</h3>',
      '<p>An <code>unsigned long</code> holds up to 2<sup>32</sup> − 1. Counting milliseconds, it wraps back to 0 after 2<sup>32</sup> ms ≈ 49.7 days. A field logger will run that long.</p>',
      '<p>The subtraction <code>now - lastRun</code> is <strong>rollover-safe</strong> when both are <code>unsigned long</code>: unsigned arithmetic wraps modulo 2<sup>32</sup>, so the difference is still the correct elapsed time. Comparing absolute times is <em>not</em> safe:</p>',
      '<ul>',
      '<li>Safe: <code>if (millis() - start &gt;= 5000)</code></li>',
      '<li>Unsafe: <code>if (millis() &gt;= start + 5000)</code> — fails when <code>start + 5000</code> wraps.</li>',
      '</ul>',
      '<p><code>micros()</code> works the same way but wraps after about 71.6 minutes; on a 16 MHz Uno its resolution is 4 µs.</p>',
      '<div class="info">Because millis() is updated by a timer interrupt, it does not advance while interrupts are disabled or inside an interrupt routine.</div>'
    ]),
    examples: [
      {
        title: 'Two blink rates and a periodic sensor read, without delay()',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          'const int LED_A = 8;',
          'const int LED_B = 9;',
          'const unsigned long PERIOD_A = 300;     // ms',
          'const unsigned long PERIOD_B = 1100;    // ms',
          'const unsigned long SENSOR_PERIOD = 5000;',
          '',
          'unsigned long lastA = 0;',
          'unsigned long lastB = 0;',
          'unsigned long lastSensor = 0;',
          'bool stateA = false;',
          'bool stateB = false;',
          '',
          'void setup() {',
          '  pinMode(LED_A, OUTPUT);',
          '  pinMode(LED_B, OUTPUT);',
          '  Serial.begin(9600);',
          '}',
          '',
          'void loop() {',
          '  unsigned long now = millis();',
          '',
          '  if (now - lastA >= PERIOD_A) {        // rollover-safe subtraction',
          '    lastA += PERIOD_A;',
          '    stateA = !stateA;',
          '    digitalWrite(LED_A, stateA ? HIGH : LOW);',
          '  }',
          '',
          '  if (now - lastB >= PERIOD_B) {',
          '    lastB += PERIOD_B;',
          '    stateB = !stateB;',
          '    digitalWrite(LED_B, stateB ? HIGH : LOW);',
          '  }',
          '',
          '  if (now - lastSensor >= SENSOR_PERIOD) {',
          '    lastSensor += SENSOR_PERIOD;',
          '    Serial.print("A0 = ");',
          '    Serial.println(analogRead(A0));',
          '  }',
          '}'
        ])
      }
    ],
    mistakes: [
      'Storing times in int or long instead of unsigned long.',
      'Writing millis() >= start + interval, which breaks at rollover.',
      'Mixing delay() back into a “non-blocking” sketch.',
      'Expecting millis() to advance inside an interrupt service routine.'
    ],
    summary: 'Replace delay() with “has the interval passed?” checks using millis(). Keep times in unsigned long and always compare elapsed time (now − start ≥ interval); this survives the 49.7-day rollover.',
    references: [
      { title: 'Arduino Language Reference – millis()', url: 'https://www.arduino.cc/reference/en/language/functions/time/millis/' },
      { title: 'Arduino Docs – Blink Without Delay', url: 'https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/' }
    ],
    exercises: [
      {
        id: 'ex-ard-ms-1', type: 'numeric',
        prompt: 'millis() wraps after 2^32 ms. How many days is that? (Round to one decimal.)',
        answer: 49.7, tolerance: 0.05, unit: 'days',
        explanation: '2^32 ms = 4 294 967 296 ms = 4 294 967.296 s; ÷ 86 400 s/day = 49.71 days.'
      },
      {
        id: 'ex-ard-ms-2', type: 'mc',
        prompt: 'Which comparison keeps working when millis() rolls over?',
        options: ['millis() >= start + 1000', 'millis() - start >= 1000', 'millis() > 1000', 'start - millis() > 1000'],
        answer: 1,
        explanation: 'Unsigned subtraction gives the elapsed time correctly even across the wrap; adding to start can wrap and break the comparison.'
      },
      {
        id: 'ex-ard-ms-3', type: 'numeric',
        prompt: 'start = 4 294 967 000 and, after rollover, now = 704 (both unsigned long). What does now − start evaluate to, in ms?',
        answer: 1000, tolerance: 0, unit: 'ms',
        explanation: 'Modulo 2^32: 704 − 4 294 967 000 + 4 294 967 296 = 1000 ms. The elapsed time is correct.'
      },
      {
        id: 'ex-ard-ms-4', type: 'short',
        prompt: 'Which function blocks the sketch for a number of milliseconds and should be avoided in responsive code?',
        accept: ['delay', 'delay()'],
        explanation: 'delay() blocks; millis() lets you check time without stopping.'
      }
    ],
    glossary: ['g-millis', 'g-non-blocking', 'g-rollover']
  };

  /* ------------------------------------------------------------------ */
  var L7 = {
    id: 'ls-ard-interrupts',
    slug: 'interrupts',
    title: 'External interrupts',
    minutes: 40,
    prerequisites: ['ls-ard-millis'],
    objectives: [
      'Attach an interrupt to an Uno pin with attachInterrupt().',
      'Explain why shared variables must be volatile and read atomically.',
      'Keep interrupt service routines short and know what not to call in them.'
    ],
    body: j([
      '<p>An <strong>interrupt</strong> makes the processor pause the main program, run a short function called an <strong>interrupt service routine (ISR)</strong>, and then continue where it left off. It suits short, fast events you must not miss, such as pulses from a flow meter, a tipping-bucket rain gauge or a wheel encoder.</p>',
      '<h3>attachInterrupt()</h3>',
      '<p><code>attachInterrupt(digitalPinToInterrupt(pin), isr, mode)</code>. On the Uno R3 and Nano only pins <strong>2 and 3</strong> support it (the Mega 2560 has 2, 3, 18, 19, 20, 21). Modes: <code>RISING</code>, <code>FALLING</code>, <code>CHANGE</code> and <code>LOW</code>.</p>',
      '<h3>volatile</h3>',
      '<p>The compiler may keep a variable in a register and assume it does not change unexpectedly. A variable changed in an ISR and read in <code>loop()</code> must be declared <code>volatile</code> so that every read fetches it from memory.</p>',
      '<h3>Atomic reads</h3>',
      '<p>The AVR is an 8-bit processor, so reading a 2-byte or 4-byte variable takes several instructions. If the interrupt fires in the middle, you can read half an old value and half a new one. Copy multi-byte shared variables with interrupts briefly disabled:</p>',
      '<div class="note"><code>noInterrupts(); unsigned long copy = count; interrupts();</code></div>',
      '<h3>Rules for ISRs</h3>',
      '<ul>',
      '<li>Keep them very short: set a flag, increment a counter, store a timestamp.</li>',
      '<li>Do not call <code>delay()</code>; <code>millis()</code> does not advance inside an ISR (reading it once is fine).</li>',
      '<li>Avoid <code>Serial.print()</code>; it can hang when its buffer fills.</li>',
      '<li>Do the real work (printing, calculation) in <code>loop()</code>.</li>',
      '</ul>',
      '<div class="info">A mechanical reed switch bounces, so one rain-gauge tip may produce several interrupts. Ignore pulses that arrive too soon after the previous one, or add an RC filter.</div>'
    ]),
    examples: [
      {
        title: 'Counting flow-meter pulses per second',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '// Open-collector pulse sensor on pin 2 (interrupt-capable on Uno/Nano).',
          'const byte SENSOR_PIN = 2;',
          'volatile unsigned long pulseCount = 0;',
          '',
          'void onPulse() {          // ISR: as short as possible',
          '  pulseCount++;',
          '}',
          '',
          'void setup() {',
          '  Serial.begin(9600);',
          '  pinMode(SENSOR_PIN, INPUT_PULLUP);',
          '  attachInterrupt(digitalPinToInterrupt(SENSOR_PIN), onPulse, FALLING);',
          '}',
          '',
          'void loop() {',
          '  static unsigned long lastReport = 0;',
          '  if (millis() - lastReport >= 1000) {',
          '    lastReport += 1000;',
          '',
          '    noInterrupts();                     // atomic copy-and-reset',
          '    unsigned long count = pulseCount;',
          '    pulseCount = 0;',
          '    interrupts();',
          '',
          '    Serial.print("pulses/s: ");',
          '    Serial.println(count);',
          '  }',
          '}'
        ])
      }
    ],
    mistakes: [
      'Forgetting volatile on a variable shared between an ISR and loop().',
      'Reading a multi-byte shared variable without disabling interrupts.',
      'Calling Serial.print() or delay() inside the ISR.',
      'Using a pin that does not support external interrupts (e.g. pin 4 on an Uno).',
      'Passing the pin number directly instead of digitalPinToInterrupt(pin).'
    ],
    summary: 'attachInterrupt(digitalPinToInterrupt(pin), isr, mode) works on pins 2 and 3 of the Uno/Nano. Shared variables are volatile and multi-byte ones are copied with interrupts disabled. ISRs only record events; loop() does the work.',
    references: [
      { title: 'Arduino Language Reference – attachInterrupt()', url: 'https://docs.arduino.cc/language-reference/en/functions/external-interrupts/attachInterrupt/' },
      REF_328
    ],
    exercises: [
      {
        id: 'ex-ard-int-1', type: 'multi',
        prompt: 'Which Arduino Uno pins support attachInterrupt()?',
        options: ['2', '3', '4', '13', 'A0'],
        answer: [0, 1],
        explanation: 'Only digital pins 2 (INT0) and 3 (INT1) on the ATmega328P-based Uno and Nano.'
      },
      {
        id: 'ex-ard-int-2', type: 'fill',
        prompt: 'A variable changed inside an ISR and read in loop() must be declared ___.',
        accept: ['volatile'],
        explanation: 'volatile forces the compiler to re-read the variable from memory each time.'
      },
      {
        id: 'ex-ard-int-3', type: 'mc',
        prompt: 'Why are interrupts disabled while copying pulseCount (an unsigned long) on an Uno?',
        options: ['To make the copy faster', 'Because a 4-byte read on an 8-bit CPU takes several instructions and could be split by the ISR', 'Because volatile variables cannot be read otherwise', 'To reset millis()'],
        answer: 1,
        explanation: 'Without it, the ISR could change the value halfway through the read, giving a corrupted number.'
      },
      {
        id: 'ex-ard-int-4', type: 'numeric',
        prompt: 'A rain gauge gives one pulse per 0.2 mm of rain. In one hour the ISR counted 37 pulses. How much rain fell? Answer in mm.',
        answer: 7.4, tolerance: 0.01, unit: 'mm',
        explanation: '37 pulses × 0.2 mm/pulse = 7.4 mm. (The 0.2 mm value is an example; check your gauge’s calibration.)'
      }
    ],
    glossary: ['g-interrupt', 'g-isr', 'g-volatile', 'g-atomic']
  };

  /* ------------------------------------------------------------------ */
  var L8 = {
    id: 'ls-ard-memory-debug',
    slug: 'memory-and-serial-debugging',
    title: 'Memory and debugging with Serial',
    minutes: 45,
    prerequisites: ['ls-ard-interrupts'],
    objectives: [
      'Explain where flash, SRAM and EEPROM are used by a sketch.',
      'Save SRAM with the F() macro and fixed char buffers.',
      'Explain why heavy use of String can fragment the heap.',
      'Debug a sketch with Serial prints, a debug macro and the Serial Plotter.'
    ],
    body: j([
      '<h3>Where things live</h3>',
      '<ul>',
      '<li><strong>Flash</strong> (32 KB): program code and constant data you explicitly keep there.</li>',
      '<li><strong>SRAM</strong> (2 KB): global and static variables, the <em>heap</em> (dynamic memory) and the <em>stack</em> (local variables and function calls). The heap grows up and the stack grows down; if they meet, the sketch crashes or behaves strangely.</li>',
      '<li><strong>EEPROM</strong> (1 KB): survives power loss; limited write endurance (rated 100 000 cycles per cell in the ATmega328P datasheet), so do not write it on every loop.</li>',
      '</ul>',
      '<p>The compile report shows “Global variables use … bytes of dynamic memory”. That figure does not include the stack or heap, so keep a healthy margin, for example stay below about 75 % on an Uno.</p>',
      '<h3>The F() macro</h3>',
      '<p>On AVR, a string literal such as <code>"Starting logger"</code> is copied into SRAM at start-up, even though it never changes. Wrapping it as <code>Serial.println(F("Starting logger"))</code> keeps the text in flash only. With many debug messages this can save hundreds of bytes. Arrays of constant data can be stored with <code>PROGMEM</code>.</p>',
      '<h3>String and fragmentation</h3>',
      '<p>The Arduino <code>String</code> class allocates memory on the heap and reallocates it as the text grows. Repeated concatenation in <code>loop()</code> leaves small gaps (<strong>fragmentation</strong>). With only 2 KB, after hours or days an allocation can fail, and the result is a silently truncated string or a crash. Safer patterns:</p>',
      '<ul>',
      '<li>Use fixed-size <code>char</code> buffers with <code>snprintf()</code> (always pass the buffer size).</li>',
      '<li>Or print pieces directly with several <code>Serial.print()</code> calls instead of building one big string.</li>',
      '<li>If you use <code>String</code>, call <code>reserve()</code> once in <code>setup()</code> and avoid creating temporary Strings in loops.</li>',
      '</ul>',
      '<div class="note">The AVR version of <code>snprintf</code> does not support <code>%f</code> by default (it prints “?”). Convert floats with <code>dtostrf()</code> first, or print them with <code>Serial.print(value, decimals)</code>.</div>',
      '<h3>Debugging with Serial</h3>',
      '<ol>',
      '<li>Print a start-up banner in <code>setup()</code> so you can see resets (a repeated banner often means a brown-out or crash).</li>',
      '<li>Print values with labels, not bare numbers.</li>',
      '<li>Use the Serial Plotter for trends: print numbers separated by spaces or commas, one line per sample.</li>',
      '<li>Wrap debug prints in a macro so they can be switched off for the final build and stop costing time and flash.</li>',
      '<li>Remember that printing takes time: at 9600 baud each character takes about 1 ms. Use 115200 baud for heavy logging.</li>',
      '</ol>'
    ]),
    examples: [
      {
        title: 'F(), snprintf with dtostrf, and a switchable debug macro',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '#define DEBUG 1',
          '#if DEBUG',
          '  #define DBG(x) Serial.print(x)',
          '  #define DBGLN(x) Serial.println(x)',
          '#else',
          '  #define DBG(x)',
          '  #define DBGLN(x)',
          '#endif',
          '',
          'char line[40];                       // fixed buffer: no heap use',
          '',
          'void setup() {',
          '  Serial.begin(115200);',
          '  Serial.println(F("Soil logger v1 starting"));   // text stays in flash',
          '}',
          '',
          'void loop() {',
          '  int raw = analogRead(A0);',
          '  float volts = raw * 5.0 / 1024.0;',
          '',
          '  char voltText[8];',
          '  dtostrf(volts, 4, 2, voltText);  // AVR snprintf has no %f',
          '  snprintf(line, sizeof(line), "raw=%d volts=%s", raw, voltText);',
          '',
          '  DBG(F("t="));',
          '  DBG(millis());',
          '  DBG(F(" "));',
          '  DBGLN(line);',
          '  delay(1000);',
          '}'
        ])
      },
      {
        title: 'Output format for the Serial Plotter',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '// Open Tools > Serial Plotter at 115200 baud.',
          '// Each line is one sample; labelled values become separate traces.',
          'void setup() {',
          '  Serial.begin(115200);',
          '}',
          '',
          'void loop() {',
          '  Serial.print(F("moisture:"));',
          '  Serial.print(analogRead(A0));',
          '  Serial.print(F(",light:"));',
          '  Serial.println(analogRead(A1));',
          '  delay(50);',
          '}'
        ])
      }
    ],
    mistakes: [
      'Building long Strings with + inside loop() on an Uno.',
      'Using %f with snprintf on AVR and getting “?”.',
      'Writing EEPROM on every loop and wearing it out.',
      'Ignoring the compile report until the sketch starts resetting.',
      'Leaving slow 9600-baud debug prints in timing-critical code.'
    ],
    summary: 'SRAM (2 KB) is the scarce resource. Keep constant text in flash with F(), prefer fixed char buffers with snprintf (plus dtostrf for floats) over repeated String concatenation, and use labelled Serial prints, a switchable debug macro and the Serial Plotter to see what the sketch is doing.',
    references: [
      { title: 'Arduino Docs – Memory guide', url: 'https://docs.arduino.cc/learn/programming/memory-guide/' },
      { title: 'Arduino Language Reference – PROGMEM', url: 'https://docs.arduino.cc/language-reference/en/variables/utilities/PROGMEM/' },
      REF_328
    ],
    exercises: [
      {
        id: 'ex-ard-mem-1', type: 'mc',
        prompt: 'What does Serial.println(F("Pump on")) change compared to Serial.println("Pump on") on an Uno?',
        options: ['The text is sent faster', 'The text is kept in flash instead of being copied into SRAM', 'The text is stored in EEPROM', 'Nothing'],
        answer: 1,
        explanation: 'F() keeps the literal in flash (PROGMEM) so it uses no SRAM.'
      },
      {
        id: 'ex-ard-mem-2', type: 'numeric',
        prompt: 'The compiler reports that global variables use 1536 bytes of the Uno’s 2048 bytes of SRAM. What percentage is that?',
        answer: 75, tolerance: 0.1, unit: '%',
        explanation: '1536 / 2048 = 0.75 = 75 %. Only 512 bytes are left for the stack and heap.'
      },
      {
        id: 'ex-ard-mem-3', type: 'multi',
        prompt: 'Which practices reduce the risk of running out of SRAM on an Uno?',
        options: ['Wrapping constant text in F()', 'Concatenating String objects inside loop()', 'Using fixed char buffers with snprintf', 'Declaring large local arrays inside deeply nested functions', 'Calling String::reserve() once in setup() if you must use String'],
        answer: [0, 2, 4],
        explanation: 'Repeated String concatenation fragments the heap, and large local arrays consume stack.'
      },
      {
        id: 'ex-ard-mem-4', type: 'fill',
        prompt: 'On AVR, snprintf cannot format floats by default, so convert them first with the function ___.',
        accept: ['dtostrf', 'dtostrf()'],
        explanation: 'dtostrf(value, width, precision, buffer) converts a float to text.'
      },
      {
        id: 'ex-ard-mem-5', type: 'numeric',
        prompt: 'At 9600 baud with 10 bits per character (start + 8 data + stop), how many milliseconds does it take to send a 48-character line?',
        answer: 50, tolerance: 0.1, unit: 'ms',
        explanation: '9600 baud / 10 bits = 960 characters/s. 48 / 960 = 0.05 s = 50 ms.'
      }
    ],
    glossary: ['g-sram', 'g-flash-memory', 'g-f-macro', 'g-heap-fragmentation', 'g-serial-monitor', 'g-baud-rate']
  };

  /* ------------------------------------------------------------------ */
  var L9 = {
    id: 'ls-ard-esp32-overview',
    slug: 'esp32-overview',
    title: 'Overview: moving from Uno to ESP32',
    minutes: 25,
    prerequisites: ['ls-ard-board-first-sketch'],
    objectives: [
      'List the main differences between an ATmega328P board and an ESP32 board.',
      'Avoid damaging an ESP32 with 5 V signals.',
      'Explain the ESP32 ADC’s non-linearity and the ADC2 / Wi-Fi restriction.'
    ],
    body: j([
      '<div class="info"><strong>Overview lesson.</strong> This is a short orientation, not a full ESP32 course. Details vary between ESP32 variants (ESP32, ESP32-S3, ESP32-C3 and others) and between development boards, so always check the datasheet of your exact module and board.</div>',
      '<h3>Why people switch</h3>',
      '<p>The original ESP32 (for example on an ESP32-DevKitC with an ESP32-WROOM-32 module) has a dual-core 32-bit processor at up to 240 MHz, about 520 KB of on-chip SRAM, typically 4 MB of external flash on that module, and built-in <strong>2.4 GHz Wi-Fi and Bluetooth (classic and BLE)</strong>. It can be programmed with the Arduino core for ESP32, so most of what you learned carries over.</p>',
      '<div class="table-wrap"><table>',
      '<tr><th></th><th>Arduino Uno R3 (ATmega328P)</th><th>ESP32-DevKitC (ESP32-WROOM-32)</th></tr>',
      '<tr><td>Logic level</td><td>5 V</td><td><strong>3.3 V, not 5 V tolerant</strong></td></tr>',
      '<tr><td>CPU</td><td>8-bit, 16 MHz</td><td>32-bit dual-core, up to 240 MHz</td></tr>',
      '<tr><td>SRAM</td><td>2 KB</td><td>about 520 KB</td></tr>',
      '<tr><td>Wireless</td><td>none</td><td>Wi-Fi 2.4 GHz, Bluetooth / BLE</td></tr>',
      '<tr><td>ADC</td><td>10-bit, fairly linear</td><td>12-bit (0–4095), noticeably non-linear</td></tr>',
      '<tr><td>int size</td><td>16-bit</td><td>32-bit</td></tr>',
      '</table></div>',
      '<h3>3.3 V logic</h3>',
      '<div class="warning">ESP32 GPIO pins must not receive more than the 3.3 V supply. Connecting a 5 V sensor output directly can damage the chip. Use a level shifter or a voltage divider for slow signals, or choose 3.3 V sensors.</div>',
      '<h3>The ADC</h3>',
      '<ul>',
      '<li>The ESP32 ADC is <strong>non-linear</strong>, especially near 0 V and near the top of its range; readings are also affected by the chosen attenuation setting. Use the calibrated millivolt functions provided by the ESP32 Arduino core or ESP-IDF rather than a simple count × 3.3 / 4095 formula, and calibrate against a multimeter.</li>',
      '<li>On the original ESP32, the <strong>ADC2</strong> channels cannot be used while Wi-Fi is active. Put analog sensors on ADC1 pins in a Wi-Fi project.</li>',
      '</ul>',
      '<h3>Other gotchas</h3>',
      '<ul>',
      '<li>Some pins are input-only (GPIO 34–39 on the original ESP32) and some are “strapping” pins that affect boot; check your board’s pin map.</li>',
      '<li>Wi-Fi transmission causes current peaks of a few hundred milliamperes; a weak USB cable or regulator can cause brown-out resets.</li>',
      '<li>Code that relied on 16-bit <code>int</code> overflow or on AVR registers will behave differently.</li>',
      '</ul>'
    ]),
    examples: [
      {
        title: 'Porting checklist from Uno to ESP32',
        lang: 'text',
        runnable: false,
        code: code([
          '[ ] Every sensor output is 3.3 V or level-shifted (no 5 V into GPIO)',
          '[ ] Analog sensors moved to ADC1 pins if Wi-Fi is used',
          '[ ] Readings calibrated (use the core’s millivolt functions, check with a meter)',
          '[ ] No sketch logic depends on int being 16-bit',
          '[ ] No direct AVR register access (PORTB, TCCR1A, ...)',
          '[ ] Strapping and input-only pins avoided for outputs',
          '[ ] Supply can deliver Wi-Fi current peaks; add a bulk capacitor if resets occur'
        ])
      }
    ],
    mistakes: [
      'Feeding 5 V signals into ESP32 pins.',
      'Using ADC2 pins together with Wi-Fi on the original ESP32.',
      'Assuming the ESP32 ADC is linear over its full range.',
      'Assuming all ESP32 variants have the same pins, radios and ADC.'
    ],
    summary: 'The ESP32 gives far more speed, memory and built-in Wi-Fi/Bluetooth, but uses 3.3 V logic that is not 5 V tolerant, has a non-linear 12-bit ADC (with ADC2 unavailable during Wi-Fi on the original ESP32), and differs from AVR in type sizes and pin rules.',
    references: [
      { title: 'Espressif – ESP32 SoC overview', url: 'https://www.espressif.com/en/products/socs/esp32' },
      { title: 'Espressif – Arduino core for ESP32 documentation', url: 'https://docs.espressif.com/projects/arduino-esp32/en/latest/' }
    ],
    exercises: [
      {
        id: 'ex-ard-esp-1', type: 'mc',
        prompt: 'What logic level do ESP32 GPIO pins use?',
        options: ['5 V, and they are 12 V tolerant', '3.3 V, and they are not 5 V tolerant', '1.8 V only', '5 V, like the Uno'],
        answer: 1,
        explanation: 'ESP32 I/O runs at 3.3 V; 5 V on a pin can damage it.'
      },
      {
        id: 'ex-ard-esp-2', type: 'multi',
        prompt: 'Which statements about the original ESP32’s ADC are true?',
        options: ['It is 12-bit (0–4095)', 'It is perfectly linear', 'ADC2 cannot be used while Wi-Fi is active', 'Calibration against a known voltage improves accuracy'],
        answer: [0, 2, 3],
        explanation: 'The ADC is noticeably non-linear, especially at the ends of its range.'
      },
      {
        id: 'ex-ard-esp-3', type: 'numeric',
        prompt: 'A 5 V sensor output is reduced for an ESP32 with a divider R1 = 10 kΩ (top) and R2 = 20 kΩ (bottom). What is the divided voltage when the sensor outputs 5 V?',
        answer: 3.333, tolerance: 0.01, unit: 'V',
        explanation: 'V_out = 5 V × 20 / (10 + 20) = 3.333 V, which is right at the 3.3 V limit. For margin, a larger top resistor such as R1 = 12 kΩ gives 5 × 20 / 32 = 3.125 V.'
      }
    ],
    glossary: ['g-esp32', 'g-logic-level', 'g-level-shifter', 'g-adc']
  };

  AR.courses.push({
    id: 'crs-arduino',
    slug: 'arduino-programming',
    title: 'Arduino Programming',
    subject: 'embedded',
    level: 'beginner',
    hours: 7,
    summary: 'Program ATmega328P-based Arduino boards for agricultural sensing and control: types, control flow, digital and analog I/O, non-blocking timing, interrupts, memory and debugging, with a short look at the ESP32.',
    prerequisites: ['electricity-foundations'],
    revision: '1.0.0',
    updated: '2026-12-14',
    license: 'CC BY 4.0 (original content)',
    review: { status: 'draft', reviewer: null, date: null },
    safetyCritical: false,
    modules: [
      { title: 'Getting started', lessons: [L1, L2, L3] },
      { title: 'Inputs, outputs and time', lessons: [L4, L5, L6, L7] },
      { title: 'Reliability and next steps', lessons: [L8, L9] }
    ]
  });
})();
