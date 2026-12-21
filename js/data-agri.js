/* AgroRobot Academy — integrated agriculture tutorial: the farm cycle from soil to harvest, livestock, residues
   and back to the soil. Each stage teaches the agricultural science first, then links the robots, sensors,
   calculators, explainers and courses on this site that belong to it.
   Original content, CC BY 4.0. Worked examples use stated, illustrative numbers (not field data); their
   results are computed by the functions below so the tests can check them. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  function r(x, d) { var p = Math.pow(10, d || 0); return Math.round(x * p) / p; }
  function fmt(x, d) { return r(x, d).toLocaleString('en-GB', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }

  var S = [];

  S.push({ id: 'soil', n: 1, dept: 'A', icon: 'bi-layers', title: 'Know your soil', short: 'Soil',
    why: 'Everything a crop takes up (water, nutrients, anchorage) comes through the soil. Measuring it first tells you what the land can grow and what it needs.',
    concepts: [
      ['Texture', 'The proportions of sand, silt and clay. Sandy soils drain fast and hold little water; clay soils hold water and nutrients but drain slowly and compact easily.'],
      ['Soil water', 'Gravimetric water content is the mass of water per mass of dry soil. Volumetric content (θv) is water volume per soil volume; θv = gravimetric content × dry bulk density ÷ density of water.'],
      ['pH', 'A measure of acidity. Most crops grow best in slightly acid to neutral soil; outside its range a crop cannot take up some nutrients even when they are present.'],
      ['Organic matter', 'Decomposed plant and animal material. It holds water and nutrients, feeds soil life and improves structure. Residues and manure (stage 11) rebuild it.'],
      ['Variability', 'Soil changes over short distances. A few samples per field average this out; many geo-referenced measurements make a map that shows where the land differs.']],
    example: { title: 'Soil water from an oven-dry sample', given: 'A 125 g moist soil sample weighs 100 g after drying at 105 °C. Dry bulk density 1.3 g/cm³.',
      compute: function () { var wet = 125, dry = 100, rho = 1.3, g = (wet - dry) / dry, v = g * rho; return { g: g, v: v,
        steps: ['Water = 125 − 100 = 25 g', 'Gravimetric content = 25 ÷ 100 = ' + fmt(g * 100) + ' %', 'Volumetric content θv = 0.25 × 1.3 ÷ 1.0 = ' + fmt(v, 3) + ' (' + fmt(v * 100, 1) + ' % by volume)'] }; } },
    practice: ['Take samples on a grid, at a fixed depth, and record the position of each.', 'Calibrate moisture sensors against oven-dry samples from the same soil (the robot tutorials’ section 19 shows how).', 'Send samples to a laboratory for nutrients; use field probes for trends, not for fertiliser decisions on their own.'],
    safety: ['Soil can carry pathogens and, near old sites, contamination: wear gloves and wash hands.', 'Check for buried cables and pipes before augering.'],
    calcs: [['bm-moisture', 'Moisture: wet ↔ dry basis'], ['cal-2pt', 'Two-point sensor calibration']], sensors: [], explainers: ['divider'], courses: ['crs-agri-water-soil', 'crs-engineering-maths'],
    quiz: [['A sample has 30 g of water and 120 g of dry soil. What is its gravimetric water content?', '30 ÷ 120 = 0.25, i.e. 25 %. Always divide by the DRY mass.'],
      ['Why is a single soil sample a poor basis for a whole-field decision?', 'Soil varies across a field. One sample describes one spot; a grid of samples (or a map) shows the variation.']],
    next: 'plant' });

  S.push({ id: 'plant', n: 2, dept: 'B', icon: 'bi-flower1', title: 'Plan and plant', short: 'Planting',
    why: 'The number of plants, their spacing and their depth set the ceiling for yield. Mistakes at planting cannot be fixed later in the season.',
    concepts: [
      ['Plant population', 'Plants per hectare = 10 000 m² ÷ (row spacing × in-row spacing). Too few wastes land; too many plants compete for light, water and nutrients.'],
      ['Seed rate', 'Seeds to sow = target population ÷ expected emergence. Emergence depends on seed quality (germination test) and field conditions.'],
      ['Sowing depth', 'Deep enough to reach moisture, shallow enough for the seedling to emerge. Small seeds are sown shallower than large ones.'],
      ['Transplanting', 'Raising seedlings in trays, then planting them out, gives an even stand and a head start; it costs labour, which is where machines help.'],
      ['Timing', 'Soil temperature and moisture decide when seed can germinate. Sowing into cold or wet soil lowers emergence.']],
    example: { title: 'Plant population and seed needed', given: 'Rows 0.75 m apart, plants 0.20 m apart in the row, expected emergence 90 %.',
      compute: function () { var a = 0.75 * 0.20, pop = 10000 / a, seeds = pop / 0.9; return { pop: pop, seeds: seeds,
        steps: ['Area per plant = 0.75 × 0.20 = 0.15 m²', 'Population = 10 000 ÷ 0.15 = ' + fmt(pop) + ' plants/ha', 'Seeds = ' + fmt(pop) + ' ÷ 0.90 = ' + fmt(seeds) + ' seeds/ha'] }; } },
    practice: ['Do a germination test (e.g. 100 seeds on damp paper) before sowing and use its result in the seed rate.', 'Check spacing and depth in the first 20 m of every row and adjust.', 'Record what was sown where; later stages (and robots) use those positions.'],
    safety: ['Treated seed can carry pesticide dressings: gloves, no eating or drinking, follow the bag label.', 'Keep hands clear of seed meters and transplanting fingers while powered.'],
    calcs: [], sensors: [], explainers: ['encoder', 'skidsteer'], courses: ['crs-agri-water-soil', 'crs-mechanical-basics'],
    quiz: [['Rows are 0.5 m apart and plants 0.25 m apart. How many plants per hectare?', '10 000 ÷ (0.5 × 0.25) = 10 000 ÷ 0.125 = 80 000 plants/ha.'],
      ['Your germination test gives 80 %. How does that change the seed rate?', 'Divide the target population by 0.80: you sow 25 % more seeds than plants you want.']],
    next: 'water' });

  S.push({ id: 'water', n: 3, dept: 'C', icon: 'bi-droplet', title: 'Water the crop', short: 'Water',
    why: 'Water is usually the first limit on growth. Applying the right amount at the right time saves water and energy and avoids both drought stress and waterlogging.',
    concepts: [
      ['Evapotranspiration', 'Water lost from soil and leaves. Reference evapotranspiration (ET₀) comes from weather data (FAO-56 Penman–Monteith is the standard method).'],
      ['Crop coefficient', 'Crop water use ETc = Kc × ET₀. Kc is low for young crops, highest at full cover and falls again near maturity.'],
      ['Depth and volume', '1 mm of water over 1 hectare is 10 m³. This converts a depth from the weather into a volume for a pump or tank.'],
      ['Application efficiency', 'Not all water applied reaches the roots. Drip systems lose less than sprinklers; gross water = net need ÷ efficiency.'],
      ['Scheduling', 'Irrigate when soil water falls to a set fraction of plant-available water, measured with sensors or estimated with a water balance.']],
    example: { title: 'Daily irrigation volume', given: 'ET₀ = 5 mm/day, Kc = 1.1, field 1 ha, drip system efficiency 90 %.',
      compute: function () { var etc = 5 * 1.1, net = etc * 10, gross = net / 0.9; return { etc: etc, net: net, gross: gross,
        steps: ['ETc = 1.1 × 5 = ' + fmt(etc, 1) + ' mm/day', 'Net volume = 5.5 mm × 10 m³ per mm·ha = ' + fmt(net) + ' m³/day', 'Gross volume = 55 ÷ 0.90 = ' + fmt(gross, 1) + ' m³/day'] }; } },
    practice: ['Measure what you apply: a flow meter on the line, a jug under a dripper.', 'Place moisture sensors in the root zone of representative plants, not at the field edge.', 'Look for leaks and blocked emitters every week: flow with all valves closed means a leak.'],
    safety: ['Keep mains power and water apart: RCD/GFCI protection, IP-rated enclosures, 12 V wherever possible.', 'Drinking-water supplies need backflow protection if fertiliser is injected.'],
    calcs: [], sensors: ['sapflow'], explainers: ['pwm', 'fuse'], courses: ['crs-agri-water-soil'],
    quiz: [['How many cubic metres is 8 mm of water on 2.5 ha?', '8 × 10 × 2.5 = 200 m³.'],
      ['Why does Kc change during the season?', 'A small crop covers little ground and transpires little; at full canopy it uses the most water; near maturity transpiration falls again.']],
    next: 'weeds' });

  S.push({ id: 'weeds', n: 4, dept: 'D', icon: 'bi-scissors', title: 'Control weeds and look after the crop', short: 'Weeds',
    why: 'Weeds take light, water and nutrients. Each crop has a critical period when weed competition costs the most yield; control matters most then.',
    concepts: [
      ['Critical period of weed control', 'The window, usually early in the season, during which weeds must be kept down to avoid yield loss. Before and after it, weeds matter less.'],
      ['Integrated weed management', 'Combining methods: rotation, cover, competitive varieties, mechanical removal and targeted herbicide, so no single method is relied on.'],
      ['Mechanical control', 'Hoes, tines and cutters remove weeds between rows. Within the row, weeds are close to the crop and need precise tools or guidance.'],
      ['Herbicide resistance', 'Repeated use of one mode of action selects for resistant weeds. Rotating methods slows this down.'],
      ['Crop care', 'Pruning, thinning and training plants to the right number and shape: done at the right stage, it improves quality and yield.']],
    example: { title: 'Weed density from quadrat counts', given: 'Four throws of a 0.5 m × 0.5 m quadrat count 3, 5, 2 and 6 weeds.',
      compute: function () { var c = [3, 5, 2, 6], mean = c.reduce(function (a, b) { return a + b; }, 0) / c.length, dens = mean / 0.25; return { mean: mean, density: dens,
        steps: ['Mean count = (3 + 5 + 2 + 6) ÷ 4 = ' + fmt(mean) + ' weeds per quadrat', 'Quadrat area = 0.5 × 0.5 = 0.25 m²', 'Density = 4 ÷ 0.25 = ' + fmt(dens) + ' weeds/m²'] }; } },
    practice: ['Scout weeds by species and growth stage; small weeds are far easier to control.', 'Throw quadrats at random positions (or on a grid), not where weeds look worst.', 'Record which method was used where, and the result two weeks later.'],
    safety: ['Rotating tines and blades: guards, lock-out before touching, hands clear.', 'Herbicides only as the product label and local law allow, with the label PPE.'],
    calcs: [], sensors: [], explainers: ['skidsteer', 'hbridge', 'precrec'], courses: ['crs-mechanical-basics'],
    quiz: [['Three 0.25 m² quadrats count 4, 8 and 6 weeds. Density?', 'Mean 6 per quadrat ÷ 0.25 m² = 24 weeds/m².'],
      ['Why combine several weed-control methods?', 'No single method is complete, and relying on one (especially one herbicide mode of action) selects for weeds that survive it.']],
    next: 'monitor' });

  S.push({ id: 'monitor', n: 5, dept: 'E', icon: 'bi-eye', title: 'Monitor crop health', short: 'Monitoring',
    why: 'Problems caught early are cheaper to fix. Regular, consistent observation (by people, sensors and cameras) turns guesses into evidence.',
    concepts: [
      ['Scouting', 'Walking the field on a pattern, recording what you see and where. Consistency matters more than speed.'],
      ['Disease triangle', 'Disease needs a susceptible host, a pathogen and a favourable environment together. Remove one and the disease does not develop.'],
      ['NDVI', 'Normalised difference vegetation index = (NIR − Red) ÷ (NIR + Red). Healthy leaves reflect much near-infrared and absorb red, so NDVI is high over dense green canopy.'],
      ['Plant water status', 'Sap flow and stem diameter (dendrometers) show how a plant responds to water supply during the day.'],
      ['Thresholds', 'Act when a pest or disease passes an economic or action threshold, not at the first sighting.']],
    example: { title: 'NDVI from two reflectance readings', given: 'Near-infrared reflectance 0.50, red reflectance 0.08.',
      compute: function () { var nir = 0.5, red = 0.08, v = (nir - red) / (nir + red); return { ndvi: v,
        steps: ['NIR − Red = 0.50 − 0.08 = 0.42', 'NIR + Red = 0.58', 'NDVI = 0.42 ÷ 0.58 = ' + fmt(v, 3)] }; } },
    practice: ['Image or scout at the same time of day and with the same settings each time.', 'Confirm what a sensor or camera flags by looking at the plant.', 'Keep photos with date, position and notes: they become a dataset (tutorial section 16).'],
    safety: ['Plant material from diseased crops can spread disease: clean boots and tools between fields or houses.'],
    calcs: [], sensors: ['ndvi', 'sapflow', 'dendrometer'], explainers: ['precrec'], courses: ['crs-engineering-maths'],
    quiz: [['NIR = 0.40 and Red = 0.10. What is NDVI?', '(0.40 − 0.10) ÷ (0.40 + 0.10) = 0.30 ÷ 0.50 = 0.60.'],
      ['A fungus is present but the weather stays dry and the disease does not develop. Which side of the disease triangle is missing?', 'The favourable environment (most fungal diseases need leaf wetness or high humidity).']],
    next: 'nutrients' });

  S.push({ id: 'nutrients', n: 6, dept: 'F', icon: 'bi-moisture', title: 'Feed and protect the crop', short: 'Nutrients & spraying',
    why: 'Nutrients and crop protection products are costly and can harm water, soil life and people if misapplied. Accurate, targeted application is the goal.',
    concepts: [
      ['4R nutrient stewardship', 'Right source, right rate, right time, right place: the framework for applying fertiliser.'],
      ['N–P–K', 'Nitrogen, phosphorus and potassium are the main nutrients. A fertiliser’s grade gives its percentage of each (by mass, P and K usually as P₂O₅ and K₂O).'],
      ['Product rate', 'Product needed = nutrient needed ÷ nutrient fraction. For example urea is 46 % N.'],
      ['Sprayer calibration', 'Application rate (L/ha) = 600 × nozzle flow (L/min) ÷ (speed (km/h) × nozzle spacing (m)). Check it with water before every season.'],
      ['Integrated pest management', 'Prevent, monitor, then act on thresholds, preferring targeted and non-chemical measures; pesticides only as the label allows.']],
    example: { title: 'Fertiliser and sprayer rates', given: 'Need 120 kg N/ha from urea (46 % N). Sprayer: 0.8 L/min per nozzle, 6 km/h, nozzles 0.5 m apart.',
      compute: function () { var urea = 120 / 0.46, lha = 600 * 0.8 / (6 * 0.5); return { urea: urea, lha: lha,
        steps: ['Urea = 120 ÷ 0.46 = ' + fmt(urea, 1) + ' kg/ha', 'Spray rate = 600 × 0.8 ÷ (6 × 0.5) = 480 ÷ 3 = ' + fmt(lha) + ' L/ha'] }; } },
    practice: ['Base rates on soil tests and crop need, not habit.', 'Calibrate every applicator with water and a measuring jug; record the result.', 'Leave untreated buffer zones next to water as the label and local rules require.'],
    safety: ['Read and follow the product label: it is a legal document in most countries.', 'PPE as the label requires; mix and fill in a contained area; never spray in wind above the label limit.', 'Robots and sprayers are bench-tested with WATER ONLY first.'],
    calcs: [], sensors: ['ndvi'], explainers: ['pwm', 'estop'], courses: ['crs-engineering-maths'],
    quiz: [['How much product supplies 60 kg N/ha from a fertiliser with 30 % N?', '60 ÷ 0.30 = 200 kg/ha.'],
      ['The sprayer drives faster than during calibration. What happens to the rate per hectare?', 'It falls in proportion: rate is inversely proportional to speed, unless flow is adjusted to match.']],
    next: 'harvest' });

  S.push({ id: 'harvest', n: 7, dept: 'G', icon: 'bi-basket', title: 'Harvest and handle the produce', short: 'Harvest',
    why: 'Harvest turns the season’s work into value. Picking at the right maturity and handling gently decide how much of the crop reaches the buyer in good condition.',
    concepts: [
      ['Maturity indices', 'Colour, size, firmness, sugar content or dry matter tell when produce is ready. Each crop and market has its own.'],
      ['Yield estimate', 'Yield ≈ plants per hectare × fruits per plant × mean fruit mass. Counting a sample before harvest plans labour, storage and transport.'],
      ['Moisture and mass', 'Grain is traded at a standard moisture. Dry matter stays constant while drying: mass₂ = mass₁ × (100 − m₁) ÷ (100 − m₂).'],
      ['Post-harvest', 'Produce keeps respiring after picking. Fast cooling, clean handling and avoiding bruises extend shelf life.'],
      ['Grading', 'Sorting by size, colour and defects to market standards; consistent grading earns a better price.']],
    example: { title: 'Yield estimate and drying loss', given: '20 000 plants/ha, 25 fruits per plant, mean fruit 0.12 kg. Separately: 1 000 kg of grain at 20 % moisture dried to 14 %.',
      compute: function () { var y = 20000 * 25 * 0.12, m2 = 1000 * (100 - 20) / (100 - 14); return { yieldKg: y, dried: m2,
        steps: ['Yield = 20 000 × 25 × 0.12 = ' + fmt(y) + ' kg/ha (' + fmt(y / 1000) + ' t/ha)', 'Dried mass = 1 000 × 80 ÷ 86 = ' + fmt(m2, 1) + ' kg (water removed ' + fmt(1000 - m2, 1) + ' kg)'] }; } },
    practice: ['Sample counts from several random plants, not the best ones.', 'Keep harvested produce in the shade and cool it quickly.', 'Clean containers and hands: post-harvest is a food-safety stage.'],
    safety: ['Cutting tools and grippers: guards and gloves.', 'Lifting crates: keep loads within safe limits and lift with the legs.'],
    calcs: [['bm-mass', 'Mass at a different moisture']], sensors: ['dendrometer'], explainers: ['precrec'], courses: ['crs-engineering-maths'],
    quiz: [['500 kg of grain at 18 % moisture is dried to 13 %. New mass?', '500 × 82 ÷ 87 ≈ 471.3 kg.'],
      ['Why cool produce quickly after harvest?', 'It keeps respiring and losing water; cooling slows both, so it stays fresh longer.']],
    next: 'logistics' });

  S.push({ id: 'logistics', n: 8, dept: 'H', icon: 'bi-truck', title: 'Move, store and deliver', short: 'Logistics',
    why: 'Much of farm labour is carrying things. Planning trips, loads and storage saves time, energy and damage to produce.',
    concepts: [
      ['Payload and trips', 'Trips = total load ÷ payload per trip (rounded up). Time = trips × time per trip.'],
      ['Stability', 'A loaded vehicle tips more easily on slopes and in turns. Keep the centre of gravity low and loads secured.'],
      ['Cold chain', 'For perishable produce the time between harvest and cooling, and the storage temperature, decide quality.'],
      ['Traceability', 'Recording where each batch came from and where it went, so a problem can be traced back.'],
      ['Routes', 'Fixed routes (paths, floor lines, rails) are easy to automate safely; open ground needs navigation and obstacle detection.']],
    example: { title: 'Trips to clear a harvest', given: '1 200 kg of produce in crates, 25 kg payload per robot trip, 6 minutes per round trip.',
      compute: function () { var trips = Math.ceil(1200 / 25), h = trips * 6 / 60; return { trips: trips, hours: h,
        steps: ['Trips = 1 200 ÷ 25 = ' + trips, 'Time = ' + trips + ' × 6 min = ' + (trips * 6) + ' min = ' + fmt(h, 1) + ' h'] }; } },
    practice: ['Mark routes and keep them clear; separate people and vehicles where possible.', 'Weigh loads; never exceed the rated payload.', 'Label each batch with date, field and picker.'],
    safety: ['Moving machines near people: speed limits, e-stop, obstacle stop, supervision.', 'Stack crates stably and within height limits.'],
    calcs: [['battery', 'Battery runtime']], sensors: [], explainers: ['slope', 'heartbeat'], courses: ['crs-mechanical-basics'],
    quiz: [['900 kg at 40 kg per trip: how many trips?', '900 ÷ 40 = 22.5, so 23 trips (always round up).'],
      ['Why are fixed routes easier to automate safely?', 'The robot only has to follow a known path, and people know where it will be; open ground needs navigation and obstacle detection.']],
    next: 'livestock' });

  S.push({ id: 'livestock', n: 9, dept: 'I', icon: 'bi-house-heart', title: 'Care for livestock', short: 'Livestock',
    why: 'Animals need feed, water, clean housing and attention every day. Good welfare is both an ethical duty and the basis of a healthy, productive herd or flock.',
    concepts: [
      ['Animal welfare', 'The Five Freedoms (freedom from hunger and thirst, discomfort, pain/injury/disease, fear and distress, and freedom to express normal behaviour) are a widely used framework; the Five Domains model extends it.'],
      ['Dry matter', 'Rations are balanced on a dry-matter basis, because feeds contain very different amounts of water. Dry matter = fresh mass × DM fraction.'],
      ['Housing environment', 'Temperature, humidity, ammonia and CO₂ affect animal health; sensors can track them continuously.'],
      ['Biosecurity', 'Keeping disease out (and in): clean boots and equipment, controlled visits, isolation of new or sick animals.'],
      ['Manure', 'A by-product with value: nutrients for the soil and feedstock for biogas (stage 11), if stored and spread responsibly.']],
    example: { title: 'Feed on a dry-matter basis', given: 'An animal receives 10 kg of silage at 35 % dry matter and 2 kg of concentrate at 88 % dry matter.',
      compute: function () { var a = 10 * 0.35, b = 2 * 0.88; return { dm: a + b,
        steps: ['Silage DM = 10 × 0.35 = ' + fmt(a, 2) + ' kg', 'Concentrate DM = 2 × 0.88 = ' + fmt(b, 2) + ' kg', 'Total DM = ' + fmt(a + b, 2) + ' kg (from 12 kg fresh feed)'] }; } },
    practice: ['Check water, feed and every animal at least daily; note anything unusual.', 'Introduce machines slowly, stopped first, so animals get used to them.', 'Keep housing data (temperature, humidity, gases) with the health records.'],
    safety: ['Animals can kick, crush and bite: never get between an animal and a wall; have an escape route.', 'Zoonoses: hygiene, gloves, wash hands; follow the farm’s biosecurity rules.', 'Robots move at walking pace or slower near animals, with a stockperson present.'],
    calcs: [], sensors: [], explainers: ['estop', 'heartbeat'], courses: ['crs-engineering-maths'],
    quiz: [['20 kg of fresh grass at 20 % dry matter contains how much dry matter?', '20 × 0.20 = 4 kg DM.'],
      ['Name two of the Five Freedoms.', 'Any two of: freedom from hunger and thirst; from discomfort; from pain, injury or disease; from fear and distress; and freedom to express normal behaviour.']],
    next: 'residues' });

  S.push({ id: 'residues', n: 10, dept: null, icon: 'bi-recycle', title: 'Close the loop: residues, manure and energy', short: 'Residues & energy',
    why: 'Crop residues and manure are resources. Returned to the soil or turned into energy, they close the nutrient and energy cycle back to stage 1.',
    concepts: [
      ['Residue management', 'Leaving or incorporating crop residues protects soil and adds organic matter; removing them for energy must leave enough behind.'],
      ['Anaerobic digestion', 'Microbes break down organic matter without oxygen, producing biogas (mainly methane and CO₂) and digestate.'],
      ['Methane energy', 'Methane’s lower heating value is about 35.8 MJ/m³ (at 0 °C, 101.325 kPa); 1 kWh = 3.6 MJ.'],
      ['Digestate', 'The material left after digestion keeps most nutrients and is used as fertiliser, applied by the same 4R rules as stage 6.'],
      ['Moisture basis', 'Biomass is described on a wet or dry basis; mixing them up gives large errors in energy and mass balances.']],
    example: { title: 'Energy in methane from manure', given: '100 kg of volatile solids per day, methane yield 0.30 m³ per kg VS (an assumed value: measure or use a reviewed source for real planning).',
      compute: function () { var m3 = 100 * 0.3, mj = m3 * 35.8, kwh = mj / 3.6; return { m3: m3, mj: mj, kwh: kwh,
        steps: ['Methane = 100 × 0.30 = ' + fmt(m3) + ' m³/day', 'Energy = 30 × 35.8 = ' + fmt(mj) + ' MJ/day', '= ' + fmt(mj) + ' ÷ 3.6 = ' + fmt(kwh) + ' kWh/day (chemical energy, before conversion losses)'] }; } },
    practice: ['Keep enough residue on the field to protect the soil.', 'Store manure and digestate covered and away from water.', 'Sample digestate for nutrients before spreading.'],
    safety: ['Biogas is flammable and can contain toxic hydrogen sulfide: no entry into tanks or pits (confined spaces) without training and gas monitoring.', 'Hot surfaces and moving parts in processing plants.'],
    calcs: [['biogas', 'Biogas energy'], ['bm-energy', 'Biomass energy'], ['bm-moisture', 'Moisture basis']], sensors: [], explainers: [], courses: ['crs-bioenergy-engineering'],
    extra: [['biomass.html', 'Biomass factory academy'], ['factory.html', 'Factory process map'], ['equipment.html', 'Processing equipment']],
    quiz: [['How many kWh is 72 MJ?', '72 ÷ 3.6 = 20 kWh.'],
      ['Why is digestate applied by the same rules as fertiliser?', 'It contains the nutrients of the original material; too much or at the wrong time pollutes water just like mineral fertiliser.']],
    next: 'data' });

  S.push({ id: 'data', n: 11, dept: 'J', icon: 'bi-geo-alt', title: 'Data, mapping and automation across the farm', short: 'Data & automation',
    why: 'Every stage produces measurements. Tying them to position and time, and keeping them, turns a farm into a system you can learn from and, step by step, automate.',
    concepts: [
      ['Positioning', 'Standalone GNSS is accurate to a few metres; RTK corrections give centimetres. Choose by task: mapping soil zones vs. hoeing next to plants.'],
      ['Grid sampling', 'A regular grid gives even coverage; the spacing sets the detail you can see and the work needed.'],
      ['Records', 'Date, place, what was done, with which settings, and the result. Without records, nothing can be compared or improved.'],
      ['Automation levels', 'From assisted (a person decides, the machine helps) to supervised autonomy. Safety, reliability and evidence must grow at each step.'],
      ['Energy', 'Battery robots trade weight for runtime; solar can extend slow, light work.']],
    example: { title: 'Points in a sampling grid', given: 'A 100 m × 50 m field sampled on a 10 m grid, including the edges.',
      compute: function () { var nx = 100 / 10 + 1, ny = 50 / 10 + 1; return { points: nx * ny,
        steps: ['Along 100 m: 100 ÷ 10 + 1 = ' + nx + ' points', 'Along 50 m: 50 ÷ 10 + 1 = ' + ny + ' points', 'Total = ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' points'] }; } },
    practice: ['Store data in plain formats (CSV) with units and time zone (UTC).', 'Check GNSS fix quality before trusting a position.', 'Automate one well-understood task at a time, with a person able to stop it.'],
    safety: ['Radio links: stop the robot when the link is lost.', 'Drones: aviation rules, registration and line of sight.'],
    calcs: [['battery', 'Battery runtime'], ['energy', 'Energy use']], sensors: [], explainers: ['heartbeat', 'encoder'], courses: ['crs-communication-protocols', 'crs-web-basics'],
    quiz: [['A 60 m × 40 m plot on a 20 m grid, edges included: how many points?', '(60 ÷ 20 + 1) × (40 ÷ 20 + 1) = 4 × 3 = 12 points.'],
      ['Why record the time in UTC?', 'It avoids confusion from time zones and daylight-saving changes when data from different devices or seasons is combined.']],
    next: 'soil' });

  /* ---------------------------------------------------------------- API */
  AR.agri = {
    stages: S,
    byId: function (id) { return S.filter(function (s) { return s.id === id; })[0] || null; },
    forDept: function (dept) { return S.filter(function (s) { return s.dept === dept; })[0] || null; },
    COURSE_TITLES: { 'crs-agri-water-soil': 'Soil Water and Irrigation Basics', 'crs-engineering-maths': 'Engineering Maths Essentials', 'crs-mechanical-basics': 'Mechanical Basics for Field Robots',
      'crs-bioenergy-engineering': 'Bioenergy Engineering', 'crs-communication-protocols': 'Communication protocols', 'crs-web-basics': 'Web Basics', 'crs-electricity': 'Electricity Foundations', 'crs-arduino': 'Arduino Programming' }
  };
})();
