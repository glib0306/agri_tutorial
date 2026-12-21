/* AgroRobot Academy — Pilot tutorial #01: Autonomous Soil Analysis Rover.
   STATUS: Concept, draft revision 0.2.0 (firmware 0.2.0). Not built, not tested, not reviewed.
   Prices: supplier quotes dated 2026-12-14 where available, otherwise marked estimates. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var esc = function (s) { return AR.esc(s); };

  /** Code listing helper. Code is escaped here, so listings can contain <, > and &. */
  function code(lang, title, src, meta) {
    return '<div class="code-box"><div class="code-head"><span><strong>' + esc(title) + '</strong> · ' + esc(lang) +
      (meta ? ' · ' + esc(meta) : '') + '</span><span class="text-nowrap"><button type="button" class="btn btn-sm btn-light" data-copy><i class="bi bi-clipboard"></i> Copy</button>' + (AR.downloadBtnHtml ? AR.downloadBtnHtml(title) : '') + '</span></div>' +
      '<pre><code>' + esc(src.replace(/^\n/, '')) + '</code></pre></div>';
  }

  /* ------------------------------------------------------------------ BOM
     Two kinds of price:
       quote(...)    — read from the supplier's own product page/feed on QUOTE_DATE (USD, excl. tax & shipping).
       estimate(...) — no machine-readable supplier price was available (generic marketplace parts,
                       or the supplier blocked automated checks). Verify before buying. */
  var QUOTE_DATE = '2026-12-14';
  function quote(description, partNumber, qty, unitPrice, supplier, url, alternative, note) {
    return { description: description, partNumber: partNumber, qty: qty, unit: 'pcs', unitPrice: unitPrice,
      currency: 'USD', priceDate: QUOTE_DATE, basis: 'quote', source: supplier, url: url,
      alternative: alternative || '', note: note || '', optional: false };
  }
  function estimate(description, partNumber, qty, unitPrice, alternative, optional, note) {
    return { description: description, partNumber: partNumber, qty: qty, unit: 'pcs', unitPrice: unitPrice,
      currency: 'USD', priceDate: null, basis: 'estimate', source: 'Estimate: generic part, verify with supplier', url: '',
      alternative: alternative || '', note: note || '', optional: !!optional };
  }
  AR.boms = AR.boms || {};
  AR.boms['soil-analysis-rover'] = {
    title: 'Autonomous Soil Analysis Rover — rev 0.2.0',
    currency: 'USD', region: 'US', basis: 'mixed', priceCheckedAt: QUOTE_DATE,
    shippingPct: '5', taxPct: '0', contingencyPct: '5', budget: '575',
    exclusions: 'Excludes sales tax (set your local rate), tools, workshop equipment, labour, 3D-printer filament stock, field hardening and software licences. Quoted prices are single-unit list prices from one supplier on ' + QUOTE_DATE + '; stock and prices change.',
    items: [
      quote('Arduino Mega 2560 Rev3 (genuine)', 'A000067', '1', '49.90', 'Arduino Store (USA)', 'https://store-usa.arduino.cc/products/arduino-mega-2560-rev3',
        'Compatible Mega 2560 clone (cheaper; check the USB-serial chip driver)'),
      quote('Raspberry Pi 4 Model B, 1 GB RAM', 'Adafruit 4295', '1', '38.50', 'Adafruit', 'https://www.adafruit.com/product/4295',
        'Raspberry Pi 4 Model B 2 GB: $80.00 at Adafruit (#4292) if you plan on-board vision', 'Listed as out of stock when checked. 1 GB is enough for the stage-1 logger.'),
      quote('Official Raspberry Pi A2-class microSD card, 32 GB', 'Adafruit 6010', '1', '13.69', 'Adafruit', 'https://www.adafruit.com/product/6010'),
      estimate('4WD aluminium chassis kit with four 12 V 37 mm DC gear motors (~1:30)', '', '1', '75.00',
        'Pololu 50:1 37D 12 V gearmotor #4743 at $38.95 each (×4) + L-bracket pair #1084 at $11.95 (×2), quoted ' + QUOTE_DATE + ' at pololu.com. Section 07 shows why 50:1, not 30:1', false,
        'Marketplace kit: motor torque and current specs are often unverified. Measure stall current before wiring.'),
      estimate('Dual-channel motor driver 10 A continuous, 5–30 V (Cytron MDD10A)', 'MDD10A', '1', '30.00',
        'Any 2-channel driver rated ≥ 10 A continuous per channel', false, 'Cytron’s site blocked automated price checks.'),
      estimate('12 V linear actuator, 100 mm stroke, ≥ 200 N, internal limit switches', '', '1', '30.00',
        'Glideforce LACT4-12V-20, 50 kgf, 4" stroke: $162.17 at Pololu (#2304), quoted ' + QUOTE_DATE, false,
        'Generic actuators often overstate force. Test insertion force before relying on it.'),
      estimate('BTS7960 H-bridge module (probe actuator driver)', 'BTS7960', '1', '10.00', 'Cytron MD10C'),
      estimate('Capacitive soil moisture sensor v1.2 (analog)', '', '2', '3.00',
        'Adafruit STEMMA I2C capacitive sensor #4026 at $7.50 (needs I2C firmware changes)', false, 'Includes one spare.'),
      quote('Waterproof 1-Wire DS18B20 temperature probe', 'Adafruit 381', '1', '9.95', 'Adafruit', 'https://www.adafruit.com/product/381'),
      quote('Adafruit Ultimate GPS GNSS with USB (99 channel, 10 Hz)', 'Adafruit 4279', '1', '29.95', 'Adafruit', 'https://www.adafruit.com/product/4279'),
      quote('Bioenno Power BLF-1206A 12 V 6 Ah LiFePO4 battery', 'BLF-1206A', '1', '79.99', 'Bioenno Power', 'https://www.bioennopower.com/products/12v-6ah-lifepo4-battery-pvc', '',
        'Bioenno lists max continuous discharge 12 A, peak 24 A for 2 s, 0.7 kg, 108 × 64 × 69 mm. The 10 A main fuse keeps the load under the BMS limit.'),
      quote('Bioenno Power BPC-1502C 14.6 V 2 A LiFePO4 charger', 'BPC-1502C', '1', '21.99', 'Bioenno Power', 'https://www.bioennopower.com/products/14-6vdc-2a-lifepo4-ac-to-dc-charger', ''),
      quote('Pololu 5 V, 5 A step-down regulator D24V50F5 (Pi supply)', 'Pololu 2851', '1', '32.95', 'Pololu', 'https://www.pololu.com/product/2851',
        'Adafruit UBEC 5 V 3 A #1385 at $9.95 (less headroom for a Pi 4 with USB devices)'),
      estimate('Inline ATO fuse holders + 10 A and 3 A fuses', '', '1', '4.00'),
      Object.assign(estimate('Emergency stop mushroom switch, latching, 2 × NC contact blocks', '', '1', '12.00'), { img: 'estop' }),
      estimate('Automotive relay 12 V 40 A SPST + socket + flyback diode (motor power cut)', '', '1', '8.00', 'DC contactor rated for motor current'),
      estimate('Main power rocker switch, DC rated 20 A', '', '1', '5.00'),
      estimate('Wiring kit: 16 AWG and 22 AWG wire, XT60, ferrules, heat-shrink', '', '1', '25.00'),
      estimate('Probe mount bracket and fasteners (PETG print or aluminium)', '', '1', '15.00'),
      estimate('IP65 enclosure ~200 × 150 × 100 mm', '', '1', '15.00'),
      quote('Cable gland PG-7 (0.118"–0.169" cable)', 'Adafruit 762', '4', '1.95', 'Adafruit', 'https://www.adafruit.com/product/762'),
      estimate('RS-485 soil NPK/pH/EC probe + MAX485 module (stage 2, accuracy unverified)', '', '1', '45.00', '', true)
    ]
  };

  /* ------------------------------------------------------------------ Code listings */
  var FIRMWARE = String.raw`
// Soil Analysis Rover — Arduino Mega 2560 firmware, rev 0.2.0
// STATUS: UNVERIFIED. Not compiled against hardware or tested. Review before use.
// The physical emergency stop cuts motor power through a relay; this firmware is a
// SECOND layer of protection, never the only one.
#include <Arduino.h>
#include <avr/wdt.h>
#include <OneWire.h>
#include <DallasTemperature.h>

// ---- Pin map (must match section 11) ----
const uint8_t PIN_L_PWM = 5,  PIN_L_DIR = 22;   // MDD10A channel 1: left motors
const uint8_t PIN_R_PWM = 6,  PIN_R_DIR = 23;   // MDD10A channel 2: right motors
const uint8_t PIN_ACT_RPWM = 7, PIN_ACT_LPWM = 8, PIN_ACT_EN = 24; // BTS7960 probe actuator
const uint8_t PIN_MOIST = A0;    // capacitive moisture sensor (analog)
const uint8_t PIN_VBAT  = A1;    // battery divider 30k / 10k
const uint8_t PIN_ONEWIRE = 30;  // DS18B20 data, 4.7k pull-up to 5 V
const uint8_t PIN_ESTOP = 31;    // e-stop NC contact to GND; OPEN (HIGH) = STOP
const uint8_t PIN_LED = 13;

// ---- Limits and timing ----
const uint32_t CMD_TIMEOUT_MS  = 500;   // stop if no command/heartbeat for this long
const uint32_t TELEMETRY_MS    = 1000;
const uint32_t ACT_MAX_RUN_MS  = 8000;  // actuator run limit per command (stroke ~6 s, verify)
const uint8_t  ACT_PWM         = 200;
const float    VBAT_PER_COUNT  = (5.0f / 1023.0f) * 4.0f; // divider ratio (30k+10k)/10k; CALIBRATE
const float    VBAT_MIN        = 11.6f;  // stop driving below this (LiFePO4 4S)

OneWire oneWire(PIN_ONEWIRE);
DallasTemperature soilTemp(&oneWire);

int16_t  cmdLeft = 0, cmdRight = 0;
int8_t   actDir = 0;
bool     armed = false;                 // must receive "A" after boot or e-stop
uint32_t lastCmdMs = 0, lastTelemetryMs = 0, actStartMs = 0, tempRequestMs = 0;
float    soilC = NAN;
const char* fault = "";                 // last fault, reported once in telemetry
char     line[32];
uint8_t  lineLen = 0;
bool     discarding = false;            // true after an overflow, until the next newline

void setSide(uint8_t pwmPin, uint8_t dirPin, int16_t v) {
  v = constrain(v, -255, 255);
  digitalWrite(dirPin, v >= 0 ? HIGH : LOW);
  analogWrite(pwmPin, abs(v));
}

void setActuator(int8_t dir) {
  analogWrite(PIN_ACT_RPWM, dir > 0 ? ACT_PWM : 0);
  analogWrite(PIN_ACT_LPWM, dir < 0 ? ACT_PWM : 0);
}

void allStop() {
  setSide(PIN_L_PWM, PIN_L_DIR, 0);
  setSide(PIN_R_PWM, PIN_R_DIR, 0);
  setActuator(0);
  cmdLeft = cmdRight = 0;
  actDir = 0;
}

bool estopActive() { return digitalRead(PIN_ESTOP) == HIGH; } // broken wire also = STOP

float readVbat() { return analogRead(PIN_VBAT) * VBAT_PER_COUNT; }

// Commands (ASCII, newline-terminated):
//   A            arm (only if e-stop released)      S   stop and disarm
//   H            heartbeat                          D <l> <r>  drive, -255..255
//   P <dir>      probe actuator: 1 down, -1 up, 0 stop
void handleCommand(char* s) {
  char* op = strtok(s, " ");
  if (!op) return;
  lastCmdMs = millis();
  if (strcmp(op, "H") == 0) return;
  if (strcmp(op, "S") == 0) { allStop(); armed = false; return; }
  if (strcmp(op, "A") == 0) { if (estopActive()) fault = "estop_active"; else armed = true; return; }
  if (!armed) { fault = "not_armed"; return; }
  if (strcmp(op, "D") == 0) {
    char* a = strtok(NULL, " ");
    char* b = strtok(NULL, " ");
    if (!a || !b) { fault = "bad_args"; return; }
    int l = constrain(atoi(a), -255, 255), r = constrain(atoi(b), -255, 255);
    if ((l != 0 || r != 0) && actDir != 0) { fault = "busy_probe"; return; }  // interlock: never drive while probing
    cmdLeft = l; cmdRight = r;
  } else if (strcmp(op, "P") == 0) {
    char* a = strtok(NULL, " ");
    int d = a ? atoi(a) : 99;
    if (d < -1 || d > 1) { fault = "bad_args"; return; }
    if (d != 0 && (cmdLeft != 0 || cmdRight != 0)) { fault = "busy_drive"; return; }  // interlock: stop before probing
    if (d != 0 && d != actDir) actStartMs = millis();
    actDir = (int8_t)d;
  } else {
    fault = "unknown_cmd";
  }
}

void readSerial() {
  while (Serial.available()) {
    char c = (char)Serial.read();
    if (c == '\r') continue;
    if (c == '\n') {
      if (!discarding) { line[lineLen] = '\0'; handleCommand(line); }
      discarding = false; lineLen = 0;
    } else if (discarding) {
      continue;                          // drop the rest of an over-long line
    } else if (lineLen < sizeof(line) - 1) {
      line[lineLen++] = c;
    } else {
      lineLen = 0; discarding = true; fault = "line_too_long";
    }
  }
}

void printFloatOrNull(float v, uint8_t digits) {
  if (isnan(v)) Serial.print(F("null")); else Serial.print(v, digits);
}

void sendTelemetry(float vbat) {
  Serial.print(F("{\"v\":1,\"type\":\"telemetry\",\"ms\":"));  Serial.print(millis());
  Serial.print(F(",\"moist_raw\":"));  Serial.print(analogRead(PIN_MOIST));
  Serial.print(F(",\"soil_c\":"));     printFloatOrNull(soilC, 2);
  Serial.print(F(",\"vbat\":"));       Serial.print(vbat, 2);
  Serial.print(F(",\"armed\":"));      Serial.print(armed ? 1 : 0);
  Serial.print(F(",\"estop\":"));      Serial.print(estopActive() ? 1 : 0);
  Serial.print(F(",\"act\":"));        Serial.print(actDir);
  Serial.print(F(",\"fault\":\""));    Serial.print(fault);
  Serial.println(F("\"}"));
  fault = "";
}

void setup() {
  uint8_t resetFlags = MCUSR;   // record why we reset (watchdog, brown-out, power-on)
  MCUSR = 0;
  wdt_disable();

  pinMode(PIN_L_DIR, OUTPUT); pinMode(PIN_R_DIR, OUTPUT);
  pinMode(PIN_L_PWM, OUTPUT); pinMode(PIN_R_PWM, OUTPUT);
  pinMode(PIN_ACT_RPWM, OUTPUT); pinMode(PIN_ACT_LPWM, OUTPUT);
  pinMode(PIN_ACT_EN, OUTPUT);
  pinMode(PIN_ESTOP, INPUT_PULLUP);
  pinMode(PIN_LED, OUTPUT);
  allStop();                       // safe outputs first
  digitalWrite(PIN_ACT_EN, HIGH);  // enable BTS7960 half-bridges (PWM inputs are 0)

  Serial.begin(115200);
  soilTemp.begin();
  soilTemp.setWaitForConversion(false);  // non-blocking: read result next cycle
  soilTemp.requestTemperatures();
  tempRequestMs = millis();

  Serial.print(F("{\"v\":1,\"type\":\"boot\",\"fw\":\"0.2.0\",\"reset_flags\":"));
  Serial.print(resetFlags);
  Serial.println(F("}"));
  wdt_enable(WDTO_1S);
}

void loop() {
  wdt_reset();
  readSerial();
  uint32_t now = millis();
  float vbat = readVbat();

  bool stop = false;
  if (estopActive())                      { stop = true; armed = false; fault = "estop"; }
  else if (now - lastCmdMs > CMD_TIMEOUT_MS) { stop = true; }            // link lost
  else if (vbat < VBAT_MIN)               { stop = true; fault = "low_battery"; }

  if (actDir != 0 && now - actStartMs > ACT_MAX_RUN_MS) { actDir = 0; fault = "act_timeout"; }

  if (stop || !armed) {
    allStop();
  } else {
    setSide(PIN_L_PWM, PIN_L_DIR, cmdLeft);
    setSide(PIN_R_PWM, PIN_R_DIR, cmdRight);
    setActuator(actDir);
  }
  digitalWrite(PIN_LED, armed && !stop ? HIGH : LOW);

  if (now - tempRequestMs >= 1000) {     // 12-bit conversion needs up to 750 ms
    float c = soilTemp.getTempCByIndex(0);
    soilC = (c == DEVICE_DISCONNECTED_C) ? NAN : c;
    soilTemp.requestTemperatures();
    tempRequestMs = now;
  }

  if (now - lastTelemetryMs >= TELEMETRY_MS) {
    lastTelemetryMs = now;
    sendTelemetry(vbat);
  }
}
`;

  var PLATFORMIO = String.raw`
; firmware/arduino/platformio.ini — pin versions before release (SRS §11.2)
[env:megaatmega2560]
platform = atmelavr@4.2.0          ; pinned: compiled OK with this version on 2026-12-14
board = megaatmega2560
framework = arduino
monitor_speed = 115200
lib_deps =
    paulstoffregen/OneWire@2.3.8
    milesburton/DallasTemperature@3.11.0
`;

  var PI_LOGGER = String.raw`
"""Soil rover telemetry logger for Raspberry Pi — rev 0.1.0.

STATUS: UNVERIFIED. Stage 1 only: keeps the link alive and logs telemetry to CSV.
It never arms or drives the rover; driving is a separate, operator-supervised tool.
"""
import argparse
import csv
import json
import logging
import signal
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

import serial  # pyserial

HEARTBEAT_S = 0.2          # firmware stops after 0.5 s without traffic
MAX_RECONNECTS = 5
FIELDS = ["utc", "moist_raw", "soil_c", "vbat", "armed", "estop", "act", "fault"]
running = True


def request_stop(signum, frame):
    global running
    running = False


def log_session(port_name: str, baud: int, out_dir: Path) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    csv_path = out_dir / f"telemetry-{stamp}.csv"
    with serial.Serial(port_name, baud, timeout=0.1) as port, csv_path.open("w", newline="") as f:
        time.sleep(2.0)            # opening the port resets the Mega; wait for boot
        port.reset_input_buffer()
        writer = csv.DictWriter(f, fieldnames=FIELDS)
        writer.writeheader()
        logging.info("Logging to %s", csv_path)
        last_hb = 0.0
        try:
            while running:
                now = time.monotonic()
                if now - last_hb >= HEARTBEAT_S:
                    port.write(b"H\n")
                    last_hb = now
                raw = port.readline()
                if not raw:
                    continue
                try:
                    msg = json.loads(raw.decode("utf-8", errors="replace"))
                except json.JSONDecodeError:
                    logging.warning("Discarded malformed line: %r", raw[:80])
                    continue
                if msg.get("v") != 1:
                    continue
                if msg.get("type") == "boot":
                    logging.info("Firmware boot: %s", msg)
                elif msg.get("type") == "telemetry":
                    row = {k: msg.get(k) for k in FIELDS if k != "utc"}
                    row["utc"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
                    writer.writerow(row)
                    f.flush()
                    if msg.get("fault"):
                        logging.warning("Firmware fault: %s", msg["fault"])
        finally:
            port.write(b"S\n")     # stop and disarm on any exit path


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", default="/dev/ttyACM0")
    parser.add_argument("--baud", type=int, default=115200)
    parser.add_argument("--out", type=Path, default=Path.home() / "soil-rover" / "data")
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    signal.signal(signal.SIGTERM, request_stop)
    signal.signal(signal.SIGINT, request_stop)

    for attempt in range(1, MAX_RECONNECTS + 1):
        try:
            log_session(args.port, args.baud, args.out)
            return 0
        except serial.SerialException as exc:
            logging.error("Serial error (attempt %d/%d): %s", attempt, MAX_RECONNECTS, exc)
            if not running:
                return 0
            time.sleep(min(2 ** attempt, 30))
    return 1  # let systemd restart us


if __name__ == "__main__":
    sys.exit(main())
`;

  var SYSTEMD = String.raw`
# /etc/systemd/system/soil-rover-logger.service
[Unit]
Description=Soil rover telemetry logger
After=multi-user.target

[Service]
User=rover
WorkingDirectory=/home/rover/soil-rover
ExecStart=/home/rover/soil-rover/.venv/bin/python -m soil_rover.logger --port /dev/ttyACM0
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
`;

  var PI_INSTALL = String.raw`
# Raspberry Pi OS Lite (64-bit, Bookworm). Python 3.11 is the OS default.
sudo apt update && sudo apt install -y python3-venv
sudo usermod -aG dialout rover          # serial port access; log out and back in
mkdir -p ~/soil-rover && cd ~/soil-rover
python3 -m venv .venv
.venv/bin/pip install "pyserial==3.5"
# Offline install: copy a wheelhouse folder and run
# .venv/bin/pip install --no-index --find-links ./wheelhouse pyserial==3.5
`;

  /* ------------------------------------------------------------------ Sections */
  var S = {};

  S['01'] = `
<p>The <strong>Autonomous Soil Analysis Rover</strong> is a small four-wheel robot that drives to sample points in a field,
lowers a soil probe, records <strong>soil moisture</strong>, <strong>soil temperature</strong> and <strong>position</strong>,
then raises the probe and moves on. The logged data can be turned into a simple field map.</p>
<h3>Problem it addresses</h3>
<p>Manual soil spot-checks are slow and are often done at too few points to show variation across a field.
A rover that repeats the same measurement at many points makes that variation visible.</p>
<h3>Intended user and environment</h3>
<ul class="tight">
<li>Learners, makers and educators with basic Arduino experience.</li>
<li>Dry to moist, tilled or short-grass ground; slopes under 10°; no standing water or rain.</li>
<li>Daylight, supervised operation within sight of the operator.</li>
</ul>
<h3>Limitations (read before building)</h3>
<ul class="tight">
<li>Capacitive moisture sensors give a <em>relative</em> reading. Converting it to volumetric water content needs per-soil calibration (section 19).</li>
<li>Consumer USB GNSS is typically accurate to several metres, which is fine for coarse maps but not for plant-level work.</li>
<li>This revision is <strong>remote/operator-driven</strong>. Autonomous waypoint driving is a later stage and needs its own safety review.</li>
<li>Not weatherproof for rain. The enclosure only protects against dust and splashes.</li>
</ul>
<div class="warning"><p><strong>Validation status: Concept.</strong> This design has not been built or tested.
Calculations, code and prices here are a starting point for a reviewed prototype, not a proven product.</p></div>`;

  S['02'] = function () {
    var fig = function (key) { return AR.figureHtml(AR.imageFor(key), 'compact'); };
    return '<p>Before designing anything, look at what already exists. These references are real machines and methods, each with a source. ' +
      'This rover borrows ideas from them but is <strong>not</strong> a copy of any of them.</p>' +

      '<h3>1. Manual soil sampling: the job being automated</h3>' +
      fig('ref:soil-auger') +
      '<p>Agronomists take soil cores by hand with a gouge auger (the photo shows Nmin nitrogen sampling before the growing season). ' +
      'Each point means walking, pushing the probe in, and labelling a sample, which is why manual surveys usually cover only a few points per field. ' +
      'This rover does <em>in-situ</em> sensing instead of taking samples: faster, but less accurate than laboratory analysis.</p>' +

      '<h3>2. FarmBot Genesis: open-source, same controller pairing</h3>' +
      '<div class="row g-3"><div class="col-md-6">' + fig('ref:farmbot') + '</div><div class="col-md-6">' + fig('ref:farmbot-soil-sensor') + '</div></div>' +
      '<ul class="tight">' +
      '<li>An open-source precision-agriculture CNC farming project: a Cartesian (gantry) robot, software and documentation. <a href="https://en.wikipedia.org/wiki/FarmBot" target="_blank" rel="noopener">[Wikipedia: FarmBot]</a></li>' +
      '<li>Started in 2011 by Rory Aronson at California Polytechnic State University. Its software is MIT-licensed. <a href="https://en.wikipedia.org/wiki/FarmBot" target="_blank" rel="noopener">[Wikipedia: FarmBot]</a></li>' +
      '<li>Electronics listed: a <strong>Raspberry Pi 3</strong>, an <strong>Arduino Mega 2560</strong> with a RAMPS 1.4 shield, and a camera. This rover uses the same Pi + Mega pairing. <a href="https://en.wikipedia.org/wiki/FarmBot" target="_blank" rel="noopener">[Wikipedia: FarmBot]</a></li>' +
      '<li>FarmBot published a soil-sensor tool assembly for its universal tool mount (image above, 2016).</li></ul>' +
      '<p><strong>Lesson for this design:</strong> keep real-time control on the Arduino and logging/networking on the Pi, and make the sensor a separate tool on the machine. ' +
      '<strong>Difference:</strong> FarmBot is a fixed gantry over a raised bed. This rover must carry its own power and drive over uneven ground.</p>' +

      '<h3>3. BoniRob: autonomous field-robot research platform</h3>' +
      fig('ref:bonirob') +
      '<p>BoniRob was a research model of an autonomous field robot for single-plant field trials, developed by Amazone together with Osnabrück University of Applied Sciences and Robert Bosch GmbH (photo from before September 2009). ' +
      '<a href="https://commons.wikimedia.org/wiki/File:Amazone_BoniRob_Feldroboter-Entwicklungsprojekt.jpg" target="_blank" rel="noopener">[Commons file description]</a></p>' +
      '<p><strong>Lesson:</strong> an industrial field robot has high ground clearance, a much larger mass and adjustable track width. ' +
      'This rover stays small and cheap, which limits it to tilled or short-grass ground and gentle slopes (see section 04).</p>' +

      '<h3>Comparison</h3><div class="table-wrap"><table><thead><tr><th></th><th>Manual auger</th><th>FarmBot Genesis</th><th>BoniRob</th><th>This rover (concept)</th></tr></thead><tbody>' +
      '<tr><td>Mobility</td><td>Person walking</td><td>Fixed gantry over a bed</td><td>Autonomous field platform</td><td>4WD skid-steer, operator-driven</td></tr>' +
      '<tr><td>Measurement</td><td>Lab analysis of samples</td><td>Soil-sensor tool</td><td>Research payloads</td><td>In-situ moisture + temperature</td></tr>' +
      '<tr><td>Controllers</td><td>—</td><td>Raspberry Pi + Arduino Mega</td><td>Not stated in source</td><td>Raspberry Pi 4 + Arduino Mega</td></tr>' +
      '<tr><td>Openness</td><td>—</td><td>Open-source (MIT software)</td><td>Research project</td><td>Open tutorial (licence TBD)</td></tr>' +
      '</tbody></table></div>' +
      '<div class="info"><p>The Wikipedia article on agricultural robots lists “environmental monitoring and soil analysis” among emerging applications of robots and drones in agriculture. ' +
      '<a href="https://en.wikipedia.org/wiki/Agricultural_robot" target="_blank" rel="noopener">[Wikipedia: Agricultural robot]</a></p></div>' +
      '<p class="small text-secondary">Sources checked 2026-12-14. Photos: see the credit under each image and the <a href="credits.html">credits page</a>.</p>';
  };

  S['03'] = `
<h3>After this tutorial you will be able to</h3>
<ol class="steps">
<li>Size a battery, fuses and motor driver from a power budget.</li>
<li>Wire a skid-steer drive with a hardware emergency stop that cuts motor power.</li>
<li>Write non-blocking Arduino firmware with a watchdog, command timeout and arming logic.</li>
<li>Read sensors on a Raspberry Pi over a versioned serial protocol and log them to CSV.</li>
<li>Calibrate a capacitive moisture sensor against gravimetric samples.</li>
</ol>
<h3>Prerequisites</h3>
<ul class="tight">
<li>Arduino basics (digital/analog I/O, PWM, serial). Linux command line basics.</li>
<li>Safe soldering and crimping; use of a multimeter for voltage, continuity and current.</li>
</ul>
<h3>Software versions (pin these in your project)</h3>
<div class="table-wrap"><table>
<tr><th>Tool</th><th>Version used in this revision</th></tr>
<tr><td>PlatformIO Core / VS Code extension</td><td>6.x (record the exact version you used)</td></tr>
<tr><td>Arduino AVR platform</td><td>atmelavr as pinned in <code>platformio.ini</code></td></tr>
<tr><td>Raspberry Pi OS</td><td>Lite 64-bit, Bookworm</td></tr>
<tr><td>Python / pyserial</td><td>3.11 / 3.5</td></tr>
<tr><td>FreeCAD</td><td>0.21 or 1.0</td></tr>
<tr><td>KiCad</td><td>8.x</td></tr>
</table></div>
<h3>Time estimate</h3>
<p>Roughly 20–30 hours: 4 h electrical, 6 h mechanical, 6 h firmware/software, 4–8 h calibration and testing. This assumes the parts are already on hand.</p>`;

  S['04'] = `
<p>Targets for revision 0.2.0. Every number has an acceptance test in section 19.</p>
<div class="table-wrap"><table>
<tr><th>ID</th><th>Requirement</th><th>Target</th><th>Acceptance test</th></tr>
<tr><td>R1</td><td>Footprint</td><td>≤ 450 × 400 mm</td><td>Measure</td></tr>
<tr><td>R2</td><td>Total mass</td><td>≤ 8 kg</td><td>Weigh on scale</td></tr>
<tr><td>R3</td><td>Speed on flat ground</td><td>0.2–0.4 m/s</td><td>Time over 10 m, 3 runs</td></tr>
<tr><td>R4</td><td>Climb</td><td>10° slope, dry soil</td><td>Ramp test</td></tr>
<tr><td>R5</td><td>Probe insertion depth</td><td>50–80 mm in tilled soil</td><td>Measure probe mark, 10 insertions</td></tr>
<tr><td>R6</td><td>Runtime</td><td>≥ 60 min at 50 % drive duty</td><td>Timed run from full charge</td></tr>
<tr><td>R7</td><td>Moisture repeatability</td><td>± 3 % of reading span at one spot</td><td>5 insertions at same spot</td></tr>
<tr><td>R8</td><td>E-stop</td><td>Motor power removed in &lt; 0.5 s</td><td>Press at full speed, measure stop distance</td></tr>
<tr><td>R9</td><td>Link loss</td><td>Motors stop ≤ 0.5 s after heartbeat loss</td><td>Unplug USB while driving slowly</td></tr>
<tr><td>R10</td><td>Data</td><td>Every sample: UTC time, raw moisture, °C, battery V</td><td>Inspect CSV</td></tr>
</table></div>`;

  S['05'] = `
<h3>Capacitive moisture sensing</h3>
<p>The sensor forms a capacitor whose dielectric is the surrounding soil. Water has a relative permittivity of about 80,
compared with about 3–5 for dry mineral soil, so capacitance rises with water content. The board converts this to a voltage,
and the Arduino reads it on an ADC pin. Higher water content gives a <em>lower</em> raw value on common v1.2 boards.</p>
<p>The reading also depends on soil type, salinity, temperature and probe contact. For that reason the firmware logs the <strong>raw</strong> value,
and calibration is applied later in software:</p>
<div class="info"><p>θ<sub>v</sub> ≈ a · raw + b, fitted per soil type from gravimetric samples (section 19). Report θ<sub>v</sub> only with its calibration ID.</p></div>
<h3>Drive force estimate</h3>
<p>Rolling resistance on soft soil: F<sub>rr</sub> = C<sub>rr</sub> · m · g. With C<sub>rr</sub> ≈ 0.15 (loose soil, assumed), m = 8 kg:
F<sub>rr</sub> ≈ 0.15 × 8 × 9.81 ≈ 11.8 N. A 10° slope adds m·g·sin(10°) ≈ 13.6 N, for a total of about 25 N.</p>
<p>With 4 wheels of radius 0.065 m: wheel torque ≈ 25 N × 0.065 m / 4 ≈ <strong>0.41 N·m per wheel</strong> (steady state).
Skid-steer turning needs more torque than straight driving; section 07 checks both against the motor's published limits and selects the gear ratio.</p>
<h3>Probe insertion force</h3>
<p>Tilled soil may need 50–150 N to push in a flat probe; compacted soil can need much more. With the rover weighing about 8 kg (≈ 78 N), the actuator lifts the chassis before it reaches high forces.
<strong>That is intentional</strong>: it limits the force applied. If the chassis lifts, the firmware times out the actuator and the operator chooses a new spot.</p>`;

  S['06'] = `
<div class="diagram">                 ┌────────────── 12.8 V LiFePO4 + BMS ──────────────┐
                 │                                                    │
              [10 A fuse]──[main switch]──┬── [E-stop NC]──[relay coil]
                 │                        │          (relay contacts)  │
                 │                        └──[relay 40 A]── MOTOR BUS ─┼─► MDD10A ─► 4 × DC motors
                 │                                                     └─► BTS7960 ─► probe actuator
              [3 A fuse]── LOGIC BUS ─┬─► buck 5.1 V ─► Raspberry Pi 4 ─USB─► Arduino Mega
                                      │                     │  USB
                                      │                     └─► GNSS receiver
                                      └─► divider ─► Mega A1 (battery V)
  Mega ◄── A0 moisture · D30 DS18B20 · D31 e-stop sense (2nd NC contact)
  Mega ──► PWM/DIR to MDD10A · RPWM/LPWM to BTS7960</div>
<h3>Subsystems</h3>
<div class="table-wrap"><table>
<tr><th>Subsystem</th><th>Function</th><th>Interface</th></tr>
<tr><td>Power</td><td>Battery, fusing, switching, e-stop power cut</td><td>16 AWG motor bus, 22 AWG logic</td></tr>
<tr><td>Real-time control (Mega)</td><td>Motor PWM, actuator, sensors, safety interlocks</td><td>USB serial, 115200 baud, protocol v1</td></tr>
<tr><td>Supervisor (Pi)</td><td>Logging, GNSS, operator interface</td><td>USB to Mega and GNSS</td></tr>
<tr><td>Sensing</td><td>Moisture (analog), temperature (1-Wire)</td><td>A0, D30</td></tr>
</table></div>
<h3>Failure states and safe responses</h3>
<div class="table-wrap"><table>
<tr><th>Failure</th><th>Detection</th><th>Response</th></tr>
<tr><td>E-stop pressed or sense wire broken</td><td>Relay de-energises; D31 reads HIGH</td><td>Motor power removed in hardware; firmware disarms and requires a new "A"</td></tr>
<tr><td>Pi crash or USB unplugged</td><td>No command for 500 ms</td><td>All outputs off</td></tr>
<tr><td>Firmware hang</td><td>Watchdog 1 s</td><td>MCU reset → outputs off at boot, disarmed</td></tr>
<tr><td>Low battery</td><td>V &lt; 11.6 V</td><td>Stop drive, report <code>low_battery</code>; BMS is the final cut-off</td></tr>
<tr><td>Actuator jam or chassis lift</td><td>Run time &gt; 8 s</td><td>Actuator off, <code>act_timeout</code></td></tr>
<tr><td>Temperature probe missing</td><td>DEVICE_DISCONNECTED</td><td>Report <code>null</code>; keep running</td></tr>
</table></div>`;

  S['09'] = `
<h3>Power budget (estimates; measure and replace with real values)</h3>
<div class="table-wrap"><table>
<tr><th>Load</th><th class="r">Current at 12.8 V</th><th class="r">Duty</th><th class="r">Average</th></tr>
<tr><td>4 × drive motors (running, ~1.2 A each)</td><td class="r">4.8 A</td><td class="r">50 %</td><td class="r">2.4 A</td></tr>
<tr><td>Raspberry Pi 4 + GNSS (≈ 6 W via 85 % buck)</td><td class="r">0.55 A</td><td class="r">100 %</td><td class="r">0.55 A</td></tr>
<tr><td>Arduino Mega + sensors</td><td class="r">0.1 A</td><td class="r">100 %</td><td class="r">0.1 A</td></tr>
<tr><td>Probe actuator (~2.5 A)</td><td class="r">2.5 A</td><td class="r">~8 %</td><td class="r">0.2 A</td></tr>
<tr><td>Relay coil</td><td class="r">0.15 A</td><td class="r">100 %</td><td class="r">0.15 A</td></tr>
<tr class="total"><td>Total average</td><td></td><td></td><td class="r">≈ 3.4 A</td></tr>
</table></div>
<p>Usable capacity ≈ 6 Ah × 0.8 = 4.8 Ah, so runtime ≈ 4.8 / 3.4 ≈ <strong>1.4 h</strong>. That meets R6 with some margin, provided the motor currents are confirmed.</p>
<h3>Protection</h3>
<ul class="tight">
<li><strong>10 A fuse</strong> as close to the battery + terminal as possible. It protects the 16 AWG wire and keeps the load below the battery BMS rating (Bioenno BLF-1206A: 12 A continuous, 24 A for 2 s). Worst-case running current is ≈ 8.8 A (section 07).</li>
<li><strong>3 A fuse</strong> on the logic branch, so a short in the electronics does not depend on the 10 A fuse.</li>
<li>Stall current of these motors can be 5 A+ each, so 2 in parallel per driver channel can exceed 10 A. Ramp PWM in software and never hold a stall.</li>
<li>The e-stop opens the relay <em>coil</em> circuit, and the relay contacts carry motor current. Most mushroom e-stops are not rated to break DC motor current directly.</li>
<li>Single-point ground (star) at the battery negative; keep motor return currents off sensor grounds.</li>
<li>Battery divider 30 kΩ / 10 kΩ: 14.6 V max → 3.65 V at A1, safely below 5 V.</li>
</ul>`;

  S['10'] = function () {
    var b = AR.boms['soil-analysis-rover'];
    var r = AR.bom.calculate({ currency: b.currency, items: b.items, shippingPct: b.shippingPct, taxPct: b.taxPct,
      contingencyPct: b.contingencyPct, budget: b.budget, includeOptional: false });
    var quoted = b.items.filter(function (it) { return it.basis === 'quote' && !it.optional; });
    var quotedCents = quoted.reduce(function (n, it) { return n + AR.bom.lineCents(AR.bom.toCents(it.unitPrice), AR.bom.toMilli(it.qty)); }, 0);
    var rows = b.items.map(function (it, i) {
      var img = AR.imageFor('component:' + (it.img || it.partNumber));
      var basis = it.basis === 'quote'
        ? '<span class="pill field">Quote</span><div class="small"><a href="' + esc(it.url) + '" rel="noopener" target="_blank">' + esc(it.source) + '</a><br><span class="text-secondary">' + esc(it.priceDate) + '</span></div>'
        : '<span class="pill concept">Estimate</span>';
      return '<tr' + (it.optional ? ' class="optional"' : '') + '><td>' + (i + 1) + '</td><td>' +
        (img ? '<img src="' + esc(img.src) + '" alt="" title="' + esc('Representative photo: ' + img.caption + ' (' + img.author + ', ' + img.license + ')') +
          '" class="rounded me-2 float-start" style="width:44px;height:44px;object-fit:cover">' : '') +
        esc(it.description) + (it.optional ? ' <em>(optional)</em>' : '') +
        (it.note ? '<div class="small text-secondary">' + esc(it.note) + '</div>' : '') +
        (it.alternative ? '<div class="small text-secondary"><i class="bi bi-arrow-left-right"></i> ' + esc(it.alternative) + '</div>' : '') +
        '</td><td>' + esc(it.partNumber || '—') + '</td><td class="r">' + esc(it.qty) +
        '</td><td class="r">' + AR.bom.format(AR.bom.toCents(it.unitPrice), 'USD') + '</td><td class="r">' +
        AR.bom.format(r.lines[i].totalCents, 'USD') + '</td><td>' + basis + '</td></tr>';
    }).join('');
    return '<div class="info"><p><strong>Price basis (checked ' + esc(b.priceCheckedAt) + '):</strong> ' + quoted.length + ' items (' +
      AR.bom.format(quotedCents, 'USD') + ' of ' + AR.bom.format(r.partsCents, 'USD') + ' in parts) are <strong>quotes</strong> read from the supplier’s own product page, US list price, single unit, ' +
      'excluding tax and shipping. The rest are <strong>estimates</strong> for generic parts, or parts whose supplier blocked automated checks. Re-check every price before buying.</p></div>' +
      '<div class="warning"><p><strong>Real prices pushed this design over $500.</strong> The first draft estimated $476. With supplier quotes the total is ' +
      AR.bom.format(r.totalCents, 'USD') + ', so the robot moves from Budget Band C to <strong>Band D</strong>. ' +
      'Largest increases over the first estimate: the branded LiFePO4 battery (+$39.99), the 5 A regulator (+$22.95) and the GNSS receiver (+$9.95). ' +
      'Unbranded parts can bring it back under $500, but their ratings (especially battery BMS current) must then be verified.</p></div>' +
      '<div class="table-wrap"><table><thead><tr><th>#</th><th>Item</th><th>Part no.</th><th class="r">Qty</th><th class="r">Unit</th><th class="r">Line</th><th>Price basis</th></tr></thead><tbody>' +
      rows + '</tbody></table></div>' +
      '<div class="table-wrap"><table style="max-width:420px">' +
      '<tr><td>Parts (required)</td><td class="r">' + AR.bom.format(r.partsCents, 'USD') + '</td></tr>' +
      '<tr><td>Shipping (' + esc(b.shippingPct) + ' %)</td><td class="r">' + AR.bom.format(r.shippingCents, 'USD') + '</td></tr>' +
      '<tr><td>Tax (' + esc(b.taxPct) + ' %, set your rate)</td><td class="r">' + AR.bom.format(r.taxCents, 'USD') + '</td></tr>' +
      '<tr><td>Contingency (' + esc(b.contingencyPct) + ' %)</td><td class="r">' + AR.bom.format(r.contingencyCents, 'USD') + '</td></tr>' +
      '<tr class="total"><td>Estimated total</td><td class="r">' + AR.bom.format(r.totalCents, 'USD') + '</td></tr></table></div>' +
      '<p class="small muted">' + esc(b.exclusions) + '</p>' +
      '<p><a class="btn btn-primary" href="bom-calculator.html?preset=soil-analysis-rover"><i class="bi bi-calculator"></i> Open in BOM calculator</a></p>';
  };

  S['11'] = `
<h3>Arduino Mega pin map</h3>
<div class="table-wrap"><table>
<tr><th>Mega pin</th><th>Connects to</th><th>Notes</th></tr>
<tr><td>D5 (PWM)</td><td>MDD10A PWM1</td><td>Left motors (two in parallel)</td></tr>
<tr><td>D22</td><td>MDD10A DIR1</td><td></td></tr>
<tr><td>D6 (PWM)</td><td>MDD10A PWM2</td><td>Right motors (two in parallel)</td></tr>
<tr><td>D23</td><td>MDD10A DIR2</td><td></td></tr>
<tr><td>D7 (PWM)</td><td>BTS7960 RPWM</td><td>Probe down</td></tr>
<tr><td>D8 (PWM)</td><td>BTS7960 LPWM</td><td>Probe up</td></tr>
<tr><td>D24</td><td>BTS7960 R_EN + L_EN</td><td>Tied together</td></tr>
<tr><td>A0</td><td>Moisture sensor AOUT</td><td>Sensor VCC 5 V, GND to logic ground</td></tr>
<tr><td>A1</td><td>Battery divider mid-point</td><td>30 kΩ top, 10 kΩ bottom</td></tr>
<tr><td>D30</td><td>DS18B20 data</td><td>4.7 kΩ pull-up to 5 V</td></tr>
<tr><td>D31</td><td>E-stop contact block #2 (NC) to GND</td><td>INPUT_PULLUP; open = stop</td></tr>
<tr><td>GND</td><td>MDD10A GND, BTS7960 GND, sensor GND</td><td>Common logic ground</td></tr>
<tr><td>USB-B</td><td>Raspberry Pi USB</td><td>Power + serial</td></tr>
</table></div>
<h3>Wire gauge</h3>
<ul class="tight">
<li>Battery → fuse → switch → relay → MDD10A: <strong>16 AWG</strong> (or 14 AWG if runs are over 0.5 m).</li>
<li>Motors and actuator: 18 AWG. Logic and sensors: 22–24 AWG.</li>
<li>Use red for +, black for −, and a distinct colour (yellow) for e-stop circuits.</li>
</ul>
<h3>Pre-power inspection</h3>
<ol class="steps">
<li>Battery disconnected. Check continuity: no short between + and − on the motor bus or the logic bus.</li>
<li>Check fuse ratings and that the fuses are fitted.</li>
<li>Press the e-stop: confirm the relay coil circuit is open, and that D31 measures open to GND.</li>
<li>Check the polarity of every module against its silkscreen.</li>
</ol>`;

  S['14'] = function () {
    return '<p>Firmware responsibilities: drive outputs, probe actuator, sensors and the <strong>software</strong> safety layer ' +
      '(arming, heartbeat timeout, watchdog, low battery, actuator run limit). The physical e-stop remains the primary safety device.</p>' +
      '<div class="note"><p><strong>Build status: compiles.</strong> Firmware 0.2.0 was compiled on 2026-12-14 with PlatformIO Core 6.1.19, platform atmelavr 4.2.0 ' +
      '(toolchain-atmelavr 1.70300.191015, avr-gcc 7.3.0) and the pinned libraries below: 0 errors, 0 warnings; flash 9,718 bytes (3.8 %), RAM 429 bytes (5.2 %).</p></div>' +
      '<div class="warning"><p><strong>Not yet run on hardware.</strong> Compiling proves the code is valid C++ for this board, not that the robot behaves correctly. ' +
      'First run it with the wheels off the ground and the motor bus fused, then work through the section 13 and 19 tests.</p></div>' +
      '<h3>Serial protocol v1</h3><div class="table-wrap"><table>' +
      '<tr><th>Direction</th><th>Message</th><th>Meaning</th></tr>' +
      '<tr><td>Pi → Mega</td><td><code>A</code></td><td>Arm (rejected while e-stop active)</td></tr>' +
      '<tr><td>Pi → Mega</td><td><code>H</code></td><td>Heartbeat; must arrive at least every 500 ms</td></tr>' +
      '<tr><td>Pi → Mega</td><td><code>D &lt;left&gt; &lt;right&gt;</code></td><td>Drive, −255 to 255 each side</td></tr>' +
      '<tr><td>Pi → Mega</td><td><code>P &lt;-1|0|1&gt;</code></td><td>Probe up / stop / down</td></tr>' +
      '<tr><td>Pi → Mega</td><td><code>S</code></td><td>Stop and disarm</td></tr>' +
      '<tr><td>Mega → Pi</td><td><code>{"v":1,"type":"telemetry",…}</code></td><td>One JSON line per second</td></tr>' +
      '<tr><td>Mega → Pi</td><td><code>{"v":1,"type":"boot",…}</code></td><td>After every reset, with reset cause flags</td></tr>' +
      '</table></div>' +
      code('INI', 'platformio.ini', PLATFORMIO) +
      code('C++', 'src/main.cpp', FIRMWARE, 'Arduino Mega 2560 · compiles (2026-12-14) · not hardware-tested') +
      '<h3>Build and upload</h3>' +
      code('Shell', 'PlatformIO CLI', 'pio run                 # compile\npio run -t upload       # upload (robot on blocks, motor bus OFF)\npio device monitor      # expect a {"type":"boot"} line, then telemetry every second') +
      '<div class="warning"><p>Some older Mega 2560 bootloaders loop forever after a watchdog reset. Test this by sending no commands, ' +
      'then forcing a hang with a test build. If the board does not recover, update the bootloader with an ISP programmer.</p></div>' +
      '<p>Never upload firmware to a robot that can move. Lift the wheels, switch off the motor bus, and have someone at the e-stop.</p>';
  };

  S['15'] = function () {
    return '<p>Stage 1 Pi software keeps the link alive and logs telemetry. It <strong>never arms or drives</strong> the rover. ' +
      'Driving uses a separate operator tool that requires a person at the e-stop.</p>' +
      '<div class="warning"><p><strong>Status:</strong> syntax-checked with the Python compiler (py_compile) on 2026-12-14; not yet run on a Raspberry Pi with the rover connected.</p></div>' +
      '<h3>Install (works offline with a wheelhouse)</h3>' + code('Shell', 'install.sh', PI_INSTALL) +
      code('Python', 'soil_rover/logger.py', PI_LOGGER, 'Python 3.11 · pyserial 3.5 · syntax-checked · not run on hardware') +
      '<h3>Run at boot (optional)</h3>' + code('INI', 'soil-rover-logger.service', SYSTEMD) +
      code('Shell', 'enable service', 'sudo systemctl daemon-reload\nsudo systemctl enable --now soil-rover-logger\njournalctl -u soil-rover-logger -f   # watch logs') +
      '<p><strong>Recovery:</strong> if the logger stops, check <code>journalctl</code>, confirm <code>/dev/ttyACM0</code> exists (<code>ls /dev/ttyACM*</code>), ' +
      'and confirm the user is in the <code>dialout</code> group. CSV files are flushed after every row, so a power loss loses at most one sample.</p>';
  };

  S['18'] = `
<div class="warning"><p>No photos yet. They will be added when a physical prototype is built (the design is still Concept).</p></div>
<h3>Tools</h3>
<p>Screwdrivers, hex keys, wire stripper, ratcheting crimper (ferrules), soldering iron, multimeter, heat gun, drill.</p>
<h3>Build sequence</h3>
<ol class="steps">
<li>Assemble the chassis and motors per the kit instructions. Check each wheel turns freely.</li>
<li>Mount the enclosure; drill holes for the cable glands; fit the glands with drip loops.</li>
<li>Mount the probe actuator vertically on the bracket at the chassis centre-line, and confirm the probe clears the ground by ≥ 30 mm when retracted.</li>
<li>Fit the e-stop on top at the rear, reachable from behind the rover.</li>
<li>Wire the power path: battery → 10 A fuse → main switch → relay contacts → motor bus. Wire the logic branch with its 3 A fuse.</li>
<li>Wire the signals per the section 11 pin map. Label both ends of every wire.</li>
<li>Do the pre-power inspection (section 11).</li>
</ol>
<h3>First power-on procedure</h3>
<ol class="steps">
<li>Wheels off the ground (rover on blocks). E-stop <strong>pressed</strong>.</li>
<li>Connect the battery with a current-limited bench supply first if available (12.8 V, 1 A limit).</li>
<li>Main switch on: the Pi boots, the Mega sends a boot line, and telemetry shows <code>"estop":1</code>.</li>
<li>Release the e-stop: the relay clicks and telemetry shows <code>"estop":0</code>. The rover is still disarmed.</li>
<li>Arm and send <code>D 60 60</code>: both sides turn slowly forward. Press the e-stop: everything stops at once.</li>
</ol>`;

  S['19'] = `
<h3>Motor direction</h3>
<p>Send <code>D 60 0</code>, then <code>D 0 60</code>. Each side must drive the rover <em>forward</em>. If it does not, swap that motor pair's leads at the driver.
Do not fix direction in software until the hardware matches the documented wiring.</p>
<h3>Battery voltage</h3>
<p>Measure the battery with a multimeter and compare it with <code>vbat</code>. Adjust <code>VBAT_PER_COUNT</code> until the error is below 0.1 V. Record both values.</p>
<h3>Moisture sensor calibration (gravimetric)</h3>
<ol class="steps">
<li>Collect soil from the target field. Prepare 5 samples ranging from oven-dry to saturated.</li>
<li>For each sample, pack it to field density, insert the probe, and record the mean raw value of 10 readings.</li>
<li>Weigh the sample, oven-dry it at 105 °C for 24 h, and weigh it again. Compute gravimetric water content, then convert to volumetric using bulk density.</li>
<li>Fit θ<sub>v</sub> = a·raw + b (or a 2nd-order fit if clearly curved). Record a, b, R², soil description, date and sensor serial as the calibration ID.</li>
</ol>
<h3>Verification results</h3>
<div class="table-wrap"><table>
<tr><th>Req.</th><th>Measured</th><th>Pass/Fail</th><th>Date / tester</th></tr>
<tr><td>R3 speed</td><td>—</td><td>Not tested</td><td>—</td></tr>
<tr><td>R6 runtime</td><td>—</td><td>Not tested</td><td>—</td></tr>
<tr><td>R8 e-stop</td><td>—</td><td>Not tested</td><td>—</td></tr>
<tr><td>R9 link loss</td><td>—</td><td>Not tested</td><td>—</td></tr>
</table></div>
<p class="muted">Results go here once a prototype is built. Only then can the status move from Concept to Prototype Verified.</p>`;

  S['21'] = `
<div class="danger"><p>A moving robot with a lithium battery can cause injury and fire: a short circuit draws far more than the 12 A rating before the BMS reacts. Compiling or simulating the code does not make the robot safe.</p></div>
<div class="table-wrap"><table>
<tr><th>Hazard</th><th>Risk</th><th>Control</th><th>Residual risk</th></tr>
<tr><td>Unexpected movement</td><td>Impact, crushed feet</td><td>Hardware e-stop relay, arming, 500 ms heartbeat timeout, low speed limit, supervised operation</td><td>Low–medium</td></tr>
<tr><td>Battery short circuit</td><td>Fire, burns</td><td>Fuse at the battery, BMS, insulated terminals, XT60 connectors, no metal tools near terminals</td><td>Low</td></tr>
<tr><td>Probe actuator</td><td>Pinching fingers</td><td>Actuator run limit, keep hands clear, disarm before touching</td><td>Low–medium</td></tr>
<tr><td>Wheels and chassis</td><td>Entanglement</td><td>No loose clothing, tie back hair, cover gear openings</td><td>Low</td></tr>
<tr><td>Charging</td><td>Fire</td><td>Use only the LiFePO4 charger, charge on a non-flammable surface, never unattended</td><td>Low</td></tr>
<tr><td>Field use</td><td>Trips, people or animals nearby</td><td>Clear the area, operator in sight, no operation near roads or water</td><td>Medium</td></tr>
</table></div>
<h3>Personal protective equipment</h3>
<p>Safety glasses while building and testing, and closed-toe shoes in the field. Gloves when handling soil samples.</p>`;

  S['22'] = `
<h3>Release manifest (draft)</h3>
<div class="code-box"><div class="code-head"><span><strong>manifest.yaml</strong> · YAML</span></div><pre><code>schemaVersion: 1
project:
  slug: soil-analysis-rover
  title: Autonomous Soil Analysis Rover
  revision: 0.2.0
  language: en
  validationStatus: concept
  targetBudget: { amount: 575, currency: USD, region: US, priceCheckedAt: 2026-12-14 }
  controllers: [Arduino Mega 2560, Raspberry Pi 4]
  assets:
    - path: firmware/arduino/src/main.cpp
      type: source
      license: TBD
      sha256: PENDING   # generated by the export script at release
    - path: raspberry-pi/src/soil_rover/logger.py
      type: source
      license: TBD
      sha256: PENDING</code></pre></div>
<h3>Known issues in 0.2.0</h3>
<ul class="tight">
<li>Not built, not tested, not reviewed.</li>
<li>Sections 07, 08, 12 and 13 are design documents only. No CAD, PCB or simulation files have been produced, so their checksums are pending. ROS 2 (17) is proposed as not applicable.</li><li>Firmware 0.2.0 compiles for the Mega 2560 (section 14) but has not run on hardware.</li>
<li>12 required BOM items are still estimates (generic parts); the motor driver supplier (Cytron) blocked automated price checks.</li>
<li>Licences for the code and documentation are not yet chosen.</li>
</ul>
<h3>Changelog</h3>
<ul class="tight"><li><strong>0.2.0</strong> (2026-12-14): firmware 0.2.0 adds a drive/probe interlock (worst-case current must stay under the 10 A fuse) and discards over-long serial lines; 10 A main fuse matched to the battery's published 12 A BMS rating; 50:1 drive motors chosen by the section 07 check; BOM re-priced with supplier quotes (total $573.00, now Budget Band D); Raspberry Pi 4 1 GB replaces 2 GB; Pololu D24V50F5 regulator; real-world references (section 02) and licensed photos added.</li><li><strong>0.1.0</strong> (2026-12-14): initial concept draft with estimated prices.</li></ul>`;

  S['16'] = { status: 'na', html: '<p><strong>Not applicable in revision 0.2.0</strong> (proposed rationale, pending reviewer approval): this revision has no vision or autonomy features. ' +
    'Autonomous waypoint driving is planned for a later revision and will need a separate safety review.</p>' };

  /* Section 07 is rendered from the design engine (js/design-engine.js), so every number below is computed,
     not typed. Inputs are the section 04 requirements and the section 07 layout. */
  var DRIVE = { massKg: 8, slopeDeg: 10, crr: 0.15, muT: 0.5, wheelR: 0.065, track: 0.30, base: 0.25, speed: 0.4,
    otherA: 0.8, fuseA: 10, bmsA: 12, motor: 'm37_50' };

  S['07'] = function () {
    var d = AR.design, sg = d.sig;
    var r = d.driveCheck(DRIVE), r30 = d.driveCheck(Object.assign({}, DRIVE, { motor: 'm37_30' }));
    var flat = d.cantilever(200, 60, 25, 3, 276), edge = d.cantilever(200, 60, 3, 25, 276);
    var batt = AR.parts.batt6, m50 = AR.parts.m37_50;
    function src(p) { return '<a href="' + AR.esc(p.url) + '" target="_blank" rel="noopener">' + AR.esc(p.supplier + ' ' + p.pn.replace(/^\D+\s/, '')) + '</a>'; }
    return '<div class="note"><p><strong>Checked against supplier data.</strong> Motor figures are Pololu\'s published 37D specifications and gearbox limits (' + src(m50) + '); ' +
      'battery limits are Bioenno\'s published BMS ratings (' + src(batt) + '). The calculator below re-runs every check live. ' +
      'Items marked “est.” in the mass budget have no published weight and must be weighed when the parts arrive.</p></div>' +
      '<h3>Layout</h3><div class="diagram">              FRONT\n   ┌──────────────────────────────┐\n   │ [W1]                    [W2] │   track T  = ' + DRIVE.track * 1000 + ' mm (wheel centres)\n' +
      '   │        ┌──────────────┐      │   base  L  = ' + DRIVE.base * 1000 + ' mm (axle to axle)\n   │        │  IP65 box    │      │   wheel r  = ' + DRIVE.wheelR * 1000 + ' mm\n' +
      '   │        │ Pi·Mega·drv  │      │\n   │        └──────────────┘      │   battery: low, between the axles\n   │   [battery]   (o) probe      │   probe: on the centre-line\n' +
      '   │ [W3]          [E-STOP]  [W4] │   e-stop: top rear\n   └──────────────────────────────┘\n              REAR                    footprint target ≤ 450 × 400 mm (R1)</div>' +
      '<h3>Frame and materials</h3><div class="table-wrap"><table><tr><th>Part</th><th>Material</th><th>Why</th></tr>' +
      '<tr><td>Base plate / kit chassis</td><td>Aluminium 5052 or 6061, 2–3 mm</td><td>Stiff, corrosion-resistant outdoors, easy to drill</td></tr>' +
      '<tr><td>Probe bracket (load path)</td><td>Aluminium flat bar 25 × 3 mm, mounted <em>edge-on</em></td><td>Carries the full actuator reaction force (bending check below)</td></tr>' +
      '<tr><td>Cable clips, sensor holders, covers</td><td>PETG print</td><td>Not in the load path; PETG tolerates outdoor sun and moisture better than PLA</td></tr>' +
      '<tr><td>Probe guide bush</td><td>PETG print or acetal (POM)</td><td>Low friction, keeps the probe vertical</td></tr>' +
      '<tr><td>Fasteners</td><td>Stainless A2 M3/M4, nyloc nuts</td><td>Vibration and moisture</td></tr></table></div>' +
      '<h3>Mass budget (requirement R2 ≤ 8 kg)</h3><div class="table-wrap"><table><tr><th>Item</th><th class="r">Mass</th><th>Source</th></tr>' +
      '<tr><td>12 V 6 Ah LiFePO4 battery</td><td class="r">0.70 kg</td><td>Bioenno product page</td></tr>' +
      '<tr><td>Arduino Mega 2560 + Raspberry Pi 4</td><td class="r">0.08 kg</td><td>Arduino store shipping weight (60 g) + Pi board, ≈</td></tr>' +
      '<tr><td>4 × 37D gear motors + wheels + hubs</td><td class="r">1.80 kg</td><td>est.</td></tr>' +
      '<tr><td>Chassis plate, brackets, fasteners</td><td class="r">2.00 kg</td><td>est.</td></tr>' +
      '<tr><td>Linear actuator, probe, bracket</td><td class="r">0.90 kg</td><td>est.</td></tr>' +
      '<tr><td>Enclosure, drivers, wiring, e-stop, GNSS</td><td class="r">1.30 kg</td><td>est.</td></tr>' +
      '<tr class="total"><td>Total</td><td class="r">6.78 kg</td><td></td></tr></table></div>' +
      '<p>The checks use <strong>m = ' + DRIVE.massKg + ' kg</strong> (the requirement limit), so the estimates can grow by about 1.2 kg before any result changes. W = m·g = ' + sg(r.W) + ' N.</p>' +
      '<h3>Wheel torque</h3><div class="table-wrap"><table><tr><th>Case</th><th>Formula</th><th class="r">Result</th></tr>' +
      '<tr><td>Straight, ' + DRIVE.slopeDeg + '° slope</td><td>(C<sub>rr</sub>·W·cos θ + W·sin θ) · r / 4</td><td class="r">' + sg(r.tauStraight) + ' N·m per wheel</td></tr>' +
      '<tr><td>Skid-steer turn, flat</td><td>M<sub>r</sub> = μ<sub>t</sub>·W·L/4 = ' + sg(r.Mr) + ' N·m; F<sub>o</sub> = C<sub>rr</sub>·W/2 + M<sub>r</sub>/T = ' + sg(r.Fouter) + ' N; τ = F<sub>o</sub>/2 · r</td><td class="r">' + sg(r.tauTurn) + ' N·m per outer wheel</td></tr>' +
      '<tr><td>Turn while climbing (peak)</td><td>F = C<sub>rr</sub>·W·cos θ/2 + W·sin θ/2 + M<sub>r</sub>/T = ' + sg(r.FouterSlope) + ' N</td><td class="r">' + sg(r.tauPeak) + ' N·m per outer wheel</td></tr></table></div>' +
      '<h3>Motor selection</h3><p>Pololu recommends running brushed motors at no more than 25 % of stall current, and gives gearbox limits of 10 kg·cm continuous and 25 kg·cm instantaneous for the 37D family. ' +
      'With the 30:1 motor the continuous torque (' + sg(r30.tauCont) + ' N·m) exceeds its 25 % limit (' + sg(r30.contLimit) + ' N·m), and worst-case current (' + sg(r30.battPeak) + ' A) would blow the 10 A fuse. ' +
      '<strong>The 50:1 motor passes every check:</strong></p>' + d.driveResultHtml(r) +
      '<h3>Try it: drive calculator</h3><p>Change any value to see which checks fail. For example, raise the mass to 12 kg, or switch to the 30:1 motor.</p>' +
      d.driveFormHtml(DRIVE) +
      '<h3>Probe bracket: bending check</h3><p>The actuator can push with about 200 N. When the probe meets hard soil, the force reacts through the bracket, treated as a 60 mm cantilever: ' +
      'M = F · l = ' + sg(flat.M) + ' N·mm, section modulus Z = b·h²/6, stress σ = M / Z.</p>' +
      '<div class="table-wrap"><table><tr><th>Orientation of 25 × 3 mm flat bar</th><th class="r">Section modulus</th><th class="r">Bending stress</th><th>Result (6061-T6 yield ≈ 276 MPa)</th></tr>' +
      '<tr><td>Flat (bending across the 3 mm)</td><td class="r">' + sg(flat.Z) + ' mm³</td><td class="r">' + sg(flat.stress) + ' MPa</td><td><strong>Fails</strong>: yields</td></tr>' +
      '<tr><td>Edge-on (bending across the 25 mm)</td><td class="r">' + sg(edge.Z) + ' mm³</td><td class="r">' + sg(edge.stress) + ' MPa</td><td>Safety factor ≈ ' + sg(edge.sf, 2) + '</td></tr></table></div>' +
      '<p>Same part, same mass: orientation alone decides the result. A PETG print at this stress would be near its strength and weakest between layers, so keep the load path in aluminium.</p>' +
      '<h3>Actuator pin: shear check</h3><p>The M6 clevis pin is in double shear: τ = F / (2 · πd²/4) = 200 / (2 × 28.3) ≈ <strong>3.5 MPa</strong>, negligible for steel. The real risk is the pin working loose, so fit an R-clip or a nyloc nut.</p>' +
      '<h3>Stability on the slope</h3><p>The rover tips sideways when its centre-of-gravity height exceeds (T/2) / tan θ = ' + sg(DRIVE.track / 2 / Math.tan(DRIVE.slopeDeg * Math.PI / 180)) + ' m. ' +
      'With the battery mounted low, the height will be about 0.1 m, so side tipping is not a concern. When the probe lifts the chassis (section 05), the rover must not slide: test this on the slope.</p>' +
      '<h3>Fasteners and tolerances</h3><ul class="tight">' +
      '<li>Motor bracket screws: M3 with medium-strength threadlocker. Motors vibrate loose first.</li>' +
      '<li>Wheel hubs (Pololu #1999, M3): set screws on the shaft flat, plus threadlocker. Re-check after the first hour of running.</li>' +
      '<li>3D-printed holes print undersize. Design clearance holes +0.2–0.3 mm, or print undersize and ream to size.</li>' +
      '<li>Probe guide bush: 0.3–0.5 mm diametral clearance on the probe, tight enough to stay vertical and loose enough not to bind when soil gets in.</li>' +
      '<li>Every bolted joint in the load path gets a torque-stripe paint mark, so loosening is visible at inspection (section 20).</li></ul>' +
      '<h3>Assembly order</h3><p>Plate → motor brackets → motors → wheels → probe bracket and actuator → enclosure → battery tray → e-stop. The full numbered build sequence is in section 18.</p>';
  };

  var FC_MACRO = `
# FreeCAD 0.21 / 1.0 macro: create the master parameter sheet for the rover.
# Every part references these aliases (e.g. =Params.wheel_r), so changing one value updates the model.
# Test status: UNVERIFIED.
import FreeCAD as App

doc = App.ActiveDocument or App.newDocument("SAR_master")
sheet = doc.getObject("Params") or doc.addObject("Spreadsheet::Sheet", "Params")

params = [
    ("wheel_r",        "65 mm"),
    ("track_T",        "300 mm"),
    ("base_L",         "250 mm"),
    ("plate_t",        "3 mm"),
    ("probe_clear",    "30 mm"),   # probe tip clearance above ground when retracted
    ("act_stroke",     "100 mm"),
    ("bracket_arm",    "60 mm"),   # cantilever length used in the section 07 bending check
    ("hole_clear_add", "0.3 mm"),  # added to printed clearance holes
]

for row, (name, value) in enumerate(params, start=1):
    sheet.set("A%d" % row, name)
    sheet.set("B%d" % row, value)
    sheet.setAlias("B%d" % row, name)

doc.recompute()
print("Params sheet ready with %d values" % len(params))`;

  S['08'] = function () {
    return '<div class="warning"><p><strong>No CAD files have been published yet.</strong> This section defines the file structure, naming, parameters and exports. ' +
      'The model will be built against this structure, and checksums will be added to the release manifest (section 22).</p></div>' +
      '<h3>Tool choice</h3><p>FreeCAD is the reference tool because it is free and runs offline. SolidWorks users can follow the same structure; the equivalent features are in the table below. ' +
      'Exchange between the two only through <strong>STEP</strong>, never native files.</p>' +
      '<h3>File structure and naming</h3><p>Pattern: <code>SAR-&lt;area&gt;-&lt;nnn&gt;_&lt;name&gt;_r&lt;revision&gt;</code></p>' +
      '<div class="table-wrap"><table><tr><th>File</th><th>Type</th><th>Made by</th></tr>' +
      '<tr><td><code>SAR-MEC-000_master_r0.2.FCStd</code></td><td>Parameter sheet + top assembly</td><td>—</td></tr>' +
      '<tr><td><code>SAR-MEC-001_base-plate_r0.2.FCStd</code></td><td>Part</td><td>Laser/waterjet cut or drilled</td></tr>' +
      '<tr><td><code>SAR-MEC-002_motor-bracket_r0.2.FCStd</code></td><td>Part (×4)</td><td>Bought (Pololu #1084) — modelled for fit</td></tr>' +
      '<tr><td><code>SAR-MEC-003_probe-bracket_r0.2.FCStd</code></td><td>Part</td><td>Aluminium angle, drilled</td></tr>' +
      '<tr><td><code>SAR-MEC-004_probe-guide_r0.2.FCStd</code></td><td>Part</td><td>3D print, PETG</td></tr>' +
      '<tr><td><code>SAR-MEC-005_battery-tray_r0.2.FCStd</code></td><td>Part</td><td>3D print, PETG</td></tr>' +
      '<tr><td><code>SAR-MEC-006_estop-mount_r0.2.FCStd</code></td><td>Part</td><td>3D print, PETG</td></tr>' +
      '<tr><td><code>SAR-MEC-100_drive-subassembly_r0.2.FCStd</code></td><td>Sub-assembly</td><td>—</td></tr>' +
      '<tr><td><code>SAR-MEC-200_probe-subassembly_r0.2.FCStd</code></td><td>Sub-assembly</td><td>—</td></tr>' +
      '</table></div>' +
      '<h3>Parameters first</h3><p>Every dimension used in the section 07 calculations lives in one spreadsheet, so changing one value updates the calculation and the model together. ' +
      'Run this macro once in the master file:</p>' +
      code('Python', 'make_params.FCMacro', FC_MACRO, 'FreeCAD 0.21 / 1.0 · test status: unverified') +
      '<h3>FreeCAD ↔ SolidWorks feature map</h3><div class="table-wrap"><table><tr><th>Task</th><th>FreeCAD</th><th>SolidWorks</th></tr>' +
      '<tr><td>Driving dimensions</td><td>Spreadsheet aliases</td><td>Global Variables / Equations</td></tr>' +
      '<tr><td>Solid parts</td><td>Part Design (Body, Pad, Pocket)</td><td>Part (Extrude, Cut)</td></tr>' +
      '<tr><td>Sheet-metal plate</td><td>Part Design or SheetMetal add-on</td><td>Sheet Metal</td></tr>' +
      '<tr><td>Assembly</td><td>Assembly workbench (built in from 1.0) or A2plus/Assembly4</td><td>Assembly + Mates</td></tr>' +
      '<tr><td>Drawings</td><td>TechDraw</td><td>Drawing</td></tr>' +
      '<tr><td>Exploded view</td><td>Assembly exploded view (1.0)</td><td>Exploded View</td></tr>' +
      '</table></div>' +
      '<h3>Drawings required</h3><ul class="tight">' +
      '<li>Base plate: all hole positions dimensioned from one datum corner, with a hole table and tolerance ±0.2 mm.</li>' +
      '<li>Probe bracket: hole positions, the bend if any, and a note that it is mounted <em>edge-on</em> (the section 07 bending check depends on it).</li>' +
      '<li>Top assembly: exploded view with balloons that match the BOM line numbers in section 10.</li></ul>' +
      '<h3>Export checklist (per release)</h3><div class="table-wrap"><table><tr><th>Format</th><th>What</th><th>Why</th></tr>' +
      '<tr><td>STEP (AP214)</td><td>Every part + top assembly</td><td>Exchange with SolidWorks and other CAD</td></tr>' +
      '<tr><td>STL</td><td>Printed parts only (004, 005, 006)</td><td>Slicing. Export in mm; check the scale on import.</td></tr>' +
      '<tr><td>DXF</td><td>Base plate outline and holes</td><td>Laser or waterjet cutting</td></tr>' +
      '<tr><td>PDF</td><td>All TechDraw sheets</td><td>Printing, review and the workshop</td></tr>' +
      '<tr><td>CSV</td><td>Assembly BOM</td><td>Cross-check against section 10</td></tr>' +
      '</table></div>' +
      '<p>Record the FreeCAD version in each file\'s description and in the release manifest. Files saved in 1.0 may not open in 0.21.</p>';
  };

  S['12'] = `
<div class="info"><p>Stage 1 can be wired entirely with modules and ferrules (section 11). This section defines an <strong>optional interface board</strong> that replaces the signal wiring with one PCB plugged onto the Arduino Mega headers. <strong>It has not been drawn yet.</strong></p></div>
<h3>Scope of the board</h3>
<ul class="tight">
<li><strong>Logic signals only.</strong> No motor current flows through this board. Motor and battery currents stay on 16 AWG wire to the drivers, so a PCB fault cannot carry motor current.</li>
<li>Screw terminals or JST-XH connectors for every off-board connection in the section 11 pin map.</li>
<li>Includes the battery divider (30 kΩ / 10 kΩ), the DS18B20 4.7 kΩ pull-up and an RC filter on the e-stop sense input.</li>
</ul>
<h3>Netlist (from the section 11 pin map)</h3>
<div class="table-wrap"><table>
<tr><th>Net</th><th>Mega pin</th><th>Connector</th><th>Parts on board</th></tr>
<tr><td>L_PWM, L_DIR, R_PWM, R_DIR</td><td>D5, D22, D6, D23</td><td>J1 (5-pin, to MDD10A, incl. GND)</td><td>—</td></tr>
<tr><td>ACT_RPWM, ACT_LPWM, ACT_EN</td><td>D7, D8, D24</td><td>J2 (5-pin, to BTS7960: 3 signals + 5V + GND)</td><td>—</td></tr>
<tr><td>MOIST</td><td>A0</td><td>J3 (3-pin: 5V, GND, signal)</td><td>100 nF to GND at the pin</td></tr>
<tr><td>VBAT_SENSE</td><td>A1</td><td>J4 (2-pin, from the logic-bus fuse output)</td><td>R1 30 kΩ, R2 10 kΩ, 100 nF across R2</td></tr>
<tr><td>ONEWIRE</td><td>D30</td><td>J5 (3-pin: 5V, GND, data)</td><td>R3 4.7 kΩ pull-up to 5V</td></tr>
<tr><td>ESTOP_SENSE</td><td>D31</td><td>J6 (2-pin, to the e-stop 2nd NC contact)</td><td>R4 1 kΩ series, 100 nF to GND (debounce and ESD)</td></tr>
</table></div>
<h3>Stack-up and design rules</h3>
<div class="table-wrap"><table>
<tr><th>Item</th><th>Value</th><th>Note</th></tr>
<tr><td>Layers</td><td>2, FR-4, 1.6 mm, 1 oz (35 µm) copper</td><td>Standard low-cost option at most fabs</td></tr>
<tr><td>Min track / clearance</td><td>0.25 mm / 0.25 mm</td><td>Deliberately above typical fab minimums, so it can also be made in a school lab</td></tr>
<tr><td>5V and GND tracks</td><td>≥ 0.5 mm</td><td>Sensors only (≪ 0.5 A)</td></tr>
<tr><td>Vias</td><td>0.6 mm pad / 0.3 mm drill</td><td></td></tr>
<tr><td>Bottom layer</td><td>Ground pour</td><td>Joined to Mega GND at <strong>one</strong> point, keeping the star ground in section 09</td></tr>
<tr><td>Footprints</td><td>Through-hole (THT) only</td><td>Hand-solderable; KiCad standard library</td></tr>
</table></div>
<h3>Outputs per release</h3>
<ol class="steps">
<li>Run ERC (schematic) and DRC (layout) with zero errors. Write down any accepted warnings with the reason.</li>
<li>Gerber files (RS-274X) for all copper, mask, silkscreen and edge-cut layers.</li>
<li>Excellon drill file (PTH and NPTH; in mm).</li>
<li>BOM CSV from the schematic (reference, value, footprint, quantity).</li>
<li>PDF of the schematic and an assembly drawing.</li>
<li>Zip everything as <code>SAR-PCB-001_interface_r0.2.zip</code> and record its SHA-256 in the manifest.</li>
</ol>
<p><strong>Altium users:</strong> the same netlist, rules and outputs apply. Use the Output Job file to produce the Gerber, NC Drill, BOM and PDF set in one step.</p>`;

  S['13'] = `
<div class="warning"><p><strong>Simulation plan, not results.</strong> These tests have not been run. The expected values are calculated from the firmware constants, and the “actual” column stays empty until someone runs the tests and attaches screenshots.</p></div>
<h3>Objective</h3>
<p>Check the firmware's safety logic before connecting real motors: link-loss timeout, e-stop response, low-battery cut-out and actuator run limit. Proteus runs the compiled <code>.hex</code> from section 14 on a simulated ATmega2560.</p>
<h3>Model limits (what simulation can NOT tell you)</h3>
<ul class="tight">
<li>No motor load, inertia or stall current. The drivers are modelled only as the logic inputs they receive.</li>
<li>The capacitive moisture sensor is modelled as a potentiometer on A0. There is no soil physics.</li>
<li>No electrical noise, contact bounce or ground shift from motor currents.</li>
<li>Timing depends on the simulator, so treat millisecond values as approximate.</li>
</ul>
<h3>Schematic</h3>
<ul class="tight">
<li>ATmega2560 (or the Arduino Mega 2560 board model) with the firmware <code>.hex</code> loaded and the clock set to 16 MHz.</li>
<li>Virtual Terminal on UART0 at 115200 baud, used to send <code>A</code>, <code>H</code>, <code>D</code>, <code>P</code> and <code>S</code>.</li>
<li>Oscilloscope channels on D5 (left PWM), D6 (right PWM), D7 (probe down) and D13 (LED).</li>
<li>Potentiometer as a divider into A1 to simulate the battery voltage. Potentiometer into A0 for moisture.</li>
<li>SPDT switch on D31 to GND (closed = e-stop released). The DS18B20 model on D30 with a 4.7 kΩ pull-up.</li>
</ul>
<h3>Expected battery readings</h3>
<p>Firmware: <code>VBAT_PER_COUNT = (5.0 / 1023) × 4 ≈ 0.019550 V/count</code>, and the divider is ÷4.</p>
<div class="table-wrap"><table>
<tr><th class="r">Battery</th><th class="r">A1 voltage</th><th class="r">ADC count</th><th class="r">Reported vbat</th><th>Expected behaviour</th></tr>
<tr><td class="r">14.6 V</td><td class="r">3.650 V</td><td class="r">746</td><td class="r">14.58 V</td><td>Normal</td></tr>
<tr><td class="r">12.8 V</td><td class="r">3.200 V</td><td class="r">654</td><td class="r">12.79 V</td><td>Normal</td></tr>
<tr><td class="r">11.6 V</td><td class="r">2.900 V</td><td class="r">593</td><td class="r">11.59 V</td><td><code>low_battery</code>: the count truncates, so it trips at the threshold</td></tr>
<tr><td class="r">11.0 V</td><td class="r">2.750 V</td><td class="r">562</td><td class="r">10.99 V</td><td><code>low_battery</code>, drive outputs 0</td></tr>
</table></div>
<h3>Test cases</h3>
<div class="table-wrap"><table>
<tr><th>ID</th><th>Stimulus</th><th>Expected</th><th>Actual</th></tr>
<tr><td>P1</td><td>Power on</td><td><code>{"type":"boot","fw":"0.2.0",…}</code>, all PWM 0, <code>armed</code> 0</td><td>Not run</td></tr>
<tr><td>P2</td><td>E-stop open (D31 HIGH), send <code>A</code></td><td>Arming rejected, <code>fault":"estop_active"</code></td><td>Not run</td></tr>
<tr><td>P3</td><td>E-stop closed, <code>A</code>, then <code>D 100 100</code> with <code>H</code> every 200 ms</td><td>D5 and D6 PWM duty ≈ 100/255 ≈ 39 %</td><td>Not run</td></tr>
<tr><td>P4</td><td>As P3, then stop sending</td><td>D5 and D6 go to 0 within ≈ 500 ms (<code>CMD_TIMEOUT_MS</code>)</td><td>Not run</td></tr>
<tr><td>P5</td><td>As P3, then open D31</td><td>Outputs 0 on the next loop, <code>armed</code> 0, <code>fault":"estop"</code>; needs a new <code>A</code></td><td>Not run</td></tr>
<tr><td>P6</td><td>As P3, then turn the A1 pot below 11.6 V</td><td>Outputs 0, <code>fault":"low_battery"</code></td><td>Not run</td></tr>
<tr><td>P7</td><td>Send <code>P 1</code> and keep heartbeats going</td><td>D7 active, then off after ≈ 8 s, <code>fault":"act_timeout"</code></td><td>Not run</td></tr>
<tr><td>P8</td><td>Send a 40-character line (buffer is 32)</td><td>Whole line discarded up to the newline, <code>fault":"line_too_long"</code>, outputs unchanged. (Firmware 0.1.0 parsed the tail of the line as a new command; fixed in 0.2.0.)</td><td>Not run</td></tr>
<tr><td>P9</td><td>Armed, <code>D 100 100</code>, then <code>P 1</code></td><td>Probe command rejected with <code>fault":"busy_drive"</code>. After <code>D 0 0</code>, <code>P 1</code> runs the probe, and <code>D 50 50</code> is rejected with <code>busy_probe</code></td><td>Not run</td></tr>
</table></div>
<p>For each case, save an oscilloscope screenshot and the Virtual Terminal log as <code>sim/P&lt;n&gt;_&lt;date&gt;.png</code> and <code>.txt</code>, and record the Proteus version. A pass in simulation does not replace the hardware tests in section 19.</p>`;

  S['17'] = { status: 'na', html: '<p><strong>Not applicable in revision 0.2.0</strong> (proposed rationale, pending reviewer approval): this revision runs a single serial protocol between the Pi and the Mega (sections 14–15) and has no autonomy (section 16). ' +
    'Adding ROS 2 now would add a large dependency without a function to serve.</p>' +
    '<p>ROS 2 and Gazebo become applicable together with autonomous waypoint driving. At that point this section will define the distro, the URDF with the section 07 dimensions, the <code>/cmd_vel</code> bridge to protocol v1, TF frames and a Gazebo world for slope testing.</p>' };

  S['20'] = `
<h3>Operator checklist (before every run)</h3>
<ol class="steps">
<li>Battery charged with the LiFePO4 charger; telemetry <code>vbat</code> ≥ 13.0 V at rest.</li>
<li>Walk-around: wheels tight (torque-stripe marks aligned), no loose wires, glands closed, enclosure lid screwed down.</li>
<li>Press the e-stop: telemetry shows <code>"estop":1</code>. Release it: <code>"estop":0</code>. <strong>Do not run if this fails.</strong></li>
<li>Probe tip clean and straight; the probe retracts fully to ≥ 30 mm clearance.</li>
<li>Area clear of people, animals, roads and water. The operator stands within reach of the e-stop.</li>
<li>The logger is running and writing a new CSV file.</li>
</ol>
<h3>Maintenance schedule</h3>
<div class="table-wrap"><table>
<tr><th>Interval</th><th>Task</th></tr>
<tr><td>Every run</td><td>Operator checklist above; wipe soil off the probe and sensors</td></tr>
<tr><td>Every 10 h</td><td>Check torque-stripe marks on motor, wheel and actuator fasteners. Inspect wire insulation where it flexes. Check that the fuses are seated.</td></tr>
<tr><td>Monthly</td><td>Check the battery voltage reading against a multimeter (section 19). Re-run the e-stop timing test (R8). Check the enclosure seal for moisture inside.</td></tr>
<tr><td>Each season / new field</td><td>New moisture calibration for that soil (section 19). Check gearbox backlash and wheel bearings.</td></tr>
</table></div>
<h3>Troubleshooting (firmware fault codes)</h3>
<div class="table-wrap"><table>
<tr><th>Symptom / <code>fault</code></th><th>Likely cause</th><th>Action</th></tr>
<tr><td><code>estop_active</code> when arming</td><td>E-stop pressed, or the sense wire on D31 is broken</td><td>Release the e-stop; if it persists, check continuity of the 2nd NC contact to GND</td></tr>
<tr><td><code>estop</code> while driving with nobody pressing it</td><td>Loose sense wire or connector vibrating open</td><td>Stop using the rover until the connection is fixed. Never bypass the input.</td></tr>
<tr><td><code>busy_drive</code> / <code>busy_probe</code></td><td>Probe and drive commanded at the same time (interlock: together they could exceed the 10 A fuse)</td><td>Stop the rover with <code>D 0 0</code> before probing; retract or stop the probe before driving</td></tr>
<tr><td><code>low_battery</code></td><td>Battery below 11.6 V, or voltage sag under motor load</td><td>Recharge. If it appears soon after charging, test the battery capacity.</td></tr>
<tr><td><code>act_timeout</code></td><td>Hard soil, jammed probe, or the actuator limit switch not reached</td><td>Choose another spot. Check the probe for bending and the actuator for binding.</td></tr>
<tr><td>Motors stop every few seconds, no fault code</td><td>Heartbeat timeout: the Pi side is not sending <code>H</code> often enough</td><td>Check the CPU load on the Pi, the USB cable and the operator tool's heartbeat rate</td></tr>
<tr><td><code>soil_c</code> is null</td><td>DS18B20 disconnected or missing pull-up</td><td>Check J5 wiring and the 4.7 kΩ resistor; logging continues without it</td></tr>
<tr><td>Rover pulls to one side</td><td>One motor pair wired reversed, or a wheel loose</td><td>Repeat the section 19 motor direction test</td></tr>
<tr><td>10 A fuse blows, or the battery BMS cuts out</td><td>Stall, or a short on the motor bus</td><td>Find the cause before replacing it. Never fit a larger fuse.</td></tr>
</table></div>
<h3>Spares to keep</h3>
<p>10 A and 3 A fuses (several of each), one moisture sensor (already in the BOM), cable ties, heat-shrink, one spare wheel set screw, and a spare microSD card with a working image.</p>
<h3>Cleaning</h3>
<p>Brush dry soil off; wipe with a damp cloth. <strong>Do not hose the rover</strong>: the enclosure is IP65, but glands and connectors outside it are not. Dry the probe before storage so its calibration is not affected by corrosion.</p>
<h3>Storage</h3>
<ul class="tight">
<li>Indoors, dry, out of direct sun. Disconnect the battery at the XT60 connector.</li>
<li>For long storage, follow the battery maker's instructions. General LiFePO4 practice is a partial charge and a top-up every few months. Never store it fully flat.</li>
<li>Back up the CSV data and the calibration records (section 19) before storing the SD card.</li>
</ul>`;

  /* Register */
  var sections = {};
  Object.keys(S).forEach(function (k) {
    var v = S[k];
    if (v && typeof v === 'object') sections[k] = v;
    else sections[k] = { status: 'draft', html: v };
  });
  AR.tutorials = AR.tutorials || {};
  AR.tutorials['soil-analysis-rover'] = { revision: '0.2.0', updated: '2026-12-14', sections: sections };
})();
