/* Glossary for the electricity-foundations, arduino-programming and web-basics courses.
   Original content, CC BY 4.0. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.glossary = AR.glossary || {};

  function g(id, term, definition, related) {
    AR.glossary[id] = { term: term, definition: definition, related: related || [] };
  }

  /* Electricity */
  g('g-charge', 'Electric charge', 'A property of particles such as electrons, measured in coulombs (C). Current is the flow of charge; a circuit moves charge around a loop rather than using it up.', ['g-current']);
  g('g-current', 'Current', 'The rate at which charge passes a point, measured in amperes (A). One ampere is one coulomb per second. Measured with a meter in series.', ['g-charge', 'g-voltage', 'g-ohms-law']);
  g('g-voltage', 'Voltage', 'The energy per unit charge between two points, measured in volts (V); 1 V = 1 J/C. Always measured between two points, usually relative to ground.', ['g-ground', 'g-current', 'g-ohms-law']);
  g('g-resistance', 'Resistance', 'How strongly a component opposes current, measured in ohms (Ω). A resistor converts electrical energy into heat.', ['g-ohms-law', 'g-power']);
  g('g-ground', 'Ground (GND)', 'The circuit’s 0 V reference point, from which other voltages are measured, and the common return path for current. Connected devices must share a ground to exchange signals.', ['g-voltage']);
  g('g-multimeter', 'Multimeter', 'A test instrument that measures voltage (connected in parallel), current (connected in series) and resistance (on unpowered parts), often also continuity.', ['g-voltage', 'g-current', 'g-resistance']);
  g('g-ohms-law', 'Ohm’s law', 'For an ohmic component, V = I · R: the voltage across it equals the current through it times its resistance.', ['g-voltage', 'g-current', 'g-resistance']);
  g('g-forward-voltage', 'Forward voltage (Vf)', 'The voltage across a diode or LED when it conducts in the forward direction. Above it, current rises steeply, so LEDs need a current-limiting resistor. Value depends on the part and colour; see its datasheet.', ['g-led', 'g-current-limiting-resistor']);
  g('g-power', 'Power', 'The rate of energy conversion, measured in watts (W); P = V · I. For resistors also P = I²R = V²/R.', ['g-energy', 'g-resistance']);
  g('g-energy', 'Energy', 'The capacity to do work, measured in joules (J). Energy = power × time. Batteries are often rated in watt-hours.', ['g-power', 'g-watt-hour']);
  g('g-watt-hour', 'Watt-hour (Wh)', 'A unit of energy equal to one watt for one hour, 3600 J. Battery energy ≈ nominal voltage × capacity in ampere-hours.', ['g-energy', 'g-mah']);
  g('g-mah', 'Milliampere-hour (mAh)', 'A unit of charge used for battery capacity: 1 mAh = 3.6 C. It is not an energy unit; multiply by voltage to get watt-hours.', ['g-watt-hour', 'g-charge']);
  g('g-duty-cycle', 'Duty cycle', 'The fraction of time a periodic signal or load is on. Used for PWM outputs and for averaging the current of devices that sleep most of the time.', ['g-pwm']);
  g('g-series', 'Series connection', 'Components connected end to end in a single path, so the same current flows through each. Series resistances add.', ['g-parallel']);
  g('g-parallel', 'Parallel connection', 'Components connected across the same two nodes, so each has the same voltage. Their currents add and the combined resistance is less than the smallest branch.', ['g-series']);
  g('g-voltage-divider', 'Voltage divider', 'Two resistors in series whose middle node gives a fraction of the input voltage: Vout = Vin · R2 / (R1 + R2) when unloaded.', ['g-loading-effect', 'g-series']);
  g('g-loading-effect', 'Loading effect', 'The change in a circuit’s output when a load draws current from it. A load on a divider sits in parallel with the lower resistor and lowers the output voltage.', ['g-voltage-divider', 'g-parallel']);
  g('g-adc', 'Analog-to-digital converter (ADC)', 'A circuit that measures a voltage and returns a number. The ATmega328P has a 10-bit ADC (0–1023); the original ESP32 has 12-bit ADCs (0–4095).', ['g-vref', 'g-resolution', 'g-analog-signal']);
  g('g-analog-signal', 'Analog signal', 'A signal that can take any value within a range, such as the output voltage of a moisture probe.', ['g-digital-signal', 'g-adc']);
  g('g-digital-signal', 'Digital signal', 'A signal interpreted as one of two states, HIGH or LOW, decided by logic thresholds.', ['g-analog-signal', 'g-logic-threshold']);
  g('g-vref', 'Reference voltage (Vref)', 'The voltage that corresponds to the full scale of an ADC. Every reading scales with it, so its accuracy limits measurement accuracy.', ['g-adc', 'g-resolution']);
  g('g-resolution', 'ADC resolution', 'The smallest voltage step an ADC can distinguish: Vref divided by the number of codes, e.g. 5 V / 1024 ≈ 4.88 mV for a 10-bit ADC.', ['g-adc', 'g-vref']);
  g('g-logic-threshold', 'Logic threshold', 'The input voltage levels above which a digital input is guaranteed HIGH and below which it is guaranteed LOW. For the ATmega328P: ≥ 0.6·VCC and ≤ 0.3·VCC.', ['g-digital-signal', 'g-logic-level']);
  g('g-breadboard', 'Solderless breadboard', 'A board with spring contacts for building temporary circuits. Rows of five holes are connected; power rails run along the edges.', ['g-led']);
  g('g-led', 'LED (light-emitting diode)', 'A diode that emits light when current flows from anode (+, usually the longer leg) to cathode (−). It needs a series resistor or a constant-current driver.', ['g-forward-voltage', 'g-current-limiting-resistor']);
  g('g-current-limiting-resistor', 'Current-limiting resistor', 'A resistor in series with a component, such as an LED, that sets its current: R = (Vs − Vf) / I.', ['g-led', 'g-ohms-law']);
  g('g-e-series', 'E-series (preferred values)', 'Standard sets of resistor values, such as E12 (10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 per decade). Calculated values are rounded to the nearest suitable standard value.', ['g-resistance']);
  g('g-short-circuit', 'Short circuit', 'An unintended very-low-resistance path across a source. Current is limited only by internal and wire resistance and can cause fires or burns, even at low voltage.', ['g-fuse', 'g-internal-resistance']);
  g('g-fuse', 'Fuse', 'A protective device that opens the circuit when current exceeds its rating. Placed in the positive lead close to the source and rated between normal current and wire capacity.', ['g-short-circuit']);
  g('g-internal-resistance', 'Internal resistance', 'The resistance inside a battery or source. It causes the terminal voltage to drop under load and limits short-circuit current.', ['g-short-circuit', 'g-lithium-ion']);
  g('g-lithium-ion', 'Lithium-ion / LiPo cell', 'A rechargeable cell with high energy density (common nominal voltage 3.6–3.7 V). It can catch fire if shorted, overcharged, over-discharged, damaged or charged below freezing.', ['g-bms', 'g-short-circuit']);
  g('g-bms', 'Battery management system (BMS)', 'Protection electronics for lithium cells that disconnect the battery on over-charge, over-discharge, over-current or short circuit, and may balance cells.', ['g-lithium-ion']);
  g('g-flyback-diode', 'Flyback diode', 'A diode connected across an inductive load (motor, relay coil, solenoid) to give the current a safe path when switched off, preventing a damaging voltage spike.', ['g-pwm']);

  /* Arduino / embedded */
  g('g-microcontroller', 'Microcontroller', 'A single chip containing a processor, program memory, RAM and peripherals such as timers, ADC and serial ports, designed to control hardware.', ['g-atmega328p', 'g-esp32']);
  g('g-atmega328p', 'ATmega328P', 'The 8-bit AVR microcontroller on the Arduino Uno R3 and classic Nano: 32 KB flash, 2 KB SRAM, 1 KB EEPROM, 10-bit ADC, typically 16 MHz at 5 V.', ['g-microcontroller', 'g-sram', 'g-flash-memory']);
  g('g-flash-memory', 'Flash memory', 'Non-volatile memory that holds the program. On the ATmega328P it is 32 KB, part of which is used by the bootloader.', ['g-sram', 'g-bootloader', 'g-f-macro']);
  g('g-sram', 'SRAM', 'Static RAM: working memory for variables, the stack and the heap. It is lost at power-off. The ATmega328P has only 2 KB.', ['g-flash-memory', 'g-heap-fragmentation']);
  g('g-eeprom', 'EEPROM', 'Small non-volatile memory for settings (1 KB on the ATmega328P) with limited write endurance, so it should not be written continuously.', ['g-flash-memory']);
  g('g-sketch', 'Sketch', 'An Arduino program. It must define setup(), which runs once, and loop(), which runs repeatedly.', ['g-function']);
  g('g-bootloader', 'Bootloader', 'A small program in flash that runs after reset and lets a new sketch be uploaded over the serial/USB connection.', ['g-flash-memory']);
  g('g-data-type', 'Data type', 'The kind and size of value a variable holds, such as int, long or float. Sizes differ between platforms: int is 16-bit on AVR and 32-bit on ESP32.', ['g-overflow']);
  g('g-overflow', 'Overflow', 'When a result does not fit in its type. Unsigned types wrap around predictably; signed overflow is undefined behaviour in C++.', ['g-data-type', 'g-undefined-behaviour', 'g-rollover']);
  g('g-integer-division', 'Integer division', 'Division of two integers that discards the fractional part, e.g. 7 / 2 = 3 in C++. Use a floating-point operand to keep the fraction.', ['g-data-type']);
  g('g-undefined-behaviour', 'Undefined behaviour', 'Code whose result the C++ standard does not define, such as signed integer overflow. The compiler may produce anything, so programs must avoid it.', ['g-overflow']);
  g('g-function', 'Function', 'A named, reusable block of code that may take parameters and return a value. Exists in both C++ and JavaScript.', ['g-scope']);
  g('g-state-machine', 'State machine', 'A design in which a program is always in one of a set of named states and moves between them on events or timeouts, often implemented with a variable and a switch statement.', ['g-non-blocking']);
  g('g-scope', 'Scope', 'The region of code in which a variable name is visible. Local variables exist only inside their block or function; globals are visible everywhere.', ['g-function']);
  g('g-gpio', 'GPIO', 'General-purpose input/output pin that software can configure as a digital input or output.', ['g-pull-up-resistor', 'g-logic-level']);
  g('g-pull-up-resistor', 'Pull-up resistor', 'A resistor that holds an input HIGH when nothing else drives it. The ATmega328P has internal pull-ups of 20–50 kΩ enabled with INPUT_PULLUP.', ['g-floating-input', 'g-gpio']);
  g('g-floating-input', 'Floating input', 'An input that is not connected to a defined voltage, so it picks up noise and reads randomly.', ['g-pull-up-resistor']);
  g('g-debouncing', 'Debouncing', 'Filtering the rapid on/off chatter of a mechanical contact so one press is seen as one event, typically by requiring a stable state for 10–50 ms.', ['g-non-blocking']);
  g('g-pwm', 'PWM (pulse-width modulation)', 'A digital output switched on and off at a fixed frequency, where the on-time fraction (duty cycle) controls average power. analogWrite() produces PWM on Arduino boards.', ['g-duty-cycle', 'g-timer']);
  g('g-timer', 'Hardware timer', 'A counter peripheral in a microcontroller used for timekeeping, PWM generation and timed interrupts. Libraries that reconfigure a timer can affect PWM on its pins.', ['g-pwm', 'g-millis']);
  g('g-millis', 'millis()', 'Arduino function returning milliseconds since start-up as an unsigned long. It rolls over after about 49.7 days.', ['g-rollover', 'g-non-blocking']);
  g('g-non-blocking', 'Non-blocking code', 'Code that never waits idle; it checks whether something is due and returns quickly, so other tasks keep running.', ['g-millis', 'g-state-machine']);
  g('g-rollover', 'Rollover (wrap-around)', 'When a counter exceeds its maximum and restarts from zero. Elapsed-time checks written as now − start remain correct across it with unsigned arithmetic.', ['g-millis', 'g-overflow']);
  g('g-interrupt', 'Interrupt', 'A hardware signal that makes the processor pause the main program and run an interrupt service routine immediately.', ['g-isr', 'g-volatile']);
  g('g-isr', 'Interrupt service routine (ISR)', 'The function run when an interrupt fires. It should be very short and avoid delay() and Serial printing.', ['g-interrupt', 'g-atomic']);
  g('g-volatile', 'volatile', 'A C/C++ qualifier telling the compiler a variable can change outside normal program flow (for example in an ISR), so it must be re-read from memory each time.', ['g-isr', 'g-atomic']);
  g('g-atomic', 'Atomic access', 'An operation that cannot be interrupted halfway. On 8-bit AVR, reading multi-byte variables shared with an ISR requires briefly disabling interrupts.', ['g-volatile', 'g-isr']);
  g('g-f-macro', 'F() macro', 'Arduino macro that keeps a string literal in flash so that it does not occupy SRAM on AVR boards, e.g. Serial.println(F("text")).', ['g-flash-memory', 'g-sram']);
  g('g-heap-fragmentation', 'Heap fragmentation', 'Small unusable gaps left in dynamic memory after repeated allocation and freeing, such as with frequent String concatenation; can cause allocations to fail on small-RAM boards.', ['g-sram']);
  g('g-serial-monitor', 'Serial Monitor', 'The Arduino IDE window that shows text sent by the board over USB serial and can send text back. The Serial Plotter graphs numeric output.', ['g-baud-rate']);
  g('g-baud-rate', 'Baud rate', 'Symbols per second on a serial line; for UART this equals bits per second. Both sides must use the same rate, e.g. 9600 or 115200.', ['g-serial-monitor']);
  g('g-esp32', 'ESP32', 'A family of 32-bit Espressif microcontrollers with built-in Wi-Fi (and Bluetooth on many variants), running at 3.3 V logic. Variants differ in cores, pins and peripherals.', ['g-microcontroller', 'g-logic-level']);
  g('g-logic-level', 'Logic level', 'The supply voltage that defines HIGH for a digital device, typically 5 V or 3.3 V. Connecting a higher-level output to a lower-level input can damage it.', ['g-level-shifter', 'g-logic-threshold']);
  g('g-level-shifter', 'Level shifter', 'A circuit that translates digital signals between logic levels, such as 5 V and 3.3 V. A resistor divider works for slow one-way signals.', ['g-logic-level', 'g-voltage-divider']);

  /* Web */
  g('g-html', 'HTML', 'HyperText Markup Language: describes the structure and meaning of web page content using elements.', ['g-element', 'g-css', 'g-javascript']);
  g('g-element', 'HTML element', 'A building block of a page, usually an opening tag, content and a closing tag, e.g. <p>…</p>. Void elements such as <br> have no closing tag.', ['g-attribute', 'g-html']);
  g('g-attribute', 'HTML attribute', 'A name="value" pair in an opening tag that adds information, such as href on a link or lang on html.', ['g-element']);
  g('g-semantic-html', 'Semantic HTML', 'Using elements that describe their content’s meaning (header, nav, main, table, button) rather than generic containers, which helps accessibility and maintenance.', ['g-accessibility', 'g-element']);
  g('g-hyperlink', 'Hyperlink', 'An a element whose href points to another page, file or element id; its text should describe the destination.', ['g-relative-path']);
  g('g-relative-path', 'Relative path', 'A link or file path expressed from the current file’s location (e.g. ../docs/wiring.html), so it keeps working when the whole site is moved.', ['g-hyperlink']);
  g('g-data-table', 'Data table', 'An HTML table used for tabular data, with a caption, header cells (th with scope) and units in headers. Not used for layout.', ['g-accessibility']);
  g('g-accessibility', 'Accessibility', 'Designing so that people with disabilities, and anyone in difficult conditions, can perceive, operate and understand content: labels, keyboard access, contrast, text alternatives.', ['g-wcag', 'g-form-label', 'g-semantic-html']);
  g('g-form-label', 'Form label', 'A label element connected to a form control by for/id (or by nesting), which names the control for screen readers and enlarges its click target.', ['g-accessibility']);
  g('g-wcag', 'WCAG', 'Web Content Accessibility Guidelines published by the W3C, the widely used standard for web accessibility (e.g. 4.5:1 minimum contrast for normal text at level AA).', ['g-accessibility']);
  g('g-css', 'CSS', 'Cascading Style Sheets: rules that control the presentation of HTML, such as colour, spacing and layout.', ['g-css-selector', 'g-box-model', 'g-flexbox']);
  g('g-css-selector', 'CSS selector', 'The part of a CSS rule that chooses which elements it applies to, e.g. p, .alert, #chart, nav a or a:hover.', ['g-specificity', 'g-css']);
  g('g-specificity', 'Specificity', 'The weight of a CSS selector used to decide which conflicting rule wins: id selectors outrank class selectors, which outrank type selectors; ties go to the later rule.', ['g-css-selector']);
  g('g-box-model', 'Box model', 'Every element is rendered as content, padding, border and margin. With content-box sizing, width excludes padding and border; with border-box it includes them.', ['g-css', 'g-flexbox']);
  g('g-flexbox', 'Flexbox', 'A CSS layout mode (display: flex) that arranges children in a row or column with control over spacing, alignment, wrapping and growth.', ['g-box-model', 'g-css']);
  g('g-javascript', 'JavaScript', 'The programming language that runs in web browsers and can read and change the page through the DOM.', ['g-dom', 'g-event-listener']);
  g('g-dom', 'DOM (Document Object Model)', 'The browser’s tree of objects representing the page. JavaScript uses it to find, change, add and remove elements.', ['g-javascript', 'g-event-listener']);
  g('g-event-listener', 'Event listener', 'A function registered with addEventListener that runs when an event such as click, input or submit happens on an element.', ['g-dom', 'g-function']);
  g('g-svg', 'SVG', 'Scalable Vector Graphics: an XML-based format for shapes, lines and text that can be embedded in HTML, styled with CSS and created from JavaScript with createElementNS.', ['g-dom', 'g-dashboard']);
  g('g-dashboard', 'Dashboard', 'A page that summarises current and recent measurements with headline numbers, charts and tables. It should display data, not be the only safety control for equipment.', ['g-svg', 'g-data-table']);
})();
