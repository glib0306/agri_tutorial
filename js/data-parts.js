/* AgroRobot Academy — component library used by the design engine.
   QUOTES: read from the supplier's own product page / store feed on PRICE_DATE (USD, single unit, excl. tax and shipping).
     Adafruit: adafruit.com/api/products · Pololu: product-page structured data · Arduino: store-usa.arduino.cc · Bioenno: bioennopower.com
   SPECS: from the same pages (Pololu 37D motor figures and gearbox limits, Bioenno BMS ratings, Pololu driver ratings).
   ESTIMATES: generic parts with no machine-readable supplier price. Marked basis:'estimate', never dated.
   Stock: "out" means the supplier listed it as out of stock on PRICE_DATE. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var D = '2026-12-14';
  AR.PRICE_DATE = D;

  function ada(id, price, name, extra) { return P(name, 'Adafruit ' + id, 'Adafruit', 'https://www.adafruit.com/product/' + id, price, extra); }
  function pol(id, price, name, extra) { return P(name, 'Pololu ' + id, 'Pololu', 'https://www.pololu.com/product/' + id, price, extra); }
  function P(name, pn, supplier, url, price, extra) {
    var p = { name: name, pn: pn, supplier: supplier, url: url, price: price, basis: 'quote', priceDate: D };
    for (var k in extra || {}) p[k] = extra[k];
    return p;
  }
  function E(name, price, extra) {
    var p = { name: name, pn: '', supplier: '', url: '', price: price, basis: 'estimate', priceDate: null };
    for (var k in extra || {}) p[k] = extra[k];
    return p;
  }

  /* Electrical fields: v = supply voltage, i = typical current (A) at that voltage, iPk = peak current.
     io = list of signals the part needs on the controller: pwm, dig (digital out), in (digital in), irq (interrupt in),
     ana (analog in), i2c, uart, ow (1-Wire), usb. Parts on the Pi side use bus:'pi'. */
  AR.parts = {
    /* Controllers */
    mega: P('Arduino Mega 2560 Rev3', 'A000067', 'Arduino Store (USA)', 'https://store-usa.arduino.cc/products/arduino-mega-2560-rev3', '49.90', { cat: 'controller', v: 5, i: 0.08, mass: 0.037 }),
    uno: P('Arduino Uno Rev3', 'A000066', 'Arduino Store (USA)', 'https://store-usa.arduino.cc/products/arduino-uno-rev3', '27.60', { cat: 'controller', v: 5, i: 0.05, mass: 0.025 }),
    pi4: ada(4295, '38.50', 'Raspberry Pi 4 Model B, 1 GB', { cat: 'sbc', v: 5, i: 0.9, stock: 'out', mass: 0.046 }),
    pi4_4g: ada(4296, '120.00', 'Raspberry Pi 4 Model B, 4 GB', { cat: 'sbc', v: 5, i: 1.0, mass: 0.046 }),
    pi5: ada(5813, '200.00', 'Raspberry Pi 5, 8 GB', { cat: 'sbc', v: 5, i: 1.6, mass: 0.046, note: 'Pi 5 4 GB (#5812, $130.00) was out of stock on ' + D }),
    pi5_2g: ada(6007, '90.00', 'Raspberry Pi 5, 2 GB', { cat: 'sbc', v: 5, i: 1.4, mass: 0.046 }),
    sd: ada(6010, '13.69', 'Raspberry Pi A2 microSD card, 32 GB', { cat: 'sbc' }),

    /* Drive motors: Pololu 37D 12 V helical-pinion family. Specs from pololu.com product data:
       no-load 200 mA at 12 V, stall 5.5 A (extrapolated), gearbox limits 10 kg·cm continuous / 25 kg·cm instantaneous. */
    m37_19: pol(4741, '38.95', '19:1 Metal Gearmotor 37D 12 V', { cat: 'motor', family: '37D', i0: 0.2, iStall: 5.5, gearContKgcm: 10, gearPeakKgcm: 25, ratio: 19, rpm: 530, stallKgcm: 8.5 }),
    m37_30: pol(4742, '38.95', '30:1 Metal Gearmotor 37D 12 V', { cat: 'motor', family: '37D', i0: 0.2, iStall: 5.5, gearContKgcm: 10, gearPeakKgcm: 25, ratio: 30, rpm: 330, stallKgcm: 14 }),
    m37_50: pol(4743, '38.95', '50:1 Metal Gearmotor 37D 12 V', { cat: 'motor', family: '37D', i0: 0.2, iStall: 5.5, gearContKgcm: 10, gearPeakKgcm: 25, ratio: 50, rpm: 200, stallKgcm: 21 }),
    m37_70: pol(4744, '38.95', '70:1 Metal Gearmotor 37D 12 V', { cat: 'motor', family: '37D', i0: 0.2, iStall: 5.5, gearContKgcm: 10, gearPeakKgcm: 25, ratio: 70, rpm: 150, stallKgcm: 27 }),
    m37_100: pol(4745, '38.95', '100:1 Metal Gearmotor 37D 12 V', { cat: 'motor', family: '37D', i0: 0.2, iStall: 5.5, gearContKgcm: 10, gearPeakKgcm: 25, ratio: 100, rpm: 100, stallKgcm: 34 }),
    m37_131: pol(4746, '38.95', '131:1 Metal Gearmotor 37D 12 V', { cat: 'motor', family: '37D', i0: 0.2, iStall: 5.5, gearContKgcm: 10, gearPeakKgcm: 25, ratio: 131, rpm: 76, stallKgcm: 45 }),
    m37e_50: pol(4753, '60.95', '50:1 Metal Gearmotor 37D 12 V with 64 CPR encoder', { cat: 'motor', family: '37D', i0: 0.2, iStall: 5.5, gearContKgcm: 10, gearPeakKgcm: 25, ratio: 50, rpm: 200, stallKgcm: 21, encoderCpr: 64 }),
    m37e_70: pol(4754, '60.95', '70:1 Metal Gearmotor 37D 12 V with 64 CPR encoder', { cat: 'motor', family: '37D', i0: 0.2, iStall: 5.5, gearContKgcm: 10, gearPeakKgcm: 25, ratio: 70, rpm: 150, stallKgcm: 27, encoderCpr: 64 }),
    m37e_100: pol(4755, '60.95', '100:1 Metal Gearmotor 37D 12 V with 64 CPR encoder', { cat: 'motor', family: '37D', i0: 0.2, iStall: 5.5, gearContKgcm: 10, gearPeakKgcm: 25, ratio: 100, rpm: 100, stallKgcm: 34, encoderCpr: 64 }),
    m37e_131: pol(4756, '60.95', '131:1 Metal Gearmotor 37D 12 V with 64 CPR encoder', { cat: 'motor', family: '37D', i0: 0.2, iStall: 5.5, gearContKgcm: 10, gearPeakKgcm: 25, ratio: 131, rpm: 76, stallKgcm: 45, encoderCpr: 64 }),
    /* Heavy drive motors: goBILDA 5203 Yellow Jacket, 12 V, built-in encoder. Specs from gobilda.com product pages on PRICE_DATE:
       no-load 0.25 A, stall 9.2 A at 12 V. goBILDA publishes no separate gearbox torque limit, so only the 25 %-of-stall rule applies. */
    gb_51: P('goBILDA 5203 Yellow Jacket planetary gearmotor 50.9:1, 12 V, 8 mm REX shaft, encoder', '5203-2402-0051', 'goBILDA', 'https://www.gobilda.com/5203-series-yellow-jacket-planetary-gear-motor-50-9-1-ratio-24mm-length-8mm-rex-shaft-117-rpm-3-3-5v-encoder/', '54.99', { cat: 'motor', family: '5203', i0: 0.25, iStall: 9.2, gearContKgcm: null, gearPeakKgcm: null, encoderCpr: 28, ratio: 50.9, rpm: 117, stallKgcm: 68.4, encoderPpr: '1,425.1', mass: 0.481 }),
    gb_71: P('goBILDA 5203 Yellow Jacket planetary gearmotor 71.2:1, 12 V, 8 mm REX shaft, encoder', '5203-2402-0071', 'goBILDA', 'https://www.gobilda.com/5203-series-yellow-jacket-planetary-gear-motor-71-2-1-ratio-24mm-length-8mm-rex-shaft-84-rpm-3-3-5v-encoder/', '54.99', { cat: 'motor', family: '5203', i0: 0.25, iStall: 9.2, gearContKgcm: null, gearPeakKgcm: null, encoderCpr: 28, ratio: 71.2, rpm: 84, stallKgcm: 93.6, encoderPpr: '1,993.6', mass: 0.486 }),
    gb_100: P('goBILDA 5203 Yellow Jacket planetary gearmotor 99.5:1, 12 V, 8 mm REX shaft, encoder', '5203-2402-0100', 'goBILDA', 'https://www.gobilda.com/5203-series-yellow-jacket-planetary-gear-motor-99-5-1-ratio-24mm-length-8mm-rex-shaft-60-rpm-3-3-5v-encoder/', '54.99', { cat: 'motor', family: '5203', i0: 0.25, iStall: 9.2, gearContKgcm: null, gearPeakKgcm: null, encoderCpr: 28, ratio: 99.5, rpm: 60, stallKgcm: 133.2, encoderPpr: '2,786.2', mass: 0.486 }),
    gb_139: P('goBILDA 5203 Yellow Jacket planetary gearmotor 139:1, 12 V, 8 mm REX shaft, encoder', '5203-2402-0139', 'goBILDA', 'https://www.gobilda.com/5203-series-yellow-jacket-planetary-gear-motor-139-1-ratio-24mm-length-8mm-rex-shaft-43-rpm-3-3-5v-encoder/', '54.99', { cat: 'motor', family: '5203', i0: 0.25, iStall: 9.2, gearContKgcm: null, gearPeakKgcm: null, encoderCpr: 28, ratio: 139, rpm: 43, stallKgcm: 185, encoderPpr: '3,895.9', mass: 0.485 }),
    gb_188: P('goBILDA 5203 Yellow Jacket planetary gearmotor 188:1, 12 V, 8 mm REX shaft, encoder', '5203-2402-0188', 'goBILDA', 'https://www.gobilda.com/5203-series-yellow-jacket-planetary-gear-motor-188-1-ratio-24mm-length-8mm-rex-shaft-30-rpm-3-3-5v-encoder/', '54.99', { cat: 'motor', family: '5203', i0: 0.25, iStall: 9.2, gearContKgcm: null, gearPeakKgcm: null, encoderCpr: 28, ratio: 188, rpm: 30, stallKgcm: 250, encoderPpr: '5,281.1', mass: 0.524 }),
    bracket37: pol(1084, '11.95', 'Stamped aluminium L-bracket pair for 37D gearmotors', { cat: 'mech' }),
    hub6: pol(1999, '12.95', 'Universal aluminium mounting hub for 6 mm shaft, M3 holes (2-pack)', { cat: 'mech' }),
    wheel84: pol(3275, '7.07', 'Scooter/skate wheel 84 × 24 mm', { cat: 'mech', radius: 0.042 }),

    /* Motor drivers (ratings from pololu.com) */
    vnh5019: pol(2507, '39.95', 'Dual VNH5019 motor driver shield (5.5–24 V, 12 A continuous per channel)', { cat: 'driver', iCont: 12, channels: 2, io: ['pwm', 'dig', 'dig', 'pwm', 'dig', 'dig', 'ana', 'ana'] }),
    g2_18v18: pol(2515, '74.95', 'Dual G2 high-power motor driver 18v18 shield (6.5–30 V, 18 A continuous)', { cat: 'driver', iCont: 18, channels: 2, io: ['pwm', 'dig', 'pwm', 'dig', 'ana', 'ana'] }),
    drv8835: pol(2135, '6.95', 'DRV8835 dual motor driver carrier (0–11 V, 1.2 A per channel)', { cat: 'driver', iCont: 1.2, channels: 2, io: ['pwm', 'dig', 'pwm', 'dig'] }),
    a4988: pol(1182, '8.95', 'A4988 stepper driver carrier (8–35 V, ≈1 A/phase without heat sink)', { cat: 'driver', iCont: 1, io: ['dig', 'dig', 'dig'] }),
    drv8825: pol(2133, '15.95', 'DRV8825 stepper driver carrier (8.2–45 V, ≈1.5 A/phase without heat sink)', { cat: 'driver', iCont: 1.5, io: ['dig', 'dig', 'dig'] }),
    mdd10a: E('Cytron MDD10A dual motor driver (5–30 V, 10 A continuous per channel)', '30.00', { cat: 'driver', iCont: 10, channels: 2, io: ['pwm', 'dig', 'pwm', 'dig'], note: 'Cytron blocked automated price checks' }),
    bts7960: E('BTS7960 H-bridge module (single channel, for actuators)', '10.00', { cat: 'driver', iCont: 10, io: ['pwm', 'pwm', 'dig'] }),
    mosfet: ada(5648, '3.95', 'MOSFET driver board (pumps, valves, lamps)', { cat: 'driver', io: ['pwm'] }),

    /* Actuators */
    stepper17: ada(324, '14.00', 'Stepper motor NEMA-17, 200 steps/rev, 12 V 350 mA', { cat: 'actuator', v: 12, i: 0.7, mass: 0.35 }),
    servoStd: ada(155, '12.00', 'Standard servo TowerPro SG-5010', { cat: 'actuator', v: 5, i: 0.5, iPk: 1.2, io: ['pwm'], mass: 0.041 }),
    servoHT: ada(1142, '19.95', 'Standard-size high-torque metal-gear servo', { cat: 'actuator', v: 5, i: 0.8, iPk: 2.5, io: ['pwm'], mass: 0.055 }),
    linAct: E('12 V linear actuator, 100 mm stroke, ≥ 200 N, internal limit switches', '30.00', { cat: 'actuator', v: 12, i: 2.5, mass: 0.6 }),
    valve: ada(997, '6.95', 'Plastic water solenoid valve, 12 V, 1/2" nominal', { cat: 'actuator', v: 12, i: 0.6, mass: 0.12 }),
    pump: ada(1150, '24.95', 'Peristaltic liquid pump with silicone tubing, 12 V', { cat: 'actuator', v: 12, i: 0.4, mass: 0.2 }),
    pumpDia: E('12 V diaphragm pump, ~4 L/min, ~3 bar (sprayer)', '25.00', { cat: 'actuator', v: 12, i: 3.0, iPk: 5, mass: 0.6 }),
    lamp: E('12 V LED light bar, ~10 W (uniform lighting for imaging)', '15.00', { cat: 'actuator', v: 12, i: 0.85, mass: 0.2 }),
    tower: ada(2993, '27.50', 'Tower light, red/yellow/green with buzzer, 12 V', { cat: 'actuator', v: 12, i: 0.25, mass: 0.15 }),

    /* Sensors (Arduino side) */
    moist: E('Capacitive soil moisture sensor v1.2 (analog)', '3.00', { cat: 'sensor', v: 5, i: 0.005, io: ['ana'], calib: 'moisture' }),
    ds18b20: ada(381, '9.95', 'Waterproof 1-Wire DS18B20 temperature probe', { cat: 'sensor', v: 5, i: 0.0015, io: ['ow'], calib: 'temp' }),
    phKit: E('Analog pH probe + signal board (0–14 pH, BNC)', '30.00', { cat: 'sensor', v: 5, i: 0.01, io: ['ana'], calib: 'ph' }),
    ecKit: E('Analog EC probe + signal board (K = 1)', '35.00', { cat: 'sensor', v: 5, i: 0.01, io: ['ana'], calib: 'ec' }),
    npk: E('RS-485 soil NPK/pH/EC probe + MAX485 module (accuracy unverified)', '45.00', { cat: 'sensor', v: 12, i: 0.05, io: ['uart', 'dig'], calib: 'npk' }),
    flow: ada(828, '9.95', 'Liquid flow meter, plastic, 1/2" NPS', { cat: 'sensor', v: 5, i: 0.015, io: ['irq'], calib: 'flow' }),
    pressure: E('Pressure transducer 0–100 psi, 0.5–4.5 V output, 1/4" NPT', '15.00', { cat: 'sensor', v: 5, i: 0.01, io: ['ana'], calib: 'pressure' }),
    hx711: ada(5974, '9.95', 'HX711 24-bit ADC for load cells', { cat: 'sensor', v: 5, i: 0.0015, io: ['dig', 'in'], calib: 'load' }),
    loadcell20: ada(4543, '3.95', 'Strain-gauge load cell, 20 kg', { cat: 'sensor' }),
    sonar: ada(3942, '3.95', 'HC-SR04 ultrasonic distance sensor', { cat: 'sensor', v: 5, i: 0.015, io: ['dig', 'in'], calib: 'distance' }),
    beam: ada(2167, '2.95', 'IR break-beam sensor pair, 3 mm', { cat: 'sensor', v: 5, i: 0.02, io: ['in'] }),
    limitSw: ada(819, '1.95', 'Micro switch with roller lever', { cat: 'sensor', io: ['in'] }),
    bumpSw: ada(818, '1.50', 'Micro switch with lever (bumper)', { cat: 'sensor', io: ['in'] }),
    qtr8: pol(4248, '9.90', 'QTR-MD-08A reflectance sensor array, 8 channels, analog', { cat: 'sensor', v: 5, i: 0.1, io: ['ana', 'ana', 'ana', 'ana', 'ana', 'ana', 'ana', 'ana'], calib: 'line' }),
    nh3: E('MQ-137 ammonia gas sensor module (analog; indicative only)', '12.00', { cat: 'sensor', v: 5, i: 0.18, io: ['ana'], calib: 'gas' }),

    /* Sensors and peripherals on the Raspberry Pi (I2C / CSI / USB) */
    cam: ada(5657, '29.25', 'Raspberry Pi Camera Module 3 (12 MP)', { cat: 'camera', bus: 'pi', v: 5, i: 0.25, calib: 'camera' }),
    camNoir: ada(5659, '25.00', 'Raspberry Pi Camera Module 3 NoIR', { cat: 'camera', bus: 'pi', v: 5, i: 0.25, calib: 'camera' }),
    thermal: ada(4407, '74.95', 'MLX90640 32 × 24 IR thermal camera', { cat: 'camera', bus: 'pi', v: 3.3, i: 0.023, calib: 'thermal' }),
    irTemp: ada(1748, '15.95', 'MLX90614 contact-less IR thermometer, 5 V', { cat: 'sensor', bus: 'pi', v: 5, i: 0.002, stock: 'out', calib: 'thermal' }),
    bme280: ada(2652, '14.95', 'BME280 temperature / humidity / pressure sensor', { cat: 'sensor', bus: 'pi', v: 3.3, i: 0.001, calib: 'climate' }),
    sht31: ada(2857, '13.95', 'SHT31-D temperature and humidity sensor', { cat: 'sensor', bus: 'pi', v: 3.3, i: 0.001, calib: 'climate' }),
    scd41: ada(5190, '49.95', 'SCD-41 true CO₂, temperature and humidity sensor', { cat: 'sensor', bus: 'pi', v: 3.3, i: 0.02, calib: 'co2' }),
    tof: ada(3967, '14.95', 'VL53L1X time-of-flight distance sensor, ~30–4000 mm', { cat: 'sensor', bus: 'pi', v: 3.3, i: 0.02, calib: 'distance' }),
    ina260: ada(4226, '9.95', 'INA260 voltage / current / power sensor (15 A)', { cat: 'sensor', bus: 'pi', v: 3.3, i: 0.001, calib: 'power' }),
    gps: ada(4279, '29.95', 'Ultimate GPS GNSS with USB (99 channel, 10 Hz)', { cat: 'sensor', bus: 'pi', v: 5, i: 0.03, calib: 'gnss' }),
    rtk: E('RTK GNSS receiver board (u-blox ZED-F9P class) + multiband antenna', '275.00', { cat: 'sensor', bus: 'pi', v: 5, i: 0.15, calib: 'rtk' }),
    lora: ada(3072, '19.95', 'RFM95W LoRa radio transceiver breakout (868/915 MHz)', { cat: 'radio', bus: 'pi', v: 3.3, i: 0.12 }),

    /* Power */
    batt6: P('Bioenno Power BLF-1206A 12 V 6 Ah LiFePO4 (BMS 12 A continuous, 24 A for 2 s; 0.7 kg)', 'BLF-1206A', 'Bioenno Power', 'https://www.bioennopower.com/products/12v-6ah-lifepo4-battery-pvc', '79.99', { cat: 'power', ah: 6, iCont: 12, iPk: 24, mass: 0.7 }),
    batt20: E('12 V 20 Ah LiFePO4 battery with BMS ≥ 20 A continuous', '120.00', { cat: 'power', ah: 20, iCont: 20, iPk: 40, mass: 2.6 }),
    batt40: E('12 V 30 Ah LiFePO4 battery with BMS ≥ 40 A continuous', '170.00', { cat: 'power', ah: 30, iCont: 40, iPk: 80, mass: 3.6 }),
    charger: P('Bioenno Power BPC-1502C 14.6 V 2 A LiFePO4 charger', 'BPC-1502C', 'Bioenno Power', 'https://www.bioennopower.com/products/14-6vdc-2a-lifepo4-ac-to-dc-charger', '21.99', { cat: 'power' }),
    reg5v5a: pol(2851, '32.95', '5 V 5 A step-down regulator D24V50F5', { cat: 'power', iOut: 5 }),
    reg5v25: pol(2858, '26.95', '5 V 2.5 A step-down regulator D24V22F5', { cat: 'power', iOut: 2.5 }),
    solar: E('50 W 12 V solar panel', '70.00', { cat: 'power', mass: 3.5 }),
    mppt: E('LiFePO4-compatible 10 A MPPT solar charge controller', '45.00', { cat: 'power' }),
    estop: E('Emergency stop mushroom switch, latching, 2 × NC contact blocks', '12.00', { cat: 'safety', io: ['in'] }),
    relay: E('Automotive relay 12 V 40 A SPST + socket + flyback diode (motor power cut)', '8.00', { cat: 'safety', i: 0.15 }),
    mainSw: E('Main power rocker switch, DC rated 20 A', '5.00', { cat: 'safety' }),
    mainSw50: E('Battery isolator switch, DC rated ≥ 50 A continuous', '15.00', { cat: 'safety' }),
    wireHeavy: E('Heavy leads: 12 AWG and 10 AWG silicone wire (2 m each) + XT90 connectors', '20.00', { cat: 'wiring' }),
    fuses: E('Inline ATO fuse holders + main and logic fuses', '4.00', { cat: 'safety' }),
    wiring: E('Wiring kit: 16 AWG and 22 AWG wire, XT60, ferrules, heat-shrink', '25.00', { cat: 'wiring' }),
    enclosure: E('IP65 enclosure ~200 × 150 × 100 mm', '15.00', { cat: 'mech', mass: 0.5 }),
    gland: ada(762, '1.95', 'Cable gland PG-7', { cat: 'mech' }),

    /* Structure (estimates: depend on local material prices) */
    plate: E('Aluminium base plate 3 mm, cut and drilled', '35.00', { cat: 'mech' }),
    frameL: E('Aluminium extrusion frame 2020/2040 + brackets (larger platform)', '90.00', { cat: 'mech' }),
    wheelOut: E('Pneumatic or solid outdoor wheel ~200 mm with hub adapter for the motor shaft', '18.00', { cat: 'mech', radius: 0.1 }),
    rail: E('Linear rail / aluminium extrusion 2 m + carriage', '60.00', { cat: 'mech' }),
    belt: E('GT2 belt 3 m + 20T pulley + idler', '15.00', { cat: 'mech' }),
    tank: E('Food-grade tank 5–10 L with outlet fitting', '20.00', { cat: 'mech' }),
    nozzles: E('Flat-fan nozzle bodies + 11002 tips (set of 4)', '30.00', { cat: 'mech' }),
    gbHub: E('8 mm REX bore hub + face-mount motor bracket for 5203 motor (pair)', '20.00', { cat: 'mech' }),
    psu12: E('12 V 10 A enclosed mains power supply, CE/UL listed, with IEC inlet and fuse', '35.00', { cat: 'power', iCont: 10 }),
    usb485: E('USB to RS-485 adapter (FTDI or CH340 chip)', '12.00', { cat: 'interface' }),
    startBtn: E('Panel push button, momentary NO, IP65, 22 mm', '4.00', { cat: 'safety', io: ['in'] }),
    /* Working tools (estimates: fabricated or generic parts) */
    hopper: E('Hopper 10–15 L, food-grade plastic, with outlet for the metering auger', '25.00', { cat: 'mech' }),
    scraper: E('Alley scraper blade ~600 mm, rubber edge, with mounting arms', '40.00', { cat: 'mech' }),
    binFrame: E('Bin carrier platform (aluminium) for a 20 kg picking bin', '45.00', { cat: 'mech' }),
    convBelt: E('Conveyor belt 150 mm × 2 m (PVC) + two 50 mm rollers with bearings', '60.00', { cat: 'mech' }),
    augerBit: E('Soil auger bit 25–30 mm × 300 mm with shaft coupler', '35.00', { cat: 'mech' }),
    tines: E('Rotary tine set (spring steel) with shaft coupler', '30.00', { cat: 'mech' }),
    blade: E('Cutting blade with guard housing and shaft coupler', '20.00', { cat: 'mech' }),
    seedPlate: E('Seed metering plate (20 cells) + seed hopper, PETG print', '10.00', { cat: 'mech' }),
    gripper: E('Gripper / cutter end-effector for a standard servo (kit or printed)', '25.00', { cat: 'mech' }),
    printed: E('3D-printed brackets and covers (PETG filament)', '15.00', { cat: 'mech' })
  };

  AR.partKeys = Object.keys(AR.parts);
})();
