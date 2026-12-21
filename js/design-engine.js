/* AgroRobot Academy — design engine (pure calculations, no DOM).
   Version 1.1.0. Every function returns its inputs, intermediate values and pass/fail checks so pages can show the working.
   Motor data: Pololu 37D and goBILDA 5203 product pages (js/data-parts.js). Each motor carries its own constants. Rules used:
     - continuous wheel torque ≤ 25 % of stall torque (Pololu's general recommendation for brushed DC motors: ≤ 25 % of stall current)
     - where the maker publishes gearbox limits (Pololu 37D: 10 kg·cm continuous, 25 kg·cm peak) torque must also stay under them
     - current I ≈ I0 + (Istall − I0) · τ / τstall (linear DC motor model; I0 and Istall at 12 V from the motor's page) */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = 9.81, KGCM = 0.0980665;

  function num(v, name, min, max) {
    var n = typeof v === 'number' ? v : parseFloat(v);
    if (!isFinite(n)) throw new Error(name + ' must be a number');
    if (n < min || n > max) throw new Error(name + ' must be between ' + min + ' and ' + max);
    return n;
  }

  /** Skid-steer drive check for a 4-wheel rover (one motor per wheel). */
  function driveCheck(input) {
    var m = num(input.massKg, 'Mass (kg)', 0.5, 300);
    var slope = num(input.slopeDeg, 'Slope (°)', 0, 30);
    var crr = num(input.crr, 'Rolling resistance coefficient', 0.01, 0.5);
    var mu = num(input.muT, 'Lateral friction coefficient', 0.1, 1.2);
    var r = num(input.wheelR, 'Wheel radius (m)', 0.02, 0.5);
    var T = num(input.track, 'Track (m)', 0.1, 2);
    var L = num(input.base, 'Wheelbase (m)', 0.1, 2);
    var v = num(input.speed, 'Target speed (m/s)', 0.05, 3);
    var other = num(input.otherA == null ? 0.8 : input.otherA, 'Other loads (A)', 0, 50);
    var bms = num(input.bmsA == null ? 12 : input.bmsA, 'Battery continuous limit (A)', 1, 200);
    var fuse = num(input.fuseA == null ? 10 : input.fuseA, 'Main fuse (A)', 1, 200);
    var drawbar = num(input.drawbarN == null ? 0 : input.drawbarN, 'Tool drawbar force (N)', 0, 2000);
    var motor = AR.parts[input.motor];
    if (!motor || motor.cat !== 'motor') throw new Error('Unknown motor: ' + input.motor);

    var th = slope * Math.PI / 180, W = m * G;
    var Froll = crr * W * Math.cos(th), Fslope = W * Math.sin(th);
    var tauStraight = (Froll + Fslope + drawbar) * r / 4;
    var Mr = mu * W * L / 4;                                   // turning resistance moment
    var Fouter = (Froll + drawbar) / 2 + Mr / T;               // outer side thrust, flat (tool engaged)
    var tauTurn = Fouter / 2 * r;
    var FouterSlope = (Froll + Fslope + drawbar) / 2 + Mr / T; // turning while climbing
    var tauPeak = FouterSlope / 2 * r;
    var tauCont = Math.max(tauStraight, tauTurn);

    var tauStall = motor.stallKgcm * KGCM;
    var gc = motor.gearContKgcm != null ? motor.gearContKgcm * KGCM : Infinity;
    var gp = motor.gearPeakKgcm != null ? motor.gearPeakKgcm * KGCM : Infinity;
    var contLimit = Math.min(0.25 * tauStall, gc);
    var peakLimit = Math.min(tauStall, gp);
    var I0 = motor.i0, IST = motor.iStall;
    function amps(tau) { return I0 + (IST - I0) * Math.min(tau, tauStall) / tauStall; }
    var iCont = amps(tauCont), iPeak = amps(tauPeak);
    var rpmNeed = v / (2 * Math.PI * r) * 60;
    var rpmLoaded = motor.rpm * (1 - tauCont / tauStall);
    var vMax = rpmLoaded * 2 * Math.PI * r / 60;
    var battPeak = 4 * iPeak + other;

    var checks = [
      { id: 'cont', label: 'Continuous torque ≤ 25 % of stall' + (isFinite(gc) ? ' and ≤ gearbox limit' : ''), value: tauCont, limit: contLimit, unit: 'N·m', ok: tauCont <= contLimit },
      { id: 'peak', label: 'Peak torque (turning on the slope) ≤ stall' + (isFinite(gp) ? ' and ≤ gearbox peak limit' : ''), value: tauPeak, limit: peakLimit, unit: 'N·m', ok: tauPeak <= peakLimit },
      { id: 'speed', label: 'Loaded top speed ≥ target speed', value: vMax, limit: v, unit: 'm/s', ok: vMax >= v, ge: true },
      { id: 'fuse', label: 'Worst-case battery current (4 motors at peak + other loads) < main fuse', value: battPeak, limit: fuse, unit: 'A', ok: battPeak < fuse },
      { id: 'bms', label: 'Main fuse ≤ battery BMS continuous rating', value: fuse, limit: bms, unit: 'A', ok: fuse <= bms }
    ];
    return {
      version: '1.1.0', motor: motor, drawbar: drawbar, W: W, Froll: Froll, Fslope: Fslope, tauStraight: tauStraight, Mr: Mr, Fouter: Fouter,
      tauTurn: tauTurn, FouterSlope: FouterSlope, tauPeak: tauPeak, tauCont: tauCont, tauStall: tauStall,
      contLimit: contLimit, peakLimit: peakLimit, iCont: iCont, iPeak: iPeak, rpmNeed: rpmNeed, rpmLoaded: rpmLoaded,
      vMax: vMax, pwmPct: Math.min(100, rpmNeed / motor.rpm * 100), battPeak: battPeak, checks: checks,
      pass: checks.every(function (c) { return c.ok; })
    };
  }

  var FAMILIES = {
    '37D': ['m37_19', 'm37_30', 'm37_50', 'm37_70', 'm37_100', 'm37_131'],
    '37De': ['m37e_50', 'm37e_70', 'm37e_100', 'm37e_131'],
    '5203': ['gb_51', 'gb_71', 'gb_100', 'gb_139', 'gb_188']
  };
  /** Picks the lowest-ratio motor of a family that passes every torque/speed check.
      family: '37D' (default), '37De' (37D with encoder; withEncoder === true also selects it) or '5203' (goBILDA). */
  function pickMotor(input, withEncoder) {
    var fam = typeof withEncoder === 'string' ? withEncoder : (withEncoder ? '37De' : '37D');
    var keys = FAMILIES[fam];
    if (!keys) throw new Error('Unknown motor family: ' + fam);
    for (var i = 0; i < keys.length; i++) {
      var res = driveCheck(Object.assign({}, input, { motor: keys[i] }));
      var mech = res.checks.filter(function (c) { return c.id === 'cont' || c.id === 'peak' || c.id === 'speed'; });
      if (mech.every(function (c) { return c.ok; })) return { key: keys[i], result: res };
    }
    return null;
  }

  /** Bending stress in a rectangular bar used as a cantilever. */
  function cantilever(F, lenMm, bMm, hMm, yieldMPa) {
    var M = F * lenMm, Z = bMm * hMm * hMm / 6, s = M / Z;
    return { M: M, Z: Z, stress: s, sf: yieldMPa / s, ok: s < yieldMPa / 2 };
  }

  /** Format to n significant figures (display only). */
  function sig(x, n) {
    if (!isFinite(x)) return '—';
    if (x === 0) return '0';
    var p = Math.pow(10, (n || 3) - 1 - Math.floor(Math.log10(Math.abs(x))));
    return String(Math.round(x * p) / p);
  }

  AR.design = { version: '1.1.0', FAMILIES: FAMILIES, driveCheck: driveCheck, pickMotor: pickMotor, cantilever: cantilever, sig: sig, KGCM: KGCM };
})();
