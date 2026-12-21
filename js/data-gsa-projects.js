(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.gsa = AR.gsa || {});

  /* GrainStorage Academy — the seven major practical projects of specification §3 course 15.
     Every dimension, material and channel list here is a worked teaching design, not an approved
     construction drawing. Nothing on this page has been built or inspected. */

  var PROJECTS = [];
  function P(id, slug, name, icon, cap, kind, level, weeks, about, o) {
    o = o || {};
    o.id = id; o.slug = slug; o.name = name; o.icon = icon; o.cap = cap; o.kind = kind;
    o.level = level; o.weeks = weeks; o.about = about;
    o.geom = o.geom || []; o.mats = o.mats || []; o.ch = o.ch || []; o.out = o.out || [];
    o.steps = o.steps || []; o.tests = o.tests || []; o.safety = o.safety || [];
    o.calc = o.calc || []; o.ref = o.ref || []; o.hazard = o.hazard || [];
    PROJECTS.push(o);
    return o;
  }

  var GRAIN = {
    crop: 'Shelled maize',
    bulk: 750,
    bulkNote: 'Bulk density 750 kg/m³ is the planning figure used throughout these designs. Measure your own grain: clean dry maize runs roughly 700–780 kg/m³ and wheat 750–800 kg/m³, and a 10 % error in bulk density is a 10 % error in every capacity figure below.',
    moist: 13,
    moistNote: 'Every design assumes grain entering at 13 % wet basis or drier. Above that the design assumption fails before the structure does.'
  };
  G.grain = GRAIN;

  /* ------------------------------------------------------------------ P1 */
  P('GSA-P1', 'hermetic-100kg', '100 kg Hermetic Storage Unit', 'bi-bag-check', '100 kg',
    'Hermetic', 'Beginner', '1 week',
    'The smallest complete storage system in the academy, and the one that teaches the most per kilogram: a triple-layer liner inside a rigid drum, sealed, with a sampling port and two humidity sensors. It demonstrates the whole hermetic principle — insect respiration consumes the oxygen, the oxygen falls, the insects die and no chemical is used — at a scale a learner can build in a day and open a month later to see the result.',
    {
      geom: [
        ['Outer container', '120 L HDPE drum, removable lid with clamp ring', 'A rigid shell protects the liner from rodents and handling; the liner does the sealing, the drum does the surviving.'],
        ['Internal diameter', '0.48 m', 'Fixes the cross-sectional area at 0.181 m².'],
        ['Fill height', '0.74 m of the 0.78 m internal height', 'Leaves a 40 mm headspace so the liner can be gathered and twisted above the grain.'],
        ['Grain volume', '0.134 m³', 'Area 0.181 m² × 0.74 m fill height.'],
        ['Capacity at 750 kg/m³', '100 kg', '0.134 m³ × 750 kg/m³ = 100 kg. Check this with gs-volume and gs-density rather than trusting the label on the drum.'],
        ['Liner', 'Two 80 µm HDPE inner liners inside one 80 µm outer liner', 'Three independent layers: a puncture in one does not end the seal. This is the construction that the published hermetic-storage work is based on.'],
        ['Sampling port', '20 mm bulkhead fitting in the lid with a sealing plug', 'Lets you draw a gas sample or push a probe in without unsealing the grain.']
      ],
      mats: [
        ['HDPE drum, 120 L', 'Food-grade, lid with clamp ring and gasket', '1', 'Rigid outer shell and rodent barrier'],
        ['HDPE liner', '80 µm, 1.0 × 1.6 m flat tube, food-grade', '3', 'Two inner layers plus one outer layer'],
        ['Bulkhead fitting', '20 mm, with O-ring and threaded plug', '1', 'Sampling and sensor port'],
        ['Silicone sealant', 'Neutral-cure, food-contact rated', '1 tube', 'Sealing the bulkhead fitting into the lid'],
        ['Cable ties', '200 mm, UV stable', '6', 'Twist-and-tie closure of each liner'],
        ['SHT31 sensor module', 'I²C, ±2 % RH, ±0.3 °C, breakout with filter cap', '2', 'One in the headspace, one ambient'],
        ['Sensor cable', '4-core shielded, 2 m', '1', 'I²C run from the headspace sensor out through the port'],
        ['Grain thermometer', 'Stem thermometer or spare DS18B20, 0–50 °C', '1', 'Independent temperature reading for the validation step'],
        ['Moisture meter', 'Any calibrated grain meter, or a drying oven and a balance', '1', 'Measuring the grain in before it is sealed in']
      ],
      ch: [
        ['T1', 'sht', 'Headspace temperature and humidity', 'In the sealed headspace, above the grain', 'The reading that shows the seal is working: a hermetic headspace equilibrates with the grain and then stops moving with the weather.'],
        ['T2', 'sht', 'Ambient temperature and humidity', 'Outside the drum, shaded', 'The control. If the inside tracks the outside hour by hour, the unit is not sealed.']
      ],
      steps: [
        ['Measure the grain moisture and record it with the date.', 'Calibrated moisture meter, or oven and balance', 'A number at or below 13 % wet basis, written on the unit', 'Sealing wet grain creates an anaerobic, humid container. Do not seal grain above 13.5 % wet basis: mould wins the race against the insects.'],
        ['Clean and dry the drum, and check the lid gasket.', 'Water, brush, cloth', 'Dry inside, gasket intact and seated', 'A wet drum puts free water against the liner.'],
        ['Drill the lid and seal the bulkhead fitting into it.', '20 mm step drill, sealant', 'Fitting tight, sealant cured, plug threads clean', 'Drill the lid off the drum, and deburr: a sharp edge punctures the liner you are about to fit.'],
        ['Fit the outer liner into the drum, then the two inner liners.', 'Hands only', 'Three layers, each reaching above the drum rim', 'No tools inside the drum from this point: one dropped screwdriver ends the seal.'],
        ['Fill with grain to 0.74 m, settling the grain as you go.', 'Scoop, tape measure', '100 kg in, 40 mm of headspace left', 'Do not stand on the drum. Settle by lifting and dropping the drum 20 mm, not by compacting from above.'],
        ['Expel the air from the innermost liner, twist it, fold it over and tie it.', 'Cable ties', 'A tight twisted neck with no path through it', 'Gather the liner evenly: a fold that traps a channel of air is the usual cause of a failed seal.'],
        ['Repeat for the second inner liner, then the outer liner.', 'Cable ties', 'Three independent closures', 'Tie each layer separately. One tie through all three layers is one failure, not three barriers.'],
        ['Pass the sensor cable through the port, seat the sensor in the headspace, and seal the port.', 'Sealant, plug', 'Sensor reading, port sealed around the cable', 'The cable entry is now the weakest point of the whole unit. Seal it and then check it.'],
        ['Fit the lid, clamp it, and record the start date, grain mass and moisture.', 'Clamp ring, marker', 'A labelled, sealed, instrumented unit', 'Label it with the date sealed and the date it must not be opened before.'],
        ['Log headspace and ambient humidity daily for 30 days.', 'Logger or notebook', 'Inside humidity settles and then diverges from outside', 'Do not open the unit to look. Opening resets the oxygen and the experiment.']
      ],
      tests: [
        ['The seal holds', 'Log headspace RH and ambient RH for 72 hours', 'Headspace RH changes by less than a quarter of the ambient swing over the same period'],
        ['Equilibrium moisture is where the isotherm says', 'Compare the settled headspace RH with the EMC curve for the grain at its measured moisture', 'Settled RH within about 5 percentage points of the isotherm prediction; a much higher reading means wetter grain than you measured'],
        ['Insect mortality', 'Open at 30 days, sieve a 1 kg sample, count live and dead insects', 'Live adults are a small fraction of the dead count; published hermetic trials report high mortality within two to three weeks'],
        ['No condensation', 'Inspect the underside of the lid and the liner wall at opening', 'No free water. Water means the grain went in too wet or the unit sat in the sun'],
        ['Mass balance', 'Weigh the grain out', 'Within 1 % of the mass in, which is what a sealed unit with no insect feeding should give']
      ],
      safety: [
        'A sealed grain container develops a low-oxygen, high-carbon-dioxide atmosphere. That is the point of the design, and it is also a hazard: never put your face over the opening when you first break the seal, and never seal a container large enough to enter.',
        'Grain dust from opening and sieving is a respiratory irritant and may carry mould spores. Open outdoors or wear a P2 or N95 mask.',
        '100 kg is beyond a one-person lift. Fill the drum in place.'
      ],
      hazard: ['Oxygen-deficient atmosphere on opening', 'Dust and mould spore inhalation', 'Manual handling'],
      calc: ['gs-volume', 'gs-density', 'gs-hermetic-bag', 'gs-emc', 'gs-moisture'],
      ref: ['njoroge2017', 'pixton1971', 'abadia2023'],
      modules: ['GSA-C03-04', 'GSA-C03-11', 'GSA-C15-01']
    });

  /* ------------------------------------------------------------------ P2 */
  P('GSA-P2', 'farm-500kg', '500 kg Small Farm Storage', 'bi-box-seam', '500 kg',
    'Bag store', 'Beginner', '1–2 weeks',
    'Ten 50 kg bags on a raised, ventilated platform in a roofed store, with rodent protection and a stack layout that lets air and inspection reach every bag. It is the storage most smallholders actually use, and almost every failure of it comes from three things this project fixes: contact with the floor, contact with the wall, and a stack nobody can inspect.',
    {
      geom: [
        ['Platform footprint', '1.2 × 1.0 m', 'One standard pallet. Ten 50 kg bags stack on it in two layers of five.'],
        ['Platform height', '0.30 m clear under the deck', 'Enough for airflow and for a cat, a trap or a torch to reach underneath. Below 0.15 m the space becomes a rodent harbourage instead of a barrier.'],
        ['Wall clearance', '0.50 m on all sides', 'Lets an inspector walk the stack, keeps bags off a wall that sweats, and breaks the rodent run along the wall.'],
        ['Stack height', '2 layers, about 0.9 m', 'Two layers of bags on their side. Higher stacks compact the lower bags, trap heat in the middle and cannot be inspected.'],
        ['Bag mass', '50 kg', 'Ten bags give the 500 kg. A 50 kg bag is already a two-person lift.'],
        ['Deck gaps', '20 mm between deck boards', 'Air path under the bags. Solid decks hold the moisture the raised platform was built to avoid.'],
        ['Roof overhang', '0.5 m beyond the wall line', 'Keeps driven rain off the wall the stack sits near.']
      ],
      mats: [
        ['Pallet or timber deck', '1.2 × 1.0 m, planed, 20 mm board gaps', '1', 'Raised ventilated base'],
        ['Timber legs', '100 × 100 mm, 0.35 m, treated', '4', 'Platform support, 0.30 m clear height'],
        ['Rodent guards', 'Galvanized sheet cones or 200 mm smooth collars', '4', 'One per leg: a rodent that cannot grip cannot climb'],
        ['Woven polypropylene bags', '50 kg, new or cleaned', '10', 'Grain containment'],
        ['Hygrometer and thermometer', 'Any logging or dial unit, ±3 % RH', '2', 'One in the store, one outside'],
        ['Mesh for vents', 'Galvanized, 6 mm aperture', '2 m²', 'Ventilation openings that exclude rodents and birds'],
        ['Sampling spear', 'Single-compartment bag spear, 500 mm', '1', 'Drawing samples without emptying bags'],
        ['Pallet labels and marker', 'Weatherproof', '1 set', 'Date, crop, moisture and inspection record per stack']
      ],
      ch: [
        ['T1', 'sht', 'Store temperature and humidity', 'At stack height, out of direct sun', 'Tells you what the grain is equilibrating toward.'],
        ['T2', 'sht', 'Ambient temperature and humidity', 'Outside, shaded', 'Shows whether ventilating would dry the store or wet it: compare the two before opening the vents.']
      ],
      steps: [
        ['Measure and record the moisture of every batch going in.', 'Moisture meter', 'All batches at or below 13 % wet basis', 'Never stack a wet batch with dry ones. The wet bag heats and the stack carries the loss.'],
        ['Clean the store: sweep out old grain, residues and webbing.', 'Brush, shovel, vacuum', 'Bare clean floor and corners', 'Residual grain from last season is where this season infestation comes from. Treat this step as the pest control step it is.'],
        ['Build the platform and fit rodent guards to each leg.', 'Saw, drill, screws', 'Platform level, 0.30 m clear, guards fitted', 'Check that nothing bridges the guard: one leaning plank defeats all four.'],
        ['Set the platform with 0.50 m clearance from every wall.', 'Tape measure', 'Walkable gap all round', 'Resist filling the gap with anything. It is a working part of the store.'],
        ['Fill, weigh and label each bag.', 'Balance, marker', 'Ten labelled 50 kg bags', 'Two people per bag, or a sack trolley. Back injuries are the commonest injury in bag stores.'],
        ['Stack five bags per layer, two layers, in a cross pattern.', 'Hands', 'A stable, square, inspectable stack', 'Cross-stacking binds the layers. A stack of columns falls.'],
        ['Fit mesh to every vent and check the roof overhang.', 'Mesh, staples', 'No opening larger than 6 mm, no rain path to the stack', 'Birds and rodents need only the gap you did not check.'],
        ['Start the inspection record: date, crop, moisture, and a weekly check.', 'Logbook', 'A record on the stack itself', 'A store without a record is a store nobody inspects.']
      ],
      tests: [
        ['The platform does what it is for', 'Feel and measure the humidity directly under the deck against the room', 'Under-deck humidity within a few points of the room, with no damp patch on the floor beneath'],
        ['Rodent exclusion', 'Dust a flour tracking patch at the legs and the wall gap, check for three nights', 'No tracks over the guards; tracks along the wall mean the clearance is not being kept clear'],
        ['Grain condition after one month', 'Spear-sample five bags, check smell, warmth, live insects and moisture', 'No musty smell, no warm spot, insect count not rising, moisture within 0.5 % of entry'],
        ['Ventilation decision rule works', 'Log store and ambient RH for a week and mark when vents were opened', 'Vents were opened only when the ambient EMC was below the grain moisture — check it with gs-emc'],
        ['Stack stability', 'Push test at the top corner', 'No movement; a stack that rocks will fall on somebody']
      ],
      safety: [
        '50 kg bags are a two-person lift at minimum, and a falling bag from the second layer is a serious injury. Keep the stack at two layers and lift with help.',
        'Stored grain carries mould spores and dust. Wear a P2 or N95 mask when sweeping out an old store, which is the dustiest job in the whole project.',
        'Rodent droppings and urine carry disease. Gloves, mask, and wash before eating.',
        'This project uses no fumigant and no residual insecticide. Both are regulated: if the store needs chemical treatment, a licensed operator does it, not a learner.'
      ],
      hazard: ['Manual handling of 50 kg bags', 'Falling bags from a stack', 'Dust and mould spores', 'Rodent-borne disease'],
      calc: ['gs-volume', 'gs-pallet', 'gs-emc', 'gs-storage-time', 'gs-cost'],
      ref: ['pixton1971', 'adams2021'],
      modules: ['GSA-C02-03', 'GSA-C05-02', 'GSA-C15-02']
    });

  /* ------------------------------------------------------------------ P3 */
  P('GSA-P3', 'metal-bin-1t', '1-Tonne Metal Storage Bin', 'bi-database', '1 t',
    'Metal silo', 'Intermediate', '2–3 weeks',
    'A galvanized cylindrical bin with a conical hopper, a sealed lid and a discharge gate: the smallest structure in the academy that has to carry real wall pressure, and the first one where a mistake in the shell is a structural mistake rather than a housekeeping one. It is built by a skilled sheet-metal worker from this design, not by a learner from a drawing.',
    {
      geom: [
        ['Shell diameter', '1.00 m', 'Cross-section 0.785 m². Round because a cylinder carries wall pressure in tension rather than bending.'],
        ['Cylindrical grain depth', '1.50 m', 'Grain volume in the cylinder 1.178 m³.'],
        ['Hopper', '45° cone, 0.50 m deep, 0.15 m outlet', '45° exceeds the angle of repose of maize so the hopper empties itself rather than holding a core.'],
        ['Hopper grain volume', '0.153 m³', 'Frustum between 1.00 m and 0.15 m diameter over 0.50 m.'],
        ['Total grain volume', '1.331 m³', 'Cylinder plus hopper.'],
        ['Capacity at 750 kg/m³', '999 kg, rounded to 1 t', 'Precisely, 998.7 kg: 1.331 m³ × 750 kg/m³. Verify it with gs-silo-capacity before cutting any sheet.'],
        ['Sheet thickness', '1.0 mm galvanized steel, Z275 coating', 'A teaching selection, not a structural calculation: the lateral pressure check in gs-wall-pressure tells you whether it is adequate for your height and your grain, and a qualified engineer signs that off.'],
        ['Legs', 'Four 50 × 50 × 3 mm angle legs, 0.70 m, braced', 'Hopper clearance for a bucket, and a load path from the shell to the ground.'],
        ['Lid', '0.40 m sealed inspection hatch with a gasket', 'Large enough for a probe and a sample spear, too small to fall through.']
      ],
      mats: [
        ['Galvanized steel sheet', '1.0 mm, Z275, 2.0 × 1.0 m', '4', 'Shell, hopper and lid'],
        ['Steel angle', '50 × 50 × 3 mm, 6 m', '2', 'Legs and bracing'],
        ['Slide gate valve', '150 mm, manual', '1', 'Discharge control'],
        ['Gasket strip', 'EPDM, 20 × 3 mm, self-adhesive', '5 m', 'Lid and seam sealing'],
        ['Sealant', 'Polyurethane, food-contact rated, paintable', '2 tubes', 'Seam sealing from inside'],
        ['Pop rivets', '4.8 mm stainless, with washers', '200', 'Seam fastening'],
        ['Zinc-rich paint', 'Cold galvanizing compound', '1 L', 'Restoring the coating at every cut and weld'],
        ['Inspection hatch', '400 mm, hinged with clamps', '1', 'Filling, sampling and inspection'],
        ['Temperature probe cable', '4 × DS18B20 on a single one-wire run, 2 m', '1', 'Grain temperature at four depths']
      ],
      ch: [
        ['T1', 'ds18b20', 'Grain temperature, 4 points on one cable', 'Centre of the bin at 0.2, 0.6, 1.0 and 1.4 m depth', 'Grain is a poor conductor, so a hot spot stays local. One sensor finds nothing; a vertical string finds a developing spot early.'],
        ['T2', 'sht', 'Headspace temperature and humidity', 'Under the lid', 'Condensation under a metal lid is this structure characteristic failure, and this channel is how you see it coming.'],
        ['T3', 'sht', 'Ambient temperature and humidity', 'Shaded, outside', 'Metal bins follow the weather. The difference between these two channels is the whole story of a metal bin.']
      ],
      steps: [
        ['Calculate the capacity and the lateral wall pressure for your grain and depth.', 'gs-silo-capacity, gs-wall-pressure', 'A capacity and a pressure figure, written down', 'Do this before buying sheet. If the pressure check needs a thicker shell or a stiffener, that is the design changing, which is cheap now and expensive later.'],
        ['Have the shell, hopper and lid cut and rolled.', 'Sheet-metal shop', 'A rolled cylinder, a cone and a lid that fit', 'Sheet edges cut like a blade. Gloves, and deburr every edge before handling it again.'],
        ['Rivet and seal the shell seam, overlapping in the direction of grain flow.', 'Rivet gun, sealant', 'A continuous lapped seam, sealed from inside', 'An overlap facing against the flow catches grain and tears. Orientation matters.'],
        ['Build the leg frame and brace it in both directions.', 'Welder or bolted angle, square', 'A square, braced frame that does not rack', 'An unbraced four-leg frame under a tonne of grain is a collapse waiting for a push. Brace it.'],
        ['Fit the hopper to the shell and the gate to the hopper.', 'Rivets, sealant, spanners', 'Gate opens and closes freely, no grain path past the seal', 'Never work under the hopper once grain is in it.'],
        ['Restore the galvanizing at every cut, hole and weld.', 'Zinc-rich paint', 'No bare steel anywhere', 'Bare steel in a grain bin rusts from the inside, where you will not see it until it fails.'],
        ['Install the temperature cable down the centre and seal the entry.', 'Cable, gland, sealant', 'Four sensors reading at four depths', 'Anchor the top of the cable. Grain movement during discharge drags anything loose to the gate.'],
        ['Fit the lid gasket, close, and test the shell for leaks with water.', 'Hose, chalk', 'No seep at any seam', 'Water test before grain test. A leak found with grain inside is a leak you empty the bin to fix.'],
        ['Fill in stages, checking for shell deflection at each stage.', 'Straight edge, notebook', 'No visible bulge or ovalling at any fill level', 'Stop filling and stop the project if the shell deflects. That is the structure telling you the pressure check was wrong.'],
        ['Discharge a test batch and check the hopper empties cleanly.', 'Bucket, gate', 'Free flow, no bridging, no residue holding in the cone', 'Never reach into a hopper to clear a bridge, and never do it with the gate open. Clear bridges from the top with a pole.']
      ],
      tests: [
        ['Capacity matches the design', 'Weigh the grain in', 'Within 5 % of the calculated 999 kg; a large shortfall means your bulk density assumption was wrong'],
        ['The shell carries the load', 'Measure the diameter at three heights before and at full fill', 'No measurable permanent change in diameter after emptying'],
        ['Seal integrity', 'Water test the seams, then check the headspace RH tracking against ambient', 'No seep; headspace RH moving more slowly than ambient'],
        ['Temperature string works and is positioned right', 'Compare the four readings against a hand probe at the same depths', 'Each sensor within 1 °C of a probe reading at the same place'],
        ['Condensation check through a cold night', 'Log headspace RH and lid temperature overnight, inspect the lid underside in the morning', 'No free water; RH not reaching saturation at the lid temperature'],
        ['Discharge is clean', 'Empty fully and sweep the hopper', 'Residue under 1 kg, no bridging, gate seals again afterwards']
      ],
      safety: [
        'Grain engulfment kills in a bin of any size. Nobody enters this bin. It is built with a hatch too small to fall through for exactly that reason, and a 1 t bin is emptied from the gate and inspected from the hatch.',
        'Flowing grain pulls. Never reach into the hopper or the gate while grain is moving, and never clear a bridge from below.',
        'Cut galvanized sheet is sharp enough to cause a deep cut through a glove. Deburr every edge and handle rolled sheet with two people.',
        'The structural adequacy of the 1.0 mm shell for your grain and depth is not established by this project. The pressure calculation here is a teaching calculation; a qualified structural engineer must approve any bin that people work around.'
      ],
      hazard: ['Grain engulfment', 'Entrapment at the discharge gate', 'Sheet metal lacerations', 'Structural failure under wall pressure', 'Working at height during assembly'],
      calc: ['gs-silo-capacity', 'gs-volume', 'gs-wall-pressure', 'gs-density', 'gs-temp-trend'],
      ref: ['xu2022', 'gonzales2009'],
      modules: ['GSA-C04-04', 'GSA-C04-06', 'GSA-C15-03']
    });

  /* ------------------------------------------------------------------ P4 */
  P('GSA-P4', 'aerated-5t', '5-Tonne Aerated Storage System', 'bi-wind', '5 t',
    'Aerated bin', 'Intermediate', '3–4 weeks',
    'A 5 t bin with a perforated floor, a plenum, a centrifugal fan and a controller that runs the fan only when the ambient air will actually cool or dry the grain. Aeration is the cheapest grain-conditioning there is, and it is also the one most often run backwards: a fan pulling humid night air into dry grain adds water with great efficiency.',
    {
      geom: [
        ['Bin diameter', '2.00 m', 'Floor area 3.142 m², which sets both the capacity and the airflow the fan has to deliver.'],
        ['Grain depth', '2.12 m', 'Grain volume 6.67 m³; depth is the dominant term in fan static pressure, so it is a design choice, not a leftover.'],
        ['Capacity at 750 kg/m³', '5 002 kg', 'Confirm with gs-silo-capacity.'],
        ['Aeration rate', '0.10 m³/min per tonne', 'A cooling rate, not a drying rate: 0.5 m³/min total for 5 t. Drying needs ten to twenty times this and a different fan.'],
        ['Design airflow', '0.50 m³/min, 30 m³/h', '5 t × 0.10. Check against your fan curve with gs-airflow.'],
        ['Airflow per unit area', '0.159 m³/min per m²', '0.50 m³/min over 3.142 m². This is the figure that goes into the resistance curve.'],
        ['Static pressure through the grain', 'Estimated from published resistance data for the grain and depth', 'Use gs-fan-power with a resistance figure for your grain. Shelled maize at this depth and this low airflow is a low-pressure case; wheat or paddy at the same depth is not.'],
        ['Plenum height', '0.25 m under the perforated floor', 'A plenum too shallow distributes air unevenly and the far side of the bin never cools.'],
        ['Floor open area', '10 % minimum', 'Below about 8 % the floor itself becomes the dominant resistance instead of the grain.'],
        ['Roof exhaust area', '0.10 m² free area', 'Air has to leave. An under-vented roof turns a working fan into a pressurized bin and condensation on the roof sheet.']
      ],
      mats: [
        ['Bin shell', 'Galvanized corrugated sheet, 2.00 m diameter, 2.5 m high', '1', 'Grain containment'],
        ['Perforated floor panels', 'Galvanized, 10 % open area, 2 mm slots', '3.2 m²', 'Air distribution and grain support'],
        ['Floor supports', 'Galvanized channel, 0.25 m', '12', 'Plenum height and floor load'],
        ['Centrifugal fan', 'Backward-curved, sized against the system curve, 230 V single phase', '1', 'Aeration air'],
        ['Transition duct', '150 mm to plenum, gasketed', '1', 'Fan to plenum connection without leakage'],
        ['Roof vents', 'Mesh-covered, 0.10 m² total free area', '2', 'Exhaust path'],
        ['Temperature cable', '6 × DS18B20 on one one-wire run, 3 m', '2', 'Grain temperature on two vertical strings'],
        ['Ambient sensor', 'SHT31 in a radiation shield', '1', 'The air the fan would be pushing'],
        ['Plenum sensor', 'SHT31, sealed entry', '1', 'The air actually entering the grain, after the fan has heated it'],
        ['Fan contactor', '230 V coil, 16 A, with overload', '1', 'Switching the fan, sized for motor starting current'],
        ['Control relay module', 'Opto-isolated, driving the contactor coil', '1', 'Low-voltage control of a mains contactor'],
        ['Differential pressure gauge', '0–500 Pa magnehelic or digital', '1', 'Measuring the static pressure the fan is actually working against'],
        ['Hour meter', 'Mains, on the fan circuit', '1', 'Fan run hours, which is how aeration energy is actually audited']
      ],
      ch: [
        ['T1', 'ds18b20', 'Grain temperature, string A, 6 points', 'Centre of the bin, 0.3 m intervals', 'Cooling fronts move through grain as a visible step in a vertical string. Watching that front move is how you know the fan is doing anything.'],
        ['T2', 'ds18b20', 'Grain temperature, string B, 6 points', 'Half radius, 0.3 m intervals', 'Compares the centre with the wall side: an uneven cooling front means uneven airflow, usually a plenum or floor problem.'],
        ['T3', 'sht', 'Ambient temperature and humidity', 'Radiation shield, outside', 'The input to every aeration decision.'],
        ['T4', 'sht', 'Plenum temperature and humidity', 'In the plenum, after the fan', 'Fan work heats the air by a degree or two, which raises its EMC. Controlling on ambient rather than plenum air is a small, systematic drying error.'],
        ['T5', 'dp', 'Plenum static pressure', 'Plenum to atmosphere', 'The direct measurement of whether the floor is blinding or the grain is packing.']
      ],
      out: [
        ['K1', 'dout', 'Aeration fan contactor', 'Fan motor, via a contactor and overload — the controller never switches motor current directly'],
        ['K2', 'dout', 'Alarm beacon', 'Lit when a grain temperature rises against the trend, which is the one event that needs a person']
      ],
      steps: [
        ['Calculate the airflow and estimate the static pressure for your grain and depth.', 'gs-airflow, gs-fan-power', 'An airflow in m³/min and a pressure in Pa', 'Pick the fan from the intersection of your system curve and the fan curve. A fan picked by horsepower is a fan picked by guess.'],
        ['Build the plenum and set the floor supports level.', 'Level, spanners', 'A 0.25 m plenum, floor supports level within 3 mm', 'An out-of-level floor concentrates airflow at the high side.'],
        ['Lay the perforated floor and seal the perimeter against the shell.', 'Sealant, fasteners', 'No gap at the perimeter', 'A perimeter gap short-circuits the plenum straight up the wall, and the grain in the middle never sees air.'],
        ['Mount the fan and the gasketed transition duct.', 'Spanners, gasket', 'Fan secured, duct leak-free', 'Leaks between fan and plenum are lost airflow you paid for twice: once in the fan and once in the energy.'],
        ['Have a qualified electrician install the fan supply, contactor, overload and earth.', 'Licensed electrician', 'A tested, earthed circuit with the motor overload set to the motor nameplate', 'This is mains three-phase or single-phase motor work. The academy teaches what the circuit has to contain and then hands it to a qualified electrician. Do not wire it yourself.'],
        ['Install both temperature strings and the ambient and plenum sensors.', 'Cable, glands', 'Twelve grain readings, two air readings', 'Anchor the strings at the top and record which sensor address is at which depth before you fill. After filling it is too late.'],
        ['Commission the fan empty: measure airflow and plenum pressure.', 'Anemometer, pressure gauge', 'Airflow near design, low pressure, correct rotation', 'Check rotation direction. A backward centrifugal fan running backwards still moves air, badly, and sounds fine.'],
        ['Fill the bin evenly, and spread the peak.', 'Spreader or rake', 'Level grain surface', 'A peaked fill concentrates fines in the centre, which is where the airflow resistance and the spoilage both go up. Level it.'],
        ['Measure the plenum pressure full and compare with the estimate.', 'Pressure gauge', 'Measured pressure within the range the estimate predicted', 'A much higher pressure means fines, packing or a blinded floor. Investigate before relying on the system.'],
        ['Load the control rule and run the first cooling cycle.', 'Controller', 'Fan runs only when ambient EMC is below grain moisture and ambient is cooler than the grain', 'Verify the rule with the fan isolated first: a controller that has the comparison inverted will rewet a whole bin in two nights.'],
        ['Track the cooling front through the strings until the bin is cool.', 'Logger', 'The front moves from the floor upward, and the top sensors fall last', 'If the top never cools, the front stalled: either the run hours are too few or the air is leaving somewhere other than the roof vents.']
      ],
      tests: [
        ['Airflow meets the design rate', 'Anemometer traverse at the roof exhaust with the bin full', 'Within 20 % of 0.50 m³/min; below that, recheck the system curve and look for leaks'],
        ['Airflow is even', 'Compare the time the cooling front takes to reach the top on strings A and B', 'Fronts arrive within about 20 % of the same run hours'],
        ['Static pressure is as predicted', 'Plenum gauge, full bin, fan running', 'Measured pressure in the range the resistance estimate gave, and stable over the season'],
        ['The control rule is right', 'Replay a week of logged ambient data against the rule and mark every hour it would have run', 'Every run hour has an ambient EMC below the grain moisture; zero run hours during humid nights'],
        ['Cooling actually happened', 'Average grain temperature before and after the cycle', 'A measured fall, and a smaller spread between the twelve sensors than before'],
        ['Energy per tonne', 'Hour meter and fan power against tonnes stored', 'A kWh per tonne figure you can compare between cycles — this is the number that tells you if the system is worth running'],
        ['Alarm works', 'Warm one sensor by hand above the trend band', 'Beacon lights, and the log shows which sensor and when']
      ],
      safety: [
        'Grain engulfment is the dominant hazard of a bin this size. Nobody enters it. If entry is unavoidable it is a confined-space entry: a permit, atmosphere testing, lockout of the fan and all conveying equipment, a full-body harness with a lifeline, and an attendant outside. This academy does not teach the entry procedure; it teaches that the procedure exists and that you need trained people and equipment for it.',
        'Grain dust is explosible. Keep ignition sources away from the plenum and the fan, keep the installation clean and have the electrical work done to the standard for a dusty location.',
        'The fan circuit is mains motor work with starting currents well above running current. It needs a contactor, a correctly set overload, a disconnect within sight of the fan, and an earth — installed and tested by a qualified electrician.',
        'Lock out the fan before any work on the floor, plenum or duct. A fan that starts while somebody has a hand in the duct takes the hand.',
        'The shell and floor loading of this design have not been structurally verified. A qualified engineer must approve the structure.'
      ],
      hazard: ['Grain engulfment', 'Confined-space atmosphere', 'Grain dust explosion', 'Mains motor circuit', 'Rotating fan impeller', 'Structural loading'],
      calc: ['gs-airflow', 'gs-fan-power', 'gs-silo-capacity', 'gs-emc', 'gs-temp-trend', 'gs-volt-drop', 'gs-cost'],
      ref: ['lawton1965', 'thompson1972', 'adams2021', 'nrc1981'],
      modules: ['GSA-C07-03', 'GSA-C07-06', 'GSA-C07-08', 'GSA-C15-04']
    });

  /* ------------------------------------------------------------------ P5 */
  P('GSA-P5', 'smart-10t', '10-Tonne Smart Storage System', 'bi-cpu', '10 t',
    'Instrumented bin', 'Advanced', '6–8 weeks',
    'The flagship project: a 10 t aerated bin with full instrumentation — eighteen grain temperatures on three strings, headspace and ambient humidity, carbon dioxide as an early spoilage indicator, bin mass on load cells, plenum pressure — an ESP32 node that samples and controls, and a Raspberry Pi service that stores every reading in SQLite with its raw value, its processed value, its unit, the calibration version used and a quality flag. Seventeen of the academy modules feed into it.',
    {
      geom: [
        ['Bin diameter', '2.60 m', 'Floor area 5.309 m².'],
        ['Grain depth', '2.51 m', 'Grain volume 13.33 m³.'],
        ['Capacity at 750 kg/m³', '9 998 kg', 'The design 10 t; the load cells measure the real figure, which is the point of fitting them.'],
        ['Aeration rate', '0.10 m³/min per tonne', '1.0 m³/min total, 60 m³/h, for cooling.'],
        ['Airflow per unit area', '0.188 m³/min per m²', 'Slightly higher than the 5 t bin because depth went up with diameter.'],
        ['Temperature strings', '3 strings × 6 sensors', 'Centre, half radius and near wall — eighteen points, which is enough to see a hot spot form rather than discover it.'],
        ['Sensor vertical spacing', '0.40 m', 'Close enough that a developing spot shows on at least two sensors before it is large.'],
        ['CO₂ sampling point', 'Headspace, with a 6 mm tube to a sensor outside the bin', 'The sensor lives outside the grain in clean air; only the sample goes in. Sensors buried in grain fail on dust and condensation.'],
        ['Load cells', '4 × 2 t shear beam under the bin legs', 'Mass is the one inventory measurement that does not depend on an assumed bulk density.'],
        ['Controller enclosure', 'IP65, 300 × 300 × 150 mm, outside the bin, shaded', 'Electronics in grain dust need a sealed enclosure, and the dust is explosible, so the enclosure is part of the safety case.']
      ],
      mats: [
        ['Bin shell and perforated floor', '2.60 m diameter, 10 % open floor, plenum 0.30 m', '1', 'Structure and air distribution'],
        ['Centrifugal aeration fan', 'Sized from the system curve, 230 V, with contactor and overload', '1', 'Aeration air'],
        ['ESP32 development board', 'ESP32-WROOM-32, 4 MB flash, with pin headers', '1', 'Measurement and control node'],
        ['DS18B20 sensors', 'Waterproof probe, 3 m lead, in stainless sheath', '18', 'Grain temperature, three strings of six'],
        ['One-wire bus resistor', '4.7 kΩ, metal film', '3', 'Bus pull-up, one per string'],
        ['SHT31 modules', 'I²C, ±2 % RH, with PTFE filter cap', '2', 'Headspace and ambient humidity'],
        ['NDIR CO₂ sensor', '0–10 000 ppm, UART, with sample tube and filter', '1', 'Early spoilage indicator'],
        ['Grain moisture probe', 'Capacitive probe with analog output, 0–3.3 V', '1', 'Spot moisture, calibrated against an oven reference'],
        ['Shear beam load cells', '2 t, IP67, with mounting kits', '4', 'Bin mass'],
        ['HX711 amplifier boards', '24-bit, one per cell or one 4-cell summing box', '1 set', 'Load cell signal conditioning'],
        ['Differential pressure sensor', '0–500 Pa, analog or I²C', '1', 'Plenum static pressure'],
        ['Opto-isolated relay module', '4-channel, 3.3 V logic, driving contactor coils only', '1', 'Fan, alarm and spare outputs'],
        ['Raspberry Pi', 'Pi 4 or Pi Zero 2 W with a quality power supply and a good SD card', '1', 'Logging service, SQLite database and local web view'],
        ['IP65 enclosure', '300 × 300 × 150 mm, with gland plate and clear lid', '1', 'Controller housing'],
        ['Cable glands', 'M16 and M20, IP68', '12', 'Every cable entry sealed'],
        ['DIN rail power supply', '24 V 2 A and 5 V 3 A, with a mains input filter', '1', 'Instrument power, separated from the motor circuit'],
        ['Surge protection', 'Type 2 SPD on the instrument supply, gas discharge on long sensor runs', '1 set', 'A bin is an earthed metal structure in an open field']
      ],
      ch: [
        ['T1', 'ds18b20', 'Grain temperature, string A, 6 points', 'Bin centre, 0.40 m spacing', 'The centre is where a spot forms, because that is where the fines and the poorest airflow are.'],
        ['T2', 'ds18b20', 'Grain temperature, string B, 6 points', 'Half radius, 0.40 m spacing', 'The comparison that distinguishes a spot from a season-wide warming.'],
        ['T3', 'ds18b20', 'Grain temperature, string C, 6 points', '0.30 m from the wall, 0.40 m spacing', 'Wall-side grain follows the sun. Without this string, solar heating looks like spoilage.'],
        ['T4', 'sht', 'Headspace temperature and humidity', 'Under the roof, shielded from direct sun', 'Headspace RH is a fast proxy for the moisture of the grain surface.'],
        ['T5', 'sht', 'Ambient temperature and humidity', 'Radiation shield, north side', 'Every aeration decision starts here.'],
        ['T6', 'ndir', 'Headspace carbon dioxide', 'Sampled from the headspace through a filtered tube', 'CO₂ rises before temperature does, because respiration produces gas before it produces enough heat to move a thermometer through grain. This is the earliest warning the system has.'],
        ['T7', 'an:moisture', 'Grain moisture probe', 'Inserted at 1.0 m depth through a sealed port', 'A continuous moisture indication, which is useful for trend and poor for absolute value until it is calibrated against an oven.'],
        ['T8', 'hx', 'Bin mass, 4 load cells summed', 'Under the four legs', 'Inventory and, over a season, a direct measurement of dry matter loss.'],
        ['T9', 'dp', 'Plenum static pressure', 'Plenum to atmosphere', 'Rising pressure at constant fan speed means the floor is blinding or the grain is packing.']
      ],
      out: [
        ['K1', 'dout', 'Aeration fan contactor', 'Fan motor through a contactor and overload, never directly'],
        ['K2', 'dout', 'Alarm beacon and sounder', 'Temperature trend alarm, CO₂ alarm, sensor failure'],
        ['K3', 'dout', 'Spare: recirculation or auger interlock', 'Wired as an interlock output, normally unused'],
        ['K4', 'dout', 'Sensor power switch', 'Cycles power to the CO₂ sensor and the moisture probe between readings to save energy and heat']
      ],
      steps: [
        ['Work through the sensor plan on paper first: every channel, its pin, its address and its depth.', 'The pin table from this project', 'A complete channel list with no pin used twice', 'Addressing eighteen one-wire sensors after they are buried in grain is impossible. Record each ROM address against its depth on the bench.'],
        ['Build and bench-test the controller: every sensor, on the bench, before anything is installed.', 'ESP32, breadboard, serial monitor', 'Every channel reading a plausible value, and NA when unplugged', 'A channel that reports a number when the sensor is unplugged is worse than no channel. Verify the missing-value path first.'],
        ['Calibrate the moisture probe against an oven reference at three moisture levels.', 'Oven, balance, probe', 'A calibration curve with a stated calibration version', 'Capacitive probes read differently per grain, per packing and per temperature. An uncalibrated probe is a trend indicator, not a measurement.'],
        ['Calibrate the load cells with known masses at four points.', 'Test masses, HX711', 'Linearity within 1 % of full scale, and a zero that returns', 'Calibrate with the bin empty and level, then never move a cell.'],
        ['Install the three temperature strings before filling, anchored at the top.', 'Cable, anchors, glands', 'Eighteen readings, each identified by depth and string', 'Anchor everything. Grain flow during discharge is strong enough to break a cable and bury a sensor.'],
        ['Mount the enclosure outside the bin, shaded, and gland every entry.', 'Drill, glands, sealant', 'IP65 maintained, no unsealed hole', 'Every hole you drill in the enclosure is a hole in the dust rating. Use glands, not grommets.'],
        ['Have a qualified electrician install the mains supply, fan contactor, SPD and earthing.', 'Licensed electrician', 'A tested installation with the overload set to the motor nameplate', 'Instrument circuits and motor circuits are separated, and the earth bond on a metal bin is not optional. This work is not a learner task.'],
        ['Set up the Raspberry Pi service and the SQLite schema, and check one row per reading.', 'Pi, service, sqlite3', 'Rows with raw value, processed value, unit, calibration version and quality flag', 'Store the raw value. A database that holds only processed values cannot be re-processed when you find the calibration was wrong.'],
        ['Run the whole system empty for 48 hours and check for gaps and resets.', 'Logger, journal', 'No missing intervals, no watchdog resets', 'Find the unreliable channel on an empty bin.'],
        ['Fill the bin evenly, levelling the peak, and record the fill mass from the load cells.', 'Spreader, logger', 'A measured mass within a few per cent of 10 t', 'The difference between the load cells and your bulk-density estimate is the most useful number you will get all season.'],
        ['Commission the control rules: aeration, alarm bands and sensor-failure handling.', 'Controller, logged ambient data', 'Rules behave on replayed data before they touch the fan', 'Replay first, run second. A control rule tested for the first time on real grain is tested on your grain.'],
        ['Run a full cooling cycle and watch the front cross all three strings.', 'Logger', 'A front moving upward on all three strings within similar run hours', 'A string where the front stalls marks an airflow problem at that radius, not a sensor problem.']
      ],
      tests: [
        ['Every channel reports honestly', 'Unplug each sensor in turn with the system running', 'The record shows NA and a quality flag for that channel, and no neighbouring channel changes'],
        ['Temperature accuracy', 'Compare all eighteen against a reference thermometer in a stirred water bath at two temperatures', 'Each within 1 °C, and the ones that are not are recorded with their offset'],
        ['Humidity accuracy', 'Salt-solution check at 75 % RH and 33 % RH', 'Within 3 percentage points, or a correction recorded with its calibration version'],
        ['CO₂ sensor check', 'Fresh outdoor air and an exhaled-breath sample', 'Outdoor reading near the current atmospheric level, breath reading in the thousands of ppm, and a return to baseline'],
        ['Mass accuracy', 'Add a known 100 kg to the full bin', 'Indicated change within 2 % of 100 kg'],
        ['Database integrity', 'Count rows per channel per day against the sample interval', 'The expected count, with every gap explained by a logged event'],
        ['Raw values are reprocessable', 'Change the calibration version and re-derive the processed values from the stored raw values', 'The new processed series is produced without re-reading the sensors — this is the test that proves the schema was right'],
        ['Control rule audit', 'Replay a season of ambient data through the rule', 'No run hour where the ambient EMC exceeds the grain moisture'],
        ['Early warning works', 'Bury a small sealed sample of deliberately wetted grain near a sensor and watch CO₂ and temperature', 'CO₂ rises measurably before the temperature does'],
        ['Power resilience', 'Cut mains for 10 minutes', 'The node recovers on its own, the log shows the outage, and no partial row is written']
      ],
      safety: [
        'This is the project where engulfment risk is real and routine. Nobody enters the bin. Entry, if it ever happens, is a permitted confined-space entry with atmosphere testing, lockout of the fan and every auger, a harness and lifeline, and a trained attendant. The academy stops at naming those requirements.',
        'A 10 t bin with aeration and augers is a grain dust environment. Dust is explosible: keep the installation clean, keep ignition sources out of the plenum, and specify electrical equipment appropriately for the location.',
        'Mains, a motor contactor, a surge protector and an earthed metal structure in an open field: the electrical installation is a qualified electrician job, including the earth bond and the lightning path.',
        'Lock out the fan and any auger before touching the floor, plenum, duct or sensor strings.',
        'The CO₂ reading is a spoilage indicator, not a safety instrument. Do not use it to decide whether the headspace is safe to breathe. It is not.',
        'The structure, its legs and the load cell mounts are a teaching design and have not been structurally verified. Ten tonnes on four load cells is a structural load path that a qualified engineer must sign.'
      ],
      hazard: ['Grain engulfment', 'Confined-space atmosphere', 'Grain dust explosion', 'Mains and motor circuits', 'Lightning and surge on a metal structure in the open', 'Rotating machinery', 'Structural load path through load cells'],
      calc: ['gs-silo-capacity', 'gs-airflow', 'gs-fan-power', 'gs-emc', 'gs-temp-trend', 'gs-loadcell', 'gs-volt-drop', 'gs-storage-time', 'gs-moisture', 'gs-cost'],
      ref: ['muir1985', 'gonzales2009', 'lawton1965', 'adams2021', 'nelson2011', 'nrc1981'],
      modules: ['GSA-C10-03', 'GSA-C10-05', 'GSA-C10-08', 'GSA-C11-05', 'GSA-C12-04', 'GSA-C15-05']
    });

  /* ------------------------------------------------------------------ P6 */
  P('GSA-P6', 'hybrid-12t', '12-Tonne Hybrid Storage Facility', 'bi-diagram-3', '12 t',
    'Hybrid', 'Advanced', '6–8 weeks',
    'Two cells under one roof: a 6 t aerated cell for grain that is still conditioning and moving, and a 6 t hermetic cell for grain that is dry, finished and being held. The project teaches the decision rather than the structure — which grain belongs in which cell, when grain moves between them, and why the two methods are incompatible in a single cell and complementary in a pair.',
    {
      geom: [
        ['Cell A, aerated', '2.00 m diameter × 2.55 m grain depth, 8.01 m³, 6 006 kg', 'The working cell: grain arrives here, is cooled and dried down, and is inspected often.'],
        ['Cell B, hermetic', '2.00 m diameter × 2.55 m grain depth, lined and sealed, 6 006 kg', 'The holding cell: dry grain goes in, the liner is sealed, and it is left alone.'],
        ['Total capacity', '12 012 kg', 'Two equal cells, so a full transfer fills one exactly.'],
        ['Shared roof', '5.5 × 3.0 m, with 0.5 m overhang', 'One structure, two independent cells underneath it.'],
        ['Transfer route', 'Portable auger or bucket elevator, 0.15 m, with guards', 'The transfer is the moment grain gets damaged and dust gets airborne. Design it, do not improvise it.'],
        ['Cell A aeration', '0.10 m³/min per tonne, 0.60 m³/min', 'Cooling only. Drying at this scale is a separate dryer, not a bigger fan.'],
        ['Cell B liner', '200 µm multilayer liner against the shell, sealed at the lid', 'The hermetic seal is the liner, not the metal shell. No metal cell is airtight.'],
        ['Moisture gate for transfer', '13.0 % wet basis or drier', 'The single rule that makes the hybrid work: nothing enters Cell B above the gate, ever.']
      ],
      mats: [
        ['Bin shell and floor, Cell A', '2.00 m, perforated floor 10 % open, 0.25 m plenum', '1', 'Aerated cell'],
        ['Bin shell, Cell B', '2.00 m, solid floor, sealed lid with gasket', '1', 'Hermetic cell'],
        ['Hermetic liner', '200 µm multilayer, fitted to the shell', '1', 'The actual gas barrier'],
        ['Aeration fan with contactor', 'Sized from the Cell A system curve', '1', 'Cooling air'],
        ['Portable auger', '0.15 m, guarded, with a certified guard on every intake', '1', 'Cell-to-cell transfer'],
        ['Temperature cables', '6 × DS18B20 per cell', '2', 'Grain temperature in both cells'],
        ['SHT31 modules', 'I²C, with filter caps', '3', 'Cell A headspace, Cell B headspace, ambient'],
        ['NDIR CO₂ sensor', '0–10 000 ppm, UART, sampled from Cell B', '1', 'Hermetic cell monitoring — in a sealed cell CO₂ is the primary indicator'],
        ['Oxygen sensor', 'Electrochemical, 0–25 %, sampled from Cell B', '1', 'Confirms the hermetic mechanism directly, and it is the reading that proves the seal'],
        ['Controller and enclosure', 'ESP32 node, IP65 enclosure, glands', '1', 'Shared controller for both cells'],
        ['Roof structure', 'Steel frame, sheet roof, 0.5 m overhang', '1', 'Weather protection for both cells and the transfer route']
      ],
      ch: [
        ['A1', 'ds18b20', 'Cell A grain temperature, 6 points', 'Centre, 0.4 m spacing', 'The working cell: temperature is the control variable.'],
        ['A2', 'sht', 'Cell A headspace', 'Under the roof of Cell A', 'Watches the surface layer during aeration.'],
        ['A3', 'dp', 'Cell A plenum pressure', 'Plenum to atmosphere', 'Airflow health.'],
        ['B1', 'ds18b20', 'Cell B grain temperature, 6 points', 'Centre, 0.4 m spacing', 'The sealed cell should be quiet. Any rise is the alarm.'],
        ['B2', 'sht', 'Cell B headspace', 'Under the sealed lid', 'A sealed cell humidity should settle and stay settled.'],
        ['B3', 'ndir', 'Cell B carbon dioxide', 'Sampled through a sealed port', 'In hermetic storage CO₂ rising past the expected plateau means respiration that is not just insects.'],
        ['B4', 'o2', 'Cell B oxygen', 'Sampled through the same port', 'Falling oxygen is the hermetic mechanism working. Oxygen that stops falling or recovers means the seal has failed.'],
        ['E1', 'sht', 'Ambient', 'Radiation shield outside', 'The reference for every decision in Cell A.']
      ],
      out: [
        ['K1', 'dout', 'Cell A aeration fan contactor', 'Fan motor through contactor and overload'],
        ['K2', 'dout', 'Alarm beacon', 'Cell B seal failure, either cell temperature trend, sensor failure'],
        ['K3', 'dout', 'Transfer interlock', 'Prevents the auger running while the Cell B lid is sealed and logged as sealed']
      ],
      steps: [
        ['Design the two cells and set the transfer rule in writing before building anything.', 'This design, gs-silo-capacity', 'Two sized cells and a written moisture gate', 'The transfer rule is the design. A hybrid run without it is a hermetic cell full of wet grain.'],
        ['Build Cell A as an aerated bin, following the 5 t project sequence.', 'As for GSA-P4', 'A commissioned aerated cell', 'Same hazards as the aerated project, including the electrician requirement.'],
        ['Build Cell B with a solid floor and fit the liner against the shell.', 'Liner, sealant, gasket', 'A liner with no punctures, sealed at the lid', 'No tools or fasteners inside the liner after it is fitted.'],
        ['Install the sampling ports for CO₂ and oxygen in the Cell B lid.', 'Bulkhead fittings, sealant', 'Two sealed ports with plugs', 'Every port is a leak path. Two is already two more than the seal wants.'],
        ['Install the shared controller and wire both cells back to it.', 'Enclosure, glands, cable', 'All channels reading, both cells identified', 'Label every cable at both ends. A hybrid facility with unlabelled cable is a facility nobody can fault-find.'],
        ['Guard the transfer auger and fit the interlock.', 'Guards, interlock wiring', 'No unguarded intake anywhere; interlock proven', 'An unguarded auger intake takes a limb in under a second. This is the hazard that actually happens.'],
        ['Fill Cell A, cool it, and dry it to the gate moisture.', 'Fan, logger, moisture meter', 'Grain at or below 13.0 % wet basis, measured on five sampled points', 'One sample is not a measurement. Average five, and use the highest, not the mean, against the gate.'],
        ['Transfer to Cell B only when the gate is met, and record the transfer.', 'Auger, logbook', 'A recorded transfer with mass, moisture and date', 'The record is what lets the next person trust the sealed cell without opening it.'],
        ['Seal Cell B and begin the oxygen and CO₂ log.', 'Liner closure, sensors', 'Oxygen falling, CO₂ rising, both settling to a plateau', 'Watch the first week closely: that is when a bad seal shows.'],
        ['Run both cells through a season, logging each on its own rules.', 'Controller, logger', 'Cell A cooled on ambient rules, Cell B quiet and sealed', 'Resist aerating Cell B. Ventilating a hermetic cell is the one action that destroys its entire mechanism.']
      ],
      tests: [
        ['Cell B seal is real', 'Log oxygen for 14 days after sealing', 'Oxygen falls and stays low; a recovery toward 21 % is a leak, and the leak is almost always a port or the lid gasket'],
        ['CO₂ and oxygen agree', 'Plot the two against each other over the first 14 days', 'They move inversely and roughly stoichiometrically; a disagreement means one sensor is wrong'],
        ['The moisture gate was enforced', 'Audit the transfer records against the moisture measurements', 'No transfer above 13.0 %, with five sample points recorded per transfer'],
        ['Cell A cooling works', 'Front progression on the six-point string over a cooling cycle', 'A front that reaches the top within the predicted run hours'],
        ['Transfer loss', 'Mass out of Cell A against mass into Cell B, and a broken-kernel count before and after', 'Mass loss under 1 %, and a broken-kernel increase under 1 percentage point — augers break grain, and a fast auger breaks more'],
        ['Interlock works', 'Attempt to start the auger with Cell B logged as sealed', 'The auger does not start, and the attempt is logged'],
        ['Both cells, one controller', 'Fail a Cell A sensor and confirm Cell B logging is unaffected', 'Cell B channels keep their interval and their quality flags']
      ],
      safety: [
        'Cell B is a sealed, oxygen-depleted vessel large enough to enter, which makes it the most dangerous object in this academy. It must be physically secured against entry, labelled as an oxygen-deficient atmosphere, and never opened with a person above the opening. Low-oxygen atmospheres cause unconsciousness without warning and without discomfort.',
        'Grain engulfment applies to both cells. Nobody enters either one.',
        'The transfer auger is the mechanical hazard that injures people most often in grain handling. Every intake guarded, power locked out for any clearing, and never a hand or a foot used to feed it.',
        'Grain dust explosion risk is higher in a facility with transfer equipment than in a static store. Keep it clean and keep ignition sources out.',
        'Mains, contactor and interlock wiring: qualified electrician, tested, earthed.',
        'Neither cell nor the shared roof has been structurally verified in this design.'
      ],
      hazard: ['Oxygen-deficient confined space', 'Grain engulfment', 'Auger entanglement', 'Grain dust explosion', 'Mains and motor circuits', 'Structural loading'],
      calc: ['gs-silo-capacity', 'gs-hermetic-bag', 'gs-airflow', 'gs-fan-power', 'gs-emc', 'gs-storage-time', 'gs-auger', 'gs-cost'],
      ref: ['njoroge2017', 'muir1985', 'abadia2023', 'thompson1972', 'nrc1981'],
      modules: ['GSA-C03-09', 'GSA-C14-04', 'GSA-C15-06']
    });

  /* ------------------------------------------------------------------ P7 */
  P('GSA-P7', 'monitoring-install', 'Monitoring and Control Installation', 'bi-hdd-network', 'Any store',
    'Electronics', 'Advanced', '3–4 weeks',
    'The electronics on their own: an ESP32 measurement node, a Raspberry Pi logging service with a SQLite database, a sealed enclosure, clean power, surge protection and a wiring discipline, built as a retrofit that can be added to any of the six storage projects or to a store that already exists. This is the project that the software, electrical and AI courses all point at.',
    {
      geom: [
        ['Node enclosure', 'IP65, 300 × 300 × 150 mm, gland plate on the bottom face', 'Glands on the bottom so water runs away from them rather than into them.'],
        ['Mounting position', 'Outside the store, shaded, 1.4 m above ground, within sight of the fan', 'Shaded because an enclosure in the sun cooks its own electronics and its own ambient sensor.'],
        ['Maximum one-wire run', '20 m total bus length, 4.7 kΩ pull-up per bus', 'Beyond that, split into separate buses rather than pushing one. A marginal one-wire bus fails intermittently, which is the worst way to fail.'],
        ['Maximum analog run', '3 m, shielded, shield earthed at the controller end only', 'A long analog run next to a motor cable is an antenna. One end of the shield, or you have built a ground loop.'],
        ['Sensor supply', '5 V 3 A and 3.3 V, derived locally, separate from the motor circuit', 'Instrument power and motor power share only the earth.'],
        ['Sample interval', '60 s for temperature and humidity, 300 s for CO₂, 3600 s for mass', 'Matched to how fast each quantity actually changes. Sampling grain temperature every second produces noise and wears the SD card out.'],
        ['Database growth', 'About 1.5 million rows per year for a 30-channel store at these intervals', 'One row per reading. Size the storage and the backup for that before you start, not after the card fills.']
      ],
      mats: [
        ['ESP32-WROOM-32 board', '4 MB flash, with headers and a reliable USB-UART', '1', 'Measurement and control node'],
        ['Raspberry Pi', 'Pi 4 2 GB or Pi Zero 2 W, with a quality supply and an industrial SD card', '1', 'Logging service and database'],
        ['IP65 enclosure with gland plate', '300 × 300 × 150 mm, clear lid', '1', 'Housing'],
        ['DIN rail, terminals and ferrules', '35 mm rail, 24 terminals, ferrule kit', '1 set', 'Every conductor ferruled and terminated, not twisted'],
        ['DIN power supply', '24 V 2 A and a 5 V 3 A step-down', '1', 'Instrument power'],
        ['Surge protection', 'Type 2 SPD on the supply, gas discharge tubes on sensor runs leaving the enclosure', '1 set', 'Field installations get struck, directly or nearby'],
        ['Opto-isolated relay module', '4-channel, 3.3 V logic compatible', '1', 'Control outputs to contactor coils'],
        ['Cable glands', 'M16, M20, IP68, with blanking plugs for spares', '12', 'Sealed entries'],
        ['Shielded instrument cable', '4-core, 0.5 mm², shielded, UV stable', '50 m', 'Sensor runs'],
        ['UPS or supercapacitor hold-up', 'Enough for a clean shutdown of the Pi', '1', 'An SD card corrupted by a hard power cut is the commonest failure of a Pi logger'],
        ['Real-time clock module', 'DS3231 with battery', '1', 'Correct timestamps with no network — in an offline installation the clock is not free'],
        ['Label printer or markers', 'Permanent, weatherproof', '1', 'Every cable labelled at both ends']
      ],
      ch: [
        ['Any', 'ds18b20', 'One-wire temperature buses', 'Up to 3 buses, up to 10 sensors each', 'The backbone channel of every store. Addresses recorded against positions before installation.'],
        ['Any', 'sht', 'I²C temperature and humidity', 'Up to 2 on one bus, more with a multiplexer', 'The two SHT31 addresses are fixed, so a third needs a multiplexer or a second bus. Plan this before buying three.'],
        ['Any', 'ndir', 'UART carbon dioxide', 'One UART', 'Sampled from the headspace, sensor outside the grain.'],
        ['Any', 'an', 'Analog inputs', 'Up to 4 on ADC1', 'ESP32 ADC2 is unavailable while Wi-Fi is on. Use ADC1 only, and know that the ESP32 ADC is non-linear enough to need a calibration curve of its own.'],
        ['Any', 'hx', 'Load cell channels', 'HX711, one clock and one data pin per board', 'Mass channels, sampled slowly.'],
        ['Any', 'din', 'Digital inputs', 'Lid switches, interlocks, fan run feedback', 'Fan run feedback is what distinguishes a fan that was commanded from a fan that ran.'],
        ['Any', 'dout', 'Relay outputs', 'Fan contactor, alarm, interlocks', 'The node switches coils, never loads.']
      ],
      out: [
        ['K1', 'dout', 'Fan contactor coil', 'Aeration or drying fan, through its own contactor and overload'],
        ['K2', 'dout', 'Alarm beacon and sounder', 'Any alarm condition, including sensor failure and node silence'],
        ['K3', 'dout', 'Interlock output', 'Equipment that must not run during a given state'],
        ['K4', 'dout', 'Sensor power switching', 'Cycles power to sensors that only need it at sample time']
      ],
      steps: [
        ['Draw the channel list, the pin table and the wiring schedule before buying anything.', 'The generated pin and wiring tables', 'Every channel assigned a pin, a cable and a terminal', 'ESP32 pin selection has real constraints: strapping pins, input-only pins and the ADC2 and Wi-Fi conflict. The pin table in this project exists because getting it wrong means rebuilding.'],
        ['Build the enclosure: rail, terminals, power supply, SPD, relays.', 'DIN rail, ferrule crimper', 'A laid-out enclosure with every conductor ferruled and labelled', 'Crimped ferrules, not twisted conductors. Terminals loosen on twisted strands and a loose terminal in a field installation is a fire.'],
        ['Bench-build the node and read every sensor type on the bench.', 'ESP32, serial monitor', 'Each channel type proven, each failure path proven', 'Test the unplugged case for every channel. The firmware must report NA rather than a plausible number.'],
        ['Record every one-wire ROM address against its intended position.', 'Address scan sketch, notebook', 'An address-to-position table', 'Do it now. After installation the only way to identify a sensor is to heat it with your hand and watch the log, which works but is slow and ambiguous with eighteen of them.'],
        ['Install the Pi, the service and the SQLite schema with one row per reading.', 'Pi, Python, sqlite3', 'Rows carrying raw value, processed value, unit, calibration version and quality status', 'The schema is the part you cannot change later without losing the past. Get raw-plus-processed right at the start.'],
        ['Set up the real-time clock and prove timestamps survive a power cut.', 'DS3231, power cut test', 'Correct time after a cold start with no network', 'An offline logger with a drifting clock produces data nobody can align with the weather.'],
        ['Have a qualified electrician make the mains connection, the earth and the contactor wiring.', 'Licensed electrician', 'A tested installation, earthed, with the fan overload set', 'The node is extra-low voltage; the thing it switches is not. The boundary between those two is where this work is handed over.'],
        ['Run the sensor cables, keeping them away from motor cables and crossing at right angles.', 'Cable, glands, ties', 'No parallel run alongside a motor cable', 'A parallel run beside a fan cable induces noise on an analog channel that looks exactly like a real signal changing.'],
        ['Commission channel by channel, comparing each against a hand instrument.', 'Reference thermometer, hygrometer, meter', 'Every channel within its stated tolerance, with offsets recorded', 'Record the offsets with a calibration version rather than correcting them silently in the firmware.'],
        ['Set up the backup: a nightly database copy to a second medium.', 'Script, USB drive', 'A restorable backup, and a restore you have actually performed', 'A backup that has never been restored is not a backup. Restore it once, on purpose.'],
        ['Run a 7-day soak test and audit the data for gaps.', 'Logger, journal', 'Expected row counts, no unexplained gaps, no resets', 'This is the test that finds the marginal one-wire bus and the gland that leaks.']
      ],
      tests: [
        ['Pin assignment is valid', 'Check every assigned pin against the ESP32 strapping, input-only and ADC2 constraints', 'No channel on a strapping pin, no output on an input-only pin, no analog channel on ADC2'],
        ['Every channel fails honestly', 'Disconnect each sensor in turn', 'NA and a quality flag, no invented value, no effect on other channels'],
        ['Timestamps are sound', 'Cold-start the system with no network', 'Correct time from the RTC, and the log marks the restart'],
        ['Database schema holds the raw value', 'Re-derive processed values from stored raw values with a new calibration version', 'A complete reprocessed series without touching the sensors'],
        ['Noise immunity', 'Log analog channels with the fan running and stopped', 'No step change in the analog channels when the contactor pulls in'],
        ['Enclosure sealing', 'Hose test the enclosure, then inspect after a month in the field', 'Dry inside, no dust ingress at the gland plate'],
        ['Power resilience', 'Ten mains interruptions of varying length', 'Clean recovery every time, no SD corruption, no partial rows'],
        ['Backup and restore', 'Restore last night backup to a spare card and query it', 'A working database with the expected row count'],
        ['Alarm reaches a person', 'Trigger each alarm condition including node silence', 'Beacon and sounder operate, and a silent node is itself an alarm']
      ],
      safety: [
        'The boundary between the extra-low-voltage node and the mains it controls is the safety-critical part of this project. The node switches contactor coils only. A qualified electrician makes every mains connection, sets the motor overload, fits the disconnect and proves the earth.',
        'Grain stores are dusty, and grain dust is explosible. The enclosure rating, the cleanliness of the installation and the choice of equipment for a dusty location are part of the safety case, not accessories to it.',
        'A metal store in an open field is a lightning target. Surge protection on the supply and on long sensor runs protects the equipment; the earthing and bonding that protects people is the electrician work above.',
        'Lock out the fan and any conveying equipment before working on cables, floors or sensors. A relay output that can start a fan is a relay output that can start a fan while your hand is in it.',
        'This installation monitors. It does not make a store safe to enter, and no reading it produces authorizes entry.'
      ],
      hazard: ['Mains and motor circuits', 'Grain dust explosion', 'Lightning and surge', 'Unexpected equipment start-up', 'Working at height during cable installation'],
      calc: ['gs-volt-drop', 'gs-loadcell', 'gs-temp-trend', 'gs-moisture', 'gs-cost'],
      ref: ['gonzales2009', 'muir1985', 'nelson2011', 'nrc1981'],
      modules: ['GSA-C10-10', 'GSA-C11-07', 'GSA-C12-06', 'GSA-C12-09', 'GSA-C13-05', 'GSA-C15-07']
    });

  /* ------------------------------------------------------------------ exports */
  G.projects = PROJECTS;
  G.project = function (key) {
    for (var i = 0; i < PROJECTS.length; i++) {
      if (PROJECTS[i].id === key || PROJECTS[i].slug === key) return PROJECTS[i];
    }
    return null;
  };
  G.projectCount = function () { return PROJECTS.length; };
  G.channelCount = function (p) { return (p.ch || []).length + (p.out || []).length; };

  /* Channel kinds used by the project records, and what the generator does with each. */
  G.kinds = {
    sht: ['I²C temperature and humidity', 'SHT31 on the shared I²C bus, read as two values from one device'],
    ds18b20: ['One-wire temperature string', 'A chain of DS18B20 probes on one data pin with a 4.7 kΩ pull-up, each identified by ROM address'],
    ndir: ['UART carbon dioxide', 'NDIR sensor polled over a hardware UART, sampled from the headspace through a filtered tube'],
    o2: ['Electrochemical oxygen', 'Amplified cell on an analog input; cells age and need recalibration, and they expire'],
    'an:moisture': ['Analog grain moisture probe', 'Capacitive probe into an ADC1 input, converted through a per-grain calibration curve'],
    an: ['Analog input', 'ADC1 only on the ESP32, with a calibration curve for the ADC itself'],
    hx: ['Load cell channel', 'HX711 24-bit amplifier, clock and data pins, averaged over several conversions'],
    dp: ['Differential pressure', 'Plenum-to-atmosphere sensor on an analog or I²C input'],
    din: ['Digital input', 'Lid switch, interlock or fan run feedback, debounced in firmware'],
    dout: ['Relay output', 'Opto-isolated relay driving a contactor coil, never a load directly']
  };

  G.projectNote = 'Every project record on this page is a teaching design. No unit has been built, no structure has been load-tested, and no drawing here has been checked by a structural engineer or an electrician. The dimensions are arithmetically consistent with the stated capacity and the stated bulk density, and that is the only claim being made for them.';
})();
