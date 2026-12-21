/* Glossary for the communication-protocols and arduino-bluetooth-sensor courses.
   Original content, CC BY 4.0. Entries already defined by another glossary file are not overwritten. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.glossary = AR.glossary || {};

  function g(id, term, definition, related) {
    if (AR.glossary[id]) return; // keep an existing definition from another file
    AR.glossary[id] = { term: term, definition: definition, related: related || [] };
  }

  /* Serial links */
  g('g-uart', 'UART', 'Universal asynchronous receiver-transmitter: hardware (or software) that sends bytes one bit at a time without a shared clock, framed by a start bit and stop bits at an agreed baud rate.', ['g-baud-rate', 'g-start-bit', 'g-parity']);
  g('g-baud-rate', 'Baud rate', 'The number of signal symbols per second on a serial line. For a two-level UART it equals bits per second; 9600 baud with 8N1 framing carries at most 960 bytes per second.', ['g-uart']);
  g('g-start-bit', 'Start bit', 'The single LOW bit that begins every UART frame. Its falling edge from the idle HIGH level lets the receiver synchronise to the byte.', ['g-uart', 'g-parity']);
  g('g-parity', 'Parity bit', 'An optional extra bit in a serial frame that makes the number of 1 bits even (even parity) or odd (odd parity). It detects a single flipped bit but cannot correct it.', ['g-uart', 'g-checksum']);
  g('g-logic-level', 'Logic level', 'The voltage ranges a device treats as 0 and 1. A 5 V Arduino and a 3.3 V module use different levels, so signals between them may need a divider or level shifter.', ['g-voltage-divider']);
  g('g-softwareserial', 'SoftwareSerial', 'An Arduino library that imitates a UART on ordinary pins by timing bits in software. On the Uno it supports one receiving port at a time, 8N1 only, and blocks interrupts during each byte.', ['g-uart', 'g-baud-rate']);

  /* Board-level buses */
  g('g-i2c', 'I²C', 'Inter-Integrated Circuit: a two-wire bus (SDA data, SCL clock) on which a controller addresses many target devices. Lines are open-drain with pull-up resistors; total capacitance is limited to 400 pF in Standard and Fast mode.', ['g-open-drain', 'g-pull-up', 'g-i2c-address']);
  g('g-open-drain', 'Open-drain output', 'An output that can only pull a line LOW or release it. A pull-up resistor creates the HIGH level, which lets several devices share one wire safely.', ['g-pull-up', 'g-i2c']);
  g('g-pull-up', 'Pull-up resistor', 'A resistor from a signal line to the supply that holds the line HIGH when nothing pulls it LOW. Needed on I²C, 1-Wire and DHT22 data lines and on switch inputs.', ['g-open-drain']);
  g('g-i2c-address', 'I²C address', 'The 7-bit number (usable range 0x08–0x77) a target device answers to. Two devices with the same address cannot share a bus unless one is changed with an address pin or separated by a multiplexer.', ['g-i2c']);
  g('g-spi', 'SPI', 'Serial Peripheral Interface: a fast, full-duplex, clocked bus with lines SCK, COPI (MOSI), CIPO (MISO) and one chip-select line per target.', ['g-chip-select', 'g-spi-mode']);
  g('g-chip-select', 'Chip select (CS)', 'An active-LOW line that tells one SPI target it is being addressed. All other targets keep their CS HIGH and leave the shared data line alone.', ['g-spi']);
  g('g-spi-mode', 'SPI mode', 'A number 0–3 combining clock polarity (CPOL, idle level of SCK) and clock phase (CPHA, which edge samples data). Controller and target must use the same mode.', ['g-spi']);

  /* Field bus */
  g('g-rs485', 'RS-485', 'An electrical standard for serial data over a differential twisted pair, used for long cable runs (around 1200 m at low speed) with many devices on one bus.', ['g-differential-signalling', 'g-termination', 'g-half-duplex']);
  g('g-differential-signalling', 'Differential signalling', 'Sending data as the voltage difference between two wires. Noise induced equally on both wires cancels out at the receiver.', ['g-rs485']);
  g('g-termination', 'Termination resistor', 'A resistor matching the cable impedance (120 Ω for RS-485) fitted across the pair at each physical end of the bus to prevent signal reflections.', ['g-rs485']);
  g('g-half-duplex', 'Half duplex', 'Communication in both directions, but only one direction at a time. Two-wire RS-485 is half duplex, so each node enables its driver only while sending.', ['g-rs485']);
  g('g-modbus-rtu', 'Modbus RTU', 'A binary request–response protocol for serial lines: each frame holds a server address, a function code, data and a CRC-16. Widely used by industrial and agricultural sensors over RS-485.', ['g-function-code', 'g-holding-register', 'g-crc']);
  g('g-function-code', 'Function code', 'The byte in a Modbus frame that says what to do, for example 0x03 read holding registers or 0x06 write single register. Exceptions are reported with the code plus 0x80.', ['g-modbus-rtu']);
  g('g-holding-register', 'Holding register', 'A 16-bit read/write value in a Modbus device, often documented as 4xxxx. Register 40001 is address 0x0000 on the wire.', ['g-modbus-rtu', 'g-function-code']);
  g('g-crc', 'CRC', 'Cyclic redundancy check: a check value computed by polynomial division over a message. Modbus RTU uses CRC-16/MODBUS (initial value 0xFFFF, reflected polynomial 0xA001, sent low byte first).', ['g-checksum', 'g-modbus-rtu']);

  /* Bluetooth */
  g('g-hc05', 'HC-05', 'A low-cost Bluetooth Classic module implementing the Serial Port Profile. Its logic is 3.3 V; data mode defaults to 9600 baud and PIN 1234, AT mode runs at 38400 baud.', ['g-spp', 'g-at-command', 'g-pairing']);
  g('g-spp', 'Serial Port Profile (SPP)', 'A Bluetooth Classic profile that emulates a serial cable over the RFCOMM layer. Supported by Android and PCs; not available to ordinary iPhone apps.', ['g-hc05', 'g-pairing']);
  g('g-at-command', 'AT command', 'A text command beginning with “AT” used to configure modems and radio modules, such as AT+NAME? on the HC-05. Usually terminated by carriage return and line feed.', ['g-hc05']);
  g('g-pairing', 'Pairing', 'The one-time exchange of keys between two Bluetooth devices, after which they trust each other. Pairing is separate from connecting, which an app must do each session.', ['g-spp', 'g-hc05']);
  g('g-voltage-divider', 'Voltage divider', 'Two resistors in series that output a fixed fraction of the input voltage: Vout = Vin × R2 / (R1 + R2). A 1 kΩ / 2 kΩ divider turns 5 V into 3.33 V.', ['g-logic-level']);
  g('g-ble', 'Bluetooth Low Energy (BLE)', 'A low-power Bluetooth stack, separate from Bluetooth Classic, in which devices exchange small values through a GATT database instead of a serial stream.', ['g-gatt', 'g-characteristic', 'g-notify']);
  g('g-gatt', 'GATT', 'Generic Attribute Profile: the BLE data model in which a server exposes services containing characteristics, which a client reads, writes or subscribes to.', ['g-ble', 'g-characteristic', 'g-uuid']);
  g('g-uuid', 'UUID', 'Universally unique identifier, a 128-bit number. BLE uses short 16-bit UUIDs for types assigned by the Bluetooth SIG and full 128-bit UUIDs for custom services and characteristics.', ['g-gatt']);
  g('g-characteristic', 'Characteristic', 'A single value in a BLE GATT server, with properties such as Read, Write, Notify and Indicate, and optional descriptors.', ['g-gatt', 'g-notify']);
  g('g-notify', 'Notification (BLE)', 'A message a GATT server pushes to a subscribed client when a characteristic value changes, without the client polling. Enabled by writing the CCCD descriptor.', ['g-characteristic', 'g-ble']);

  /* Networks and MQTT */
  g('g-ip-address', 'IP address', 'The numeric address of a device on an IP network. An IPv4 address is 32 bits written as four decimal bytes, e.g. 192.168.50.20.', ['g-subnet-mask', 'g-dhcp']);
  g('g-subnet-mask', 'Subnet mask', 'A bit mask (or prefix length such as /24) that separates the network part of an IPv4 address from the host part. A /24 subnet has 254 usable host addresses.', ['g-ip-address']);
  g('g-dhcp', 'DHCP', 'Dynamic Host Configuration Protocol: a server leases IP address, mask, gateway and DNS settings to devices automatically. Reservations give a device the same address every time.', ['g-ip-address']);
  g('g-port', 'Port (network)', 'A 16-bit number (0–65535) identifying a program or service on a host, e.g. TCP 1883 for MQTT or 502 for Modbus TCP.', ['g-ip-address', 'g-mqtt']);
  g('g-vlan', 'VLAN', 'Virtual LAN: a logically separate network created on shared switches and access points, used to isolate device traffic from office or home traffic.', ['g-ip-address']);
  g('g-mqtt', 'MQTT', 'A lightweight publish/subscribe messaging protocol over TCP in which clients exchange messages through a broker using named topics.', ['g-broker', 'g-topic', 'g-qos']);
  g('g-broker', 'Broker (MQTT)', 'The server that receives every MQTT publication and forwards it to all clients subscribed to a matching topic. Eclipse Mosquitto is a common local broker.', ['g-mqtt', 'g-topic']);
  g('g-topic', 'Topic (MQTT)', 'A slash-separated string such as farm/gh1/air/temperature that labels a message. Subscriptions may use the wildcards + (one level) and # (all remaining levels).', ['g-mqtt', 'g-broker']);
  g('g-qos', 'Quality of Service (QoS)', 'The MQTT delivery guarantee: 0 at most once, 1 at least once (duplicates possible), 2 exactly once.', ['g-mqtt']);
  g('g-retained-message', 'Retained message', 'An MQTT message the broker stores as the latest value of its topic and sends immediately to each new subscriber.', ['g-mqtt', 'g-last-will']);
  g('g-last-will', 'Last will and testament', 'A message an MQTT client registers when connecting; the broker publishes it if the client disconnects without a clean DISCONNECT.', ['g-mqtt', 'g-retained-message']);

  /* Sensor-node build */
  g('g-dht22', 'DHT22 (AM2302)', 'A digital temperature and humidity sensor with a single data line: −40 to 80 °C (±0.5 °C typical), 0–100 %RH (±2 %RH typical), at most one reading every 2 s.', ['g-pull-up', 'g-nan']);
  g('g-nan', 'NaN', '“Not a number”: a special floating-point value that sensor libraries return when a reading fails. Test it with isnan(); never log it as zero.', ['g-dht22']);
  g('g-csv', 'CSV', 'Comma-separated values: plain-text records with one line per record and fields separated by commas, readable by spreadsheets and scripts.', ['g-checksum']);
  g('g-checksum', 'Checksum', 'A small value computed from a message (for example the XOR of all its bytes) and sent with it so the receiver can detect corruption.', ['g-crc', 'g-csv']);
  g('g-non-blocking', 'Non-blocking code', 'Code that never waits in place (no long delay() or blocking reads); it checks elapsed time with millis() and returns quickly so other tasks keep running.', ['g-watchdog']);
  g('g-watchdog', 'Watchdog timer', 'A hardware timer that resets the microcontroller unless the program regularly resets it, recovering automatically from hangs.', ['g-non-blocking']);
  g('g-platformio', 'PlatformIO', 'An open-source build system for embedded projects; platformio.ini records the board, platform and pinned library versions so a project builds the same way on any computer.', ['g-licence']);
  g('g-licence', 'Licence', 'The legal terms under which others may use, modify and share a work, for example MIT for code or CC BY 4.0 for documentation.', ['g-platformio']);
})();
