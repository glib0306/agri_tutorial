/* AgroRobot Academy — illustrated explainers: original SVG diagrams (drawn for this site, CC BY 4.0) for the ideas
   beginners find hardest in the robot tutorials. Values match the generated designs (e.g. the 30 kΩ / 10 kΩ battery
   divider, the 0.5 s link-loss stop, rising-edge encoder counting). Diagrams are schematic, not to scale.
   Exposes AR.explainers (list), AR.explainerById, AR.explainerHtml(ex, open), AR.explainersFor(sectionKey, ctx),
   AR.explainerForTerm(termId) and AR.initExplainers(root). */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  function esc(s) { return AR.esc ? AR.esc(s) : String(s); }

  function defs(id) {
    return '<defs><marker id="a-' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker>' +
      '<marker id="g-' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path class="accf" d="M0,0L10,5L0,10z"/></marker>' +
      '<marker id="r-' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path class="warnf" d="M0,0L10,5L0,10z"/></marker></defs>';
  }
  function svg(id, vb, title, body) {
    return '<svg class="ex-svg" viewBox="' + vb + '" role="img" aria-labelledby="t-' + id + '" xmlns="http://www.w3.org/2000/svg"><title id="t-' + id + '">' + esc(title) + '</title>' + defs(id) + body + '</svg>';
  }
  function zig(x, y0, y1) {          // resistor zig-zag, vertical
    var d = 'M' + x + ',' + y0 + ' L' + x + ',' + (y0 + 8), n = 6, h = (y1 - y0 - 16) / n;
    for (var i = 0; i < n; i++) d += ' L' + (x + (i % 2 ? -10 : 10)) + ',' + (y0 + 8 + h * (i + 0.5));
    return d + ' L' + x + ',' + (y1 - 8) + ' L' + x + ',' + y1;
  }
  function square(x0, x1, period, offset, yHi, yLo) {   // square wave, high for the first half of each period after offset
    var d = '', x = x0, high = false, first = true;
    var edges = [];
    for (var e = x0 + (((offset % period) + period) % period) - period; e <= x1 + period; e += period / 2) edges.push(e);
    function level(px) { var ph = (((px - x0 - offset) % period) + period) % period; return ph < period / 2; }
    high = level(x0 + 0.01);
    d = 'M' + x0 + ',' + (high ? yHi : yLo);
    edges.forEach(function (ex) {
      if (ex <= x0 || ex >= x1) return;
      d += ' L' + ex + ',' + (high ? yHi : yLo);
      high = !high;
      d += ' L' + ex + ',' + (high ? yHi : yLo);
    });
    return d + ' L' + x1 + ',' + (high ? yHi : yLo);
  }
  function pwmPath(duty) {
    var x0 = 60, period = 135, d = 'M' + x0 + ',160', hi = 40, lo = 160;
    for (var i = 0; i < 4; i++) {
      var s = x0 + i * period, w = period * duty / 100;
      if (duty <= 0) { d += ' L' + (s + period) + ',' + lo; continue; }
      if (duty >= 100) { d += ' L' + s + ',' + hi + ' L' + (s + period) + ',' + hi; continue; }
      d += ' L' + s + ',' + lo + ' L' + s + ',' + hi + ' L' + (s + w) + ',' + hi + ' L' + (s + w) + ',' + lo + ' L' + (s + period) + ',' + lo;
    }
    return d;
  }

  var X = [];

  /* 1 ---------------------------------------------------------------- H-bridge */
  X.push({ id: 'hbridge', title: 'How an H-bridge reverses a motor', terms: ['r-driver'], sections: ['09', '11', '13', '14'],
    when: function (c) { return !c || c.mods.some(function (m) { return ['drive', 'actuator', 'tool', 'pump'].indexOf(m.type) !== -1; }); },
    lead: 'Four switches around the motor form an “H”. Closing opposite corners sends current through the motor one way or the other.',
    modes: [['off', 'All off'], ['fwd', 'Forward'], ['rev', 'Reverse'], ['brake', 'Brake'], ['short', 'Shoot-through (fault)']],
    captions: { off: 'All switches open: no current. The motor coasts to a stop.', fwd: 'S1 and S4 closed: current flows left to right through the motor, which turns forward.',
      rev: 'S2 and S3 closed: current flows right to left, and the motor turns the other way.', brake: 'S3 and S4 closed: both motor terminals are joined through ground. The motor’s own generated voltage drives a current that brakes it quickly.',
      short: 'S1 and S3 closed together: a direct short from +12 V to ground. The driver burns or the fuse blows. Driver chips add “dead time” so this cannot happen.' },
    svg: svg('hbridge', '0 0 640 300', 'H-bridge with four switches S1 to S4 around a DC motor',
      '<text x="58" y="45">+12 V</text><line class="ln" x1="110" y1="40" x2="530" y2="40"/><text x="58" y="265">GND</text><line class="ln" x1="110" y1="260" x2="530" y2="260"/>' +
      '<polyline class="flow" data-show="fwd" points="160,40 160,150 480,150 480,260" marker-end="url(#g-hbridge)"/>' +
      '<polyline class="flow" data-show="rev" points="480,40 480,150 160,150 160,260" marker-end="url(#g-hbridge)"/>' +
      '<polygon class="flow" data-show="brake" points="160,150 480,150 480,260 160,260"/>' +
      '<polyline class="flow bad" data-show="short" points="160,40 160,260" marker-end="url(#r-hbridge)"/>' +
      [160, 480].map(function (x, i) {
        var top = i ? 'S2' : 'S1', bot = i ? 'S4' : 'S3', onT = i ? 'rev' : 'fwd short', onB = i ? 'fwd brake' : 'rev short brake';
        return '<line class="ln" x1="' + x + '" y1="40" x2="' + x + '" y2="70"/><rect class="sw" data-on="' + onT + '" x="' + (x - 20) + '" y="70" width="40" height="40" rx="6"/><text x="' + x + '" y="95" text-anchor="middle">' + top + '</text>' +
          '<line class="ln" x1="' + x + '" y1="110" x2="' + x + '" y2="190"/><rect class="sw" data-on="' + onB + '" x="' + (x - 20) + '" y="190" width="40" height="40" rx="6"/><text x="' + x + '" y="215" text-anchor="middle">' + bot + '</text>' +
          '<line class="ln" x1="' + x + '" y1="230" x2="' + x + '" y2="260"/><circle class="dot" cx="' + x + '" cy="150" r="4"/>';
      }).join('') +
      '<line class="ln" x1="160" y1="150" x2="290" y2="150"/><circle class="ln" cx="320" cy="150" r="30"/><text x="320" y="156" text-anchor="middle" font-weight="700">M</text><line class="ln" x1="350" y1="150" x2="480" y2="150"/>' +
      '<text x="320" y="200" text-anchor="middle" class="small-t">motor</text>'),
    points: ['Speed control: the driver switches the active pair on and off thousands of times a second (PWM). The motor sees the average voltage.',
      'The drivers in these designs (Cytron MDD10A, Pololu G2, BTS7960) take PWM and direction signals and choose the switch pairs themselves.',
      'Every switch-off of a motor produces a voltage spike. Diodes or the transistors’ body diodes give that current a safe path.'],
    mistake: 'Driving a motor straight from an Arduino pin. A pin gives about 20 mA; a gearmotor needs amps. Always use a driver.' });

  /* 2 ---------------------------------------------------------------- skid steering */
  X.push({ id: 'skidsteer', title: 'Why skid-steer turning needs so much torque', terms: ['r-skid-steer'], sections: ['05', '07'],
    when: function (c) { return !c || c.spec.base === 'rover'; },
    lead: 'A skid-steer robot has no steering wheels. It turns by driving its two sides at different speeds, so the wheels must slide sideways over the ground.',
    svg: svg('skidsteer', '0 0 640 330', 'Top view of a four-wheel skid-steer robot turning on the spot',
      '<rect class="body" x="230" y="95" width="180" height="130" rx="10"/><text x="320" y="205" text-anchor="middle" class="small-t">top view</text>' +
      [[250, 80], [390, 80], [250, 240], [390, 240]].map(function (w) { return '<rect class="wheel" x="' + (w[0] - 25) + '" y="' + (w[1] - 10) + '" width="50" height="20" rx="4"/>'; }).join('') +
      '<line class="acc" x1="400" y1="62" x2="340" y2="62" marker-end="url(#g-skidsteer)"/><line class="acc" x1="260" y1="62" x2="200" y2="62" marker-end="url(#g-skidsteer)"/><text x="300" y="48" text-anchor="middle">left side drives backward</text>' +
      '<line class="acc" x1="240" y1="262" x2="300" y2="262" marker-end="url(#g-skidsteer)"/><line class="acc" x1="380" y1="262" x2="440" y2="262" marker-end="url(#g-skidsteer)"/><text x="340" y="285" text-anchor="middle">right side drives forward</text>' +
      '<line class="warn dash" x1="440" y1="85" x2="440" y2="50" marker-end="url(#r-skidsteer)"/><line class="warn dash" x1="440" y1="245" x2="440" y2="210" marker-end="url(#r-skidsteer)"/>' +
      '<line class="warn dash" x1="200" y1="75" x2="200" y2="110" marker-end="url(#r-skidsteer)"/><line class="warn dash" x1="200" y1="235" x2="200" y2="270" marker-end="url(#r-skidsteer)"/>' +
      '<text x="455" y="150" class="warnt">front wheels</text><text x="455" y="168" class="warnt">slide sideways</text><text x="60" y="150" class="warnt">rear wheels slide</text><text x="60" y="168" class="warnt">the other way</text>' +
      '<path class="ln" d="M360,160 A40,40 0 0 0 320,120" marker-end="url(#a-skidsteer)"/><circle class="dot" cx="320" cy="160" r="3"/>' +
      '<line class="ln thin" x1="250" y1="310" x2="390" y2="310" marker-start="url(#a-skidsteer)" marker-end="url(#a-skidsteer)"/><text x="320" y="325" text-anchor="middle" class="small-t">L = wheelbase</text>' +
      '<line class="ln thin" x1="560" y1="80" x2="560" y2="240" marker-start="url(#a-skidsteer)" marker-end="url(#a-skidsteer)"/><text x="570" y="165" class="small-t">B = track</text>' +
      '<text x="560" y="300" class="small-t" text-anchor="end">front →</text>'),
    points: ['Turning on the spot, each wheel is dragged sideways. Friction against that sliding makes a resisting moment M<sub>r</sub> ≈ μ<sub>t</sub>·W·L ÷ 4 (W = weight, L = wheelbase, μ<sub>t</sub> = sideways friction).',
      'That is why the drive check in section 07 sizes the motors for turning, not for driving straight.',
      'A longer wheelbase (L) or a heavier robot (W) makes turning harder; a wider track (B) gives the wheels more leverage, so each needs less force.'],
    mistake: 'Sizing the motors only for straight-line driving. The robot drives well, then stalls the first time it turns on grass.' });

  /* 3 ---------------------------------------------------------------- forces on a slope */
  X.push({ id: 'slope', title: 'Forces on a robot climbing a slope', terms: ['r-rolling-resistance', 'g-force'], sections: ['05', '07'],
    when: function (c) { return !c || c.spec.base === 'rover'; },
    lead: 'Gravity pulls straight down. On a slope, part of it pulls the robot back downhill, and the ground resists the rolling wheels too. The motors must beat both.',
    svg: svg('slope', '0 0 640 320', 'Force diagram of a robot on a slope',
      '<polygon class="ground" points="60,280 580,280 580,130"/>' +
      '<path class="ln thin" d="M110,280 A50,50 0 0 0 108,266.1"/><text x="118" y="274">θ</text>' +
      '<g transform="translate(330,202.1) rotate(-16.09)">' +
      '<rect class="body" x="-50" y="-50" width="100" height="44" rx="6"/><circle class="wheel" cx="-30" cy="-6" r="6"/><circle class="wheel" cx="30" cy="-6" r="6"/>' +
      '<line class="acc" x1="0" y1="-28" x2="110" y2="-28" marker-end="url(#g-slope)"/><text x="112" y="-34" class="acct">F drive</text>' +
      '<line class="warn dash" x1="0" y1="-28" x2="-95" y2="-28" marker-end="url(#r-slope)"/><text x="-190" y="-34" class="warnt">W sin θ</text>' +
      '<line class="warn" x1="25" y1="4" x2="-35" y2="4" marker-end="url(#r-slope)"/><text x="-95" y="18" class="warnt">F rr</text>' +
      '<line class="ln dash thin" x1="0" y1="-28" x2="0" y2="45" marker-end="url(#a-slope)"/><text x="6" y="44" class="small-t">W cos θ</text>' +
      '</g>' +
      '<line class="ln" x1="322.2" y1="175.2" x2="322.2" y2="300" marker-end="url(#a-slope)"/><text x="330" y="312">W = m·g</text>' +
      '<text x="600" y="40" text-anchor="end" class="small-t">angle exaggerated for clarity</text>'),
    points: ['Split the weight W into two parts: W·sin θ along the slope (pulls the robot back) and W·cos θ into the slope (presses the wheels down).',
      'Rolling resistance F<sub>rr</sub> = C<sub>rr</sub>·W·cos θ. C<sub>rr</sub> is small on concrete (about 0.01–0.02) and large on soft soil or grass (0.1 or more).',
      'Drive force needed: F = W·sin θ + F<sub>rr</sub>. Torque per wheel = F × wheel radius ÷ number of driven wheels.'],
    mistake: 'Using the C<sub>rr</sub> for a hard floor on a field robot. Soft ground can need ten times more force.' });

  /* 4 ---------------------------------------------------------------- fuse placement */
  X.push({ id: 'fuse', title: 'Why the fuse goes right at the battery', terms: ['g-fuse', 'r-wire-gauge'], sections: ['09', '11', '21'],
    lead: 'A fuse protects only the wire after it. Anything between the battery and the fuse has no protection at all.',
    svg: svg('fuse', '0 0 640 270', 'Correct and incorrect fuse placement',
      [[70, 'Right: fuse at the battery terminal', 120, false], [200, 'Wrong: fuse far from the battery', 420, true]].map(function (r) {
        var y = r[0], fx = r[2], bad = r[3];
        return '<text x="40" y="' + (y - 38) + '" font-weight="700" class="' + (bad ? 'warnt' : 'acct') + '">' + r[1] + '</text>' +
          '<rect class="body" x="40" y="' + (y - 20) + '" width="50" height="40" rx="4"/><text x="65" y="' + (y + 5) + '" text-anchor="middle" class="small-t">battery</text>' +
          '<line class="ln" x1="90" y1="' + y + '" x2="' + fx + '" y2="' + y + '"/>' +
          '<rect class="fuse" x="' + fx + '" y="' + (y - 9) + '" width="44" height="18" rx="3"/><line class="ln thin" x1="' + fx + '" y1="' + y + '" x2="' + (fx + 44) + '" y2="' + y + '"/><text x="' + (fx + 22) + '" y="' + (y - 14) + '" text-anchor="middle" class="small-t">fuse</text>' +
          '<line class="ln" x1="' + (fx + 44) + '" y1="' + y + '" x2="540" y2="' + y + '"/><rect class="body" x="540" y="' + (y - 20) + '" width="70" height="40" rx="4"/><text x="575" y="' + (y + 5) + '" text-anchor="middle" class="small-t">loads</text>' +
          (bad ? '<line class="zone bad" x1="94" y1="' + y + '" x2="' + (fx - 4) + '" y2="' + y + '"/><text x="250" y="' + (y + 32) + '" text-anchor="middle" class="warnt">⚡ a short here has no fuse: the wire overheats</text>'
            : '<line class="zone" x1="' + (fx + 48) + '" y1="' + y + '" x2="536" y2="' + y + '"/><text x="340" y="' + (y + 32) + '" text-anchor="middle" class="acct">all of this wire is protected</text>');
      }).join('')),
    points: ['The fuse rating is chosen above the robot’s worst-case current (so it does not blow in normal use) and below what the wire can carry safely.',
      'Thicker wire (smaller AWG number) carries more current. If the wire is thinner than the fuse needs, the wire becomes the fuse.',
      'Keep the battery-to-fuse lead as short as possible: ideally the fuse holder sits on the battery terminal.'],
    mistake: 'Replacing a blown fuse with a bigger one. Find the fault first; a bigger fuse just moves the failure to the wiring.' });

  /* 5 ---------------------------------------------------------------- encoder */
  X.push({ id: 'encoder', title: 'How a quadrature encoder counts and finds direction', terms: ['r-encoder', 'g-interrupt', 'r-odometry'], sections: ['05', '14', '19'],
    when: function (c) { return !c || c.mods.some(function (m) { return m.type === 'encoders'; }) || /5203/.test(c.motor && c.motor.family || ''); },
    lead: 'Two sensors, A and B, watch a slotted disc on the motor shaft. Their pulses are a quarter-cycle apart, so the order in which they change tells the direction.',
    svg: svg('encoder', '0 0 640 290', 'Encoder disc and the two output signals A and B',
      '<g transform="translate(120,150)"><circle class="ln" r="80"/><circle class="ln thin" r="20"/>' +
      (function () { var s = ''; for (var i = 0; i < 12; i++) s += '<rect class="slot" x="-6" y="-76" width="12" height="22" transform="rotate(' + (i * 30) + ')"/>'; return s; })() +
      '</g><rect class="body" x="104" y="30" width="20" height="26" rx="3"/><text x="114" y="24" text-anchor="middle">A</text><rect class="body" x="134" y="34" width="20" height="26" rx="3"/><text x="150" y="28" text-anchor="middle">B</text>' +
      '<path class="ln" d="M215,150 A95,95 0 0 0 167.5,67.7" marker-end="url(#a-encoder)"/>' +
      '<text x="240" y="100">A</text><path class="acc" d="' + square(260, 600, 80, 20, 70, 110) + '"/>' +
      '<text x="240" y="190">B</text><path class="ln" d="' + square(260, 600, 80, 0, 160, 200) + '"/>' +
      [280, 360, 440, 520].map(function (x) { return '<line class="ln dash thin" x1="' + x + '" y1="55" x2="' + x + '" y2="215"/><text x="' + x + '" y="50" text-anchor="middle" class="acct">+1</text>'; }).join('') +
      '<text x="260" y="245" class="small-t">On each rising edge of A, the firmware reads B.</text><text x="260" y="265" class="small-t">B high → +1. Turning the other way, B is low → −1.</text>'),
    points: ['Counts per wheel revolution = encoder counts per motor revolution × gear ratio (for counting one edge of A, use the CPR for that mode).',
      'Distance = counts ÷ (counts per wheel revolution) × π × wheel diameter.',
      'Counting happens in an interrupt, so no pulse is missed while the main loop is busy. Wheel slip still makes the distance too large on soft ground.'],
    mistake: 'Polling the encoder in loop() with delay() in the code. Pulses arrive faster than the loop and are lost.' });

  /* 6 ---------------------------------------------------------------- e-stop */
  X.push({ id: 'estop', title: 'How the emergency stop cuts power without software', terms: ['r-estop', 'r-normally-closed', 'r-relay'], sections: ['06', '09', '11', '18', '21'],
    when: function (c) { return !c || c.hasEstop; },
    lead: 'The e-stop’s first contact keeps a relay switched on. Press it, or break a wire, and the relay drops out and cuts motor power. Its second contact tells the controller.',
    modes: [['normal', 'Running'], ['pressed', 'E-stop pressed'], ['broken', 'Wire broken']],
    captions: { normal: 'Contact 1 is closed, so the relay coil is powered and the relay contact feeds the motor bus. Contact 2 holds the controller pin LOW: “OK”.',
      pressed: 'Both contacts open. The coil loses power, the relay opens, and the motors stop with no software involved. The pin goes HIGH (pull-up), so the firmware also disarms and reports “estop”.',
      broken: 'A broken wire in the coil circuit has the same effect as pressing the button: the relay opens and the motors stop. The controller may still read OK, but power is already cut. This is what “fail-safe” means.' },
    svg: svg('estop', '0 0 640 300', 'Emergency stop circuit with relay and controller sense input',
      '<text x="20" y="64">+12 V</text><line class="ln" x1="70" y1="60" x2="140" y2="60"/>' +
      '<circle class="dot" cx="140" cy="60" r="4"/><circle class="dot" cx="200" cy="60" r="4"/><line class="ln" data-show="normal broken" x1="140" y1="60" x2="200" y2="60"/><line class="ln" data-show="pressed" x1="140" y1="60" x2="196" y2="38"/><text x="170" y="30" text-anchor="middle" class="small-t">e-stop contact 1 (NC)</text>' +
      '<line class="ln" x1="200" y1="60" x2="280" y2="60"/><text x="240" y="66" data-show="broken" text-anchor="middle" class="warnt" font-size="20">✕</text>' +
      '<rect class="sw" data-on="normal" x="280" y="45" width="70" height="30" rx="4"/><text x="315" y="65" text-anchor="middle" class="small-t">relay coil</text>' +
      '<line class="ln" x1="350" y1="60" x2="390" y2="60"/><line class="ln" x1="390" y1="60" x2="390" y2="100"/><text x="398" y="104" class="small-t">GND</text>' +
      '<polyline class="flow" data-show="normal" points="70,60 280,60"/>' +
      '<line class="ln dash thin" x1="315" y1="75" x2="315" y2="170"/>' +
      '<text x="20" y="184">+12 V</text><text x="20" y="200" class="small-t">motor bus</text><line class="ln" x1="70" y1="180" x2="290" y2="180"/>' +
      '<circle class="dot" cx="290" cy="180" r="4"/><circle class="dot" cx="340" cy="180" r="4"/><line class="ln" data-show="normal" x1="290" y1="180" x2="340" y2="180"/><line class="ln" data-show="pressed broken" x1="290" y1="180" x2="336" y2="160"/><text x="315" y="205" text-anchor="middle" class="small-t">relay contact</text>' +
      '<line class="ln" x1="340" y1="180" x2="430" y2="180"/><rect class="sw" data-on="normal" x="430" y="160" width="160" height="40" rx="6"/><text x="510" y="185" text-anchor="middle">motor driver → motors</text>' +
      '<polyline class="flow" data-show="normal" points="70,180 430,180" marker-end="url(#g-estop)"/>' +
      '<text x="20" y="264" class="small-t">GND</text><line class="ln" x1="50" y1="260" x2="140" y2="260"/><circle class="dot" cx="140" cy="260" r="4"/><circle class="dot" cx="200" cy="260" r="4"/>' +
      '<line class="ln" data-show="normal broken" x1="140" y1="260" x2="200" y2="260"/><line class="ln" data-show="pressed" x1="140" y1="260" x2="196" y2="238"/><text x="170" y="285" text-anchor="middle" class="small-t">contact 2 (NC)</text>' +
      '<line class="ln" x1="200" y1="260" x2="430" y2="260"/><rect class="body" x="430" y="240" width="160" height="40" rx="6"/><text x="510" y="258" text-anchor="middle" class="small-t">controller ESTOP pin</text>' +
      '<text x="510" y="274" text-anchor="middle" class="acct small-t" data-show="normal broken">LOW = OK</text><text x="510" y="274" text-anchor="middle" class="warnt small-t" data-show="pressed">HIGH = STOP</text>'),
    points: ['Normally closed (NC) contacts conduct until pressed, so a cut wire looks the same as a press: the system fails safe.',
      'The relay is the hardware layer; the firmware check is the second layer. Neither depends on the other.',
      'After releasing the e-stop nothing restarts by itself: an operator must send the arm command again.'],
    mistake: 'Wiring the e-stop only to a controller input. If the program hangs, nothing stops the motors.' });

  /* 7 ---------------------------------------------------------------- PWM */
  X.push({ id: 'pwm', title: 'PWM: controlling speed by switching fast', terms: ['g-pwm', 'g-duty-cycle'], sections: ['09', '13', '14'],
    lead: 'A digital pin can only be fully on or fully off. Switching it fast and changing the on-time gives an average voltage anywhere between 0 and 12 V.',
    slider: { min: 0, max: 100, value: 40, label: 'Duty cycle (%)' },
    svg: svg('pwm', '0 0 640 230', 'PWM waveform and its average voltage',
      '<text x="14" y="45" class="small-t">12 V</text><text x="20" y="165" class="small-t">0 V</text><line class="ln thin dash" x1="60" y1="40" x2="600" y2="40"/><line class="ln thin" x1="60" y1="160" x2="600" y2="160"/>' +
      '<path class="acc" data-pwm-wave="1" d="' + pwmPath(40) + '"/><line class="warn dash" data-pwm-avg="1" x1="60" y1="112" x2="600" y2="112"/>' +
      '<text x="600" y="24" text-anchor="end" class="acct" data-pwm-text="1">average = 40 % × 12 V = 4.8 V</text><line class="ln thin" x1="60" y1="180" x2="195" y2="180" marker-start="url(#a-pwm)" marker-end="url(#a-pwm)"/><text x="203" y="184" class="small-t">one period</text><text x="60" y="215" class="small-t">analogWrite on an Uno or Mega: about 490 Hz on most pins (980 Hz on a few)</text>'),
    points: ['Duty cycle = on-time ÷ period. analogWrite(pin, 0–255) sets it: 128 ≈ 50 %.', 'The motor’s inductance and inertia smooth the pulses, so it responds to the average.',
      'A gearmotor does not start at very low duty: friction needs a minimum. Find it during calibration.'],
    mistake: 'Measuring PWM with a multimeter on DC and expecting a clean value. A meter averages roughly; an oscilloscope shows the real wave.' });

  /* 8 ---------------------------------------------------------------- heartbeat */
  X.push({ id: 'heartbeat', title: 'The heartbeat: stopping when the link is lost', terms: ['r-heartbeat', 'g-watchdog', 'r-armed'], sections: ['06', '14', '15', '19'],
    when: function (c) { return !c || !!c.ctrl || c.spec.base === 'rover'; },
    lead: 'The Pi (or operator tool) sends a short “H” message every 0.2 s. If the controller hears nothing for 0.5 s, it stops every output.',
    svg: svg('heartbeat', '0 0 640 250', 'Timeline of heartbeat messages and motor output stopping after the timeout',
      '<line class="ln" x1="60" y1="210" x2="600" y2="210" marker-end="url(#a-heartbeat)"/><text x="604" y="230" text-anchor="end" class="small-t">time (s)</text>' +
      [0, 0.5, 1, 1.5, 2].map(function (t) { var x = 60 + 250 * t; return '<line class="ln thin" x1="' + x + '" y1="205" x2="' + x + '" y2="215"/><text x="' + x + '" y="230" text-anchor="middle" class="small-t">' + t + '</text>'; }).join('') +
      '<text x="10" y="64" class="small-t">H sent</text>' + [0, 0.2, 0.4, 0.6, 0.8, 1.0].map(function (t) { var x = 60 + 250 * t; return '<line class="acc" x1="' + x + '" y1="70" x2="' + x + '" y2="45"/>'; }).join('') +
      '<text x="318" y="30" class="warnt">Pi crashed or cable pulled: no more messages</text>' +
      '<text x="10" y="134" class="small-t">motors</text><path class="acc" d="M60,150 L60,115 L435,115 L435,165 L600,165"/>' +
      '<line class="ln dash thin" x1="310" y1="40" x2="310" y2="200"/><line class="ln dash thin" x1="435" y1="40" x2="435" y2="200"/>' +
      '<line class="warn" x1="310" y1="185" x2="435" y2="185" marker-start="url(#r-heartbeat)" marker-end="url(#r-heartbeat)"/><text x="372" y="200" text-anchor="middle" class="warnt small-t">0.5 s timeout</text>' +
      '<text x="442" y="160" class="small-t">outputs off, disarmed</text>'),
    points: ['The controller notes the time (millis()) of the last valid message; each loop it checks whether more than CMD_TIMEOUT_MS = 500 ms has passed.',
      'Sending heartbeats every 200 ms leaves room for two lost messages before the stop.', 'After a timeout the robot stays stopped until it is armed again.'],
    mistake: 'Sending motion commands only when something changes. If the sender then stops, the robot would carry on forever without the timeout.' });

  /* 9 ---------------------------------------------------------------- voltage divider */
  X.push({ id: 'divider', title: 'Measuring the battery with a voltage divider', terms: ['g-voltage-divider', 'g-adc'], sections: ['09', '11', '19'],
    when: function (c) { return !c || !!c.ctrl; },
    lead: 'The Arduino’s analogue input only accepts 0–5 V. Two resistors scale the 12 V battery down to a safe fraction, here one quarter.',
    svg: svg('divider', '0 0 640 290', 'Voltage divider from the battery to an analogue input',
      '<text x="160" y="28" text-anchor="middle">battery + (12.8 V)</text><circle class="dot" cx="160" cy="40" r="4"/>' +
      '<path class="ln" d="' + zig(160, 40, 130) + '"/><text x="182" y="90">R1 = 30 kΩ</text>' +
      '<circle class="dot" cx="160" cy="145" r="5"/><line class="ln" x1="160" y1="130" x2="160" y2="160"/><line class="acc" x1="160" y1="145" x2="330" y2="145" marker-end="url(#g-divider)"/>' +
      '<rect class="body" x="330" y="125" width="120" height="40" rx="6"/><text x="390" y="150" text-anchor="middle">Arduino A-pin</text><text x="240" y="138" text-anchor="middle" class="acct">3.2 V</text>' +
      '<path class="ln" d="' + zig(160, 160, 250) + '"/><text x="182" y="210">R2 = 10 kΩ</text><line class="ln" x1="140" y1="260" x2="180" y2="260"/><line class="ln" x1="160" y1="250" x2="160" y2="260"/><text x="160" y="282" text-anchor="middle" class="small-t">GND</text>' +
      '<text x="470" y="215" class="small-t">V<tspan dy="3" font-size="9">out</tspan><tspan dy="-3"> = V</tspan><tspan dy="3" font-size="9">in</tspan><tspan dy="-3"> × R2 ÷ (R1 + R2)</tspan></text><text x="470" y="235" class="small-t">= 12.8 × 10 ÷ 40 = 3.2 V</text><text x="470" y="255" class="small-t">ADC ≈ 3.2 ÷ 5 × 1023 ≈ 655</text>'),
    points: ['The firmware reverses the scaling: volts = counts × (5 ÷ 1023) × 4. Calibrate against a multimeter, because resistor tolerance and the 5 V reference vary.',
      'Any input above 20 V would push the pin over 5 V. A 12 V system stays well inside that.', 'The 40 kΩ total draws only about 0.3 mA, so it barely drains the battery.'],
    mistake: 'Connecting the battery straight to an analogue pin. Anything above about 5.5 V can destroy the microcontroller.' });

  /* 10 --------------------------------------------------------------- precision and recall */
  X.push({ id: 'precrec', title: 'Precision and recall, with weeds', terms: ['r-precision-recall', 'r-dataset'], sections: ['16'],
    when: function (c) { return !c || (AR.genDocs && AR.genDocs.visionMode && !!AR.genDocs.visionMode(c)); },
    lead: 'A detector can be wrong in two ways: it can report things that are not there, and miss things that are. Precision and recall measure each.',
    svg: svg('precrec', '0 0 640 290', 'Venn diagram of real weeds and detections',
      '<circle class="vennA" cx="265" cy="148" r="110"/><circle class="vennB" cx="385" cy="148" r="110"/>' +
      '<text x="214" y="22" text-anchor="middle">really weeds: 100</text><text x="450" y="22" text-anchor="middle">detected: 90</text>' +
      '<text x="214" y="143" text-anchor="middle" class="warnt" font-weight="700">28</text><text x="214" y="163" text-anchor="middle" class="small-t">missed</text><text x="214" y="178" text-anchor="middle" class="small-t">(false negatives)</text>' +
      '<text x="325" y="143" text-anchor="middle" class="acct" font-weight="700">72</text><text x="325" y="163" text-anchor="middle" class="small-t">correct</text><text x="325" y="178" text-anchor="middle" class="small-t">(true positives)</text>' +
      '<text x="438" y="143" text-anchor="middle" class="warnt" font-weight="700">18</text><text x="438" y="163" text-anchor="middle" class="small-t">false alarms</text><text x="438" y="178" text-anchor="middle" class="small-t">(false positives)</text>' +
      '<text x="220" y="282" text-anchor="middle" class="small-t">precision = 72 ÷ 90 = 0.80</text><text x="430" y="282" text-anchor="middle" class="small-t">recall = 72 ÷ 100 = 0.72</text>'),
    points: ['Precision answers “when it says weed, how often is it right?”. Recall answers “of all the weeds, how many did it find?”.',
      'Raising the detection threshold usually raises precision and lowers recall. Choose the balance from the cost of each error: spraying a crop plant versus missing a weed.',
      'Measure both on test images from sessions the model never saw.'],
    mistake: 'Reporting only “accuracy”. If 95 % of image regions are soil, a detector that never finds a weed is 95 % “accurate”.' });

  /* ---------------------------------------------------------------- API */
  AR.explainers = X;
  AR.explainerById = function (id) { return X.filter(function (e) { return e.id === id; })[0] || null; };
  AR.explainerForTerm = function (termId) { return X.filter(function (e) { return e.terms.indexOf(termId) !== -1; })[0] || null; };
  AR.explainersFor = function (key, c) { return X.filter(function (e) { return e.sections.indexOf(key) !== -1 && (!e.when || e.when(c)); }); };

  AR.explainerHtml = function (e, compact) {
    var ctl = '';
    if (e.modes) ctl = '<div class="btn-group btn-group-sm flex-wrap mb-2" role="group" aria-label="Diagram state">' + e.modes.map(function (m, i) {
      return '<button type="button" class="btn ' + (i ? 'btn-light' : 'btn-primary') + '" data-ex-mode="' + m[0] + '">' + esc(m[1]) + '</button>'; }).join('') + '</div>';
    if (e.slider) ctl = '<label class="form-label small mb-1" for="sl-' + e.id + '">' + esc(e.slider.label) + ': <strong data-ex-slval>' + e.slider.value + '</strong></label>' +
      '<input type="range" class="form-range mb-2" id="sl-' + e.id + '" min="' + e.slider.min + '" max="' + e.slider.max + '" value="' + e.slider.value + '" data-ex-slider>';
    return '<div class="ex" id="ex-' + e.id + '" data-ex="' + e.id + '"' + (e.modes ? ' data-mode="' + e.modes[0][0] + '"' : '') + '>' +
      (compact ? '' : '<h2 class="h5">' + esc(e.title) + '</h2>') + '<p>' + esc(e.lead) + '</p>' + ctl +
      '<div class="ex-figure">' + e.svg + '</div>' + (e.captions ? '<p class="ex-caption" aria-live="polite">' + esc(e.captions[e.modes[0][0]]) + '</p>' : '') +
      '<ul class="tight">' + e.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
      '<p class="ex-mistake mb-0"><i class="bi bi-exclamation-triangle"></i> <strong>Common mistake:</strong> ' + e.mistake + '</p></div>';
  };

  function apply($ex, mode) {
    var e = AR.explainerById($ex.attr('data-ex'));
    $ex.attr('data-mode', mode);
    $ex.find('[data-on]').each(function () { this.classList.toggle('lit', this.getAttribute('data-on').split(' ').indexOf(mode) !== -1); });
    $ex.find('[data-show]').each(function () { this.style.display = this.getAttribute('data-show').split(' ').indexOf(mode) !== -1 ? '' : 'none'; });
    $ex.find('[data-ex-mode]').each(function () { var on = this.getAttribute('data-ex-mode') === mode; this.classList.toggle('btn-primary', on); this.classList.toggle('btn-light', !on); this.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    if (e && e.captions) $ex.find('.ex-caption').text(e.captions[mode]);
  }
  function setPwm($ex, duty) {
    duty = Math.max(0, Math.min(100, +duty));
    $ex.find('[data-pwm-wave]').attr('d', pwmPath(duty));
    var y = 160 - duty * 1.2;
    $ex.find('[data-pwm-avg]').attr({ y1: y, y2: y });
    $ex.find('[data-pwm-text]').text('average = ' + duty + ' % × 12 V = ' + (duty * 0.12).toFixed(1) + ' V');
    $ex.find('[data-ex-slval]').text(duty);
  }
  AR.initExplainers = function (root) {
    var $r = $(root || document);
    $r.find('.ex[data-mode]').each(function () { apply($(this), $(this).attr('data-mode')); });
    $r.find('.ex [data-ex-slider]').each(function () { setPwm($(this).closest('.ex'), this.value); });
    if (!AR._exBound) {
      AR._exBound = true;
      $(document).on('click', '[data-ex-mode]', function () { apply($(this).closest('.ex'), $(this).attr('data-ex-mode')); });
      $(document).on('input change', '[data-ex-slider]', function () { setPwm($(this).closest('.ex'), this.value); });
    }
  };
  AR._pwmPath = pwmPath;
})();
