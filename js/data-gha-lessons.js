/* data-gha-lessons.js — the per-lesson material the eighteen-section standard needs.

   The Greenhouse SRS asks each lesson for a purpose, an agricultural application, an architecture
   "where appropriate", an ordered implementation, the errors the subject actually produces and a
   symptom-cause-action table. None of those can be derived from a lesson explanation, so they are
   held here rather than invented by the renderer when the page is drawn.

   A lesson that has nothing honest for a field does not have that field, and the renderer says so
   in that section, naming the clause that asked for it. That is the reason this file is separate:
   a missing entry is visible on the page, whereas a paragraph of filler is not.

   The errors are the mistakes this subject genuinely produces. Each is written as what happens,
   why it happens, and what to do instead, because a warning without a mechanism behind it is
   forgotten by the next lesson. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.gha;
  if (!G) return;

  var D = {};

  /* ---------------------------------------------- C01 fundamentals */

  D['GHA-C01-01'] = {
    why: 'To replace the word greenhouse with two physical facts that every later part of this ' +
      'academy argues between: the cover passes short-wave solar radiation and blocks much of the ' +
      'long-wave radiation emitted back at it, and the same cover conducts heat outwards in ' +
      'proportion to its area and the temperature difference. Almost every design conflict in the ' +
      'nine courses — cover material, span, screen, vent area, heating capacity — is one of those ' +
      'two facts winning an argument with the other. A learner who leaves this lesson with "a ' +
      'greenhouse is warm" will make the same mistake in every course that follows.',
    app: 'A grower buys a second-hand single-glazed Venlo house because the price is good, and ' +
      'discovers two seasons later that the heating bill is higher than the rent on the land. ' +
      'Nothing was wrong with the house. The cover-to-floor ratio and the overall heat transfer ' +
      'coefficient were both visible before purchase, and the product of the two with a local ' +
      'degree-hour figure would have given the running cost to within a usable margin. The ' +
      'arithmetic takes ten minutes and it is the whole of the lesson.',
    err: [
      ['Treating the greenhouse as an insulated box',
        'The inside is warmer, so insulation is the intuitive explanation.',
        'It is a radiation trap with a poor insulator over it. The gain is optical and the loss is ' +
        'conductive, and the two are controlled by different properties of the same sheet.'],
      ['Choosing a cover on light transmission alone',
        'Transmission is the figure on the datasheet and the one growers ask about.',
        'Read transmission and the heat transfer coefficient together. A cover that passes four per ' +
        'cent more light and loses forty per cent more heat is a different building.'],
      ['Ignoring the cover-to-floor ratio',
        'Floor area is what gets quoted and what the crop is planted in.',
        'The loss scales with cover area and the production with floor area, so their ratio is the ' +
        'running-cost multiplier. The worked tunnel is 1.78, and a wide multi-span is far lower.']
    ]
  };

  D['GHA-C01-02'] = {
    why: 'To establish that the crop, not the grower and not the equipment catalogue, writes the ' +
      'specification. Every setpoint in the climate course and every recipe in the nutrition ' +
      'course exists because a plant process has an optimum and a tolerance. Teaching the ' +
      'equipment first produces engineers who can hold a house at 22 °C and cannot say why 22.',
    app: 'Two houses on the same site hold identical temperature and humidity, and one yields a ' +
      'third more. The difference is carbon dioxide: the better house enriches to about 800 ppm ' +
      'during the hours when light is not limiting, and the other does not, so its ' +
      'light-saturated crop is limited by the next input in the chain. Finding that requires ' +
      'knowing which process is limiting at which hour, which is a plant-physiology question ' +
      'answered with a climate record.',
    arch: 'The practical architecture of this lesson is a limiting-factor table: for each hour of a ' +
      'representative day, which input — light, temperature, carbon dioxide, water, nutrition — is ' +
      'the one constraining assimilation. Built once from a climate log, it tells the control ' +
      'strategy where effort is worth spending and is far more useful than a list of optima.',
    steps: [
      'List the crop processes the house must support: photosynthesis, respiration, transpiration, ' +
      'nutrient uptake, flowering and fruit set.',
      'For each, record the input it depends on and the range over which it works, from a cultivar ' +
      'datasheet or published physiology rather than from memory.',
      'Take an hourly climate record for a representative day and mark the limiting input for each ' +
      'hour.',
      'Total the hours by limiting input. The largest total is where control effort pays.',
      'Repeat for a winter day and for a summer day; the answer changes, and that change is the ' +
      'seasonal control strategy.'
    ],
    err: [
      ['Treating the optima as independent targets',
        'Each appears as a separate number on a separate datasheet line.',
        'They interact. Raising temperature without light raises respiration and loses assimilate, ' +
        'and the Q10 relationship in the formula box is how much.'],
      ['Enriching carbon dioxide while venting',
        'Both actions have good reasons and they are decided by different loops.',
        'Couple them. Enrichment is only worth its cost when the air exchange rate is low and the ' +
        'crop is light-saturated, which is a joint condition rather than two separate ones.'],
      ['Assuming the plant experiences the air measurement',
        'The sensor is in the air, so the air figure feels like the plant figure.',
        'The leaf is not the air. Leaf temperature on a sunlit day runs several kelvin above air, ' +
        'which changes the vapour pressure deficit the stomata respond to substantially.']
    ]
  };

  D['GHA-C01-03'] = {
    why: 'To turn the thirteen greenhouse types the document names into a small set of engineering ' +
      'consequences, so that a type can be chosen from a requirement rather than from a photograph. ' +
      'Span, height, cover material and ventilation arrangement are not style choices: they fix the ' +
      'cover-to-floor ratio, the thermal buffer, the natural ventilation capacity and the snow ' +
      'behaviour, and those fix the running cost and the summer temperature.',
    app: 'A tunnel and a Venlo house of the same floor area behave differently on the same hot ' +
      'afternoon for a reason that is geometric rather than mechanical. The tunnel has a single ' +
      'span, a low ridge and continuous side vents; the Venlo has a greater height, a larger ' +
      'thermal buffer and ridge vents whose stack effect works with that height. On a still day the ' +
      'taller house ventilates better with the same vent area, and on a windy day the difference ' +
      'narrows. Choosing between them on price alone buys the afternoon temperature without ' +
      'noticing.',
    arch: 'The useful comparison table holds, for each candidate type: clear span, ridge height, ' +
      'cover area per square metre of floor, vent area as a percentage of floor, cover material ' +
      'with its transmission and heat transfer coefficient, and the design snow and wind case it ' +
      'is rated for. Five rows of that table decide more than any amount of discussion.',
    steps: [
      'Write the crop requirement first: working height, internal transport, the summer temperature ' +
      'that must not be exceeded and the winter temperature that must be held.',
      'Shortlist the types that can physically meet the working height and span.',
      'Compute the cover-to-floor ratio for each from its geometry, not from the brochure.',
      'Compute the vent area as a percentage of floor area for each.',
      'Price the winter heating from the cover area and the local degree-hours, and reject anything ' +
      'whose running cost exceeds the margin from the feasibility course.'
    ],
    err: [
      ['Choosing the type before the crop requirement',
        'Types are concrete and requirements are abstract, so the catalogue gets opened first.',
        'Write the working height, the span and the two temperature limits first. They eliminate ' +
        'most of the catalogue without any discussion.'],
      ['Accepting the quoted vent area without computing the percentage',
        'Vent area appears in square metres, which sounds adequate on its own.',
        'Divide by floor area. Fifteen to twenty-five per cent is the usual target and a cheap house ' +
        'often has half of it, which cannot be retrofitted at any sensible cost.'],
      ['Comparing covers on transmission and price only',
        'Those are the two numbers every supplier quotes.',
        'Add the heat transfer coefficient, the expected service life and the degradation behaviour ' +
        'from the materials lesson. A three-year film and a thirty-year sheet are not comparable ' +
        'on the purchase price.']
    ]
  };

  D['GHA-C01-04'] = {
    why: 'To make the choice between soil and the soilless systems an engineering decision about ' +
      'buffer, control and failure mode rather than a fashion. Every system in the list trades the ' +
      'same two quantities against each other, and a learner who can state that trade can place a ' +
      'new system they have never seen.',
    app: 'A small grower installs nutrient film technique because the published water efficiency is ' +
      'excellent, and loses a crop to a four-hour power cut in the second month. Nothing was ' +
      'misinstalled. The system holds almost no solution around the roots by design, which is what ' +
      'gives it both its oxygenation and its complete absence of a buffer; the correct engineering ' +
      'response is either a different system or an uninterruptible supply sized for the pump, and ' +
      'that decision belongs at selection time.',
    arch: 'Place every candidate system on two axes: control precision over the root zone, and hours ' +
      'of buffer against an interruption. Soil sits at low control and very high buffer, deep water ' +
      'culture at moderate control and high buffer, drip into substrate at high control and ' +
      'moderate buffer, nutrient film at the highest control and the lowest buffer. The operating ' +
      'discipline a grower can sustain decides which quadrant is viable.',
    err: [
      ['Selecting on water-use efficiency alone',
        'It is the headline figure for every soilless system and it is genuinely impressive.',
        'Add the buffer. The most efficient systems are the least forgiving, and efficiency means ' +
        'nothing to a crop that died during a power cut.'],
      ['Assuming soilless removes the disease problem',
        'Sterile media and no soil-borne pathogens is the usual pitch.',
        'A recirculating system distributes a root pathogen to every plant in the house through the ' +
        'solution. Disinfection of returned drain water is what makes recirculation survivable.'],
      ['Treating aquaponics as hydroponics with fish',
        'The nutrient solution looks like the same problem solved differently.',
        'It is two production systems with conflicting optima sharing one water body — the fish and ' +
        'the nitrifying bacteria and the crop each want a different pH, and the compromise is the ' +
        'whole design.']
    ]
  };

  /* ---------------------------------------------- C02 planning */

  D['GHA-C02-01'] = {
    why: 'To fix the direction of the whole design. Planning runs from a production target backwards ' +
      'to a footprint, never from an available plot forwards to whatever fits on it. Every figure ' +
      'in the structural, climate, water and electrical courses is sized from the area this lesson ' +
      'produces, so a footprint derived the wrong way round propagates into every one of them.',
    app: 'A grower with a 2000 m² plot builds 2000 m² of greenhouse and then discovers there is ' +
      'nowhere to put the water tank, the packing area, the plant room or the vehicle turning ' +
      'circle. The usable fraction — the part of the footprint that is actually growing area — is ' +
      'typically 0.75 to 0.85, and the worked example of 1200 m² of growing area needing a 1538 m² ' +
      'footprint at 0.78 is where that 338 m² of infrastructure comes from. It is not overhead; it ' +
      'is the building working.',
    arch: 'The planning artefact is a single sheet with the target, the assumed yield per square ' +
      'metre per year with its source, the derived growing area, the usable fraction with its ' +
      'breakdown by function, the resulting footprint, and the plot dimensions it must fit. Every ' +
      'later course reads its area from that sheet.',
    steps: [
      'State the annual production target in kilograms and the market it is for.',
      'Find a yield figure per square metre per year for the crop, the system and the climate, from ' +
      'a published trial or a real grower record, and write down its source.',
      'Divide to get the growing area required.',
      'List every non-growing function the site needs — paths, plant room, packing, storage, tanks, ' +
      'vehicle access — and give each an area.',
      'Compute the usable fraction from that list rather than assuming 0.8, then divide to get the ' +
      'footprint.',
      'Check the footprint against the plot with the structural grid of the chosen type, and iterate ' +
      'on the target rather than on the fraction.'
    ],
    err: [
      ['Assuming a usable fraction instead of deriving it',
        'Eighty per cent is a plausible round number and saves an hour.',
        'List the functions and give each an area. The derived fraction is defensible and the ' +
        'assumed one is the reason the packing shed ends up outside in the rain.'],
      ['Taking a yield figure from a different climate',
        'Published yields are easy to find and rarely carry their conditions prominently.',
        'Record the climate, the system and the season length the figure came from. A Dutch ' +
        'glasshouse figure applied to an unheated tunnel overstates the area productivity by a ' +
        'large multiple.'],
      ['Planning the footprint to the plot boundary',
        'Land is expensive and leaving it empty feels wasteful.',
        'Leave the access, the drainage fall and the shadow distance from the site lesson. A house ' +
        'built to the fence cannot be re-covered without a crane standing on a neighbour.']
    ]
  };

  D['GHA-C02-02'] = {
    why: 'To convert a site visit into numbers that the rest of the design can use. A site has an ' +
      'orientation, a solar resource, a wind exposure, a water source, a soil, a slope and a set of ' +
      'legal constraints, and each of those is a figure that appears later in a load case, an ' +
      'energy budget, a nutrient recipe or a planning application. A site described in adjectives ' +
      'cannot be designed on.',
    app: 'Two adjacent fields differ by one row of mature poplars. The sheltered field has a lower ' +
      'design wind pressure and a lower heating load, and it also has a winter shadow that removes ' +
      'two hours from the shortest days and a root system that will lift the floor within a decade. ' +
      'All four consequences are measurable in an afternoon, and the trees appear in each of them ' +
      'with a different sign. The decision is a trade, and it can only be made once the four are ' +
      'quantified.',
    arch: 'The site record is a dossier with a fixed structure: orientation with the reason, measured ' +
      'or published global radiation by month, design wind speed and its source, obstruction heights ' +
      'with their bearings and the shadow lengths they cast at the winter solstice, a water analysis ' +
      'from a laboratory, soil bearing capacity, drainage fall, and the planning and environmental ' +
      'constraints that apply. Every later calculation cites a line in it.',
    steps: [
      'Fix and record the orientation of the long axis with the argument for it.',
      'Obtain global radiation by month for the location from a public dataset and record the dataset ' +
      'and the station.',
      'Obtain the design wind speed from the wind-loading standard in force where the site is, not ' +
      'from a weather summary.',
      'Survey obstructions: height and bearing for each, then compute the winter shadow length.',
      'Send a water sample to a laboratory and keep the full analysis, not a summary.',
      'Record the slope, the drainage outfall and the soil bearing figure, measured or from a site ' +
      'investigation.',
      'List the consents required and the setback distances they impose.'
    ],
    err: [
      ['Using a weather summary as a design wind speed',
        'Average and record wind speeds are published and easy to find.',
        'Design wind speed is a return-period value defined by the loading standard. A mean annual ' +
        'figure understates it by a factor that the structural course then squares.'],
      ['Skipping the water analysis until after construction',
        'The water is there and it looks clean, and the analysis costs money and a week.',
        'Do it first. Bicarbonate, sodium and conductivity can rule out recirculation, force reverse ' +
        'osmosis or change the crop, and all three are cheaper to know before the concrete.'],
      ['Recording obstructions as a note rather than a shadow',
        'A line of trees is obviously shade and the detail feels unnecessary.',
        'Compute the solstice shadow length from the height and the solar altitude. "Some shading in ' +
        'winter" is not a figure the lighting course can use.']
    ]
  };

  D['GHA-C02-03'] = {
    why: 'To put the arithmetic that can stop the project in front of the learner before any ' +
      'engineering is done, because the break-even calculation is cheap and the building is not. A ' +
      'feasibility study that is written after the design exists is a justification, and everyone ' +
      'involved knows it.',
    app: 'The worked example is the lesson: 48 000 of annual fixed cost against a margin of 0.93 per ' +
      'kilogram gives a break-even of 51 613 kg a year, which leaves 8387 kg — 14.0 per cent — of ' +
      'headroom against a 60 000 kg target. Fourteen per cent is a thin margin for a biological ' +
      'process with weather in it, and the honest conclusion is that the project is viable only if ' +
      'the yield assumption holds in a bad year. That sentence is worth more than any amount of ' +
      'optimism in a business plan.',
    arch: 'The feasibility model is a spreadsheet with four blocks: capital cost by item with its ' +
      'depreciation period, annual fixed cost, variable cost per kilogram, and revenue per kilogram ' +
      'with its market evidence. From those four it computes break-even volume, break-even price, ' +
      'payback period and a sensitivity table over yield and price. The sensitivity table is the ' +
      'output; the single break-even number is only its centre.',
    steps: [
      'List capital items with quoted prices and a depreciation period for each.',
      'List annual fixed costs: finance, insurance, labour that does not scale, maintenance, the ' +
      'minimum energy standing charge.',
      'Compute variable cost per kilogram from the energy, water, nutrient, substrate, packaging and ' +
      'picking costs of the later courses.',
      'Establish revenue per kilogram from actual market evidence, by season if the crop is seasonal.',
      'Compute break-even volume and compare it with the production target.',
      'Build the sensitivity table: yield down 20 per cent, price down 20 per cent, energy up 50 per ' +
      'cent, and all three together.',
      'State the conclusion as a condition rather than a verdict: viable if, and only if, the named ' +
      'assumptions hold.'
    ],
    tshoot: [
      ['Break-even volume exceeds the achievable yield',
        'The margin per kilogram is too thin to carry the fixed cost, or the fixed cost is too high ' +
        'for the area.',
        'Attack margin or area, not yield. Yield is bounded by light and cultivar; price and fixed ' +
        'cost are negotiable.'],
      ['Payback period longer than the cover life',
        'The depreciation period for the cover is shorter than the payback, so a re-cover falls ' +
        'inside the first payback cycle.',
        'Add the re-cover as a capital item at its due year and recompute. If payback still exceeds ' +
        'it, the project pays for the building twice.'],
      ['Sensitivity table shows failure at any single adverse move',
        'There is no margin, which usually means the yield or price assumption is the optimistic ' +
        'end of its range.',
        'Re-derive both from the pessimistic end and see whether the project survives. If it does ' +
        'not, the right answer is a smaller first phase.']
    ],
    err: [
      ['Writing the feasibility study after the design',
        'The design is the interesting work and the study feels like paperwork.',
        'Do the break-even first on a one-page model. It takes an hour and it is the only point at ' +
        'which stopping is cheap.'],
      ['Using an optimistic yield and an optimistic price together',
        'Each is individually defensible as a best case.',
        'Multiply the probabilities. Two independent best cases in the same model is a scenario that ' +
        'almost never occurs, and it is the standard way a plan passes a review it should fail.'],
      ['Omitting the re-cover and the replacement of the consumables',
        'They are years away and the purchase price is what is being discussed.',
        'Put the film replacement, the pH electrodes, the humidity sensors and the substrate on the ' +
        'cost line with their real intervals. They are maintenance, not contingency.']
    ]
  };

  /* ---------------------------------------------- C03 structure */

  D['GHA-C03-01'] = {
    why: 'To establish that a greenhouse structure is sized by its worst hour and not by its normal ' +
      'condition. A house spends almost all of its life carrying nothing but its own weight, and ' +
      'the one gust and the one snowfall that size every member may occur once in fifty years. ' +
      'Learners who have only seen the building standing find this genuinely counter-intuitive, ' +
      'and the consequence — that load cases come from a standard with a return period, not from ' +
      'experience — is the foundation of the whole course.',
    app: 'A tunnel collapses under 300 mm of unusually wet snow in a region where snow is rare. The ' +
      'frame was adequate for every winter the grower had seen, which is exactly the problem: the ' +
      'design snow load is a return-period value, and a structure sized by lived experience is ' +
      'sized by the last twenty years rather than by the next fifty. The second lesson of the same ' +
      'collapse is that the heating was off, because a heated house melts the first layer and sheds ' +
      'it, which makes a heating failure and a snow event a single correlated load case.',
    arch: 'The load schedule is one table: each load case as a row with its source clause, its ' +
      'characteristic value, its partial factor and its combination with the others. Dead, snow, ' +
      'wind, crop and any maintenance point load each appear once, and the combinations are listed ' +
      'explicitly rather than left to be worked out at the member check.',
    steps: [
      'Identify the loading standard in force where the structure stands and obtain the design wind ' +
      'speed and ground snow load for the location.',
      'Compute the velocity pressure from the design wind speed and the air density.',
      'Apply the pressure coefficients for the shape, including the internal pressure case with a ' +
      'vent open and the dominant-opening case.',
      'Compute the snow load with the shape coefficient for the roof pitch, and add the drift case ' +
      'against a gutter or a wall.',
      'Add the crop load as a distributed load on the trusses, from the actual crop mass per square ' +
      'metre and not from a nominal figure.',
      'Combine the cases with the partial factors the standard specifies and record the governing ' +
      'combination for each member.'
    ],
    err: [
      ['Sizing from experience rather than from the standard',
        'The house has stood through every winter so far, which feels like evidence.',
        'A design value has a return period. Twenty years of observation says nothing about a ' +
        'fifty-year event, and the whole point of the standard is to supply what observation cannot.'],
      ['Forgetting the uplift case',
        'Snow and crop push down, so intuition says the structure is loaded downwards.',
        'Wind over a curved or low-pitch roof produces suction. The worked 28 m/s case gives 343 Pa ' +
        'of uplift, about 35 kg per square metre, and a light frame can be lifted off its ' +
        'foundations by it.'],
      ['Treating snow and heating failure as independent',
        'They are separate systems with separate failure modes.',
        'They are correlated: a power cut in a snowstorm removes the melting that the design quietly ' +
        'assumed. Check the structure for the full snow load with no heat.']
    ]
  };

  D['GHA-C03-02'] = {
    why: 'To connect the load cases to real members and real ground. A load case is only an ' +
      'arithmetic exercise until it is resolved into a column size, a beam deflection and a footing ' +
      'area on soil with a known bearing capacity, and the corrosion environment is part of the ' +
      'structural design rather than a finish applied afterwards.',
    app: 'A galvanised frame in a house with overhead irrigation and a fertigation tank shows ' +
      'significant corrosion at the base of the columns within six years, while the same frame ' +
      'elsewhere on the site is sound. The difference is a wet, salt-laden microclimate at floor ' +
      'level where splashing nutrient solution dries and concentrates. The structural answer is a ' +
      'base detail that keeps the steel above standing water and a coating specification matched to ' +
      'the corrosion category, both of which are decisions taken at design and impossible to retrofit.',
    arch: 'Each structural element gets a row holding: the governing load combination, the internal ' +
      'force or moment, the chosen section, the utilisation ratio, the deflection against its limit, ' +
      'and the corrosion category with the protection system specified for it. Where a footing is ' +
      'involved, the row also carries the bearing pressure and the soil capacity it was checked ' +
      'against.',
    steps: [
      'Take the governing combination for each member from the load schedule.',
      'Compute the internal forces, then select a section and check strength and buckling.',
      'Check deflection against a serviceability limit, which for a glazed house is usually stricter ' +
      'than strength because glass does not tolerate movement.',
      'Resolve column loads into footing loads and divide by the allowable bearing pressure to get ' +
      'the footing area.',
      'Check the uplift case on each footing: its mass must exceed the suction with a margin, or an ' +
      'anchor is required.',
      'Assign a corrosion category to each zone of the building and specify the protection system ' +
      'and the base detail for it.'
    ],
    err: [
      ['Checking strength and not deflection',
        'Strength is the obvious failure mode and the one the calculation is framed around.',
        'A glazed roof fails at a deflection far below its strength limit. For glass, serviceability ' +
        'usually governs and must be checked explicitly.'],
      ['Sizing footings for the downward case only',
        'The structure is heavy, so the footing is in compression — until the gust arrives.',
        'Check uplift separately. The worked 42 kN footing needs 0.28 m² for bearing, but the ' +
        'anti-uplift check is a mass check and may need a larger block or an anchor.'],
      ['Treating corrosion protection as a finish',
        'Paint and galvanising look like the last step of fabrication.',
        'The corrosion category determines the coating system and the base detail, and both are ' +
        'design decisions. A column standing in a puddle of nutrient solution will outlast its ' +
        'coating by a wide margin.']
    ]
  };

  D['GHA-C03-03'] = {
    why: 'To make material selection a property-led decision. Steel, aluminium, polyethylene film, ' +
      'polycarbonate sheet and glass differ in strength, stiffness, light transmission, thermal ' +
      'behaviour, service life and degradation mode, and a selection made on any one of those alone ' +
      'is wrong in a predictable way.',
    app: 'A grower re-covers a tunnel with a cheaper film and loses it in the third summer instead of ' +
      'the fifth. The failure is ultraviolet degradation accelerated by contact with a sulphur ' +
      'vaporiser and by the chlorine in a cleaning regime, both of which attack the stabiliser ' +
      'package rather than the polymer. Dilara and Briassoulis documented exactly this family of ' +
      'degradation mechanisms and the testing that reveals them, and the practical conclusion is ' +
      'that film life is a function of the chemistry it meets as well as of the radiation dose.',
    arch: 'A material selection table carries, per candidate: mechanical property relevant to its ' +
      'role, light transmission, overall heat transfer coefficient, expected service life with the ' +
      'conditions assumed, degradation mechanism, and the cost per square metre per year of life ' +
      'rather than per square metre.',
    steps: [
      'Define the role each material plays: primary structure, secondary structure, cover, glazing ' +
      'bar, or fixing.',
      'For each role, list the properties that actually govern and discard the ones that do not.',
      'Collect the property values from supplier data and, where it exists, from published testing ' +
      'rather than from marketing material.',
      'Normalise cost to cost per square metre per year of expected life.',
      'Identify the degradation mechanism for each candidate and the site conditions that accelerate ' +
      'it, including the chemicals the crop protection regime will introduce.',
      'Record the selection with its reason, so the next re-cover is a decision rather than a repeat ' +
      'purchase.'
    ],
    err: [
      ['Comparing covers on purchase price per square metre',
        'It is the number on the quotation.',
        'Divide by the expected service life. A three-year film at a third of the price of a ' +
        'nine-year one is more expensive.'],
      ['Ignoring chemical compatibility with the crop protection regime',
        'The cover and the sulphur vaporiser are bought by different people for different reasons.',
        'Check the compatibility explicitly. Sulphur, chlorine and some pesticides attack the ' +
        'stabilisers that give a film its rated life.'],
      ['Treating polycarbonate and glass as interchangeable because both are rigid sheets',
        'They occupy the same place in the building and look similar from the ground.',
        'They differ in thermal expansion by an order of magnitude, in long-term transmission, in ' +
        'impact behaviour and in the fixing detail each requires. A glass detail with polycarbonate ' +
        'in it will buckle.']
    ]
  };

  D['GHA-C03-04'] = {
    why: 'To treat procurement and incoming inspection as engineering rather than administration. A ' +
      'specification that is not checked on delivery is a wish, and the substitutions that cause ' +
      'structural problems are almost always made at the point of supply rather than at design.',
    app: 'A frame arrives with the correct section dimensions and a galvanising coating thickness ' +
      'below the specification, which is invisible without a gauge and reduces the protection life ' +
      'by years. A twenty-minute inspection with a coating thickness gauge on a sample of members, ' +
      'specified in the purchase order as a condition of acceptance, catches it while the material ' +
      'can still be rejected. After erection it is a repair.',
    arch: 'The purchase specification and the incoming inspection plan are one document in two ' +
      'halves: what is required with the standard it is required against, and how each requirement ' +
      'is verified on delivery, by whom, on what sample size, with what acceptance criterion and ' +
      'with what record.',
    steps: [
      'Write each material requirement against a standard and a measurable value, never as a ' +
      'description.',
      'For each requirement, define the verification: a certificate, a measurement, a visual check or ' +
      'a test, with the sample size.',
      'Require material certificates for structural steel and coating certificates for the protection ' +
      'system, and make them a condition of payment rather than a courtesy.',
      'Inspect on delivery before unloading is complete, so that rejection is still possible.',
      'Record every inspection with the date, the inspector, the sample and the result, pass or fail.',
      'Keep the records with the commissioning file, because they are the baseline for every later ' +
      'durability dispute.'
    ],
    err: [
      ['Specifying by description rather than by standard',
        '"Galvanised steel" is how the trade talks and everyone believes they agree.',
        'Specify the coating standard and the minimum thickness. Galvanised covers a range of ' +
        'protection lives spanning a factor of five.'],
      ['Inspecting after the delivery vehicle has left',
        'Unloading is urgent and inspection is not.',
        'Inspect while rejection is still a physical option. After that, every non-conformance is a ' +
        'negotiation rather than a return.'],
      ['Accepting a substitution on the supplier assurance that it is equivalent',
        'The substitution is usually offered with a plausible technical argument and a delivery date.',
        'Check the property that governed the original selection. Equivalent in strength is not ' +
        'equivalent in stiffness, in coating or in service life.']
    ]
  };

  D['GHA-C03-05'] = {
    why: 'To put the construction sequence in the order that the physics and the trades require ' +
      'rather than the order that seems natural. Setting out, foundations, frame erection and ' +
      'covering each depend on the previous one being accurate, and the tolerances compound: a ' +
      'setting-out error of twenty millimetres becomes a glazing bar that will not close.',
    app: 'A frame is erected square and plumb on foundations set out from a tape measure along a ' +
      'fence line that is not straight. Every bay is correct relative to its neighbour and the whole ' +
      'house is 60 mm out of square over 30 m, which is invisible until the gutters are hung and the ' +
      'glass is ordered to a rectangle. The remedy is a diagonal check at setting out, which costs ' +
      'ten minutes.',
    arch: 'The construction programme is a sequence of hold points: setting out checked by diagonal ' +
      'measurement before excavation, foundation levels checked before concrete, frame plumb and ' +
      'line checked before covering, and each hold point recorded with the measurement taken rather ' +
      'than with a signature.',
    steps: [
      'Set out the building grid and verify it by diagonal measurement before any excavation.',
      'Excavate and cast foundations to the levels from the drainage fall, checking each before the ' +
      'pour.',
      'Erect the frame bay by bay, checking plumb and line as each bay closes rather than at the end.',
      'Fit gutters and verify the fall continuously along their length, because a gutter laid to a ' +
      'nominal fall often has a local reverse.',
      'Cover only after the frame geometry is signed off, and tension film to the manufacturer figure ' +
      'rather than by feel.',
      'Record every hold-point measurement in the construction file.'
    ],
    tshoot: [
      ['Glazing bars will not close at one end of the house',
        'The frame is out of square or out of line, usually from a setting-out error that compounded ' +
        'bay by bay.',
        'Measure the diagonals of the whole footprint and of each bay. Correct at the frame, not by ' +
        'forcing the glazing.'],
      ['Gutter holds water in a local section',
        'A reverse fall from a support set at the wrong level, or deflection under load.',
        'Level along the gutter at every support and check the deflection with the design water load ' +
        'in it, not empty.'],
      ['Film flaps and wears at a specific bar within one season',
        'Insufficient tension, or a sharp edge or fixing proud of the surface at that location.',
        'Re-tension to the stated figure and inspect for a proud fixing or a burr. Film failure at ' +
        'one repeated location is nearly always mechanical rather than material.']
    ],
    err: [
      ['Setting out from an existing boundary',
        'The fence is there and looks straight.',
        'Set out an independent grid and check it by diagonals. Boundaries are rarely straight and ' +
        'never square.'],
      ['Covering before the frame geometry is verified',
        'The cover is the visible progress and the weather is closing in.',
        'Verify first. Every geometric error becomes permanent and expensive the moment the cover is ' +
        'on.'],
      ['Tensioning film by feel',
        'Experienced hands genuinely can judge it approximately.',
        'Use the manufacturer tension figure. Under-tensioned film flaps and abrades, over-tensioned ' +
        'film tears at the fixings, and the band between them is narrower than it feels.']
    ]
  };

  D['GHA-C03-06'] = {
    why: 'To end the structural course the way the deployment course ends the software: with a ' +
      'commissioning record. A greenhouse is handed over when it has been measured, not when it ' +
      'looks finished, and the measurements taken at handover are the baseline against which every ' +
      'later complaint is judged.',
    app: 'Two years after handover a grower reports that the vents do not close fully and the ' +
      'supplier maintains that they never did. Without a commissioning record, neither party can ' +
      'settle it and the cost falls on whoever gives way first. With one — vent closed position ' +
      'measured at handover, actuator travel recorded, limit switch positions noted — it is a ' +
      'ten-minute comparison and a warranty claim.',
    arch: 'The commissioning file for the structure holds the hold-point measurements from ' +
      'construction, the service penetrations as built, the as-built drawings with every deviation ' +
      'marked, the vent and screen travel measurements, the water-tightness test result, and the ' +
      'handover inspection signed by both parties with the measurements attached.',
    steps: [
      'Complete the service penetrations and seal them, recording each one on the as-built drawing.',
      'Operate every vent and screen through its full travel and record the open and closed positions ' +
      'and the actuator currents.',
      'Test water-tightness under the heaviest irrigation or a hose test, and record where water goes.',
      'Walk the structure against the as-built drawings and mark every deviation rather than ' +
      'correcting the drawing silently.',
      'Hold the handover inspection with both parties present and record measurements, not opinions.',
      'Issue the file, and keep a copy where the maintenance course will look for it.'
    ],
    err: [
      ['Handing over on appearance',
        'The building looks complete and everyone wants to move on.',
        'Hand over on measurement. The commissioning file costs a day and settles every dispute for ' +
        'the life of the building.'],
      ['Correcting the drawing instead of recording the deviation',
        'An as-built drawing that matches the building is tidier.',
        'Record the deviation and why. The next person needs to know that the column is 150 mm from ' +
        'where the grid says, and a silently corrected drawing hides it.'],
      ['Omitting actuator travel and current from the record',
        'They seem like commissioning details of the control system rather than the structure.',
        'They are the baseline for detecting a seized mechanism years later. A vent drawing more ' +
        'current than at handover is a bearing, and only the record reveals it.']
    ]
  };

  /* ---------------------------------------------- C04 climate */

  D['GHA-C04-01'] = {
    why: 'To replace relative humidity with the vapour pressure deficit as the quantity the system ' +
      'displays, logs and controls. This is the single change that most improves a greenhouse ' +
      'control system, and it is a change of representation rather than of equipment: the sensors ' +
      'already measure what is needed. The lesson also establishes that a sensor measures where it ' +
      'is, which governs every instrumentation decision in Part VII.',
    app: 'A grower holds 80 per cent relative humidity as a setpoint through the year and reports ' +
      'botrytis in spring and tip burn in summer. Both are consequences of the same fixed setpoint: ' +
      'at 18 °C, 80 per cent is a deficit of 0.41 kPa, which is too low for transpiration and ' +
      'favours fungal germination; at 28 °C it is 0.76 kPa, which is a different atmosphere ' +
      'entirely. The equipment was working perfectly and the setpoint was expressed in the wrong ' +
      'quantity.',
    arch: 'The control chain is: temperature and humidity sensors in aspirated screens at crop ' +
      'height, a computed air vapour pressure deficit, a leaf temperature estimate or measurement, ' +
      'a computed leaf-to-air deficit, and a setpoint band expressed in kilopascals. The relative ' +
      'humidity value remains available for operators who want it and is not the control variable.',
    steps: [
      'Site the sensors: aspirated, shielded, at crop height, away from pipes, glass and lamps.',
      'Compute saturation vapour pressure from the Buck relation at the measured temperature.',
      'Compute the air deficit from the measured relative humidity.',
      'Estimate or measure leaf temperature and compute the leaf-to-air deficit separately.',
      'Display and log both deficits with the relative humidity beside them, clearly labelled.',
      'Express the control band in kilopascals and verify against a season of logged data that the ' +
      'band is achievable at the temperatures the house actually reaches.'
    ],
    err: [
      ['Controlling on relative humidity',
        'It is what the sensor reports and what the industry has always quoted.',
        'Control on the deficit. The denominator of the ratio roughly doubles every eleven kelvin, ' +
        'so a fixed percentage is a moving target.'],
      ['Confusing the air deficit with the leaf deficit',
        'Both are called VPD and both are in kilopascals.',
        'Compute them separately and label them. On a sunlit leaf 2 to 4 K above air temperature the ' +
        'two differ substantially, and the plant responds to the second.'],
      ['Siting a climate sensor where it is convenient',
        'There is a convenient post, and the reading looks plausible.',
        'A sensor in sun, over a pipe or in still air measures the fixture. Aspirate it and put it at ' +
        'crop height, or treat its data as indicative only.']
    ]
  };

  D['GHA-C04-02'] = {
    why: 'To size every heater and every fan from one equation rather than from a rule of thumb, and ' +
      'to make the cover-to-floor ratio from Part I reappear as a running cost. It is also where ' +
      'the limits of evaporative cooling are established, because that is the most commonly ' +
      'mis-specified piece of equipment in hot-climate greenhouse practice.',
    app: 'A pad-and-fan wall is installed on a humid coastal site and achieves a two-kelvin ' +
      'reduction instead of the ten the supplier projected. Both figures are correct for their ' +
      'conditions: the achievable drop is a fraction of the wet-bulb depression, and on a day with ' +
      'a 30 °C dry bulb and a 27 °C wet bulb an 80 per cent efficient pad can deliver 27.6 °C. The ' +
      'same equipment on a 38 °C dry bulb and 22 °C wet bulb day gives 25.2 °C. Nothing is faulty ' +
      'and the purchase was a climate mistake.',
    arch: 'The heat balance is held as a spreadsheet with one row per term: solar gain, transmission ' +
      'loss, ventilation sensible loss, ventilation latent loss, infiltration, heating input and ' +
      'screen effect. Each term carries its formula and its inputs, so a change of cover, screen or ' +
      'vent area propagates to the heating capacity and the annual energy without any re-derivation.',
    steps: [
      'Compute the cover area from the geometry and the floor area it serves.',
      'Select the overall heat transfer coefficient for the cover, with and without the screen.',
      'Compute the peak transmission loss at the design temperature difference.',
      'Add an infiltration allowance appropriate to the construction and the age of the cover.',
      'Compute the ventilation requirement for summer from the heat to be removed, and express the ' +
      'vent area as a percentage of floor area.',
      'For evaporative cooling, obtain the design wet-bulb temperature for the site and compute the ' +
      'achievable dry-bulb before specifying any equipment.',
      'Convert the peak loads to annual energy using degree-hours from the site climate record, not ' +
      'a single design day.'
    ],
    tshoot: [
      ['Evaporative cooling achieves far less than projected',
        'The wet-bulb depression of the incoming air is small, so there is little capacity to ' +
        'evaporate into.',
        'Measure the dry and wet bulb outside at the hottest hour and compute the achievable drop. If ' +
        'it is inadequate, the answer is shading and ventilation, not a larger pad.'],
      ['Heating capacity adequate on paper and inadequate in practice',
        'Infiltration through an old cover, around vents and at the gable ends was not in the ' +
        'calculation, and it can add 30 per cent.',
        'Measure the air exchange rate or add a realistic infiltration term and resize. Sealing is ' +
        'usually cheaper than heat.'],
      ['House overheats despite vents fully open',
        'Vent area is below the 15 to 25 per cent of floor area the house needs, or the wind is calm ' +
        'and the stack height is small.',
        'Compute the vent area percentage. Below about ten per cent, mechanical ventilation is the ' +
        'only remaining answer.']
    ],
    err: [
      ['Sizing the heater from floor area',
        'Heating is quoted in watts per square metre of floor and the figure is easy to apply.',
        'Loss scales with cover area, not floor area. The worked tunnel loses 249 W per square metre ' +
        'of floor precisely because its cover-to-floor ratio is 1.78.'],
      ['Using a single design day for annual energy',
        'The peak load calculation is already done and extending it feels like a detail.',
        'Integrate degree-hours over the season. A peak load says what plant to buy; only the ' +
        'integral says what it costs to run.'],
      ['Specifying evaporative cooling without a wet-bulb figure',
        'Dry-bulb temperature is what everyone quotes and what feels hot.',
        'The wet-bulb depression is the entire capacity of the technique. Obtain it for the site ' +
        'before any equipment discussion.']
    ]
  };

  D['GHA-C04-03'] = {
    why: 'To separate the choice of heat source from its rated output, and to establish the ' +
      'sequencing rule that prevents the most expensive software fault in greenhouse control. Where ' +
      'heat enters matters as much as how much, and two loops acting on one temperature error will ' +
      'burn fuel out of the roof.',
    app: 'A house with a correctly sized air heater shows condensation dripping onto the crop and a ' +
      'cold root zone, while the air temperature log is perfect. The heat is entering at gable ' +
      'height and leaving through the roof, and nothing is warming the gutter line where ' +
      'condensation forms or the substrate where the roots are. Pipe heating of the same capacity ' +
      'under the gutters would fix both symptoms without changing the energy input, which is why ' +
      'the delivery arrangement is part of the specification.',
    arch: 'The heating architecture is a priority sequence rather than a set of loops: a single ' +
      'temperature error feeds a sequencer that allocates it to screen position, then to heating, ' +
      'then to venting, with a deadband between heating and venting and a defined hysteresis on ' +
      'each transition. The screen controller has its own sub-sequence for the gap at opening, ' +
      'because that is where condensation falls.',
    steps: [
      'Choose the heat delivery arrangement from where the heat is needed: root zone, gutter line, ' +
      'or air volume.',
      'Size the emitter — pipe length and temperature, or heater output — from the peak load of the ' +
      'previous lesson.',
      'Write the actuator sequence as a single ordered list with the deadband and hysteresis values.',
      'Define the screen closing and opening rules against radiation and outside temperature, and the ' +
      'gapping sequence for opening.',
      'Interlock heating and venting so that both can never be active, in the simplest layer ' +
      'available rather than in the application.',
      'Log both actuator states together so that a simultaneous activation is visible in the record.'
    ],
    err: [
      ['Running heating and venting as independent loops',
        'Each is a sensible loop with a sensible setpoint, and they are often configured by different ' +
        'people at different times.',
        'Sequence them with a deadband and a documented priority. This is the single most expensive ' +
        'control fault in the subject and it is invisible without a log of both states.'],
      ['Choosing a heat source on rated output and price',
        'Those are the two figures on the quotation.',
        'Choose on where the heat enters and on the thermal inertia. A blower and a pipe system of ' +
        'identical output produce different crops.'],
      ['Opening a thermal screen in one movement',
        'It is one actuator and one command.',
        'Gap it in stages. The condensate on the upper surface falls on the crop if the screen is ' +
        'opened quickly, and the gapping sequence is what prevents it.']
    ]
  };

  D['GHA-C04-04'] = {
    why: 'To establish light as the input that cannot be stored and is usually the limiting one, and ' +
      'to make the daily light integral the quantity in which lighting decisions are expressed. It ' +
      'also exists to produce one uncomfortable arithmetic result early: supplementary lighting ' +
      'often cannot close the deficit it was bought to close, and the calculation reveals that ' +
      'before the invoice does.',
    app: 'The worked example is the application. A winter house receiving a mean 180 µmol/m²/s over ' +
      'ten hours has a daily light integral of 6.48 mol/m²/day. Against a 22 mol/m²/day target the ' +
      'deficit is 15.52, and an array delivering 150 µmol/m²/s would need 28.7 hours to supply it — ' +
      'more hours than a day contains. The array is undersized by construction, and the ' +
      'conversation that follows is about the target, the cultivar or a larger array, not about the ' +
      'installation.',
    arch: 'The lighting model holds measured or published outside radiation by month, the cover ' +
      'transmission including the structure shading factor, the resulting inside daily light ' +
      'integral by month, the crop target, and the lamp hours required to close the gap at the ' +
      'installed intensity. A tariff column converts those hours to cost per month.',
    steps: [
      'Obtain outside global radiation by month and convert to photosynthetic photon flux using a ' +
      'stated conversion factor.',
      'Apply the cover transmission and a structural shading factor measured rather than assumed.',
      'Compute the inside daily light integral by month.',
      'Obtain the crop target daily light integral from published cultivar guidance.',
      'Compute the monthly deficit and the lamp hours needed at the intensity the array actually ' +
      'delivers, measured with a quantum sensor at crop height.',
      'Check the result against the hours in a day and against the crop photoperiod limit before ' +
      'pricing anything.'
    ],
    tshoot: [
      ['Measured intensity below the fixture specification',
        'Mounting height, fixture spacing, reflector condition or dirty optics; the specification is ' +
        'usually quoted at a stated distance on axis.',
        'Measure a grid at crop height with a quantum sensor and compute the mean and the uniformity. ' +
        'Design from the measured mean.'],
      ['Lamp hours required exceed the day',
        'The array is undersized for the deficit, which is an arithmetic result rather than a fault.',
        'Change the target, the cultivar or the array. No operating schedule can close a deficit ' +
        'larger than the array can deliver in a day.'],
      ['Shading screen reduces temperature and yield together',
        'The screen is removing light the crop needed as well as heat it did not.',
        'Compute the light cost of the screen in daily light integral terms against the temperature ' +
        'benefit. Above a crop-specific point the trade is negative.']
    ],
    err: [
      ['Specifying lighting in lux',
        'Light meters are cheap and lux is a familiar unit.',
        'Specify in micromoles per square metre per second and integrate to a daily light integral. ' +
        'Lux is weighted to human vision and under narrow-spectrum LEDs it cannot be converted.'],
      ['Using the fixture datasheet intensity as the crop-level intensity',
        'It is a measured figure from the manufacturer.',
        'It is measured at a stated distance on axis. Measure a grid at crop height; the mean is ' +
        'always lower and the uniformity is the other half of the answer.'],
      ['Ignoring the photoperiod constraint when optimising for tariff',
        'Cheap night electricity is a strong incentive and the daily integral does not care when the ' +
        'photons arrive.',
        'Many crops do. Photoperiod is a hard biological constraint that overrides the tariff ' +
        'optimisation, and ignoring it can prevent flowering entirely.']
    ]
  };

  /* ---------------------------------------------- C05 water */

  D['GHA-C05-01'] = {
    why: 'To put the water analysis before the pipe catalogue. Three numbers in that analysis — ' +
      'conductivity, bicarbonate and sodium — decide the fertiliser headroom, the daily acid demand ' +
      'and whether the system can recirculate at all, and each of those decisions is expensive to ' +
      'reverse after the system is built.',
    app: 'A grower commissions a recirculating system on borehole water carrying a sodium concentration ' +
      'already close to the crop limit, and finds that the solution has to be dumped every week or ' +
      'two, which destroys both the water saving and the nutrient saving the system was bought for. ' +
      'The sodium figure was on the analysis from the start, and the number of passes before the ' +
      'limit is reached follows from it in one line of arithmetic. A reverse osmosis unit on part of the supply, decided at design, ' +
      'would have cost a fraction of the dumped nutrient over a season.',
    arch: 'The water architecture is a treatment train chosen from the analysis: source, coarse ' +
      'filtration, fine filtration, optional reverse osmosis with its reject handling, a blending ' +
      'point where treated and raw water are mixed to a target conductivity, storage, and — on the ' +
      'return side — a drain collection, a disinfection stage and a return to the blend. Each stage ' +
      'exists because a line in the analysis required it.',
    steps: [
      'Obtain a full laboratory analysis: conductivity, pH, bicarbonate, all macronutrient ions, ' +
      'sodium, chloride, and the micronutrients.',
      'Compute the fertiliser headroom: the target conductivity minus the source conductivity.',
      'Compute the daily acid demand from the bicarbonate and the daily volume.',
      'Compute how many recirculation passes bring sodium to the crop limit assuming no uptake.',
      'Decide the treatment train from those three results, and size the reverse osmosis unit from ' +
      'the blend ratio rather than from the whole flow.',
      'Specify the drain-water disinfection method and its capacity against the peak drain flow.',
      'Set up the routine monitoring: conductivity and pH continuously, a full analysis at a stated ' +
      'interval, and the drain analysed as well as the feed.'
    ],
    tshoot: [
      ['Root-zone pH rises steadily despite a correct feed pH',
        'Bicarbonate in the source water is being neutralised by the plant rather than by the acid ' +
        'dose, because the dose was set on pH instead of on alkalinity.',
        'Titrate the source water to find the real bicarbonate and set the acid dose from that. Feed ' +
        'pH is an outcome, alkalinity is the input.'],
      ['Conductivity at target but the crop shows deficiency',
        'Sodium and chloride have accumulated in recirculation and occupy the conductivity budget.',
        'Send a full analysis. Conductivity cannot distinguish ions and this is the characteristic ' +
        'failure of a closed system.'],
      ['Root disease spreads through the whole house within days',
        'The recirculating solution is distributing a root pathogen, and the disinfection stage is ' +
        'absent, undersized or bypassed.',
        'Verify the disinfection dose against the actual flow. Ultraviolet dose falls with lamp age ' +
        'and with transmittance, both of which drift quietly.']
    ],
    err: [
      ['Setting the acid dose from pH',
        'pH is what the meter shows and what the target is expressed in.',
        'Set it from bicarbonate. Two waters at the same pH can need a tenfold difference in acid.'],
      ['Recirculating without analysing the drain',
        'The feed is controlled, so the drain is assumed to follow.',
        'Analyse the drain. Its conductivity and its ion ratio are the only direct evidence of what ' +
        'the root zone is accumulating.'],
      ['Sizing reverse osmosis for the whole flow',
        'It is the simplest specification and it guarantees the water quality.',
        'Size it for the blend. Most crops need a conductivity above zero, and treating only the ' +
        'fraction needed to hit the target halves the capital and the reject stream.']
    ]
  };

  D['GHA-C05-02'] = {
    why: 'To size the hydraulic system from the far end backwards and from the peak flow rather than ' +
      'the daily volume. Those two habits prevent most of the undersized mains, starved far ends and ' +
      'oversized pumps in small greenhouse installations.',
    app: 'A grower sizes a pump from a daily requirement of 5.4 m³ and installs a 0.5 m³/h unit, then ' +
      'cannot irrigate in shots at all. The same volume applied in six twelve-minute events is a ' +
      'peak flow of 4.5 m³/h — nine times the installed capacity. Nothing in the network ever ' +
      'experiences the daily average, and the only flow worth sizing on is the instantaneous one ' +
      'during an event.',
    arch: 'The network is drawn as a schematic with every segment carrying length, internal diameter, ' +
      'design flow, computed head loss and velocity, running from the hydraulically most distant ' +
      'emitter back to the pump. The duty point is the sum of static lift, total friction including ' +
      'fittings and filter, and the emitter operating pressure; the pump is then selected on the ' +
      'manufacturer curve at that point.',
    steps: [
      'Compute the daily water requirement from the crop and the area.',
      'Choose the irrigation window and the number of events, and derive the peak flow.',
      'Divide the area into zones so that the peak flow per zone is within the source and the storage ' +
      'capability.',
      'Draw the network and assign a trial diameter to each segment.',
      'Compute head loss and velocity for every segment, rejecting any above about 1.5 m/s.',
      'Add minor losses for fittings and the clean and dirty filter differential.',
      'Sum the duty head, select the pump on its curve near its best efficiency point, and check the ' +
      'pressure at both the nearest and the most distant emitter.',
      'Size the storage tank for one to two days of peak demand against the source yield.'
    ],
    tshoot: [
      ['Far end of a zone delivers visibly less than the near end',
        'Head loss along the lateral exceeds what the emitter discharge exponent can tolerate.',
        'Measure pressure at both ends and convert with the discharge law. If the measurement matches ' +
        'the prediction, the answer is a larger lateral, a shorter run or compensating emitters.'],
      ['Pump cycles rapidly or runs hot',
        'The duty point is far from the best efficiency point, or the pump is oversized for the zone ' +
        'and dead-heading against a partially closed system.',
        'Plot the system curve against the pump curve and find where they actually cross. Oversizing ' +
        'is as damaging as undersizing.'],
      ['Water hammer on valve closing',
        'High velocity in the main combined with a fast-acting solenoid.',
        'Reduce velocity below 1.5 m/s and fit a slow-closing valve or an arrestor. The energy in the ' +
        'moving column scales with the square of velocity.']
    ],
    err: [
      ['Sizing on daily volume',
        'It is the number the crop requirement produces.',
        'Size on peak flow during an event. The ratio between the two in the worked example is ' +
        'eighteen.'],
      ['Omitting fittings, filter and valve losses',
        'The pipe friction calculation feels like the whole answer.',
        'Add 10 to 25 per cent for fittings and the real filter differential at its dirty limit. A ' +
        'blocked filter alone can add several metres.'],
      ['Reporting only the pressure at the pump',
        'It is the easiest place to fit a gauge.',
        'Report the near and far emitter pressures as a pair. Their difference is what sets ' +
        'uniformity, and the pump gauge says nothing about it.']
    ]
  };

  D['GHA-C05-03'] = {
    why: 'To make the choice of delivery method a position on the control-versus-buffer line rather ' +
      'than a preference, and to give the emitter discharge law as the tool that explains most ' +
      'uniformity problems without a site visit.',
    app: 'A pepper crop in rockwool shows a yield gradient along every row. A catch-can test gives a ' +
      'mean of 1.99 L/h with a Christiansen uniformity coefficient of 96.4 per cent and a ' +
      'minimum-to-mean ratio of 0.92, which is acceptable; the pressure at the far emitter is 60 per ' +
      'cent of the near one. The discharge law at an exponent of 0.5 predicts a flow ratio of 0.775, ' +
      'which is worse than the catch test found — so the laterals are within tolerance and the ' +
      'gradient has another cause, which is where the investigation goes next. Doing the arithmetic ' +
      'first redirected the work.',
    arch: 'A delivery system is specified as: emitter type with its k and x and its stated pressure ' +
      'range, lateral length and diameter, emitter spacing, zone size, the filter grade the emitter ' +
      'manufacturer requires, and the flushing arrangement. For soilless systems the specification ' +
      'adds the solution volume per plant and the buffer in hours against a pump failure.',
    steps: [
      'Choose the method from the crop, the substrate and the operating discipline available.',
      'Select the emitter and record its k, its x and its stated pressure range.',
      'Compute the flow variation along the longest lateral from the head loss and the discharge law.',
      'If the variation exceeds the target, shorten the run, enlarge the lateral or move to ' +
      'compensating emitters, in that order of cost.',
      'Specify the filter grade from the emitter requirement, not from the pump requirement.',
      'For soilless systems, compute the hours of buffer and decide whether a standby supply is ' +
      'needed.',
      'Install a flushing valve at the end of every lateral and a flushing schedule to go with it.'
    ],
    tshoot: [
      ['Scattered individual emitters deliver nothing',
        'Partial or complete clogging, from particulate, from biofilm or from precipitated calcium or ' +
        'iron.',
        'Flush the laterals and check the filter differential. Repeated clogging in the same ' +
        'locations is chemical and needs an acid flush and a recipe review.'],
      ['Flow varies with no pressure gradient',
        'Manufacturing variation, mixed emitter batches, or compensating emitters operating below ' +
        'their engagement pressure.',
        'Check the operating pressure against the stated range. A compensating diaphragm below its ' +
        'minimum behaves worse than a plain orifice.'],
      ['Nutrient film crop collapses after a short power interruption',
        'The system holds almost no solution by design, so the buffer is minutes.',
        'This is the method, not a fault. Either a standby supply sized for the circulation pump or a ' +
        'system with a buffer.']
    ],
    err: [
      ['Selecting on water-use efficiency and ignoring buffer',
        'Efficiency is the published figure and the buffer is not.',
        'Compute the hours of solution the root zone holds. It is the time available when something ' +
        'stops.'],
      ['Specifying the filter from the pump rather than the emitter',
        'The pump needs protection and its requirement is coarser.',
        'The emitter sets the filtration grade. Meeting the pump requirement only is how a drip ' +
        'system clogs in its first season.'],
      ['Treating the discharge exponent as a detail',
        'It is one number on a datasheet among many.',
        'It is the specification. At x = 0.5 a two-to-one pressure range gives a 41 per cent flow ' +
        'range; at x = 0.05 it gives 3.5 per cent.']
    ]
  };

  D['GHA-C05-04'] = {
    why: 'To move irrigation scheduling off the clock and to establish that an irrigation controller ' +
      'which only knows what it commanded cannot detect any of the mechanical faults downstream of ' +
      'the solenoid. Both points are cheap to implement and both are commonly absent.',
    app: 'A controller logs 42 successful irrigation events over a weekend while the crop wilts. Every ' +
      'solenoid energised correctly and the filter was blocked. A flow meter on the main, compared ' +
      'against the commanded volume on every shot, turns this from a lost weekend into an alarm ' +
      'within one event — and the meter costs less than the crop it saves on its first occurrence.',
    arch: 'The scheduling architecture is: a radiation sensor integrated to a joule sum, a threshold ' +
      'that fires a shot, a shot definition in volume rather than in time, a flow meter that measures ' +
      'the delivered volume, a comparison that raises a fault on divergence, and a drain measurement ' +
      'that closes the loop on strategy. Substrate weight from a load cell is the alternative or ' +
      'additional trigger.',
    steps: [
      'Install a radiation sensor inside the house and integrate its signal to a running joule sum.',
      'Define the shot in litres per plant, not in minutes, and derive the time from the measured ' +
      'emitter flow.',
      'Set the radiation threshold from the crop and the substrate, then refine it from the drain ' +
      'percentage over the first weeks.',
      'Install a flow meter on the main and record delivered against commanded volume for every ' +
      'event.',
      'Install drain collection and measure volume and conductivity per zone.',
      'Raise a fault when delivered diverges from commanded, when drain falls outside the target ' +
      'band, or when the filter differential exceeds its limit.',
      'Review the first and last shot of the day against the drain figures weekly and adjust the ' +
      'threshold rather than the duration.'
    ],
    tshoot: [
      ['Drain percentage far below target',
        'Under-irrigation, or delivered volume below commanded because of a filter, a partially ' +
        'closed valve or emitter clogging.',
        'Compare delivered with commanded first. If they agree, the strategy is wrong; if they do ' +
        'not, the hardware is.'],
      ['Drain percentage far above target',
        'Over-irrigation, or a shot volume set from nominal emitter flow rather than measured flow.',
        'Measure the actual emitter flow and recompute the shot time. Nominal flow is a nameplate.'],
      ['Irrigation frequency unrelated to the weather',
        'The controller is running on a clock, or the radiation sensor is shaded, dirty or sited ' +
        'outside.',
        'Check the radiation signal against a reference and against the time of day before touching ' +
        'the thresholds.']
    ],
    err: [
      ['Scheduling on a clock',
        'It is simple, predictable and easy to explain to an operator.',
        'Schedule on radiation sum. A clock is wrong on exactly the two days that matter: the dull ' +
        'day and the bright one.'],
      ['Defining the shot in minutes',
        'The controller takes a duration and the valve takes a time.',
        'Define it in litres and derive the minutes from the measured emitter flow. Emitter flow ' +
        'drifts and the volume is the quantity the crop receives.'],
      ['Trusting the command log as evidence of irrigation',
        'The log says the event succeeded and the controller has no reason to lie.',
        'The controller cannot know. Add the flow meter and compare, or accept that every mechanical ' +
        'fault downstream is invisible.']
    ]
  };

  D['GHA-C05-05'] = {
    why: 'To establish that electrical conductivity is a sum and not an analysis, which is the single ' +
      'most consequential misunderstanding in greenhouse nutrition, and to make the oxide-unit ' +
      'conversion and the tank incompatibilities explicit before a learner mixes a concentrate.',
    app: 'A recirculating tomato crop holds exactly 2.2 dS/m and develops interveinal chlorosis on the ' +
      'youngest leaves. A laboratory analysis shows sulphate and sodium well above the recipe and ' +
      'iron below detection: the conductivity budget has been occupied by ions the crop does not ' +
      'take up, and the iron chelate has been precipitating at a root-zone pH above 6.5. Neither ' +
      'fact is visible to the conductivity sensor, and the whole control system was reporting ' +
      'normal.',
    arch: 'The fertigation architecture is two concentrate tanks that never meet before dilution — A ' +
      'with the calcium and the iron, B with the sulphate and the phosphate — an acid tank, ' +
      'proportional injectors or dosing pumps, a mixing length or vessel long enough to be mixed ' +
      'before the sensor, and conductivity and pH sensors downstream of that mixing with ' +
      'temperature compensation. Laboratory analysis on a fixed interval is part of the ' +
      'architecture, not an extra.',
    steps: [
      'Start from the water analysis and subtract what the source already supplies from every target.',
      'Assign each remaining element to a salt and record the salt analysis from the label.',
      'Convert every oxide figure to an element figure: K2O by 0.8301, P2O5 by 0.4364.',
      'Split the salts into A and B tanks with calcium and iron apart from sulphate and phosphate.',
      'Compute the stock masses for the tank volume and the injection ratio, then check each against ' +
      'solubility at the coldest temperature the tank will see.',
      'Compute the acid dose from the bicarbonate and subtract the nitrate or phosphate it ' +
      'contributes from the recipe.',
      'Predict the diluted conductivity and record what fraction of it comes from the source water.',
      'Set the laboratory analysis interval and analyse the drain as well as the feed.'
    ],
    tshoot: [
      ['Conductivity at target, crop shows a specific deficiency',
        'Ion ratio has drifted while the sum has not — the characteristic recirculation failure.',
        'Full laboratory analysis of feed and drain. No sensor on the system can detect this.'],
      ['White precipitate in a concentrate tank',
        'Calcium with sulphate giving gypsum, or calcium or iron with phosphate.',
        'Review the A and B split. Concentrated incompatible salts precipitate even when the diluted ' +
        'solution would be stable.'],
      ['Iron deficiency symptoms at a correct iron dose',
        'Root-zone pH above about 6.5, where the chelate is no longer holding the iron in solution.',
        'Measure root-zone pH rather than feed pH, and correct the alkalinity. Adding more iron of ' +
        'the same chelate will not fix a pH problem.'],
      ['Stock solution will not dissolve fully',
        'The computed mass exceeds solubility at the tank temperature, which the formula does not ' +
        'know about.',
        'Reduce the concentration factor or split across more tanks. Solubility falls sharply in a ' +
        'cold plant room.']
    ],
    err: [
      ['Treating conductivity as a nutrient measurement',
        'It responds to the fertiliser dose and tracks it closely in a fresh solution.',
        'It is the sum of all ions. In a recirculating system the sum stays put while the ratio ' +
        'drifts, and only a laboratory finds it.'],
      ['Using the label oxide figure as the element figure',
        'The number on the bag is the number everyone quotes.',
        'Multiply. K2O by 0.8301 and P2O5 by 0.4364, or overdose potassium by about a fifth.'],
      ['Not subtracting the source water from the target',
        'The recipe is written as absolute concentrations and the water is treated as a solvent.',
        'Subtract it. A source water supplying 60 mg/L of calcium changes the calcium nitrate dose ' +
        'substantially, and the acid contributes nitrate on top.']
    ]
  };

  /* ---------------------------------------------- C06 crop */

  D['GHA-C06-01'] = {
    why: 'To establish that a growing medium is a physics problem before it is a horticultural one, ' +
      'and that it cannot be specified without the container it sits in. Both points are ' +
      'counter-intuitive and both explain the great majority of root-zone problems that get blamed ' +
      'on irrigation.',
    app: 'A propagator moves a successful rockwool recipe from 75 mm slabs to 250 mm pots and loses ' +
      'roots to waterlogging in the bottom third of every pot. Nothing about the material changed. ' +
      'Water content at equilibrium is set by height above the drainage plane, so the taller column ' +
      'holds a saturated zone at its base that the shallow slab never had. The fix is either the ' +
      'original geometry or a different medium chosen for the new one.',
    arch: 'A medium is specified as a triple: the material, the container geometry, and the measured ' +
      'total porosity, container capacity and air-filled porosity in that geometry. Published ' +
      'figures from a standard column are recorded separately and labelled as such, because they ' +
      'are not transferable.',
    steps: [
      'Define the container geometry first: depth, footprint and the drainage arrangement.',
      'Saturate a sample in that geometry by standing it in water until no air escapes, and weigh it.',
      'Drain freely for one hour and weigh again.',
      'Oven-dry and weigh a third time to get the dry mass.',
      'Compute total porosity, container capacity and air-filled porosity from the three masses and ' +
      'the container volume.',
      'Repeat for each candidate material and, for at least one, in a container of a different height ' +
      'so that the geometry sensitivity is visible.',
      'For coir, buffer with calcium before the test and before planting, and record the ' +
      'pre-buffering analysis.'
    ],
    tshoot: [
      ['Waterlogging in the base of a deep container',
        'Equilibrium water content at the bottom of a tall column is near saturation regardless of ' +
        'the material.',
        'Reduce the container height, raise it on a free-draining layer, or choose a coarser medium ' +
        'for that geometry.'],
      ['Medium repels water on first irrigation',
        'Dry coir and dry peat are both hydrophobic until wetted; a dried-out slab behaves the same ' +
        'way.',
        'Wet slowly with repeated small volumes or with a wetting agent, and never let the medium dry ' +
        'fully between crops.'],
      ['Potassium and sodium high in the first weeks of a coir crop',
        'Unbuffered coir releasing its exchangeable cations into the root zone.',
        'Buffer with calcium before planting, and if the crop is already in, adjust the recipe for the ' +
        'release rather than blaming the fertigation.']
    ],
    err: [
      ['Specifying a medium without its container',
        'The material is what is purchased and the pot is an afterthought.',
        'The pair is the specification. The same rockwool is a different root zone at two heights.'],
      ['Taking published porosity figures as applicable',
        'They are measured, published and specific-looking.',
        'They are measured in a standard column. Measure in your geometry, and keep the published ' +
        'figure as a comparison only.'],
      ['Treating coir as inert',
        'It is a soilless medium and the word suggests chemical neutrality.',
        'It carries exchangeable sodium and potassium and a cation exchange capacity. Buffering is a ' +
        'required step with a cost.']
    ]
  };

  D['GHA-C06-02'] = {
    why: 'To make the oxygen balance in a warm, wet root zone explicit, because it is the mechanism ' +
      'behind most root death attributed to overwatering, and to separate the three substrate ' +
      'measurements that are routinely treated as one.',
    app: 'A summer crop in a dark substrate on a black groundcover loses roots in the slabs nearest ' +
      'the south gable. Substrate temperature there runs several kelvin above the rest of the house, ' +
      'which raises root respiration while lowering the oxygen solubility of the solution in the ' +
      'same volume. The irrigation strategy was identical across the house, so the strategy was not ' +
      'the problem; the local root-zone temperature was.',
    arch: 'The root-zone instrumentation set is a substrate temperature probe, a dielectric moisture ' +
      'sensor calibrated for that substrate, and a load cell under one representative slab, with all ' +
      'three logged together and the irrigation events marked on the same axis. Tension is added ' +
      'where the crop is sensitive and the budget allows, because it is the quantity the plant ' +
      'experiences.',
    steps: [
      'Instrument one representative slab with temperature, moisture and weight.',
      'Log all three with the irrigation events on the same time axis for at least three cycles.',
      'From the weight trace, read how much water left the slab between events and how much each ' +
      'event replaced.',
      'From the temperature trace, read the recovery time after a cold feed.',
      'Identify the warmest and coolest locations in the house and instrument the extremes, not the ' +
      'average.',
      'Set a root-zone temperature target and decide whether it is met by feed temperature, by ' +
      'substrate heating or by shading the slabs.',
      'Inspect roots at a fixed interval and record white tip proportion, browning and smell against ' +
      'the logged conditions.'
    ],
    tshoot: [
      ['Root browning and a sour smell in warm weather',
        'Oxygen starvation: high temperature raising demand while saturation lowers supply.',
        'Increase air-filled porosity, reduce event volume and increase frequency, and address the ' +
        'substrate temperature at its source.'],
      ['Moisture sensor and load cell disagree about what the irrigation delivered',
        'The dielectric sensor reads its own small volume and is affected by salinity; the load cell ' +
        'reads the whole slab.',
        'Trust the load cell for volume and the dielectric sensor for distribution. Recalibrate the ' +
        'dielectric sensor for the substrate and the current conductivity.'],
      ['Crop held back in spring with air temperature on target',
        'Substrate temperature lagging air temperature by hours or days.',
        'Measure substrate temperature. A cold slab limits a crop that every air sensor reports as ' +
        'comfortable.']
    ],
    err: [
      ['Blaming overwatering for root death',
        'The medium is wet and the roots are dead, which is a persuasive sequence.',
        'The mechanism is oxygen, not water. Warm and wet is lethal and cool and wet is often ' +
        'tolerated, which the water-centred explanation cannot account for.'],
      ['Treating water content and tension as the same measurement',
        'Both describe how wet the substrate is.',
        'The same content is a different tension in different media, and tension is what the root has ' +
        'to overcome.'],
      ['Instrumenting the average slab',
        'A representative location gives a representative number.',
        'Instrument the extremes. The crop is lost at the worst location, not at the mean one.']
    ]
  };

  D['GHA-C06-03'] = {
    why: 'To make the production plan run backwards from the sale and to put the two multiplicative ' +
      'losses — germination and nursery survival — in front of the learner before they order seed. ' +
      'Thermal time is introduced here because it is what makes a propagation house predictable ' +
      'across seasons.',
    app: 'A grower orders exactly the plant count in seed and transplants a crop with 12 per cent of ' +
      'its positions empty, then fills them with plants sown three weeks later. For the rest of the ' +
      'season every operation — pruning, lowering, harvesting — has to handle two crop ages in the ' +
      'same rows, which costs labour on every pass. The 3433 seeds the arithmetic asked for cost a ' +
      'few units more than the 3000 that were ordered.',
    arch: 'The schedule is a backward chain held as a table: first harvest date, cycle length, ' +
      'transplant date, plug period, sowing date, supplier lead time, order date. Beside it a second ' +
      'table holds the climate requirement of each stage and the capability of the house in that ' +
      'period, so the conflicts are visible rather than discovered.',
    steps: [
      'Fix the first harvest date from the market.',
      'Subtract the cycle length to the transplant date, using a cultivar figure with its source.',
      'Subtract the plug period, expressed in degree-days and converted at the substrate temperature ' +
      'the propagation house can hold.',
      'Subtract the supplier lead time to get the order date and put it in a calendar.',
      'Compute the seed quantity from the plant count, the lot germination and a realistic nursery ' +
      'survival.',
      'Overlay the climate requirement of each stage on the house capability for that period and mark ' +
      'the conflicts.',
      'Decide each conflict explicitly: change the date, change the cultivar, or add the capability.'
    ],
    tshoot: [
      ['Germination slower than the packet suggests',
        'Substrate temperature below the assumed mean, so thermal time accumulates more slowly.',
        'Measure substrate temperature, not air, and recompute the degree-days. Raise the substrate ' +
        'temperature rather than extending the schedule.'],
      ['Germination percentage well below the lot test',
        'Moisture, oxygen or sowing depth rather than temperature; packet figures are laboratory ' +
        'values at optimum.',
        'Check depth and moisture uniformity across the tray, and run a small in-house germination ' +
        'test on the same lot for the real figure.'],
      ['Plug losses at pricking out above 10 per cent',
        'Handling damage, hardening too abrupt, or plugs held past their window and root-bound.',
        'Transplant on plug development rather than on the calendar, and record losses per batch so ' +
        'the survival figure in the formula is measured rather than assumed.']
    ],
    err: [
      ['Sowing the plant count',
        'It is the number required and seed germination is high.',
        'Divide by germination and by survival. Both losses are multiplicative and seed is the ' +
        'cheapest line in the budget.'],
      ['Scheduling the propagation period in days',
        'Days are what a calendar holds.',
        'Schedule in degree-days. The same period at different substrate temperatures is a different ' +
        'amount of development.'],
      ['Discovering the seed order date from the sowing date',
        'Sowing is the first physical act so it feels like the start.',
        'The order date is earlier by the supplier lead time and it is the date most often missed. ' +
        'Put it in the schedule as a row.']
    ]
  };

  D['GHA-C06-04'] = {
    why: 'To express yield as a product of three measurable quantities, so that a target becomes a ' +
      'cultivar decision and a season-length decision instead of an aspiration, and to establish the ' +
      'sink-partitioning idea that makes pruning an engineering lever rather than a tidying habit.',
    app: 'A grower with a 50 kg/m²/year target plants at 2.5 plants/m² and achieves 18.9 kg/m² in a ' +
      'cycle. The target needs 2.65 such cycles, which the season cannot hold, or 111 fruit per ' +
      'plant in one long cycle, which is a different cultivar and a different training regime. ' +
      'Writing it that way converts an argument about effort into a decision about cultivar and ' +
      'cycle length, which is the decision that was actually available.',
    arch: 'The yield model is three columns with their evidence: plant density with the light and air ' +
      'consequence, marketable fruit per plant with the cycle length it implies, and mean fruit mass ' +
      'with the fruit load it corresponds to. The three are coupled, so the model records the ' +
      'coupling rather than treating them as independent sliders.',
    steps: [
      'Record the target yield per square metre and the period it applies to.',
      'Obtain cultivar figures for fruit per plant and mean fruit mass with their conditions.',
      'Choose a density and state its light interception and canopy humidity consequence.',
      'Compute the yield and compare with the target.',
      'Where the product falls short, price each of the three levers: density costs light and air, ' +
      'fruit number costs cycle length, fruit mass costs fruit number.',
      'Set the pruning and fruit-load rule that implements the chosen point, and record it as a ' +
      'standing instruction rather than a judgement call.',
      'Measure actual fruit number and mean mass through the season and compare with the plan.'
    ],
    tshoot: [
      ['Fruit mass falls through the season',
        'Fruit load above what the assimilate supply can fill, or declining light.',
        'Reduce fruit per truss and compare the resulting mass against the lost number. The product ' +
        'is what matters, not either term.'],
      ['Vegetative vigour excessive, fruit set poor',
        'Sink balance tilted towards vegetative growth, often from low fruit load or high night ' +
        'temperature.',
        'Increase fruit load and review the day-night temperature difference. Vigour and fruit load ' +
        'are one quantity.'],
      ['Lower canopy unproductive and humid',
        'Density too high: the lower leaves are below light compensation and respiring, and air ' +
        'movement through the canopy is insufficient.',
        'Remove leaves below the productive zone and accept a lower density next cycle. Density ' +
        'cannot be changed mid-crop.']
    ],
    err: [
      ['Expecting density and yield to be proportional',
        'More plants ought to mean more fruit.',
        'A closed canopy already intercepts most of the light. Extra plants share it and add shaded, ' +
        'respiring tissue and canopy humidity.'],
      ['Treating the three yield terms as independent',
        'They multiply, so each looks like a separate lever.',
        'They are coupled: heavier fruit means fewer of them, more fruit per plant means a longer ' +
        'cycle. Record the coupling in the model.'],
      ['Leaving pruning to judgement',
        'Experienced growers genuinely do it well by eye.',
        'Write the fruit-load rule down. It is the lever on the assimilate split and it needs to be ' +
        'consistent across a team and across a season.']
    ]
  };

  D['GHA-C06-05'] = {
    why: 'To treat pest and disease management as a control system with a measurable population ' +
      'dynamic, so that the monitoring interval is derived from the doubling time rather than set to ' +
      'a week by habit. The second purpose is to put environmental prevention ahead of chemical ' +
      'intervention, because most greenhouse fungal disease is a humidity control failure.',
    app: 'Sticky card counts in a house go from 2 to 4 over six days, which nobody acts on, and to ' +
      'several hundred over the following six weeks. The doubling time was six days from the first ' +
      'two readings; a weekly scouting interval therefore allowed the population to double between ' +
      'every pair of observations, and the threshold was crossed and passed between two visits. The ' +
      'arithmetic was available on day six.',
    arch: 'The monitoring architecture is a card grid on a plan drawing with fixed positions and a ' +
      'fixed route, a count recorded per card per visit, a computed growth rate from consecutive ' +
      'counts, a scouting interval derived from the doubling time, action thresholds per pest, and ' +
      'an introduction schedule for biological agents that fires before the threshold rather than ' +
      'at it.',
    steps: [
      'Mark card positions on a plan drawing and keep them fixed between visits.',
      'Count on a fixed route at a fixed interval and record per card, not as a house total.',
      'Compute the growth rate from consecutive counts and the doubling time from it.',
      'Set the scouting interval to a fraction of the doubling time, not to a calendar week.',
      'Set action thresholds from local extension guidance, per pest and per crop stage.',
      'Schedule biological introductions ahead of the threshold, because an agent is a population to ' +
      'establish rather than a product to apply.',
      'Record every treatment with the product, the rate, the date, the operator and the pre-harvest ' +
      'interval, and enforce the interval in the harvest system.',
      'Review the climate log for leaf wetness duration and dew point margin alongside the disease ' +
      'record.'
    ],
    tshoot: [
      ['Population passes threshold between scouting visits',
        'The interval is long relative to the doubling time.',
        'Shorten the interval from the measured doubling time. This is arithmetic, not vigilance.'],
      ['Biological control fails to establish',
        'Introduced at or after threshold, or the climate is outside the agent working range, or a ' +
        'residual pesticide is present.',
        'Introduce earlier, check the agent temperature and humidity requirements against the log, and ' +
        'check the residual activity of anything applied in the preceding weeks.'],
      ['Recurring fungal outbreaks at one end of the house',
        'A local humidity or condensation problem: poor air movement, a cold surface, or a screen ' +
        'gapping fault.',
        'Log leaf wetness and the dew point margin against the coldest surface at that location ' +
        'before applying anything.']
    ],
    err: [
      ['Setting the scouting interval by habit',
        'Weekly is the convention and it fits the working week.',
        'Derive it from the doubling time. A pest doubling every six days monitored weekly is found ' +
        'at roughly twice the intended population every time.'],
      ['Reaching for a chemical before the climate record',
        'A treatment is a visible action, and the climate belongs to a different part of the system.',
        'Most greenhouse fungal disease is a humidity failure first. The vent and screen sequence is ' +
        'the cheapest fungicide in the building.'],
      ['Recording treatments without the pre-harvest interval',
        'The product was applied and the record says so.',
        'Record and enforce the interval. It is a legal obligation and the harvest system is where it ' +
        'has to be blocked, rather than being left to recollection.']
    ]
  };

  /* ---------------------------------------------- C07 electrical */

  D['GHA-C07-01'] = {
    why: 'To establish that a greenhouse is an electrically hostile building and that its ' +
      'distribution is sized by two independent criteria, of which the volt-drop criterion usually ' +
      'governs on the long runs this building produces. Equipotential bonding is taught here because ' +
      'it is the control that protects people in a wet building with a steel skeleton.',
    app: 'A new irrigation pump circuit is run in 1.5 mm² over 45 m because the cable is rated for ' +
      '16 A in free air. The pump starts sluggishly, the contactor chatters on start, and the motor ' +
      'runs warm. Nothing has tripped. The volt drop is 16.5 V, 7.2 per cent, which at the moment of ' +
      'starting is far worse because the starting current is several times higher. The correct ' +
      'conductor was 4 mm², and the diagnosis was available from a calculation before the cable was ' +
      'bought.',
    arch: 'The distribution design is a single-line diagram plus a circuit schedule. Each final ' +
      'circuit is a row with its design current, route length, conductor size, computed volt drop as ' +
      'a percentage, protective device type and rating, earth fault loop figure, and the criterion ' +
      'that governed the conductor choice. The panel schedule is generated from the same table.',
    steps: [
      'List every load with its power, its power factor and its starting behaviour.',
      'Group loads into circuits and compute the design current for each.',
      'Measure the route length for each circuit as installed, not as the crow flies.',
      'Choose a conductor for the current-carrying criterion with the installation method, grouping ' +
      'and ambient temperature applied.',
      'Compute the volt drop and increase the conductor until it is within the limit.',
      'Record which criterion governed for each circuit.',
      'Select protective devices, including an earth fault device for every circuit in the wet zone.',
      'Bond the frame, gutters, pipework and tanks to the earthing system and record the bonding ' +
      'conductor sizes.',
      'Produce the panel schedule and fix it inside the panel door.'
    ],
    tshoot: [
      ['Motor starts sluggishly and the contactor chatters',
        'Volt drop at starting current, usually an undersized conductor on a long run.',
        'Measure voltage at the motor terminals during start. Compare with the computed drop at the ' +
        'starting multiple, not at full-load current.'],
      ['Earth fault device trips intermittently in wet weather',
        'Accumulated leakage across several circuits, or water ingress at a specific enclosure.',
        'Measure leakage per circuit with a clamp meter. Cumulative leakage from many small sources ' +
        'is the usual cause and it is diagnosable only circuit by circuit.'],
      ['Shock sensation between two metal surfaces',
        'Missing equipotential bonding between parts of the structure or between structure and ' +
        'pipework.',
        'Stop work and measure the potential difference, then bond. This is the hazard the bonding ' +
        'exists to remove.']
    ],
    err: [
      ['Sizing cable on current rating alone',
        'The rating table is the familiar design step and it gives an answer.',
        'Compute volt drop as well and take the larger conductor. On greenhouse run lengths it is ' +
        'usually the drop that decides.'],
      ['Bonding the frame and not the pipework',
        'The frame is obviously structural metalwork and the pipes are plumbing.',
        'Bond everything conductive a person can touch, including pipework, tanks and gutters. The ' +
        'hazard is the difference between two touchable parts.'],
      ['Leaving the panel undocumented',
        'The installer knows what each way does and the labels can be added later.',
        'Produce the schedule as part of the work. An undocumented panel cannot be isolated with ' +
        'confidence and every later fault becomes an investigation.']
    ]
  };

  D['GHA-C07-02'] = {
    why: 'To give the affinity laws as the strongest energy argument in the electrical design, and to ' +
      'establish that motor circuits are protected differently because the starting inrush and the ' +
      'sustained overload are different faults. Emergency power is scoped here, because the usual ' +
      'error is to size it for the building.',
    app: 'A grower asks for a generator big enough to run the house and is quoted a figure that stops ' +
      'the project. The loads that cannot be lost are the controller, one circulation pump on the ' +
      'heated crop and the alarm path — a small fraction of the connected load. Everything else can ' +
      'wait for the supply to return. Sizing the standby supply from the list of unlosable loads ' +
      'rather than from the connected load changes the capital cost by an order of magnitude.',
    arch: 'The motor and standby architecture holds: each motor with its full-load current, starting ' +
      'method and multiple, protection selection and drive if fitted; the loads classified as ' +
      'unlosable, deferrable or sheddable; the standby source sized from the unlosable list; and the ' +
      'transfer arrangement with its mechanical interlock against paralleling.',
    steps: [
      'List every motor with its nameplate power, voltage, power factor and efficiency, and compute ' +
      'full-load current.',
      'Decide the starting method and record the starting multiple it implies.',
      'Select overload and short-circuit protection separately for each motor.',
      'For each fan and pump, compute the annual energy at fixed speed and at variable speed over a ' +
      'realistic duty cycle, and price the drive against the saving.',
      'Add dry-run protection and a minimum-run timer to every pump.',
      'Classify every load as unlosable, deferrable or sheddable.',
      'Size the standby source from the unlosable list with its starting requirements.',
      'Specify a transfer arrangement that cannot parallel the standby source with the incoming ' +
      'supply, and test it.'
    ],
    tshoot: [
      ['Pump seal fails repeatedly within months',
        'Dry running, from an empty tank, a closed suction valve or a blocked inlet; the seal is the ' +
        'first casualty.',
        'Fit dry-run protection on flow or pressure rather than on level alone, and verify it by ' +
        'closing the suction valve under test.'],
      ['Motor overheats in normal service',
        'Short cycling, volt drop at start, or operation far from the design duty point.',
        'Count starts per hour and compare with the motor rating, and measure terminal voltage during ' +
        'start. Add a minimum-run timer.'],
      ['Drive causes erratic sensor readings',
        'Electrical noise from the drive coupling into analogue signal cables routed alongside the ' +
        'power cables.',
        'Separate power and signal in the tray layout, use screened signal cable earthed at one end, ' +
        'and fit the drive output filter the manufacturer specifies.']
    ],
    err: [
      ['Sizing standby power from the connected load',
        'It is the number on the distribution board and it guarantees everything works.',
        'Size from the loads that cannot be lost. The rest can wait, and the difference is usually ' +
        'an order of magnitude.'],
      ['Using a contactor where a drive would pay for itself',
        'A contactor is a tenth of the price and needs no configuration.',
        'Compute the annual energy at both. Power goes as the cube of speed, so a fan spending most ' +
        'of its hours at part load pays for the drive quickly.'],
      ['Protecting a motor circuit like a resistive one',
        'It is a circuit with a current and a rating.',
        'Separate the overload and short-circuit functions. A device that trips on inrush is useless ' +
        'and one that tolerates sustained overload is dangerous.']
    ]
  };

  D['GHA-C07-03'] = {
    why: 'To establish that a sensor is a transfer function with an error budget rather than a source ' +
      'of truth, and to separate the sensor families that are routinely confused — resistive against ' +
      'dielectric moisture, and conductivity with and without temperature compensation.',
    app: 'A fertigation system holding conductivity at target overdoses the crop every morning and ' +
      'underdoses every afternoon. The conductivity cell has no temperature compensation and the ' +
      'solution temperature swings by ten kelvin through the day, which moves the indicated ' +
      'conductivity by roughly twenty per cent in each direction. The dosing loop was correcting a ' +
      'measurement artefact, faithfully and continuously.',
    arch: 'Every sensor is held in a register with: range, resolution, accuracy, drift rate, response ' +
      'time, the conditions of validity, the calibration method and interval, the last calibration ' +
      'date with its slope and offset, and the replacement criterion. The control software reads ' +
      'scaling from that register rather than carrying constants in code.',
    steps: [
      'For each measurement, write the required range and the accuracy the control decision actually ' +
      'needs before selecting a sensor.',
      'Select the sensor and record all six specification figures from its datasheet.',
      'Design the signal chain: excitation, divider or bridge, amplification, reference and converter, ' +
      'and compute the resolution in engineering units at both ends of the range.',
      'Calibrate against a reference: ice bath and reference thermometer, saturated salt solutions, ' +
      'standard conductivity solution at two temperatures, fresh pH buffers with the slope recorded.',
      'Implement temperature compensation for conductivity and for anything else whose datasheet ' +
      'requires it.',
      'Store slope and offset in the register and log them, so drift is a trend rather than a ' +
      'surprise.',
      'Set the recalibration interval from the measured drift rather than from the datasheet.'
    ],
    tshoot: [
      ['Conductivity reading tracks the time of day',
        'No temperature compensation, so the reading follows solution temperature.',
        'Compensate to 25 °C in software or specify a cell with built-in compensation, and verify with ' +
        'a standard solution at two temperatures.'],
      ['pH drifts and calibration will not hold',
        'An aged electrode with a falling slope, a dried junction, or stale buffers.',
        'Record the slope at every calibration and replace on a slope criterion. Use fresh buffer each ' +
        'time and never let the electrode dry.'],
      ['Substrate moisture reading changes after a fertiliser change',
        'A resistive sensor responding to salinity rather than to water, or a dielectric sensor ' +
        'affected by the higher conductivity.',
        'Move to a dielectric sensor and calibrate it for the substrate at the working conductivity. ' +
        'Resistive sensors measure mostly salinity.'],
      ['Temperature reading warm and stable',
        'Self-heating in the divider, or the sensor mounted against a warm surface.',
        'Reduce excitation or duty-cycle it, and check the mounting. A thermistor dissipating ' +
        'milliwatts in still air reads its own heat.']
    ],
    err: [
      ['Confusing converter resolution with measurement accuracy',
        'Bits are free and the number looks impressive.',
        'Resolution is the smallest representable change; accuracy is bounded by the sensor. A 0.035 ' +
        'per cent relative humidity step on a sensor accurate to two per cent is twelve bits of ' +
        'nothing.'],
      ['Reading conductivity without compensation',
        'The cell gives a number and the number looks plausible.',
        'Compensate to a reference temperature. Twenty per cent across a daily swing is larger than ' +
        'any dosing error being hunted.'],
      ['Using a resistive moisture sensor in a fertigated substrate',
        'They are inexpensive and give a signal that tracks irrigation.',
        'They respond to salinity and corrode. Use a dielectric sensor and calibrate it for the ' +
        'substrate.']
    ]
  };

  D['GHA-C07-04'] = {
    why: 'To cover the instruments that measure the building rather than the air, and to settle the ' +
      'lux-against-PAR confusion permanently. Calibration and maintenance are taught here as the ' +
      'activity that keeps the whole instrumentation layer honest, with a drift rule rather than a ' +
      'failure rule.',
    app: 'A grower measures 20 000 lux under a new LED array and asks whether the crop has enough ' +
      'light. The question cannot be answered: the lux weighting and the photosynthetic weighting ' +
      'disagree most strongly at exactly the wavelengths horticultural LEDs emit, so no fixed ' +
      'conversion applies. A quantum sensor on the same array reads a PPFD from which a daily light ' +
      'integral follows directly, and the lighting decision becomes arithmetic.',
    arch: 'The instrumentation for the building is a quantum sensor at crop height, a submerged ' +
      'pressure transmitter for tank level, a flow meter on the irrigation main, differential ' +
      'pressure across the filter, and a weather station outside. Each analogue instrument uses a ' +
      '4 to 20 mA loop with a precision sense resistor, so a broken wire reads below the live zero ' +
      'and is reported as a fault.',
    steps: [
      'Choose the measurement principle for each quantity from the failure mode you can tolerate: ' +
      'float, ultrasonic or submerged pressure for level, impeller, turbine or magnetic for flow.',
      'For each 4 to 20 mA instrument, select the sense resistor to fit the converter input and ' +
      'compute the voltage at both range ends.',
      'Implement the scaling from signal to engineering units and the fault band below the live zero.',
      'Install the quantum sensor at crop height and measure a grid rather than a point.',
      'Install differential pressure across the filter and define the alarm limit from the clean and ' +
      'dirty differential.',
      'Inject known currents to verify each loop end to end, then disconnect a wire and confirm a ' +
      'fault is reported.',
      'Record slope, offset and date for every instrument and set the replacement rule on drift.'
    ],
    tshoot: [
      ['Ultrasonic level reading erratic',
        'Foam on the surface, condensation on the transducer, or an echo from a tank wall or fitting.',
        'Replace with a submerged pressure transmitter, or fit a stilling tube. Ultrasonic in a ' +
        'nutrient tank is the wrong principle for the environment.'],
      ['Flow meter reads low against the delivered volume',
        'Partially blocked strainer upstream, air in the line, or the meter installed with ' +
        'insufficient straight pipe either side.',
        'Check the installation length requirement first, then bleed the line, then check upstream ' +
        'filtration.'],
      ['Analogue input reads zero',
        'A broken wire, a failed transmitter, or a loop power failure.',
        'With a 4 to 20 mA loop, zero is below the live zero and therefore diagnostic: the fault band ' +
        'distinguishes a dead loop from a genuine zero measurement.'],
      ['Measured PPFD below the fixture specification',
        'Mounting height, spacing, dirty optics, or a specification quoted on axis at a stated ' +
        'distance.',
        'Measure a grid at crop height and design from the measured mean and uniformity.']
    ],
    err: [
      ['Specifying light in lux',
        'Lux meters are cheap and the unit is familiar.',
        'Use micromoles per square metre per second and integrate to a daily light integral. Under ' +
        'narrow-spectrum LEDs there is no valid conversion.'],
      ['Replacing sensors on failure rather than on drift',
        'A working sensor is producing readings and there is nothing to act on.',
        'A drifted sensor reports confidently and wrongly, which is worse than silence. Log slope and ' +
        'offset and replace on the trend.'],
      ['Treating the sense resistor as a component rather than part of the measurement',
        'It is a passive part on a bill of materials.',
        'Its tolerance appears directly in the reading and its temperature coefficient appears as ' +
        'drift. Specify a precision part.']
    ]
  };

  D['GHA-C07-05'] = {
    why: 'To make the controller choice a question about which failure mode is tolerable rather than ' +
      'which platform is best, and to establish the layering rule that the rest of the academy ' +
      'depends on: interlocks on the simplest layer, data and interface on the most capable one.',
    app: 'A grower runs the whole control system as a Python application on a single-board computer. ' +
      'A power interruption corrupts the filesystem, the machine does not boot, and the house has no ' +
      'ventilation on a sunny morning. Every individual decision was reasonable and the architecture ' +
      'was not: the interlock and the ventilation sequence depended on the most complex and most ' +
      'frequently changed component in the system.',
    arch: 'The architecture is three tiers with a stated degradation behaviour. A microcontroller or ' +
      'PLC holds the control loops and the interlocks and continues alone. A single-board computer ' +
      'holds the database, the interface and the integration, and its loss costs visibility rather ' +
      'than control. The network carries data outward and configuration inward, and its loss costs ' +
      'remote access only. Each tier has a written statement of what the system still does when the ' +
      'tier above it is gone.',
    steps: [
      'Classify every function as safety, control, data or presentation.',
      'Assign safety and control to the simplest platform that can hold them.',
      'Assign data and presentation to the capable platform.',
      'Write the degradation statement for each tier before any code: what works when this tier is ' +
      'gone.',
      'Design the interfaces: opto-isolated digital inputs with a defined pull, relay outputs with ' +
      'flyback protection, analogue inputs with a stated reference.',
      'Compute the cycle budget for the control loop including the worst-case communications time.',
      'Measure the achieved cycle period and jitter over at least a day with real devices, and again ' +
      'with one device missing.'
    ],
    tshoot: [
      ['Control loop misses its deadline intermittently',
        'A slave timing out and retrying, which multiplies the worst-case poll time well beyond the ' +
        'typical one.',
        'Measure the period distribution, not the mean. Split the poll by priority so the loop reads ' +
        'only what it needs.'],
      ['Single-board computer fails to boot after a power cut',
        'Filesystem corruption from an abrupt loss during a write.',
        'Mount the root filesystem read-only, keep the writable data on a separate partition, and ' +
        'ensure the control tier does not depend on it.'],
      ['Digital input reads randomly',
        'Floating input with no defined pull, or switch bounce, or induced noise from a nearby power ' +
        'cable.',
        'Define the pull, debounce in software or hardware, and separate the signal routing from the ' +
        'power routing.'],
      ['Relay output welds closed',
        'Switching an inductive load beyond the contact rating without suppression.',
        'Check the contact rating against the real load including inrush, and fit suppression. A ' +
        'welded output is an actuator that cannot be turned off.']
    ],
    err: [
      ['Putting interlocks in the application layer',
        'It is where the logic is being written and it is the easiest place to add a condition.',
        'The interlock must hold when the application has crashed. It belongs on a platform with no ' +
        'operating system between it and the output.'],
      ['Omitting flyback protection on relay drives',
        'It works on the bench without it.',
        'The inductive kick destroys the driver slowly, so the failure appears weeks later and looks ' +
        'unrelated.'],
      ['Estimating the control cycle instead of measuring it',
        'The arithmetic is straightforward and the devices are fast.',
        'Measure it, including the case with a device missing. The worst case, not the typical one, ' +
        'is when the system fails.']
    ]
  };

  D['GHA-C07-06'] = {
    why: 'To cover the layer between the controller and the equipment, where the specification that ' +
      'matters is stall current rather than running current, and to give the Modbus timing arithmetic ' +
      'that explains why the fieldbus master is usually the microcontroller.',
    app: 'A vent motor driver rated comfortably above the 1.2 A running current fails the first time ' +
      'a vent jams on ice. Stall current is several times running current and the driver saw it for ' +
      'as long as the controller kept commanding movement. The fix is a driver rated for stall, a ' +
      'current limit, and a controller that detects a stall and stops rather than persisting.',
    arch: 'The field layer is one linear RS-485 bus with termination at both ends and a defined idle ' +
      'bias, carrying Modbus RTU from a microcontroller master; Modbus TCP from the computer tier ' +
      'where the timing constraint cannot be met; drivers specified on stall current with current ' +
      'limiting; and relay outputs with suppression. Power and signal are separated in the tray ' +
      'layout as a rule rather than a preference.',
    steps: [
      'Specify every actuator driver on stall current and add a current limit and a stall timeout.',
      'Lay out one linear bus, terminate both ends, and bias the idle state.',
      'Separate power and signal routing, and use screened signal cable earthed at one end.',
      'Compute the character time and the inter-frame silence for the chosen baud rate.',
      'Build the register map for every slave: address, scaling, signedness, word order and the ' +
      'function codes it really supports.',
      'Verify each slave by reading a known register and comparing with its display.',
      'Measure the inter-frame gap with a logic analyser and compare it with the computed value.',
      'Implement timeout and retry, and measure the worst-case poll time with a slave unplugged.'
    ],
    tshoot: [
      ['Intermittent Modbus CRC errors',
        'Missing termination, star wiring, excessive length, or noise coupled from power cables.',
        'Terminate both ends of a single linear bus, check the bias, and separate the routing. Error ' +
        'rate against baud rate is a useful diagnostic.'],
      ['Frames occasionally mis-framed by a Linux master',
        'The 3.5-character silence cannot be guaranteed by a general-purpose scheduler.',
        'Move the RTU master to the microcontroller, or use Modbus TCP from the computer tier.'],
      ['Register reads the wrong value by a factor or with swapped halves',
        'Scaling, signedness or word order in the register map does not match the device.',
        'Read a known value and compare with the device display. Thirty-two bit registers in ' +
        'particular differ in word order between vendors.'],
      ['Driver fails when an actuator reaches an obstruction',
        'Stall current exceeded the driver rating, or the controller kept commanding movement into ' +
        'the stall.',
        'Rate on stall, limit the current, and add a stall timeout that stops the command.']
    ],
    err: [
      ['Specifying a driver on running current',
        'It is the figure on the actuator nameplate.',
        'Stall is a normal event for an actuator that meets an obstruction. Rate for it or detect it.'],
      ['Wiring RS-485 as a star',
        'It is the convenient topology when devices are spread around a building.',
        'A single linear bus with two terminators. A star reflects, and it works in the workshop and ' +
        'fails in the house.'],
      ['Running signal cable in the same tray as the drive output',
        'There is one tray and it is already installed.',
        'A variable-frequency drive puts noise on every analogue cable beside it. Separate the routing ' +
        'or accept unusable measurements.']
    ]
  };

  D['GHA-C07-07'] = {
    why: 'To bring every subsystem together into one automation layer and to establish the artefact ' +
      'that prevents most automation failures: an actuator priority table that resolves every ' +
      'contest between loops before any code is written.',
    app: 'A house heats and vents simultaneously on mild spring nights, and nobody notices for a ' +
      'season because no log records both actuator states on the same axis. The temperature log is ' +
      'perfect throughout. Two loops, each configured reasonably and at different times, both act on ' +
      'the same small error. The fix is a deadband and a priority, and the detection is a log that ' +
      'records both states.',
    arch: 'The automation layer is a table with one row per actuator and one column per loop or ' +
      'constraint that can command it, with the resolution in each cell. Weather constraints — wind, ' +
      'rain, frost — outrank climate setpoints. Hardware protections — dry run, overflow, short cycle ' +
      '— outrank everything. Each loop has a measured input, a setpoint, a bounded output and a ' +
      'proof of effect.',
    steps: [
      'Enumerate every actuator in the house, including the ones nobody thinks of as actuators.',
      'Enumerate every loop and every constraint that can command each one.',
      'Resolve every cell in the table explicitly, and record the reason where it is not obvious.',
      'Implement the weather overrides in the layer closest to the actuator.',
      'For each loop, define the proof of effect: delivered volume, measured vent position, mixed ' +
      'solution before the sensor.',
      'Log every actuator state together with the inputs that commanded it.',
      'Verify from the log that no two opposing actuators are ever simultaneously active.'
    ],
    tshoot: [
      ['Heating and venting simultaneously active',
        'Two independent loops acting on the same error with no deadband or priority.',
        'Add the deadband and the priority, and verify from a log that records both states on one ' +
        'axis.'],
      ['Vents open in a gust',
        'The wind constraint is implemented in the application rather than close to the actuator, or ' +
        'the anemometer signal is being filtered too heavily.',
        'Move the override down a layer and check the response time of the wind input against the gust ' +
        'duration.'],
      ['Setpoint change has no effect on the actuator',
        'Another loop or a constraint is winning and nothing reports which.',
        'Log the commanding source alongside the actuator state. An unexplained actuator is a missing ' +
        'column in the priority table.'],
      ['Fertigation conductivity oscillates',
        'The sensor is upstream of complete mixing, so the loop is reacting to an unmixed stream.',
        'Lengthen the mixing path or move the sensor, and verify mixing before tuning the loop.']
    ],
    err: [
      ['Writing loops before the priority table',
        'Each loop is individually simple and obviously needed.',
        'The table is the design. Every actuator two loops can touch needs a documented winner.'],
      ['Letting a climate setpoint override a weather constraint',
        'The temperature is the thing the grower cares about.',
        'Structural protection outranks climate preference. An open vent in a gust is a load path.'],
      ['Taking the command as evidence of the effect',
        'The controller energised the output and has no reason to doubt it.',
        'Add the measurement: delivered volume, actual position, mixed solution. Commanding is not ' +
        'achieving.']
    ]
  };

  D['GHA-C07-08'] = {
    why: 'To cover the control law and its failure modes, and to establish three things that are ' +
      'routinely absent from greenhouse control software: anti-windup, a filtered derivative on the ' +
      'measurement, and an interlock layer the control loop cannot write to. Manual override is ' +
      'taught here because an override left on is a common way to lose a crop to a working system.',
    app: 'A technician puts the vent loop into manual to work on an actuator and leaves it there. Two ' +
      'weeks later a warm afternoon cooks the crop, and the control log shows the system behaving ' +
      'exactly as instructed. The override was invisible in the interface and had no timeout. Both ' +
      'are design faults rather than operator faults, and both are one afternoon of work to fix.',
    arch: 'The control stack has four layers with a strict dependency direction. Interlocks sit at the ' +
      'bottom with hard limits and no path from the application. The loops sit above them with ' +
      'bounded outputs. The override layer sits above the loops, is visible on every screen and has ' +
      'a timeout. Fault detection sits across all of them, comparing commanded output with a measured ' +
      'effect and raising an alarm by a path that reaches a person.',
    steps: [
      'Decide per loop whether rule-based control with hysteresis is sufficient; prefer it where it ' +
      'is, because it is readable at three in the morning.',
      'Where a continuous actuator must track a setpoint, implement PID with anti-windup and a ' +
      'filtered derivative acting on the measurement.',
      'Tune from a relay or ultimate-gain test performed on a model or within bounded excursions, then ' +
      'move to the no-overshoot ratios for a slow process.',
      'Implement the interlock layer as a separate module with no write path from the loops.',
      'Implement manual override with a visible indicator on every screen and a configurable timeout.',
      'Define the safe state for every actuator and make it the de-energised state where physically ' +
      'possible.',
      'Implement fault detection comparing commanded against achieved for every actuator, with an ' +
      'alarm path that is tested by provocation.'
    ],
    tshoot: [
      ['Loop overshoots badly after a saturation period',
        'Integral windup: the actuator was at its limit while the integral term kept accumulating.',
        'Clamp or back-calculate the integral when the output saturates. This is the standard ' +
        'greenhouse case because the heater is often simply at full output.'],
      ['Output chatters with a noisy sensor',
        'The derivative term amplifying measurement noise.',
        'Filter the derivative and act on the measurement rather than on the error, or set the ' +
        'derivative term to zero for that loop.'],
      ['Classic tuning overshoots on every setpoint change',
        'Ziegler-Nichols targets a quarter-amplitude decay, which is deliberately oscillatory and ' +
        'wrong for a slow process with a sensitive crop.',
        'Use the no-overshoot ratios, around a fifth of the ultimate gain with a longer integral time.'],
      ['System behaves correctly and the crop is damaged',
        'A manual override left engaged, or an interlock limit set to a value that permits the damage.',
        'Check the override state and its timeout first. A visible indicator and a timeout prevent the ' +
        'whole class.']
    ],
    err: [
      ['Implementing PID without anti-windup',
        'The textbook form is three terms and the saturation case is not in it.',
        'Saturation is the normal condition in a greenhouse. Without anti-windup the recovery ' +
        'overshoots every time.'],
      ['Putting interlocks in the same module as the loops',
        'They are both control code and sharing state is convenient.',
        'Separate them with no write path. A protection layer that shares a failure mode with the ' +
        'thing it protects against is not a protection layer.'],
      ['Manual override with no timeout and no indicator',
        'It is a maintenance convenience and the technician will remember.',
        'Make it visible on every screen and give it a timeout. Nobody remembers two weeks later.']
    ]
  };

  /* ---------------------------------------------- C08 software */

  D['GHA-C08-01'] = {
    why: 'To establish two habits that prevent most of the strange behaviour in greenhouse control ' +
      'software: representing a measurement as a value with a unit, a time and a source, and ' +
      'representing the absence of a reading explicitly. The complexity material is here because a ' +
      'season of logging is already millions of rows and the difference between a linear and a ' +
      'quadratic operation on that table is decisive.',
    app: 'A de-duplication routine written against a week of test data is run on a season and never ' +
      'finishes. It compares every row with every other row, which at 1.56 million rows is 2.4 ' +
      'trillion comparisons. The same job done with a dictionary keyed on device and timestamp is a ' +
      'single pass. Nothing about the logic was wrong; the shape of the work was.',
    arch: 'A reading is a record with device, timestamp, unit, value and quality, and nothing in the ' +
      'system passes a bare number across a boundary. Validity is checked before value in every ' +
      'control path, and a missing reading has its own representation that no arithmetic will ' +
      'silently treat as zero.',
    steps: [
      'Define the reading record with its five fields and use it everywhere a measurement crosses a ' +
      'boundary.',
      'Choose the numeric type for each quantity deliberately: integers for counts, fixed precision ' +
      'for money, floating point for measurements with the rounding understood.',
      'Define the representation of a missing reading and make it impossible to confuse with zero.',
      'Write every control condition to check validity before value.',
      'Estimate the row count for a season and a year before choosing an algorithm.',
      'Prefer a single pass with a dictionary to a nested loop wherever the keys allow it.',
      'Time the operation on realistic data volumes, not on a test fixture.'
    ],
    err: [
      ['Representing a missing reading as zero',
        'It is a number the code already handles and it avoids a null check.',
        'Zero is a legitimate temperature. Give absence its own representation and check validity ' +
        'before value in every control path.'],
      ['Passing bare numbers between modules',
        'A temperature is a number and adding a unit feels like ceremony.',
        'Two scales, two sensors or two days get compared as if the same. Carry the unit, the time ' +
        'and the source with the value.'],
      ['Testing an algorithm on a test fixture',
        'The fixture is convenient and the logic is identical.',
        'Quadratic growth is invisible at a few thousand rows and decisive at a million. Time it on a ' +
        'realistic volume.']
    ]
  };

  D['GHA-C08-02'] = {
    why: 'To separate the control decision from its input and output so that it can be tested at all, ' +
      'and to establish that an exception in control software is a control event with a required ' +
      'actuator state rather than a line in a log.',
    app: 'A ventilation decision is spread across three event handlers, and a combination of a missing ' +
      'humidity reading with an over-limit wind reading leaves the vents in an undefined position. ' +
      'No test could have found it, because the decision does not exist anywhere as a function. ' +
      'Refactored into a pure function with the 225-case table enumerated, the undefined corner is ' +
      'found in the first run.',
    arch: 'The control logic is a pure function from a reading structure to an action structure, with ' +
      'no input or output inside it. Around it sit an acquisition adapter and an actuation adapter. ' +
      'The test suite drives the pure function through every equivalence class including invalid and ' +
      'missing, and integration tests drive the adapters against a simulated device.',
    steps: [
      'Identify the decision and extract it into a function that takes readings and returns actions.',
      'Move all input and output into adapters either side of it.',
      'Enumerate the equivalence classes for every input, including invalid and missing.',
      'Write the table-driven test over the product of those classes and record how many cases had no ' +
      'defined behaviour before the refactor.',
      'Add boundary-value tests at the edges of every band.',
      'Define the actuator state for every error path and test it.',
      'Commit before every change that will be made under pressure, and tag the state that is known ' +
      'to work.'
    ],
    err: [
      ['Mixing the decision with the input and output',
        'It is fewer lines and reads naturally as a sequence of steps.',
        'It cannot be tested without hardware. Extract the decision and the cases become enumerable ' +
        'in milliseconds.'],
      ['Logging an exception and continuing',
        'The log entry records the problem and the program keeps running.',
        'State the actuator behaviour for the error path. "The exception was logged" does not say ' +
        'whether the vent is open.'],
      ['Committing only when a change is finished',
        'A partial change feels like clutter in the history.',
        'Commit before the night shift and before anything risky. The value here is the ability to ' +
        'return to a known state, not a tidy history.']
    ]
  };

  D['GHA-C08-03'] = {
    why: 'To teach the client layer honestly: the three underlying technologies, then the framework ' +
      'stack the specification names, with the cost of each framework stated as plainly as its ' +
      'benefit. The page-weight arithmetic is here because the deployment context — a slow link and a ' +
      'modest device in a field — turns it from a preference into a constraint.',
    app: 'A dashboard built with a full framework stack takes nineteen seconds to appear on a rural ' +
      'mobile connection, so the staff stop using it and go back to walking to the control room. The ' +
      'application is excellent and unused. The same information as a small server-rendered page ' +
      'appears in under two seconds, and the measured difference is almost entirely the JavaScript ' +
      'bundle.',
    arch: 'The client is chosen per deployment scale rather than per preference. A single house with ' +
      'three users is well served by semantic HTML, a stylesheet and a small amount of script with ' +
      'no build step. A fifty-house operation with role-based workflows justifies the type system, ' +
      'the component library and the build pipeline, and should pay for them deliberately.',
    steps: [
      'Write the markup semantically first and verify the interface is usable by keyboard alone.',
      'Resolve the three layouts — control room, tablet, phone — in the stylesheet rather than in ' +
      'three applications.',
      'Decide whether a framework is justified by the number of users, the number of views and the ' +
      'size of the team.',
      'If TypeScript is used, type the domain quantities so that unit and identity confusion becomes ' +
      'a compile error.',
      'Measure the transferred bytes, the request count and the time to first meaningful render on a ' +
      'throttled connection.',
      'Set a page-weight budget and fail the build when it is exceeded.'
    ],
    err: [
      ['Choosing the framework before the deployment scale',
        'It is the stack everyone knows and the specification names it.',
        'A single house with three users and a fifty-house operation justify different answers. ' +
        'Choose deliberately and record the reason.'],
      ['Adding accessibility after the markup',
        'It is treated as a compliance step near the end.',
        'It follows from semantic structure. A heading that is a heading and a label bound to its ' +
        'input are free at the time of writing and expensive to retrofit.'],
      ['Measuring page weight on the development machine',
        'That is where the work happens and it loads instantly.',
        'Throttle the connection and use a representative device. The field device is the one that ' +
        'matters.']
    ]
  };

  D['GHA-C08-04'] = {
    why: 'To treat the dashboard as an instrument panel, with units, time and freshness on every ' +
      'number, and to confront the downsampling problem that every season-long chart has and almost ' +
      'none solves honestly.',
    app: 'A grower looks at a ninety-day temperature chart and sees a smooth, comfortable band. The ' +
      'chart takes every 162nd point to fit 800 pixels, and the three nights on which the heating ' +
      'failed for an hour are not among the points it drew. Min-max aggregation per bucket draws the ' +
      'same chart with those three excursions visible, and the aggregation runs in the database ' +
      'rather than the browser.',
    arch: 'The visualisation pipeline is: a query that aggregates per bucket on the server with the ' +
      'bucket width derived from the requested range and the chart width, a transport that carries ' +
      'two points per pixel, and a client that renders without further reduction. The bucket width ' +
      'is a parameter of the query, so zooming re-queries rather than re-filtering.',
    steps: [
      'Compute points per pixel for the longest range the chart must display.',
      'Implement bucket aggregation in the query, returning minimum and maximum per bucket.',
      'Make the bucket width a parameter derived from range and chart width.',
      'Render with units, measurement time and a freshness indicator on every displayed value.',
      'Validate every setpoint field at the form, at the service and at the controller, with the same ' +
      'bounds in all three.',
      'Resolve the three layouts and test each on a real device.',
      'Add offline behaviour: open and show the last known state with its age clearly marked.'
    ],
    tshoot: [
      ['Chart looks smooth and the grower reports excursions',
        'Naive decimation is discarding the extremes.',
        'Switch to min-max per bucket in the query and compare the two renderings on the same axes.'],
      ['Chart slow to load over a long range',
        'All points are being transferred and reduced in the browser.',
        'Move the aggregation into the query. The transferred volume falls by the points-per-pixel ' +
        'factor.'],
      ['Operator enters an impossible setpoint and the controller accepts it',
        'Validation exists only in the interface, or the bounds differ between layers.',
        'Validate at all three layers with one shared definition of the bounds.']
    ],
    err: [
      ['Displaying a value without its age',
        'The number is current when the page loads and the interface feels cluttered with metadata.',
        'A stale reading shown as current is worse than no reading. Show the measurement time and a ' +
        'freshness state.'],
      ['Decimating a long chart',
        'It is the obvious reduction and the line looks correct.',
        'It discards exactly the events the chart is being read to find. Min-max per bucket costs two ' +
        'points per pixel.'],
      ['Validating only in the form',
        'That is where the user types and where the message is shown.',
        'The endpoint can be called directly and the controller can be commanded directly. Validate at ' +
        'every layer that can reject.']
    ]
  };

  D['GHA-C08-05'] = {
    why: 'To fix the boundary between the service, the database and the controller, and to establish ' +
      'the rule that the service is never in the control path of a safety function. The event-loop ' +
      'consequence and the concurrency arithmetic are here because both are commonly discovered in ' +
      'production.',
    app: 'A monthly report is built inside the request handler and takes four seconds. Every other ' +
      'user sees the dashboard freeze for four seconds whenever anyone opens the report, because a ' +
      'single-threaded event loop cannot interleave synchronous work. Moving the report into a ' +
      'background job with a status endpoint removes the symptom entirely and changes nothing about ' +
      'the report itself.',
    arch: 'The service owns workflow and identity. The database owns facts and constraints. The ' +
      'controller owns the loop that must keep running. The service exposes resources over REST for ' +
      'request-reply and a WebSocket for live readings, holds no control function, and has a written ' +
      'statement of what the installation still does when it is stopped.',
    steps: [
      'Draw the boundary: list every function and assign it to service, database or controller.',
      'Write the degradation statement for the service before writing any endpoint.',
      'Design the REST surface as resources with meaningful status codes.',
      'Add a WebSocket channel for live readings rather than polling.',
      'Move every operation longer than a few hundred milliseconds off the request path.',
      'Hash passwords with a deliberately slow, salted algorithm and never with a general-purpose ' +
      'digest.',
      'Issue tokens with an expiry and handle refresh explicitly.',
      'Load-test one endpoint and find the knee where latency departs from flat, then compare the ' +
      'observed concurrency with the product of rate and service time.'
    ],
    tshoot: [
      ['Dashboard freezes for all users when one opens a report',
        'Synchronous work on the request path blocking the event loop.',
        'Move the work to a background job. Adding workers does not fix a blocked loop.'],
      ['Latency rises sharply above a particular request rate',
        'Arrival rate has exceeded capacity, so the queue grows without bound.',
        'Compute capacity from workers divided by service time, and either reduce service time or shed ' +
        'load.'],
      ['Live readings lag by seconds',
        'Polling at an interval rather than pushing, or a buffer accumulating faster than it drains.',
        'Use the push channel and bound the buffer, dropping the oldest rather than growing.']
    ],
    err: [
      ['Putting a control function in the service',
        'It has the data and the interface and it is where the logic is being written.',
        'The service may never be in the control path of a safety function. The controller has to hold ' +
        'when the service, the network and the database are gone.'],
      ['Doing synchronous work on the request path',
        'It is simpler and the operation is only a few seconds.',
        'On a single-threaded event loop it is a denial of service against every other user for the ' +
        'duration.'],
      ['Hashing passwords with a fast digest',
        'It is a hash function and it produces a hash.',
        'Speed is the attack. Use a deliberately slow, memory-hard, salted algorithm.']
    ]
  };

  D['GHA-C08-06'] = {
    why: 'To establish that a permission is enforced at the service and proved by a negative test, ' +
      'and that the role matrix is a generated artefact rather than a hand-written set of checks. ' +
      'Background work and rate limiting are here because both are the practical consequences of the ' +
      'previous lesson.',
    app: 'A security review calls the calibration endpoint directly with a grower token and succeeds, ' +
      'although the calibration page has been hidden from that role for a year. The interface state ' +
      'was treated as the control. Generating the role-by-endpoint matrix from a declarative ' +
      'permission table found this and eleven similar pairs in a single run.',
    arch: 'Permissions are a declarative table mapping role to endpoint to allow or deny, with ' +
      'record-level scopes as a second dimension. The service enforces from that table, the test ' +
      'suite is generated from it, and the interface reads it only to decide what to show. Long work ' +
      'runs as jobs with a record, a status, a result and a retry.',
    steps: [
      'Enumerate the roles from the organisation rather than from the code.',
      'Enumerate the endpoints and write the permission table as data.',
      'Enforce from the table in one place in the service.',
      'Generate the full role-by-endpoint test matrix and run it, recording how many forbidden pairs ' +
      'were in fact permitted.',
      'Add record-level scopes where a role may act only on its own site or zone, and extend the ' +
      'matrix.',
      'Move long work to jobs with a polled status and an idempotent retry.',
      'Add rate limits per client and per endpoint class.',
      'Validate every input at the boundary and keep uploads outside the web root.'
    ],
    tshoot: [
      ['An endpoint succeeds for a role that should not have it',
        'Enforcement is in the interface, or the table and the code disagree.',
        'Enforce from one table and generate the test matrix from the same table. Three sources of ' +
        'truth will diverge.'],
      ['A job is executed twice after a retry',
        'The job is not idempotent, so a retry duplicates its effect.',
        'Give every job an identifier and make its effect safe to apply twice.'],
      ['One client exhausts the service',
        'No rate limit, or a limit applied globally rather than per client.',
        'Limit per client and per endpoint class, and return a clear status rather than failing ' +
        'silently.']
    ],
    err: [
      ['Treating a hidden button as an access control',
        'The user cannot see it, so they cannot use it.',
        'The endpoint can be called directly. Enforce at the service and prove the negative case.'],
      ['Writing authorisation checks per endpoint',
        'Each one is three lines and obviously correct.',
        'Sixty of them cannot be verified in aggregate. A table can be enumerated exhaustively.'],
      ['Storing uploads inside the web root',
        'It makes serving them trivial.',
        'A file that can be uploaded and then requested is a path to execution. Store outside the root ' +
        'and serve through a handler.']
    ]
  };

  D['GHA-C08-07'] = {
    why: 'To treat the schema as the long-lived artefact and to let the database enforce the ' +
      'relationships that application code only conventions. SQLite is given serious treatment here ' +
      'because it is the correct choice at the edge of this system and is usually dismissed.',
    app: 'A readings table stores the device as a text name. Two years later a device is renamed, and ' +
      'every historical reading belonging to it becomes orphaned from the device record without any ' +
      'error being raised. A small integer key with a foreign key constraint makes the rename a ' +
      'one-row update and makes the orphan impossible, and at 6.3 million rows a year it also saves ' +
      'over a hundred megabytes.',
    arch: 'The schema is third normal form with foreign keys on every relationship, small integer keys ' +
      'on the high-volume tables, and an explicit history table for anything that changes and must be ' +
      'auditable — setpoints above all. SQLite runs the same schema at the edge; the server engine ' +
      'runs it centrally; and the portable subset of SQL is used wherever both must execute it.',
    steps: [
      'Enumerate the entities: devices, zones, readings, setpoints with history, crops, tasks, people.',
      'Draw the entity-relationship diagram and review it before writing any create statement.',
      'Normalise to third normal form and justify any later denormalisation with a measurement.',
      'Write create statements with every foreign key and constraint, not as a later migration.',
      'Choose the narrowest type that carries the required precision for every high-volume column.',
      'Load a season of synthetic readings and measure the actual storage from the engine.',
      'Compare the measured storage with the estimate and explain the discrepancy.'
    ],
    err: [
      ['Enforcing relationships in application code',
        'The code is where the logic lives and the constraint is easy to write there.',
        'A foreign key is a guarantee the next developer inherits. A convention is one they will not ' +
        'know about.'],
      ['Storing a text identifier on a high-volume table',
        'It is readable in a query result.',
        'Multiply by the row count and consider the rename. A small integer key with a join is both ' +
        'smaller and more stable.'],
      ['Denormalising before normalising',
        'Performance is the stated reason and the shape looks simpler.',
        'A denormalised design that was never normalised is simply a wrong one. Normalise, measure, ' +
        'then denormalise against the measurement.']
    ]
  };

  D['GHA-C08-08'] = {
    why: 'To give indexing its proper weight as the single largest performance lever for this ' +
      'workload, and to state the write cost that makes an index on a logging table a decision. ' +
      'Backup is taught as a restore, because a backup never restored is a hypothesis.',
    app: 'A dashboard chart over a season takes forty seconds. The readings table has no index on ' +
      'timestamp, so every query scans the whole table. Adding a composite index on device and ' +
      'timestamp reduces it to well under a second, and measuring the insert rate afterwards shows a ' +
      'cost of a few per cent on the write path — a trade worth making, and one that was worth ' +
      'measuring rather than assuming in either direction.',
    arch: 'The operational layer is: indexes chosen from the three query shapes the workload actually ' +
      'has, transactions around every multi-statement change, parameterised statements only, a ' +
      'least-privilege application account, a backup schedule with a restore test on the same ' +
      'schedule, and an archive job that aggregates and moves high-resolution history before it ' +
      'becomes the reason the dashboard is slow.',
    steps: [
      'Characterise the workload: point lookup, device-and-range scan, whole-range aggregation.',
      'Create the indexes those three shapes need and no others.',
      'Measure each query with the plan and the elapsed time, with and without each index.',
      'Measure the insert rate with each index set so the write cost is known.',
      'Wrap every multi-statement change in a transaction.',
      'Parameterise every statement and grant the application account only the privileges it uses.',
      'Schedule backups and schedule the restore test, recording the restore time.',
      'Implement the archive job and run it before the table becomes a problem.'
    ],
    tshoot: [
      ['A query that was fast becomes slow as the table grows',
        'A missing index means a full scan, whose cost grows linearly while an indexed lookup does ' +
        'not.',
        'Read the query plan. A sequential scan on a large table is the diagnosis and an index is the ' +
        'answer.'],
      ['Insert rate falls after adding indexes',
        'Every index is maintained on every insert.',
        'Measure it and decide. On a high-rate logging table the write cost is a continuous tax and ' +
        'some indexes are not worth it.'],
      ['Backup exists and the restore fails',
        'The backup was never tested, or it omits a schema object, or the restore procedure is ' +
        'undocumented.',
        'Restore to a clean machine on a schedule and record the time. Only a restored backup exists.'],
      ['Dashboard slows over a season despite good indexes',
        'The high-resolution table has grown past the point where aggregation queries stay cheap.',
        'Archive: aggregate to a coarser resolution and move the detail. Plan it before it is ' +
        'urgent.']
    ],
    err: [
      ['Adding indexes without measuring the write cost',
        'Reads get faster and that is the stated goal.',
        'The write path pays on every insert. On a table receiving a row every few seconds that cost ' +
        'is continuous.'],
      ['Concatenating SQL',
        'It is quick and the input is from an internal device.',
        'Parameterise always. Every input is untrusted, including the ones from devices.'],
      ['Scheduling the backup and not the restore',
        'The backup job reports success every night.',
        'Success means a file was written. Restore it to a clean machine and record the time, because ' +
        'that time is the number an incident needs.']
    ]
  };

  D['GHA-C08-09'] = {
    why: 'To join the software to the hardware with a tier architecture whose degradation is stated, ' +
      'and to insist that every reading carries identity, time, unit and quality. Device identity ' +
      'and per-device credentials are taught here because an anonymous fleet becomes unmaintainable ' +
      'at exactly the moment it starts failing.',
    app: 'A forty-node installation shares one MQTT credential. One node is replaced by a contractor ' +
      'who keeps the old one, and when the credential has to be rotated after a laptop is lost, every ' +
      'node has to be visited. Per-device credentials would have made it one revocation. The same ' +
      'fleet has no registry, so when nodes start dropping out nobody can say which physical device ' +
      'in which zone has gone quiet.',
    arch: 'Four tiers: devices that keep running alone, a gateway that speaks fieldbus and network, a ' +
      'service that stores and serves, and clients that display. A device registry holds identity, ' +
      'location, type, credential reference and last-seen. The topic hierarchy encodes site, zone, ' +
      'device and measurement. Quality of service is chosen per message class, and a retained ' +
      'last-will provides device-health detection at no cost.',
    steps: [
      'Define the reading payload schema with identity, timestamp, unit, value and quality.',
      'Verify that every device has a clock that is set, and mark readings whose clock was not.',
      'Build the device registry with an identity that survives a hardware replacement.',
      'Issue a credential per device and record the rotation procedure.',
      'Design the topic hierarchy so a subscription can select a site, a zone or a measurement class.',
      'Choose a quality-of-service level per message class with the reason recorded.',
      'Configure a retained last-will per device and alert on it.',
      'Bring Modbus in through the gateway rather than directly, for the timing reasons of Part VII.',
      'Measure actual bandwidth for one device over an hour and compare with the estimate.'
    ],
    tshoot: [
      ['A device disappears and nobody notices',
        'No last-will, no heartbeat, or no rule defining what counts as dead.',
        'Configure the last-will, alert on it, and define the dead threshold explicitly.'],
      ['Readings arrive with impossible timestamps',
        'The device clock was not set after a power cycle.',
        'Mark readings taken before time synchronisation and reconcile them on arrival rather than ' +
        'storing them as though placed correctly.'],
      ['Bandwidth far above the estimate',
        'Publishing on a fixed fast schedule rather than on change, or a verbose payload and a long ' +
        'topic.',
        'Publish on change with a heartbeat, shorten the topic, and compact the payload.'],
      ['One compromised device implies the whole fleet',
        'A shared credential.',
        'Per-device credentials with a documented rotation. A shared secret across forty nodes cannot ' +
        'be rotated.']
    ],
    err: [
      ['Storing a reading without its quality flag',
        'The value is the information and the flag is overhead.',
        'A reading missing identity, time, unit or quality is evidence of a fault. Store it as such ' +
        'rather than as a measurement.'],
      ['Sharing one credential across a fleet',
        'It is one secret to manage and provisioning is trivial.',
        'It cannot be rotated and one compromise is total. Per-device credentials are the only ' +
        'workable answer.'],
      ['Publishing at a fast fixed rate',
        'It is simple and the data looks complete.',
        'Sixty times the rate is sixty times the bandwidth, the storage and the connectivity cost. ' +
        'Publish on change with a heartbeat.']
    ]
  };

  D['GHA-C08-10'] = {
    why: 'To design for the condition the system spends its life in: unattended, with intermittent ' +
      'connectivity. Idempotent commands, acknowledgement of achieved state and store-and-forward ' +
      'with idempotent ingestion are the three things that make that condition survivable, and ' +
      'failure detection is what makes the system trusted.',
    app: 'A connectivity outage lasting two days ends, every buffered reading is replayed, and the ' +
      'upload is interrupted halfway through. The ingestion endpoint is not idempotent, so the retry ' +
      'duplicates thousands of rows, and the charts show double-counted irrigation volumes for two ' +
      'days. The buffer worked perfectly; the ingestion did not, and that is a software property ' +
      'rather than a storage one.',
    arch: 'The device holds a local store with monotonic sequence numbers and a bounded ring. The ' +
      'ingestion endpoint is idempotent on device and sequence. Commands carry identifiers, are safe ' +
      'to apply twice, and are acknowledged with the achieved state and a timeout that marks an ' +
      'unacknowledged command as failed. Failure detection runs range, rate-of-change, flatline and ' +
      'cross-sensor checks continuously.',
    steps: [
      'Compute the buffer size for the outage you intend to survive and check it against the device ' +
      'storage.',
      'Compute the flash write endurance against the write rate and state the buffer lifetime.',
      'Implement monotonic sequence numbers on the device.',
      'Make ingestion idempotent on device and sequence, and test it by replaying the same batch.',
      'Test a mid-upload interruption and verify there are no duplicates and no gaps.',
      'Give every command an identifier and make its effect safe to apply twice.',
      'Acknowledge the achieved state rather than receipt, with a timeout that marks failure.',
      'Implement range, rate-of-change, flatline and cross-sensor checks, and demonstrate each with ' +
      'an induced fault.'
    ],
    tshoot: [
      ['Duplicate rows after a reconnection',
        'Ingestion is not idempotent, so a retry applies the same batch twice.',
        'Key on device and sequence and make the insert a no-op on a repeat. Test by replaying.'],
      ['Gaps in the series after an outage',
        'The ring buffer overflowed, or the sequence numbers reset at reboot.',
        'Size the buffer for the intended outage and persist the sequence across a reboot.'],
      ['A command appears to be lost',
        'Acknowledgement reported receipt rather than effect, or no timeout marks it failed.',
        'Acknowledge the achieved state and time out. A command pending forever is a command nobody ' +
        'investigates.'],
      ['A sensor reports a plausible constant for hours',
        'A failed sensor frozen at its last value, which passes range and rate-of-change checks.',
        'Add a flatline check: an unchanging reading over a period in which the quantity must have ' +
        'moved is itself the fault.']
    ],
    err: [
      ['Assuming exactly-once delivery',
        'The transport reports success and the message arrived.',
        'At-least-once is the realistic guarantee. Safety comes from the command being repeatable.'],
      ['Testing store-and-forward with a clean reconnection',
        'It is the obvious test and it passes.',
        'Interrupt the upload halfway. That is the case that produces duplicates and it is the one ' +
        'that occurs.'],
      ['Detecting only dead sensors',
        'A sensor that stops reporting is the obvious failure.',
        'Most failures are to a plausible constant. Range, rate-of-change, flatline and cross-sensor ' +
        'checks are needed together.']
    ]
  };

  /* ---------------------------------------------- C09 intelligence */

  D['GHA-C09-01'] = {
    why: 'To place machine learning in the three roles where it genuinely helps a greenhouse and to ' +
      'refuse it everywhere else, and to make the evaluation discipline non-negotiable. Class ' +
      'imbalance and time-series leakage are the two faults that make most agricultural machine ' +
      'learning results unreproducible, and both are cheap to avoid.',
    app: 'A trial reports 95 per cent accuracy for a disease detector on a set where five per cent of ' +
      'images are diseased. The confusion matrix, when finally obtained, shows the model flags ' +
      'almost nothing: it has learned the majority class. A detector with 0.667 precision and 0.800 ' +
      'recall scores 0.970 accuracy, three points higher, and is a completely different system. ' +
      'Accuracy alone could not distinguish them.',
    arch: 'The machine learning pipeline is held as a recorded sequence: a labelling protocol with ' +
      'inter-labeller agreement, a split by acquisition session or by time rather than at random, a ' +
      'training run with its hyperparameters and seed recorded, an evaluation producing the full ' +
      'confusion matrix and a precision-recall curve, and a field evaluation on images or data from ' +
      'the actual installation without retraining.',
    steps: [
      'State the decision the model is meant to support and the cost of each kind of error.',
      'Write the labelling protocol before labelling, and measure agreement between labellers.',
      'Handle missing readings explicitly rather than imputing them silently.',
      'Split by acquisition session for images and by time for series, never at random.',
      'Train with the hyperparameters and the random seed recorded.',
      'Report the full confusion matrix, precision, recall and F1 per class, with the ' +
      'precision-recall curve.',
      'Choose the operating threshold from the relative cost of the two error kinds, stated by a ' +
      'grower rather than by the modeller.',
      'Evaluate on data from the real installation without retraining and report both sets of ' +
      'numbers.'
    ],
    tshoot: [
      ['Excellent test accuracy, poor field performance',
        'Leakage from a random split, or a domain gap between curated training images and real ' +
        'photographs.',
        'Re-split by session or by time and re-evaluate, then measure on field data. Mohanty and ' +
        'colleagues reported exactly this gap.'],
      ['High accuracy and near-zero recall',
        'Class imbalance: the model has learned the majority class.',
        'Report the confusion matrix. Rebalance, reweight the loss, or move the threshold, and judge ' +
        'on recall at an acceptable precision.'],
      ['Forecast works in testing and fails on new data',
        'A random split put near-duplicate neighbouring samples in both training and test sets.',
        'Split by time with a gap, and evaluate on a period the model never saw.']
    ],
    err: [
      ['Reporting accuracy on an imbalanced set',
        'It is one number, it is familiar, and it is high.',
        'The majority-class baseline sets a high floor. Report the confusion matrix, precision and ' +
        'recall or report nothing.'],
      ['Splitting a time series at random',
        'It is the default in every library.',
        'Neighbouring minutes are almost the same observation, so the test score measures ' +
        'memorisation.'],
      ['Treating a published accuracy as achievable in the field',
        'It is a measured result in a peer-reviewed paper.',
        'It was measured on curated images under controlled conditions. Re-measure on your own data; ' +
        'the published work says so explicitly.']
    ]
  };

  D['GHA-C09-02'] = {
    why: 'To separate a digital twin from a visualisation, which is the distinction most products ' +
      'elide. A twin predicts and the prediction is scored; a rendering with live values on it does ' +
      'not. Reporting bias and spread separately is taught here because they have different causes ' +
      'and different fixes.',
    app: 'A supplier demonstrates a three-dimensional model of a house with live sensor values ' +
      'floating above each zone and calls it a digital twin. Asked what it predicts and what the ' +
      'prediction error is, there is no answer, because it predicts nothing: it displays what is ' +
      'already measured. A twin built on the Part IV heat balance predicts inside temperature from ' +
      'the weather and reports a bias and a root-mean-square error against the sensor, and the second ' +
      'is a tool.',
    arch: 'The twin has a geometry layer from the structural design, a behaviour layer composed of the ' +
      'heat balance, the transpiration estimate and a crop model, a synchronisation layer with a ' +
      'defined state vector and update rate, and an agreement layer that computes bias and ' +
      'root-mean-square error continuously and publishes them alongside the prediction. The rendering ' +
      'reads from all four and adds nothing.',
    steps: [
      'Build the geometry from the structural drawings rather than approximating it.',
      'Implement the heat balance on that geometry with the measured cover properties.',
      'Drive it from measured outside conditions and, separately, from the weather forecast.',
      'Define the state vector and the update rate explicitly.',
      'Compute bias and root-mean-square error against the inside sensors continuously.',
      'Split the agreement statistics by condition: day and night, screen open and closed, calm and ' +
      'windy.',
      'Identify the largest remaining error and name the missing input that would reduce it.',
      'Publish the agreement statistics on the same screen as the prediction, so no user sees one ' +
      'without the other.'
    ],
    tshoot: [
      ['Twin agrees well at night and poorly by day',
        'The solar gain term is wrong or the transmission factor is assumed rather than measured.',
        'Split the statistics by condition first; the split is the diagnosis. Measure transmission ' +
        'rather than taking the brochure figure.'],
      ['Consistent offset between prediction and measurement',
        'A wrong parameter: cover heat transfer coefficient, infiltration rate or sensor calibration.',
        'A bias points at a parameter. Check the sensor calibration before changing the model.'],
      ['Large scatter with no offset',
        'A missing input, usually wind speed or screen position, which the model does not see.',
        'Spread points at a missing input. Add the most likely one and re-measure the statistics.']
    ],
    err: [
      ['Calling a visualisation a twin',
        'It looks like the house and shows live data.',
        'A twin predicts and is scored. Publish the agreement statistics or use the honest word.'],
      ['Reporting one combined error figure',
        'It is simpler and sounds more definitive.',
        'Bias and spread have different causes and different fixes. Report both.'],
      ['Validating on a handful of points',
        'Five paired readings demonstrate the method and the numbers look reasonable.',
        'Agreement needs a long record split by condition. A twin accurate on calm nights and poor in ' +
        'wind has an average that describes neither.']
    ]
  };

  D['GHA-C09-03'] = {
    why: 'To establish on-site deployment as an architectural requirement rather than a preference, ' +
      'and to make commissioning a document with measurements in it. The availability arithmetic is ' +
      'here because it is the formal statement of the layering rule that Parts VII and VIII reached ' +
      'independently.',
    app: 'An installation is hosted remotely because it is cheaper and easier to update. A fibre cut ' +
      'in the village leaves the house without climate control for nine hours on a frosty night. ' +
      'Every component was working. The architecture put a crop behind a connection that is outside ' +
      'anyone control, and the correct deployment keeps the control tier on site and uses the remote ' +
      'service for history and interface only.',
    arch: 'A local server, database and broker on site, with outward synchronisation as an optional ' +
      'extra; a control network separated from the office network; stable addressing for every ' +
      'device; no controller exposed to the internet; remote access through a tunnel; and a ' +
      'commissioning record that is the baseline for the life of the installation.',
    steps: [
      'Choose the deployment architecture from the degradation requirement, not from the hosting cost.',
      'Install the local server, database and broker, with a repeatable procedure and configuration ' +
      'held as files.',
      'Separate the control network and enumerate every open port.',
      'Deploy database, backend and frontend with a documented rollback.',
      'Install the gateway and the devices with the Part VII separation of power and signal honoured.',
      'Configure the system and the user accounts from the role table.',
      'Commission: every sensor against a reference, every actuator in both directions, every ' +
      'interlock provoked, every alarm path tested with a recipient confirming receipt.',
      'Record every failure found during commissioning and retest it.',
      'Compute the availability of the control path and of the interface path separately and publish ' +
      'both.'
    ],
    tshoot: [
      ['House uncontrolled during a network outage',
        'The control function depends on a remote service.',
        'Move the control tier on site. This is an architecture change, not a configuration one.'],
      ['Commissioning passes and faults appear in the first week',
        'Commissioning tested that things were connected rather than that they worked, or it was ' +
        'signed without measurements.',
        'Re-commission with measurements against references and with interlocks provoked rather than ' +
        'assumed.'],
      ['Alarm never reaches anybody',
        'The alarm path was configured and never tested, or the recipient list is stale.',
        'Provoke each alarm and have the recipient confirm receipt. An untested alarm path is the ' +
        'commonest silent failure in the whole installation.']
    ],
    err: [
      ['Hosting the control function remotely',
        'It is cheaper, easier to update and easier to support.',
        'Connectivity fails routinely in this setting. The control tier must be on site and the ' +
        'degradation stated.'],
      ['Signing commissioning on appearance',
        'Everything is installed and working and the handover date has arrived.',
        'Commission on measurement. The record is the baseline for every later dispute and it costs a ' +
        'day.'],
      ['Exposing a controller to the internet for remote convenience',
        'Remote access is genuinely useful and port forwarding takes a minute.',
        'Use a tunnel. A controller with actuators reachable from the internet is a physical risk, not ' +
        'an informational one.']
    ]
  };

  D['GHA-C09-04'] = {
    why: 'To state plainly that this system has actuators, which puts its security closer to ' +
      'industrial control security than to web application security, and to give the entropy ' +
      'arithmetic once so that the hash choice is understood to matter more than the length policy. ' +
      'Recovery is taught as a rehearsal because an unrehearsed plan is a document.',
    app: 'A greenhouse controller is reachable from the internet with a shared password of eight ' +
      'characters. An offline attack on a fast digest exhausts that space in about a week, and the ' +
      'consequence of success is not a data breach but an open vent in a frost. The same password ' +
      'behind a deliberately slow, memory-hard hash would take roughly twenty thousand years, and ' +
      'the controller should not have been reachable at all.',
    arch: 'Security is a set of testable properties: slow salted hashing with recorded parameters, a ' +
      'second factor on any account that can change a setpoint remotely, role enforcement at the ' +
      'service proved by negative tests, a segmented control network with enumerated open ports, ' +
      'per-device credentials, an append-only audit log of setpoint changes, transport encryption ' +
      'everywhere, and a restore that has been performed and timed.',
    steps: [
      'Record the hashing algorithm and its parameters, and verify them in the deployed system rather ' +
      'than in the code.',
      'Require a second factor for every account that can change a setpoint remotely.',
      'Prove role enforcement at the service with the generated negative-test matrix.',
      'Enumerate every open port on the control network and justify each.',
      'Issue per-device credentials with a documented rotation procedure.',
      'Make the audit log append-only from the application point of view and verify that setpoint ' +
      'changes carry who and when.',
      'Encrypt in transit everywhere and at rest where the threat model requires it.',
      'Restore a backup to a clean machine and record the time.',
      'Rehearse the disaster recovery plan end to end and record the actual recovery time.'
    ],
    tshoot: [
      ['Audit log has gaps around the incident',
        'The log is written by the application that was compromised or that failed.',
        'Write audit entries where the application cannot rewrite them, and verify completeness as a ' +
        'routine check rather than after an incident.'],
      ['Recovery takes far longer than planned',
        'The plan was written and never rehearsed, so dependencies and credentials were discovered ' +
        'during the recovery.',
        'Rehearse it. The recovery time is a measurement, and it is the number an incident needs.'],
      ['A device credential cannot be rotated',
        'The credential is shared, or provisioning was manual and undocumented.',
        'Per-device credentials with a documented, tested rotation. Discovering this during an ' +
        'incident is the worst time.']
    ],
    err: [
      ['Treating this as ordinary web application security',
        'The interface is a web application and the controls look the same.',
        'The system commands actuators. The worst case is crop loss or equipment damage, which changes ' +
        'the required rigour.'],
      ['Setting a length policy and ignoring the hash',
        'Length is visible to users and easy to mandate.',
        'A slow, memory-hard hash is worth about twenty bits of equivalent strength; one more ' +
        'character is worth under seven.'],
      ['Scheduling backups and never restoring one',
        'The job reports success and the files are present.',
        'Restore to a clean machine and time it. Until then, the backup is a hypothesis.']
    ]
  };

  D['GHA-C09-05'] = {
    why: 'To establish that reducing repair time usually beats increasing reliability in a small ' +
      'installation, and to make maintenance a schedule with records rather than a response to ' +
      'failures. The layered troubleshooting method is taught here because the method matters more ' +
      'than the knowledge.',
    app: 'A grower asks whether to buy a more reliable climate controller after two failures in three ' +
      'years. At a mean time between failures of 4000 hours, a six-hour repair gives 99.85 per cent ' +
      'availability and a two-hour repair gives 99.95 — the same improvement that tripling the ' +
      'reliability would deliver. A spare controller on the shelf, a labelled panel and a written ' +
      'procedure cost a fraction of the better unit and deliver more.',
    arch: 'The maintenance system is a schedule table with one row per item: the item, the interval, ' +
      'the method, the acceptance criterion and where the record goes. Software and database ' +
      'maintenance appear in the same table as the pump bearings. Alongside it sits a fault log with ' +
      'symptom, reproduction, layer isolated, cause, fix and the preventive change made.',
    steps: [
      'List every maintainable item across structure, electrical, mechanical, instrumentation, ' +
      'software and database.',
      'Assign an interval, a method and an acceptance criterion to each, and time the structural ' +
      'inspection before the season that loads it.',
      'Put sensor calibration on the schedule with the drift rule from Part VII.',
      'Put dependency updates with a tested rollback, index maintenance, archiving and the restore ' +
      'test on the same schedule.',
      'Record every maintenance action with its measurement, not just its completion.',
      'Troubleshoot by layer from the physical upward, against the commissioning baseline, changing ' +
      'one thing at a time.',
      'Compute availability from the failure and repair records and identify the single change that ' +
      'most improves it.',
      'Write the preventive change for every fault, and put it on the schedule.'
    ],
    tshoot: [
      ['Intermittent fault that cannot be reproduced',
        'The trigger is environmental — temperature, humidity, a specific actuator starting — and is ' +
        'not present during the investigation.',
        'Log continuously and correlate the fault with every other logged signal. Intermittent faults ' +
        'are found in data rather than at the bench.'],
      ['Sensor reading disputed as having always been wrong',
        'No commissioning baseline, so there is nothing to compare against.',
        'Use the commissioning record. Where there is none, establish one now against a reference and ' +
        'accept that this fault cannot be settled.'],
      ['Fault recurs after being fixed',
        'The cause was treated as the symptom, or no preventive change was made.',
        'Record cause separately from symptom and require a preventive change for every fault. A fix ' +
        'without one is a repeat.'],
      ['Performance degrades gradually over a season',
        'Database growth, index bloat, log accumulation, or a filter approaching its limit.',
        'Trend the measurements rather than reacting to the threshold. Gradual degradation is visible ' +
        'months before it is a fault.']
    ],
    err: [
      ['Buying reliability instead of reducing repair time',
        'A better component is a concrete purchase with a specification.',
        'Compute both. Spares, labelling and documentation usually buy more availability per unit of ' +
        'cost than a more reliable component.'],
      ['Leaving software out of the maintenance schedule',
        'It does not wear out and it is not mechanical.',
        'Dependency updates, index maintenance, archiving and the restore test are maintenance and ' +
        'belong on the same schedule.'],
      ['Troubleshooting by changing several things at once',
        'It is faster when the system is down and the pressure is on.',
        'Change one thing at a time against the baseline. Otherwise the cause is never known and the ' +
        'fault recurs.']
    ]
  };

  D['GHA-C09-06'] = {
    why: 'To give the operating rhythm that keeps every preceding part working, expressed as loops at ' +
      'four periods each with a record. The normalisation rule — everything per unit of production — ' +
      'is here because it is what makes any comparison between seasons or houses meaningful.',
    app: 'A grower reports that energy use rose 18 per cent this season and treats it as a failure of ' +
      'the climate strategy. Production rose 24 per cent in the same period, so energy per kilogram ' +
      'fell by about five per cent and the strategy improved. The absolute figure and the normalised ' +
      'figure point in opposite directions, and only the second one answers the question that was ' +
      'asked.',
    arch: 'Four checklists with four records: a daily sheet of climate review, crop walk, drain and ' +
      'conductivity, and alarms cleared with a reason; a weekly sheet of growth measurements, pest ' +
      'counts, calibration spot-checks and normalised energy and water; a monthly review of yield ' +
      'against plan, cost against budget, maintenance closed out and drift trends; and a seasonal ' +
      'replan with the backward schedule redrawn and the structure inspected.',
    steps: [
      'Write the four checklists with the record each produces and where it is kept.',
      'Run the daily loop with the overnight climate record read before anything else.',
      'Run the weekly loop with measurements on a fixed sample of plants and cards on fixed positions.',
      'Normalise energy, water and labour per kilogram of marketable production.',
      'Hold the monthly review from the records actually collected, not from recollection.',
      'Compute the effectiveness decomposition and identify the weakest term.',
      'Change one thing, state in advance what measurement will show whether it worked, and record the ' +
      'result.',
      'Redraw the seasonal plan from what the season actually produced rather than from what was ' +
      'planned.'
    ],
    tshoot: [
      ['Monthly review has no data to review',
        'The daily and weekly records were not kept, or were kept somewhere the review cannot read.',
        'Fix the record, not the review. A review without records becomes a discussion of ' +
        'impressions.'],
      ['Alarms cleared without a reason',
        'The interface allows a one-click clear and the volume of alarms makes it necessary.',
        'Require a reason and reduce the alarm volume. An alarm nobody reads is worse than none, ' +
        'because it hides the one that matters.'],
      ['Improvements do not accumulate',
        'Changes are made without a prediction and without a record, so nothing can be attributed.',
        'State the expected measurement before each change and record the outcome. One change at a ' +
        'time.']
    ],
    err: [
      ['Comparing absolute consumption between seasons',
        'It is the figure on the invoice.',
        'Normalise per kilogram. A house that used more and produced proportionally more has not ' +
        'become less efficient.'],
      ['Reviewing from recollection',
        'The people involved were there and remember the season.',
        'Review from the records. Recollection is reliably shaped by the most recent and the most ' +
        'dramatic events.'],
      ['Changing several things between reviews',
        'There are several obvious improvements and the season is short.',
        'One at a time with a stated prediction, or nothing can be attributed and nothing is learned.']
    ]
  };

  G.detail = function (id) { return D[id] || null; };
  G.detailCount = function () { return Object.keys(D).length; };
}());
