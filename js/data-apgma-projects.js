/* AgroRobot Academy — APGMA: the thirty-two practical engineering projects.

   Clause 6 of APGMA-SRS-001 names two projects per school and clause 7.11 names the five
   categories a practical activity may fall into. Every project below is assigned to one of those
   five, and the assignment is the first thing stated about it, because it determines what the
   learner is permitted to touch:

     Theoretical simulation                    — paper or screen, no material at all.
     Nonhazardous educational demonstration    — food-grade or otherwise harmless materials.
     Pre-prepared specimen analysis            — analysis of a specimen prepared by somebody qualified.
     Supervised professional laboratory activity — a real laboratory, a qualified supervisor; the only
                                                   category in which a hazardous material appears.
     Industrial engineering documentation exercise — the output is paper: a drawing, a plan, a dossier.

   Nineteen of the thirty-two are documentation exercises or theoretical simulations, nine are
   nonhazardous demonstrations, three are analyses of pre-prepared specimens, and exactly one —
   P12, the biosafety assessment — requires a real laboratory and a qualified supervisor. That
   distribution is not an accident of what was convenient. Clause 4.2 of the
   document excludes actual manufacturing, actual formulation and actual application from scope,
   and clause 7.11 says practical education shall use safe materials and nonhazardous prototypes.
   A project that would need a learner to handle a registered pesticide is therefore not written
   here, and where the subject matter makes one unavoidable the project is written as the analysis
   of a specimen somebody qualified prepared, or as the documentation a qualified person would
   produce, and it says so.

   Every number in these projects is either computed from stated assumptions by a calculator this
   site carries, or is labelled as an illustrative teaching figure. No measurement anywhere in
   them came from an instrument: nothing here has been made, formulated, applied or assayed, and
   a project that asks for data asks the learner to collect it, never to copy it.

   Exposes AR.apgmaProj. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = {};

  var PROJECTS = [];
  function P(id, slug, name, icon, cap, cat, school, level, weeks, about, o) {
    o = o || {};
    o.id = id; o.slug = slug; o.name = name; o.icon = icon; o.cap = cap;
    o.cat = cat; o.school = school; o.level = level; o.weeks = weeks; o.about = about;
    o.aim = o.aim || []; o.deliver = o.deliver || []; o.method = o.method || [];
    o.mats = o.mats || []; o.assess = o.assess || []; o.safety = o.safety || [];
    o.calc = o.calc || []; o.lessons = o.lessons || []; o.limits = o.limits || [];
    PROJECTS.push(o);
    return o;
  }

  /* ------------------------------------------------------------------ P01 */
  P('APG-P01', 'chemistry-lab-portfolio', 'Agricultural Chemistry Laboratory Portfolio', 'bi-beaker',
    'Measuring well enough that the number means something', 'Nonhazardous educational demonstration',
    'chemistry', 'Foundation', '3 weeks',
    'The first project of the academy, and it is about measurement rather than chemistry, because a ' +
    'chemistry result is a measurement with a claim attached and the claim is only as good as the ' +
    'measurement. The learner prepares solutions of common salt and of sucrose by mass and by volume, ' +
    'measures pH with a meter they have calibrated themselves, and reports every result with an ' +
    'uncertainty they have estimated rather than guessed. The hard part is not the preparation. It is ' +
    'that most learners will report a pH to two decimal places from a meter calibrated with two ' +
    'buffers, and will not be able to say what the second decimal place is worth.',
    {
      aim: ['How close is a solution prepared by mass to its nominal concentration, and how would you know?',
        'What is the uncertainty of a pH reading from a two-point calibration, and where does most of it come from?',
        'Which contributes more to the uncertainty of a prepared concentration: the balance or the volumetric glassware?',
        'What does a measurement reported without an uncertainty actually tell a reader?'],
      deliver: [['Calibration record', 'Balance check against a known mass; meter calibration against two buffers, with the slope', 'A measurement from an uncalibrated instrument is not a measurement, and the slope is the number that says whether the electrode is still usable.'],
        ['Preparation sheet', 'Five solutions, each with the nominal concentration, the mass weighed, the volume made and the concentration achieved', 'The difference between nominal and achieved is the whole lesson, and it is invisible unless both are written down.'],
        ['Uncertainty budget', 'Each contribution identified, quantified and combined in quadrature', 'The point at which a learner discovers that the balance contributes almost nothing and the glassware almost everything.'],
        ['Results table', 'Every result as value, uncertainty and unit, with the number of significant figures justified', 'Reporting four figures from a measurement good to two is the commonest error in the portfolio and the easiest to see.'],
        ['One page on what went wrong', 'The readings discarded, and why', 'A portfolio with no discarded readings is a portfolio that did not record them.']],
      method: [['Calibrate the balance', 'Check against a calibration mass across the working range, at least three points', 'A balance that reads correctly at 100 g and badly at 1 g is normal, and the 1 g reading is the one most preparations depend on.'],
        ['Calibrate the pH meter', 'Two buffers bracketing the expected range; record the slope and the offset', 'A slope below about 92 per cent of theoretical means the electrode is failing, and no amount of care in the reading compensates.'],
        ['Prepare by mass', 'Weigh the solute, make to volume, record both; compute the achieved concentration', 'Recording both is what makes the error visible. Recording only the nominal value hides it permanently.'],
        ['Measure and repeat', 'Each pH reading at least three times, with the electrode rinsed between', 'Three readings give a spread, and a spread is the only honest basis for an uncertainty.'],
        ['Build the uncertainty budget', 'Balance, glassware, temperature, purity, meter calibration; combine in quadrature', 'The exercise the lessons set up, performed on the learner own numbers rather than on an example.'],
        ['Report', 'Value, uncertainty, unit, coverage factor and significant figures', 'If the uncertainty is 0.3 units the second decimal place is not a measurement, and saying so is the result.']],
      mats: [['Sodium chloride', 'Food-grade table salt, non-iodised if available', '200 g', 'Harmless, cheap and dissolves predictably. Non-iodised because the iodising agent is a second solute nobody accounted for.'],
        ['Sucrose', 'Food-grade granulated sugar', '200 g', 'A non-electrolyte, so the pH does not move with concentration, which makes the contrast with salt instructive.'],
        ['Buffers', 'Commercial pH 4.00 and pH 7.00 calibration buffers', '250 mL each', 'The calibration is the point of the project; buffers made by the learner would add an uncertainty nobody could quantify.'],
        ['Balance', 'Two-decimal-place balance, 200 g capacity, with a calibration mass', '1', 'Two places is enough. A four-place balance makes the glassware contribution even more dominant, which is also a result.'],
        ['pH meter', 'Bench or pocket meter with a replaceable electrode and a slope display', '1', 'The slope display is not optional for this project. A meter that hides the slope hides the electrode condition.'],
        ['Volumetric glassware', 'Class A volumetric flasks, 100 mL and 250 mL, and graduated cylinders of the same volumes', '2 each', 'Both classes deliberately, so the learner can compare the uncertainty contribution of each and see why the flask exists.'],
        ['Thermometer', 'Laboratory thermometer or the meter temperature probe', '1', 'pH is temperature-dependent and a reading without a temperature is incomplete.']],
      assess: [['Calibration performed and recorded, with the slope', 'Not merely that it was done, but that the slope was read and judged.'],
        ['Nominal and achieved concentrations both reported', 'The difference stated rather than quietly absorbed.'],
        ['Uncertainty budget complete and combined correctly', 'Every contribution identified; quadrature, not addition.'],
        ['Significant figures justified by the uncertainty', 'The single most common failure, and the easiest to check.'],
        ['Discarded readings recorded with a reason', 'Honesty about the data is assessed, not assumed.']],
      safety: ['Food-grade materials only. Nothing in this project is hazardous and nothing in it may be substituted for something that is.',
        'Calibration buffers are harmless in use but are not food: they are laboratory reagents, labelled, stored apart from food and not tasted.',
        'Glassware breaks. Volumetric flasks are handled by the neck and never heated.',
        'No pesticide, no growth regulator and no concentrated acid or base appears in this project. The pH range is covered by commercial buffers, which is why the project does not need them.'],
      calc: ['apgma-dilution', 'apgma-titration'],
      lessons: [['chemistry', 'units-and-measurements'], ['chemistry', 'mass-and-volume'],
        ['chemistry', 'concentration-concepts'], ['chemistry', 'measurement-uncertainty'],
        ['chemistry', 'ph-measurement'], ['chemistry', 'laboratory-documentation']],
      limits: ['No hazardous reagent, no titration against an unknown, no instrumental analysis beyond a pH meter.',
        'The project establishes that the learner can measure and report. It does not establish that they can analyse an agricultural product, which needs the methods of school 08 and a laboratory.',
        'A pH meter calibrated at two points is adequate here and would not be adequate for a release assay, which the quality school says and this project does not pretend otherwise.']
    });

  /* ------------------------------------------------------------------ P02 */
  P('APG-P02', 'chemical-measurement-portfolio', 'Chemical Measurement Portfolio', 'bi-rulers',
    'Concentration expressed six ways, and the conversions between them', 'Theoretical simulation',
    'chemistry', 'Foundation', '2 weeks',
    'A paper project, deliberately, because the errors it targets are arithmetic errors and they are ' +
    'cheaper to find on paper than in a tank. Percentage by weight, percentage by volume, weight per ' +
    'volume, grams per litre, parts per million and molarity, converted between each other for a set of ' +
    'worked products, with the density handled correctly every time. The reason this is a project and ' +
    'not an exercise is that the commonest and most expensive error in the whole field is a conversion ' +
    'between per cent w/w and per cent w/v performed as though the density were one.',
    {
      aim: ['When is per cent w/w numerically equal to per cent w/v, and how wrong is the assumption at a density of 1.15?',
        'What does ppm mean for a solid, for a liquid and for a gas, and why is the same symbol used for three different ratios?',
        'Given a label stating 480 g/L, what is the per cent w/w, and what else do you need to know?',
        'How much of a stated concentration is lost to rounding when a label states two significant figures?'],
      deliver: [['Conversion table', 'Six expressions of concentration for eight worked products, every cell computed', 'The grid is the deliverable. A learner who can fill it has internalised the density term; one who cannot will divide by it in the wrong direction at some point.'],
        ['Density worksheet', 'Each conversion that needs a density, with the density stated and its source', 'A conversion performed with an assumed density of 1.00 is an assumption, and naming it is the difference between a calculation and a guess.'],
        ['Error analysis', 'For each conversion, the error introduced by assuming unit density', 'Quantifying the error is what makes the lesson stick: at 1.15 the assumption is wrong by 15 per cent, which is a label violation in most jurisdictions.'],
        ['Significant-figure review', 'Every result rounded to the figures the inputs justify', 'Nine-digit answers from two-digit labels are the signature of a spreadsheet nobody checked.'],
        ['Dilution series', 'Three worked dilution problems solved and verified by an independent route', 'Verification by a second route is the habit the academy teaches; here it is assessed.']],
      method: [['Tabulate the products', 'Eight real product types by formulation code, with their nominal concentrations and densities', 'Formulation codes carry the information: an SC is a suspension of solid in water and an EC is a solution in solvent, and their densities differ accordingly.'],
        ['Convert systematically', 'Every expression to every other, via a stated route', 'Via a route, not by a memorised factor. A learner who remembers factors will be wrong whenever the density is not one.'],
        ['Check by reversal', 'Convert back; the round trip must return the original to within rounding', 'The cheapest check there is, and it catches a reciprocal error immediately.'],
        ['Quantify the unit-density error', 'Recompute each conversion assuming density 1.000 and tabulate the difference', 'This is the deliverable that answers "does it matter", and the answer is that it matters more than almost anything else in the table.'],
        ['Resolve the ppm ambiguity', 'State, for each use, whether ppm means mg/kg, mg/L or volume per volume', 'The same three letters mean three different ratios, and a residue result transferred between them without conversion is wrong by the density.'],
        ['Round and justify', 'Significant figures from the input precision, stated for each result', 'The last step and the one most often skipped.']],
      mats: [['None', 'This is a paper and spreadsheet exercise; no material is used', '—', 'Clause 7.11 category one. A conversion error is found with a pencil, which is the cheapest place to find it.']],
      assess: [['Every cell of the conversion grid correct', 'Mechanically checkable, and the base competence.'],
        ['Density applied in the correct direction every time', 'The single discriminating criterion in this project.'],
        ['ppm disambiguated for each context', 'States mg/kg, mg/L or v/v rather than leaving the symbol to carry three meanings.'],
        ['Unit-density error quantified', 'Not merely acknowledged as a source of error, but computed.'],
        ['Significant figures justified', 'Results carry the precision the inputs support and no more.']],
      safety: ['No material is handled. There is nothing to be unsafe with, which is why this project comes before the ones where there is.',
        'The safety content is indirect and real: a conversion error between per cent w/w and g/L is how an operator comes to apply a dose several times the intended one, and this project exists to make that error unlikely.'],
      calc: ['apgma-dilution', 'apgma-ai-loading', 'apgma-premix'],
      lessons: [['chemistry', 'units-and-measurements'], ['chemistry', 'concentration-concepts'],
        ['chemistry', 'mass-and-volume'], ['pesticides', 'product-classification'],
        ['formulation', 'formulation-physical-properties']],
      limits: ['No material, no measurement, no instrument. The portfolio establishes arithmetic competence and nothing else.',
        'The product data used are the formulation types and typical loadings the lessons state; they are teaching figures and are not taken from any particular manufacturer label.',
        'The project does not cover tank-mix compatibility arithmetic, which needs the adjuvant and compatibility content of school 03.']
    });

  /* ------------------------------------------------------------------ P03 */
  P('APG-P03', 'pesticide-classification-database', 'International Pesticide Classification Database', 'bi-table',
    'One active ingredient, five classification systems, and the disagreements between them', 'Industrial engineering documentation exercise',
    'pesticides', 'Foundation', '4 weeks',
    'A structured database of classification entries built from published sources, covering chemical ' +
    'class, target pest group, mode of action group, WHO hazard class and GHS category for a set of ' +
    'active ingredients the learner selects. The project is a documentation exercise and its real ' +
    'subject is that the five systems answer five different questions and are routinely confused. A ' +
    'resistance management programme needs the mode of action group and nothing else; a label needs the ' +
    'GHS category; a purchasing restriction may turn on the WHO class. A database that collapses them ' +
    'into one "class" column is worse than no database, because it will be believed.',
    {
      aim: ['What question does each of the five classification systems answer, and what does it not answer?',
        'Where do two actives in different chemical classes share a mode of action group, and what does that mean for rotation?',
        'Where does an active with a low WHO hazard class carry a severe GHS category, or the reverse, and why?',
        'What is the provenance of every entry, and which entries could not be sourced?'],
      deliver: [['Schema', 'Table definition with one column per classification system and a provenance column per entry', 'Provenance per entry, not per record: a record assembled from four sources has four provenances and one of them may be weaker than the others.'],
        ['Populated database', 'At least thirty active ingredients, every cell either sourced or explicitly blank', 'An explicit blank is a finding. A guessed value is a fabrication, and the assessment treats it as one.'],
        ['Divergence analysis', 'Every case where two systems rank the same active differently, with the reason', 'The reason is always that the systems measure different things, and articulating it per case is the learning.'],
        ['Rotation worked example', 'A three-season rotation built from the mode of action column alone', 'Built from that column alone, to demonstrate that it is the only column that answers the question.'],
        ['Source register', 'Every source cited, with what was taken from it', 'And an honest list of what could not be found, which is part of the deliverable rather than a failure of it.']],
      method: [['Define the schema first', 'One column per system; never a merged class column', 'Merging is the error the project exists to prevent, and it must be impossible by construction rather than discouraged by instruction.'],
        ['Select the actives', 'Thirty or more across at least six chemical classes and four target groups', 'Breadth is required or the divergences do not appear.'],
        ['Populate from published classifications', 'Each cell from a named published source, recorded with the entry', 'Published classification lists are public documents; this is a literature exercise and not a laboratory one.'],
        ['Mark the gaps', 'Any cell that cannot be sourced is left blank and listed', 'A blank cell is honest. An inferred cell is an invention that will later be cited as fact.'],
        ['Find the divergences', 'Query for actives whose rankings disagree across systems', 'This is why the database is relational rather than a list; the query is the analysis.'],
        ['Explain each one', 'For every divergence, which question each system was answering', 'A divergence with no explanation is a data-entry error until proved otherwise.'],
        ['Build the rotation', 'Three seasons from the mode of action groups, respecting the rotation rules the lessons state', 'The applied test of whether the database is usable for the purpose that matters most.']],
      mats: [['None', 'Published classification sources and a spreadsheet or database tool', '—', 'Clause 7.11 category five: the output is paper. No active ingredient is handled, acquired or stored.'],
        ['Reference sources', 'Published mode of action classification schemes, GHS criteria, and hazard classifications', '—', 'Public documents. This site does not hold them and does not reproduce them; the project cites them.']],
      assess: [['Schema keeps the five systems separate', 'Pass or fail on its own. A merged column fails the project.'],
        ['Every populated cell has a named source', 'Checkable by audit of any ten rows.'],
        ['Gaps left blank and listed, not inferred', 'The honesty criterion, assessed directly.'],
        ['Divergences found and explained by the question each system answers', 'The analytical criterion.'],
        ['Rotation built correctly from the mode of action column', 'The applied criterion, and the one an employer would care about.']],
      safety: ['No material. The database is built from published documents.',
        'The project names actives and classifies them. It does not state synthesis routes, does not state formulation compositions, and does not state application rates, and a submission that adds any of those has exceeded the brief rather than exceeded expectations.',
        'Classification is not authorisation. A correctly classified active is still a product that only a licensed person may purchase, formulate or apply, and the database carries that statement on its front page.'],
      calc: ['apgma-ghs'],
      lessons: [['pesticides', 'pesticide-definitions'], ['pesticides', 'insecticide-classifications'],
        ['pesticides', 'modes-of-action'], ['pesticides', 'insecticide-resistance'],
        ['pesticides', 'frac-groups'], ['pesticides', 'hrac-groups'],
        ['safety', 'ghs-classification'], ['regulatory', 'international-chemical-management']],
      limits: ['No synthesis, no formulation, no application rate, no procurement. The deliverable is a classification reference.',
        'Thirty actives is a teaching sample and not a comprehensive database; the project says so in its own front matter.',
        'Classifications change. The database records the version and date of every source, because a classification cited without a date is a classification that may already be wrong.']
    });

  /* ------------------------------------------------------------------ P04 */
  P('APG-P04', 'ipm-decision-tree', 'Integrated Pest Management Decision Tree', 'bi-diagram-3',
    'A decision structure in which chemical control is the last branch, not the first', 'Industrial engineering documentation exercise',
    'pesticides', 'Intermediate', '3 weeks',
    'A decision tree for one crop and one pest, from monitoring through thresholds to the choice of ' +
    'intervention, built so that every branch that leads to a chemical application has at least two ' +
    'branches before it that do not. The project is a documentation exercise and its hardest part is ' +
    'the economic threshold: a tree whose threshold is "when the grower sees damage" is not an IPM ' +
    'tree, and deriving a real one requires the crop value, the yield loss per unit of pest pressure ' +
    'and the cost of control, which the learner must find or state as an assumption.',
    {
      aim: ['At what pest density does control become worth its cost for this crop, and what does that number depend on?',
        'Which non-chemical interventions are actually available for this pest, and at what point in its life cycle?',
        'What monitoring method gives a density estimate rather than a presence indication, and how often must it run?',
        'What does the tree do when the threshold is exceeded and no non-chemical option remains?'],
      deliver: [['Pest and crop dossier', 'Life cycle, damage mechanism, the stage at which damage occurs, and the stages at which intervention is possible', 'The life cycle is the control point, which the aquaculture school says of parasites and which is equally true here.'],
        ['Monitoring plan', 'Method, sample size, frequency, and the density the method can resolve', 'A method that detects presence cannot drive a threshold, and most monitoring plans do not say which they do.'],
        ['Economic threshold derivation', 'Crop value, loss function, control cost and efficacy, combined to a density', 'With every input stated and sourced or assumed explicitly; the calculation is checkable and the assumptions are visible.'],
        ['The tree itself', 'Decision nodes, with the non-chemical branches before any chemical branch', 'The structural requirement of the project, and the thing that makes it an IPM tree rather than a spray schedule.'],
        ['Resistance and rotation note', 'What the tree does across seasons, not just within one', 'A tree that recommends the same mode of action every time it is used has built resistance into the programme.']],
      method: [['Choose a crop and pest with real data available', 'One for which published yield-loss relationships exist', 'A tree for a pest with no published loss function cannot have a derived threshold, only an assumed one, and the project should say which it has.'],
        ['Map the life cycle to intervention points', 'Each stage against what can be done at it', 'This is where the non-chemical options come from; a tree built without it defaults to spraying because nothing else was considered.'],
        ['Design the monitoring', 'Method, sample size and frequency, with the resolvable density stated', 'Sample size from the counting statistics the efficacy school covers, not from convention.'],
        ['Derive the threshold', 'Economic injury level, then the action threshold below it', 'Two numbers, not one: the injury level is where loss equals cost, and the action threshold is early enough that the intervention can still work.'],
        ['Build the tree', 'Monitoring, threshold, non-chemical options in order of preference, chemical last', 'With the ordering justified rather than asserted.'],
        ['Test it against scenarios', 'Three seasons of plausible pest pressure, including one where nothing is needed', 'A tree that recommends an intervention in a season of low pressure has a threshold set too low, and the scenario test is how that is found.']],
      mats: [['None', 'Published life-cycle and yield-loss literature, and a drawing tool', '—', 'Clause 7.11 category five. No pest is reared, no crop is grown and no product is applied.'],
        ['Reference data', 'Crop prices and control costs for the chosen region and season', '—', 'Public data where available; stated as an assumption where not, and the assumption is marked as such in the deliverable.']],
      assess: [['At least two non-chemical branches precede every chemical branch', 'The structural requirement; checkable by inspecting the tree.'],
        ['Economic threshold derived, with every input stated', 'A threshold with no derivation fails this criterion however reasonable the number looks.'],
        ['Monitoring resolves a density, not merely presence', 'The criterion that most submissions miss.'],
        ['Scenario test includes a season requiring no intervention', 'Tests that the threshold is a threshold.'],
        ['Cross-season resistance management addressed', 'A within-season tree is incomplete.']],
      safety: ['No material, no pest culture, no application. The deliverable is a decision document.',
        'The tree may name product categories and modes of action. It does not state application rates, mixing instructions or timing of application for any registered product, because those are label instructions and the label is the legal document, not this project.',
        'Any chemical branch of the tree ends in the words "consult the current product label and the applicable regulations, and have the application made by a person licensed to make it", which is where the academy boundary falls.'],
      calc: ['apgma-sprayer'],
      lessons: [['pesticides', 'integrated-pest-management'], ['pesticides', 'insecticide-resistance'],
        ['efficacy', 'pest-monitoring'], ['efficacy', 'ipm-evaluation'],
        ['business', 'product-pricing']],
      limits: ['One crop and one pest. A multi-pest tree is a different and much larger problem, and the project says so rather than pretending to generality.',
        'Where a yield-loss function could not be found, the threshold rests on a stated assumption and the deliverable marks it; such a tree is a teaching artefact and not an advisory document.',
        'The tree is not an extension recommendation and carries that statement, because a decision tree that looks official is the kind of document that gets used as one.']
    });

  /* ------------------------------------------------------------------ P05 */
  P('APG-P05', 'food-grade-emulsion-study', 'Food-Grade Emulsion Study', 'bi-droplet-half',
    'Emulsion physics made visible with oil, water and a kitchen surfactant', 'Nonhazardous educational demonstration',
    'formulation', 'Intermediate', '3 weeks',
    'The physics of an emulsifiable concentrate, demonstrated with vegetable oil, water and food-grade ' +
    'emulsifiers, because the physics does not know whether the oil phase is a solvent or a salad ' +
    'dressing. The learner prepares emulsions across a range of surfactant blends, measures the ' +
    'creaming rate, and relates what they see to the hydrophile-lipophile balance of the blend. The ' +
    'result that matters is that there is an optimum and it is narrow: a blend two HLB units from the ' +
    'required value separates in hours where the right blend holds for days, and no amount of mixing ' +
    'energy compensates for the wrong blend.',
    {
      aim: ['What HLB does this oil phase require, and how sharply does stability fall away either side of it?',
        'Does more surfactant help once the HLB is right, and where does the benefit stop?',
        'How does droplet size relate to creaming rate, and does the Stokes prediction match what is seen?',
        'Which failure is occurring: creaming, flocculation or coalescence, and how would you tell them apart?'],
      deliver: [['HLB series', 'At least seven blends spanning the expected required HLB, each prepared identically', 'Identically is the requirement. One variable at a time, or the series says nothing.'],
        ['Creaming record', 'Interface height against time for every blend, at a stated temperature', 'Measured, not judged. A photograph at fixed intervals with a ruler in frame is adequate and is better than an opinion.'],
        ['Stability curve', 'Time to a stated degree of separation plotted against blend HLB', 'The deliverable that shows the optimum and its width, which is the finding of the project.'],
        ['Stokes comparison', 'Predicted creaming rate from measured or estimated droplet size against the observed rate', 'Where they disagree, the project asks why, and the answer is usually flocculation, which Stokes does not model.'],
        ['Failure-mode identification', 'For each separated sample, which mechanism, with the evidence', 'Reversible on shaking means creaming or flocculation; irreversible means coalescence, and the distinction decides whether a formulation is fixable.']],
      method: [['Fix everything but the blend', 'Same oil, same water, same phase ratio, same mixing energy, same vessel, same temperature', 'The discipline the efficacy school teaches, applied to a formulation experiment.'],
        ['Compute the blend HLBs', 'Weighted mean of the two surfactant HLBs for each ratio', 'By calculator, and recorded, so the x-axis of the stability curve is computed and not assumed.'],
        ['Prepare and start the clock', 'Identical mixing, then into identical transparent vessels, photographed at fixed intervals', 'The clock starts at the end of mixing, the same way every time.'],
        ['Measure the interface', 'Height of the separated phase against time, in millimetres', 'A number, repeatable by somebody else from the photographs.'],
        ['Test reversibility', 'Invert each separated sample a fixed number of times and observe', 'The test that separates coalescence from creaming, and it costs nothing.'],
        ['Estimate droplet size', 'By microscope if available, or by inference from the creaming rate', 'If inferred from the rate, say so: inferring the size from the rate and then predicting the rate from the size is circular, and the report must not do it silently.'],
        ['Plot and interpret', 'Stability against HLB, with the optimum and its width stated', 'And a sentence on what a two-unit error would cost, because that is the transferable result.']],
      mats: [['Vegetable oil', 'Refined sunflower or rapeseed oil, one batch throughout', '500 mL', 'One batch, because a different oil has a different required HLB and would move the optimum mid-experiment.'],
        ['Food-grade emulsifiers', 'A low-HLB and a high-HLB food-grade pair, such as a sorbitan ester and a polysorbate', '50 g each', 'A pair spanning the expected required HLB is what makes the blend series possible. Both are food additives and are harmless in use.'],
        ['Distilled water', 'Distilled or deionised, one source throughout', '2 L', 'Tap water hardness changes the interfacial behaviour, and changing water mid-series would confound the result.'],
        ['Transparent vessels', 'Identical glass vials or measuring cylinders with flat bottoms, 25 mL', '10', 'Identical and flat-bottomed, so interface heights are comparable between samples.'],
        ['Mixer', 'Hand-held homogeniser or a fixed-speed stirrer with a timer', '1', 'Fixed energy input matters more than high energy; a variable-speed mixer used by hand is the commonest source of irreproducibility in this project.'],
        ['Microscope', 'Optical microscope, 100x or better, with a graticule', '1 if available', 'Optional. Without it the droplet size is inferred and the report says so.']],
      assess: [['Single-variable discipline maintained across the series', 'Checkable from the preparation sheet.'],
        ['Blend HLBs computed, not assumed', 'The calculator output recorded for each blend.'],
        ['Creaming measured as a number against time', 'Not described qualitatively.'],
        ['Reversibility tested and failure mode identified per sample', 'The mechanistic criterion.'],
        ['Circularity avoided or disclosed in the Stokes comparison', 'The honesty criterion, and the one that distinguishes a good report.']],
      safety: ['Food-grade materials throughout. The oil, the water and both emulsifiers are food ingredients.',
        'No pesticide, no solvent and no co-solvent of the kind a real emulsifiable concentrate uses. A real EC contains an organic solvent that is flammable and harmful, and that is exactly why this project uses vegetable oil instead.',
        'The homogeniser is the only hazard: it runs at high speed, is used in a vessel on a stable surface, and is stopped before the head leaves the liquid.',
        'Samples are not consumed, despite being made of food. They are laboratory samples once they are in laboratory glassware.'],
      calc: ['apgma-hlb', 'apgma-stokes'],
      lessons: [['formulation', 'emulsion-science'], ['formulation', 'surfactant-science'],
        ['formulation', 'physical-stability'], ['formulation', 'phase-separation'],
        ['formulation', 'sedimentation-concepts'], ['formulation', 'particle-size']],
      limits: ['No pesticide and no solvent. The project demonstrates emulsion physics and not the formulation of any product.',
        'The required HLB found is the required HLB of vegetable oil in water, which is a real result about vegetable oil and is not transferable to any particular solvent system.',
        'Creaming over days at room temperature is not a shelf-life study. Accelerated stability needs the temperature programme of school 08 and a stability chamber.']
    });

  /* ------------------------------------------------------------------ P06 */
  P('APG-P06', 'suspension-stability-study', 'Nonhazardous Suspension Stability Study', 'bi-funnel',
    'Why a suspension settles, and what actually stops it', 'Nonhazardous educational demonstration',
    'formulation', 'Intermediate', '3 weeks',
    'The companion to the emulsion study, with a solid dispersed phase: chalk, talc or a food-grade ' +
    'powder in water, with and without a dispersant and with and without a thickener. The question the ' +
    'project settles is one that formulators argue about and learners usually get backwards. A ' +
    'dispersant does not stop settling; it stops caking. A thickener slows settling but can produce a ' +
    'sediment that is harder to redisperse, not easier. The learner finds this by measuring both the ' +
    'settling rate and the redispersion effort, which are different properties that a single ' +
    '"stability" judgement conflates.',
    {
      aim: ['Does a dispersant change the settling rate, the sediment character, or both?',
        'How well does the Stokes prediction hold for this powder, and where does it fail?',
        'Does a thickener that halves the settling rate make the product easier or harder to redisperse?',
        'What is the difference, in a measured sediment, between a flocculated and a deflocculated one?'],
      deliver: [['Particle-size record', 'Sieve analysis or measured size distribution of the powder as received', 'Everything in this project depends on the size distribution, and a Stokes calculation from a nominal size is a calculation about a powder nobody has.'],
        ['Four-arm comparison', 'Plain, dispersant only, thickener only, both — all else identical', 'A factorial, deliberately, because the interaction between the two is the result.'],
        ['Settling curves', 'Interface height against time for each arm', 'Measured and plotted, not described.'],
        ['Redispersion test', 'Number of inversions to a uniform suspension after a fixed standing time, per arm', 'A crude measure that is nevertheless a measure, repeatable between people and the only one that sees caking.'],
        ['Stokes comparison and explanation', 'Predicted rate against observed, with the discrepancy explained', 'Hindered settling and flocculation both make the observed rate differ from Stokes, in opposite directions, and distinguishing them is the analysis.']],
      method: [['Characterise the powder', 'Size distribution by sieve or by settling, and the density', 'The inputs the Stokes calculation needs. Without them it is arithmetic about an imaginary powder.'],
        ['Set up the factorial', 'Four arms, one variable pair, everything else fixed', 'Identical solids loading, identical water, identical vessels, identical mixing.'],
        ['Measure settling', 'Interface height at fixed intervals, at a stated temperature', 'Temperature stated because viscosity is strongly temperature-dependent and the Stokes rate goes with it.'],
        ['Let the sediment stand', 'A fixed standing period for all four arms, long enough for caking to develop in at least one', 'Caking takes time. A redispersion test run immediately finds nothing and concludes wrongly.'],
        ['Test redispersion', 'Fixed inversion protocol, counted, by the same person for all arms', 'The same person, because the inversion is a human action and counting it across people adds a variable.'],
        ['Inspect the sediment', 'Volume, and whether it is loose or hard', 'A flocculated sediment is bulky and loose; a deflocculated one is compact and hard, and the distinction is visible.'],
        ['Reconcile with Stokes', 'Compute the predicted rate; explain the discrepancy by mechanism', 'Hindered settling slows it, flocculation speeds it by making effective particles larger; the direction of the discrepancy identifies which dominates.']],
      mats: [['Dispersed solid', 'Food-grade calcium carbonate, or talc, one batch, size distribution recorded', '500 g', 'Harmless, cheap, settles at a measurable rate, and is a genuine solid-in-water dispersion.'],
        ['Dispersant', 'Food-grade polyphosphate or a food-grade polyacrylate dispersant', '50 g', 'A real dispersant mechanism — electrostatic or steric — in a food-grade material.'],
        ['Thickener', 'Food-grade xanthan gum or carboxymethyl cellulose', '50 g', 'A real rheology modifier. Xanthan is strongly shear-thinning, which is itself part of the lesson.'],
        ['Distilled water', 'Distilled or deionised, one source', '4 L', 'Hardness affects dispersant performance directly, so the water must be controlled.'],
        ['Measuring cylinders', 'Identical 100 mL graduated cylinders with stoppers', '8', 'Stoppered, because the redispersion test is an inversion test.'],
        ['Sieve set or settling column', 'Test sieves, or a column for a settling size analysis', '1', 'Either route gives a distribution; the project needs one of them, not both.'],
        ['Thermometer and timer', 'Laboratory thermometer and a timer', '1 each', 'The two measurements everything else depends on.']],
      assess: [['Powder characterised before the experiment, not assumed', 'The precondition; a project that skips it cannot do the Stokes comparison honestly.'],
        ['Full factorial run with one variable pair', 'All four arms, identical in every other respect.'],
        ['Settling and redispersion both measured', 'Two properties, two measurements; conflating them fails this criterion.'],
        ['Standing period long enough to develop caking', 'Judged from whether any arm actually caked.'],
        ['Stokes discrepancy explained by mechanism and direction', 'The analytical criterion.']],
      safety: ['Food-grade materials throughout. Calcium carbonate, xanthan and food-grade dispersants are food additives.',
        'Fine powders are a dust nuisance and talc in particular should not be inhaled: the powder is weighed in a still area, the container is opened below face height, and a dust mask is sensible even for a harmless powder.',
        'No pesticide and no technical-grade active. A real suspension concentrate disperses a milled active, and the milling and the active are both out of scope here, which is the point of using chalk.',
        'Samples are laboratory samples and are not consumed.'],
      calc: ['apgma-stokes', 'apgma-dilution'],
      lessons: [['formulation', 'suspension-science'], ['formulation', 'dispersant-science'],
        ['formulation', 'rheology-and-viscosity'], ['formulation', 'sedimentation-concepts'],
        ['formulation', 'particle-size'], ['formulation', 'stabilizer-functions']],
      limits: ['No milling, no active ingredient, no surfactant screening beyond the single dispersant.',
        'Room-temperature settling over weeks is not a shelf-life study and the report does not call it one.',
        'The powder is far coarser than a milled suspension concentrate, so the settling is faster and the Stokes comparison is easier; the project states that a real SC is milled to a few micrometres and settles over months, which is why its stability is tested under acceleration instead.']
    });

  /* ------------------------------------------------------------------ P07 */
  P('APG-P07', 'seed-germination-experiment', 'Seed Germination Experiment', 'bi-flower1',
    'A dose-response curve from seeds, blotting paper and a controlled design', 'Nonhazardous educational demonstration',
    'pgr', 'Intermediate', '4 weeks',
    'The first real experiment of the academy: a germination assay across a concentration series of a ' +
    'harmless treatment, with proper controls, randomisation and replication, analysed statistically. ' +
    'The treatment is deliberately something safe — a gibberellic acid preparation sold for horticultural ' +
    'use at the concentrations a gardener would use, or a simple osmotic or temperature treatment — ' +
    'because the subject being taught is experimental design, and a design taught on a hazardous ' +
    'material teaches two things badly instead of one thing well. The learner will discover that their ' +
    'untreated control germinates unevenly, and that this, not the treatment effect, is what determines ' +
    'how many replicates they needed.',
    {
      aim: ['What is the shape of the dose-response curve, and where is the no-effect concentration?',
        'How variable is the untreated control, and how many replicates does that variability require?',
        'Does a carrier control differ from an untreated control, and if so, by how much?',
        'What difference could this experiment have detected, and was it smaller than the difference claimed?'],
      deliver: [['Design document, written before any seed is sown', 'Treatments, replicates, randomisation scheme, and the difference the design can detect', 'Before, and dated. A design written after the data is a rationalisation, and the assessment checks the date.'],
        ['Randomisation record', 'The actual allocation, with the method used to generate it', 'Reproducible randomisation, not "I mixed them up", which is neither random nor recorded.'],
        ['Germination data', 'Counts by replicate by day, to a stated germination criterion', 'A stated criterion — radicle emergence of a stated length — because "germinated" is a judgement and must be defined before counting.'],
        ['Analysis', 'Means, spread, and a test appropriate to count data, with the test named and justified', 'Count data is not normally distributed and a t-test on proportions is the standard error in this project.'],
        ['Power statement', 'The difference the experiment could detect, computed from the observed control variability', 'Computed after, from the real variability, and compared with what was assumed before. The gap between them is the most instructive number in the project.']],
      method: [['Write the design first', 'Treatments, replicates, randomisation, the endpoint and the analysis, all before sowing', 'Including which test will be used, because choosing the test after seeing the data is how a non-significant result becomes a significant one.'],
        ['Include both controls', 'Untreated and carrier-treated', 'The biostimulants and efficacy schools both insist on this, and the project is where the learner finds out whether it mattered.'],
        ['Randomise and record', 'Generate the allocation by a reproducible method; record it', 'A random number table, a spreadsheet function or dice; recorded either way.'],
        ['Standardise everything else', 'Same seed lot, same substrate, same water volume, same temperature, same light', 'A germination test is exquisitely sensitive to temperature, and an uncontrolled bench is the commonest confound.'],
        ['Count to a stated criterion', 'Daily, by the same person, to the same definition', 'Same person and same definition; a second counter is a second measurement system.'],
        ['Analyse as planned', 'The pre-specified test, reported with the effect size and its interval', 'As planned. A deviation is permitted and must be declared as one.'],
        ['Compute the achieved power', 'From the observed control variability, the detectable difference', 'The step that turns the project from an experiment into a lesson about experiments.']],
      mats: [['Seed', 'A fast, uniform germinator — cress, radish or lettuce — one lot, from one packet', '500 seeds', 'One lot: seed lots differ in vigour and mixing two lots adds a variable nobody can remove afterwards.'],
        ['Treatment', 'A horticultural gibberellic acid preparation at label concentrations, or an osmotic treatment such as polyethylene glycol', 'As needed', 'Either is harmless at these concentrations. The osmotic route uses no plant growth regulator at all and is the preferred option where any doubt exists.'],
        ['Substrate', 'Filter paper or blotting paper in identical dishes', '100 dishes', 'Paper rather than soil, so the water available is controlled and countable.'],
        ['Distilled water', 'Distilled, one source', '2 L', 'The carrier and the control, so it must be the same water throughout.'],
        ['Incubation', 'A germination cabinet, or a stable room with a recorded temperature', '1', 'Recorded is the requirement; controlled is better. An unrecorded temperature makes a negative result uninterpretable.'],
        ['Ruler or graticule', 'For the radicle length that defines germination', '1', 'Because the criterion is a length and not an impression.']],
      assess: [['Design document dated before the first sowing', 'Checked directly, and the single most important criterion.'],
        ['Both controls present', 'Untreated and carrier.'],
        ['Randomisation reproducible from the record', 'Someone else could regenerate the allocation.'],
        ['Germination criterion stated and applied consistently', 'A defined endpoint, not a judgement.'],
        ['Analysis as pre-specified, with the detectable difference computed', 'Deviations declared; power computed from the observed variability.']],
      safety: ['Seeds, paper and water. A horticultural gibberellic acid preparation used at the concentration printed on its own label is the only treatment with a label, and it is used as that label directs.',
        'The osmotic alternative uses polyethylene glycol, a harmless material, and avoids the plant growth regulator entirely. A learner in any doubt uses it.',
        'No pesticide. No technical-grade material. No concentration above what a garden centre sells for the purpose.',
        'Treated seed is not planted out and is not eaten; it is disposed of as the local rules for treated seed require.'],
      calc: ['apgma-dilution'],
      lessons: [['pgr', 'germination-studies'], ['pgr', 'gibberellin-science'],
        ['efficacy', 'control-groups'], ['efficacy', 'randomization'],
        ['efficacy', 'replication'], ['efficacy', 'germination-assessment']],
      limits: ['A laboratory germination assay is not a field efficacy trial, and a response in a dish is not a response in a crop.',
        'The project establishes experimental competence. It establishes nothing about any product, and the report must not conclude that the treatment works, only that this experiment measured what it measured.',
        'No phytotoxicity assessment beyond germination, which the pgr school distinguishes: a treatment that germinates well can still damage the seedling, and seeing that needs the growth-stage work of P23.']
    });

  /* ------------------------------------------------------------------ P08 */
  P('APG-P08', 'plant-growth-observation', 'Plant Growth Observation Portfolio', 'bi-tree',
    'Measuring development over weeks, and the variability that comes with it', 'Nonhazardous educational demonstration',
    'pgr', 'Intermediate', '6 weeks',
    'A longer observational project: plants grown to a defined stage, measured systematically, with the ' +
    'variability between individuals quantified. There is no treatment. That is deliberate, because the ' +
    'purpose is to establish what untreated variation looks like before any project attempts to detect ' +
    'a treatment effect against it, and a learner who has measured thirty plants knows something about ' +
    'biological variability that no amount of reading conveys. The portfolio asks for growth-stage ' +
    'staging as well as measurement, because a height difference between plants at different stages is ' +
    'a staging artefact rather than a growth difference.',
    {
      aim: ['What is the coefficient of variation of plant height, leaf number and biomass in an untreated population?',
        'Which of those measures is least variable, and which would therefore detect a treatment effect soonest?',
        'How much of the apparent variation in height is explained by differences in growth stage?',
        'How many plants would be needed to detect a ten per cent effect on each measure?'],
      deliver: [['Growth-stage key', 'The staging scale used, with each stage defined by an observable feature', 'Observable and defined, so that two people stage the same plant the same way.'],
        ['Measurement record', 'At least thirty plants, measured at fixed intervals, on at least three measures', 'Thirty is the minimum at which a coefficient of variation is worth computing.'],
        ['Variability analysis', 'Mean, standard deviation and coefficient of variation per measure per time point', 'Per time point, because variability grows with the plants and a single figure hides that.'],
        ['Staging correction', 'Height variation analysed within stage as well as across all plants', 'The analysis that separates a real difference from a staging artefact.'],
        ['Sample-size table', 'Plants needed to detect 5, 10 and 20 per cent effects on each measure', 'The transferable result: the project hands the learner the number they will need for every later experiment.']],
      method: [['Establish uniform conditions', 'One seed lot, one substrate, one watering regime, one position regime', 'And a position regime that is rotated, because a windowsill has a light gradient and the plants at the ends are a different experiment.'],
        ['Define the staging key', 'Before the first measurement, with observable criteria', 'Before, because a key defined later is defined to fit what was seen.'],
        ['Measure systematically', 'The same measures, the same way, at the same interval, by the same person', 'Height to a defined point, leaf number to a defined minimum size, and biomass destructively at the end.'],
        ['Record position', 'Each plant identified and its position recorded', 'So a position effect can be found if there is one, which there usually is.'],
        ['Compute variability', 'Mean, standard deviation, coefficient of variation, by measure and time point', 'Routine arithmetic; the interpretation is the work.'],
        ['Analyse within stage', 'Variation in height among plants at the same stage, compared with the overall variation', 'The difference between those two numbers is the staging artefact, quantified.'],
        ['Compute sample sizes', 'From the observed variability, by the formula the efficacy school derives', 'And compare with the replicate numbers commonly used, which are usually smaller.']],
      mats: [['Seed', 'One lot of a fast-growing species: radish, bean or wheat', '60 seeds', 'Sixty for thirty survivors; germination is not complete and a project designed for exactly thirty will end with twenty-six.'],
        ['Substrate', 'One batch of a standard potting medium, or vermiculite for a defined medium', '30 L', 'One batch. Potting medium varies between bags more than most people expect.'],
        ['Pots', 'Identical pots with identical drainage', '40', 'Identical, including drainage, because a pot that drains differently is a different watering regime.'],
        ['Growing space', 'Bench with controlled or recorded light and temperature, with a rotation schedule', '1', 'Rotation is the cheapest control for a light gradient and the one most often skipped.'],
        ['Measuring tools', 'Ruler, calipers, and a balance for the final biomass', '1 each', 'Calipers for stem diameter, which is often the least variable measure and therefore the most useful.'],
        ['Drying oven or airing space', 'For dry biomass at the end', '1', 'Dry mass is a better measure than fresh mass because water content varies with the time of day the plant was cut.']],
      assess: [['Staging key defined before measurement, with observable criteria', 'Dated and specific.'],
        ['Thirty or more plants measured on three or more measures', 'The data requirement.'],
        ['Coefficient of variation computed per measure and per time point', 'Not a single figure for the whole project.'],
        ['Within-stage analysis performed and the staging artefact quantified', 'The analytical criterion.'],
        ['Sample-size table computed from the learner own data', 'And compared with common practice.']],
      safety: ['Plants, soil and water. Potting medium is a biological material and is handled with washed hands afterwards; some media carry organisms that matter to people with compromised immunity, and the project says so.',
        'No treatment of any kind is applied. There is no product in this project.',
        'The drying oven is the only equipment hazard, and is used at the low temperature the method states.'],
      calc: [],
      lessons: [['pgr', 'shoot-development'], ['pgr', 'root-development'],
        ['pgr', 'plant-life-cycles'], ['efficacy', 'growth-measurement'],
        ['efficacy', 'descriptive-statistics'], ['efficacy', 'variance']],
      limits: ['No treatment, no comparison, no efficacy claim. The project measures untreated variability and nothing else.',
        'Six weeks of one species under one set of conditions. The coefficients of variation found are about that species under those conditions, and the report must not generalise them.',
        'Destructive biomass at the end means each plant contributes one biomass point; a time course of biomass needs separate plants per time point, which the project notes as the design it did not use and why.']
    });

  /* ------------------------------------------------------------------ P09 */
  P('APG-P09', 'seaweed-characterization', 'Seaweed Material Characterization', 'bi-water',
    'Characterising a raw material that is never twice the same', 'Pre-prepared specimen analysis',
    'biostimulants', 'Intermediate', '4 weeks',
    'Seaweed extract is the biostimulant category with the largest gap between what is sold and what is ' +
    'specified, because the raw material is a wild-harvested organism whose composition varies with ' +
    'species, season, site and depth. The learner characterises pre-prepared seaweed specimens for the ' +
    'properties a specification could actually be written against — dry matter, ash, pH, conductivity, ' +
    'alginate or mannitol where the method allows — and then attempts to write a specification. The ' +
    'finding is usually that the properties which can be measured cheaply are not the properties ' +
    'responsible for the biological effect, which is precisely why the category is specified so loosely.',
    {
      aim: ['Which properties of a seaweed material can be measured reproducibly with ordinary laboratory equipment?',
        'How much do nominally identical specimens differ, and is that variation within or between harvests?',
        'Which of the measurable properties plausibly relates to biological activity, and on what evidence?',
        'What would a defensible raw-material specification for this material actually contain?'],
      deliver: [['Specimen register', 'Each specimen with its species, origin, harvest date and preparation, as supplied', 'Supplied by whoever prepared them. A specimen with no provenance can be measured and cannot be interpreted.'],
        ['Characterisation data', 'Dry matter, ash, pH, conductivity and at least one organic marker, in triplicate', 'Triplicate, so that method variability can be separated from specimen variability.'],
        ['Variability breakdown', 'Within-specimen against between-specimen variation for each property', 'The analysis that says whether the material or the method is the variable, and they are often confused.'],
        ['Specification attempt', 'A draft raw-material specification with limits, each justified', 'Each limit justified by the data or declared as a placeholder; the project does not accept a limit with no basis.'],
        ['Honest gap statement', 'Which properties cannot be specified with the available methods and why', 'The deliverable the category most needs, and the one a commercial specification usually omits.']],
      method: [['Receive and register', 'Specimens prepared and supplied by a qualified person, with documented provenance', 'The learner analyses; somebody qualified prepared. That division is the clause 7.11 category.'],
        ['Dry matter and ash', 'Gravimetric, at stated temperatures, to constant mass', 'To constant mass, which takes longer than most people allow and is the difference between a result and an estimate.'],
        ['pH and conductivity', 'In a standard dilution, at a stated temperature, on calibrated instruments', 'Standard dilution stated, because pH of a suspension depends on how much water was added.'],
        ['One organic marker', 'Mannitol, alginate or total carbohydrate by an available method', 'One, done well, rather than several done approximately.'],
        ['Replicate deliberately', 'Three analytical replicates per specimen, and at least three specimens', 'The minimum structure from which the variability breakdown can be computed.'],
        ['Partition the variance', 'Within-specimen against between-specimen, per property', 'Standard one-way analysis; the efficacy school supplies the arithmetic.'],
        ['Draft the specification', 'Limits where the data support them, placeholders where it does not, marked as such', 'And a statement of what a buyer would still not know after receiving a certificate against it.']],
      mats: [['Seaweed specimens', 'Prepared, dried and milled specimens of a named species, supplied with provenance', '5 specimens', 'Pre-prepared, which is the whole point of the category: the learner does not harvest, does not extract and does not handle an alkaline extraction.'],
        ['Drying oven', 'Laboratory oven capable of a stable stated temperature', '1', 'Stable is the requirement; dry matter to constant mass in an unstable oven is not to constant mass.'],
        ['Muffle furnace', 'For ash, at the stated temperature', '1 if available', 'Where none is available the ash determination is omitted and the report says so rather than substituting a guess.'],
        ['Balance', 'Four-decimal-place analytical balance', '1', 'Gravimetric work needs the fourth place; a two-place balance makes the ash result meaningless.'],
        ['pH and conductivity meters', 'Calibrated, with buffers and conductivity standards', '1 each', 'Calibration records are part of the deliverable.'],
        ['Glassware and desiccator', 'Crucibles, beakers, volumetric flasks, and a working desiccator', 'As needed', 'A desiccator with exhausted desiccant is the commonest cause of a drifting dry-matter result.']],
      assess: [['Provenance recorded for every specimen', 'Without it the variability analysis cannot be interpreted.'],
        ['Gravimetric work taken to constant mass', 'Checkable from the weighing records.'],
        ['Within and between-specimen variance separated', 'The analytical criterion.'],
        ['Every specification limit justified or marked a placeholder', 'No unjustified limits.'],
        ['Gap statement names what cannot be specified', 'The honesty criterion.']],
      safety: ['Dried, milled seaweed is a harmless material and a dust. It is handled as a dust: weighed in a still area, not inhaled.',
        'The learner does not perform the extraction. Alkaline extraction of seaweed uses hot concentrated alkali, which is a supervised laboratory activity and is not this project.',
        'The muffle furnace operates above 500 degrees Celsius and is the real hazard here: crucibles are moved with tongs, cooled in a desiccator, and never handled hot.',
        'No product is formulated and no extract is made. The project characterises material, which is what a raw-material goods-in laboratory does.'],
      calc: ['apgma-titration', 'apgma-dilution'],
      lessons: [['biostimulants', 'seaweed-biology'], ['biostimulants', 'seaweed-composition'],
        ['biostimulants', 'quality-characterization'], ['biostimulants', 'characterization-methods'],
        ['biostimulants', 'raw-material-evaluation'], ['biostimulants', 'standardization']],
      limits: ['No extraction and no formulation. The specimens arrive prepared and the learner analyses them.',
        'Five specimens cannot establish seasonal or site variation; the project states the design that could and why it was not run.',
        'No biological activity is measured, so no measured property can be shown here to relate to activity. The project says this plainly, because a characterisation project that implies otherwise is the origin of a marketing claim.']
    });

  /* ------------------------------------------------------------------ P10 */
  P('APG-P10', 'biostimulant-quality-specification', 'Biostimulant Quality Specification', 'bi-file-earmark-ruled',
    'Writing a specification for a product whose active principle is unknown', 'Industrial engineering documentation exercise',
    'biostimulants', 'Advanced', '3 weeks',
    'A full product specification for a biostimulant: identity, composition, physical properties, ' +
    'microbiological limits, contaminant limits, shelf life, packaging and labelling, with a test method ' +
    'and an acceptance limit for every parameter. The difficulty, and the reason this is an advanced ' +
    'project, is that for most biostimulants nobody can specify the active principle, so the ' +
    'specification is a set of proxies. The learner must decide which proxies to use, justify each, and ' +
    'state explicitly what a certificate against this specification does and does not assure a buyer.',
    {
      aim: ['Which parameters of this product can be specified, and which cannot, and why?',
        'For each parameter, what method, what limit and what is the limit based on?',
        'What does a certificate against this specification assure a buyer, and what does it leave open?',
        'Which contaminant limits are driven by regulation and which by the buyer own requirements?'],
      deliver: [['Specification document', 'Every parameter with a method reference, a limit and a justification', 'A limit without a method is unenforceable and a method without a limit is a measurement, which the quality school establishes.'],
        ['Method register', 'Each referenced method, with its version and its performance characteristics where known', 'A method cited without a version is a moving target.'],
        ['Limit justification', 'For each limit: regulation, capability data, stability data, or a stated assumption', 'Four possible bases, and every limit must declare which one it has.'],
        ['Proxy statement', 'Which parameters stand as proxies for something unmeasured, and how good a proxy each is', 'The honest core of a biostimulant specification and the part most commercial ones omit.'],
        ['Buyer assurance note', 'A plain statement of what a conforming certificate does and does not tell a buyer', 'Written for a buyer, not for a laboratory, which is a different audience and a different document.']],
      method: [['Choose a real product category', 'A seaweed extract, a humic product, a protein hydrolysate or a microbial inoculant', 'Real, because the regulatory distinctions and the specifiable parameters differ sharply between them.'],
        ['List the candidate parameters', 'Identity, composition, physical, microbiological, contaminant, stability', 'Six headings; a specification missing a heading is missing a class of failure.'],
        ['Assign a method to each', 'A published or standard method, cited with version', 'Where none exists, say so: that is a specification gap, not a gap in the exercise.'],
        ['Set a limit and declare its basis', 'Regulation, capability, stability, or assumption', 'The declaration is the work. A limit copied from a competitor certificate has no basis at all and must be marked as an assumption.'],
        ['Reconcile with the regulatory frame', 'Which parameters the jurisdiction requires, and which are additional', 'The regulatory school distinguishes a fertiliser, a biostimulant and a plant protection product, and the required parameters follow from which one this is.'],
        ['Write the proxy statement', 'Each proxy, what it stands for, and the evidence that it stands for it', 'Evidence or its absence; "industry practice" is an absence stated politely.'],
        ['Write the buyer note', 'One page, plain language, on what conformance means', 'The deliverable that tests whether the learner understood their own specification.']],
      mats: [['None', 'Published methods, regulatory texts, and a word processor', '—', 'Clause 7.11 category five. No product is made and no sample is analysed; the specification is the deliverable.']],
      assess: [['Every parameter has a method, a limit and a declared basis', 'Mechanically checkable; the base requirement.'],
        ['Method references include versions', 'A frequent omission with real consequences.'],
        ['Limit bases are honest, with assumptions marked as assumptions', 'The honesty criterion.'],
        ['Regulatory requirements distinguished from buyer requirements', 'The regulatory criterion.'],
        ['Buyer note states what conformance does not assure', 'The criterion that most clearly separates understanding from compilation.']],
      safety: ['No material. The output is a document.',
        'The specification may set microbiological and heavy-metal limits. Those limits are set from published regulatory requirements where they exist and are marked as assumptions where they do not; a specification that invents a contaminant limit is worse than one that omits it, because it will be relied on.',
        'The document carries the statement that it is an educational exercise and is not a specification for any commercial product.'],
      calc: ['apgma-shelf', 'apgma-ai-loading'],
      lessons: [['biostimulants', 'product-quality'], ['biostimulants', 'standardization'],
        ['biostimulants', 'regulatory-distinctions'], ['biostimulants', 'stability'],
        ['quality', 'acceptance-criteria'], ['quality', 'analytical-methods']],
      limits: ['One product category. A specification covering several categories is four specifications and the project says so.',
        'No analytical data of the learner own, so no limit can be set from capability; every capability-based limit is therefore a placeholder, marked as one.',
        'The specification is not a registration document and does not substitute for one, which the regulatory school distinguishes clearly.']
    });

  /* ------------------------------------------------------------------ P11 */
  P('APG-P11', 'microbial-product-documentation', 'Microbial Product Documentation', 'bi-bug',
    'Identity, viability and contamination: the three things a microbial product must prove', 'Industrial engineering documentation exercise',
    'biologicals', 'Advanced', '4 weeks',
    'The documentation package for a microbial product: strain identity and its evidence, viable count ' +
    'method and specification, contamination limits, shelf-life claim and its basis, and the labelling ' +
    'that follows. This is a documentation exercise because culturing an organism for a commercial ' +
    'product is a supervised laboratory activity and identifying a strain to the level a product claim ' +
    'requires needs sequencing the academy does not have. The exercise is nevertheless demanding: most ' +
    'microbial product documentation in the market identifies the organism to species where the claim ' +
    'depends on the strain, and the learner is asked to notice that and say what evidence would close it.',
    {
      aim: ['To what taxonomic level is this organism identified, to what level does the product claim require, and what closes the gap?',
        'What does the viable count method actually count, and what does it miss?',
        'What contamination limits apply, and how would a specified limit be demonstrated?',
        'On what basis is the shelf-life claim made, and does the stability data support it at the claimed storage temperature?'],
      deliver: [['Identity dossier', 'The organism, the identification method, the level achieved, and the evidence', 'With the gap between the level achieved and the level the claim needs, stated explicitly.'],
        ['Viability method and specification', 'The counting method, its limits, and the count specification with its basis', 'A plate count counts colony-forming units, which is not the same as cells and not the same as viable cells, and the document must say which it means.'],
        ['Contamination control document', 'Limits, methods, and what each limit protects against', 'Each limit tied to a hazard; a limit with no hazard behind it is a number in a table.'],
        ['Shelf-life justification', 'Storage conditions, stability data basis, and the claim derived from it', 'Derived, with the arithmetic shown, which is where most microbial shelf-life claims fail.'],
        ['Label and claim review', 'The label text, with each claim traced to the evidence that supports it', 'Claim traceability, which the capstone makes the core of a defensible report.']],
      method: [['Choose a real genus with real documentation available', 'A Bacillus, a Trichoderma, a Rhizobium or a Pseudomonas', 'Real, because the identification difficulties and the regulatory position differ by genus.'],
        ['Map the identification methods', 'Morphology, biochemical, MALDI, 16S, whole genome — and what level each reaches', 'Each method gets a level. Morphology reaches genus at best, and a strain claim needs much more.'],
        ['State the claim and its requirement', 'What the product claims, and the identification level that claim depends on', 'The comparison that produces the gap.'],
        ['Specify viability', 'Method, dilution scheme, incubation, counting rule, and the specification', 'Counting rule included: which plates are counted and which are rejected is part of the method and is usually unwritten.'],
        ['Set contamination limits', 'Against the hazards: human pathogens, competing organisms, and chemical residues', 'Three classes, each with a different reason for a limit.'],
        ['Derive the shelf life', 'From a stated die-off rate at a stated temperature to the specification limit', 'Shown as arithmetic, so a reviewer can check it, which the quality school requires.'],
        ['Trace the label claims', 'Each claim against the evidence; mark the unsupported ones', 'The deliverable that is hardest to write honestly and most worth writing.']],
      mats: [['None', 'Published strain documentation, regulatory texts, and standard microbiological methods', '—', 'Clause 7.11 category five. No organism is cultured, handled, stored or disposed of in this project.'],
        ['Reference methods', 'Published plate-count and contamination-testing methods', '—', 'Cited, not reproduced. This site does not hold the standards.']],
      assess: [['Identification level stated and compared with the claim requirement', 'The central criterion and the one that distinguishes this project.'],
        ['Viable count method states what it counts and what it misses', 'Colony-forming units, viable but non-culturable, and spores versus vegetative cells.'],
        ['Every contamination limit tied to a named hazard', 'No orphan limits.'],
        ['Shelf life derived with arithmetic shown', 'Checkable by a reviewer.'],
        ['Every label claim traced to evidence, unsupported ones marked', 'The honesty criterion.']],
      safety: ['No organism is handled. The project is documentation and the whole reason it is documentation is that culturing a product organism is supervised laboratory work.',
        'The document states the biosafety level of the organism it describes and the containment that level requires, because that statement belongs in the documentation even when the documentation is an exercise.',
        'No organism is acquired, propagated, stored or disposed of. A learner who wishes to do microbiological work does it in a laboratory under a qualified supervisor, which is P12 and not this project.'],
      calc: ['apgma-shelf', 'apgma-dilution'],
      lessons: [['biologicals', 'microbial-identity'], ['biologicals', 'viability-assessment'],
        ['biologicals', 'contamination-control'], ['biologicals', 'biosafety-documentation'],
        ['biologicals', 'bacillus-groups'], ['quality', 'shelf-life-concepts']],
      limits: ['No culture, no plating, no identification performed. The exercise documents methods it does not run.',
        'Strain-level identification is asserted to require sequencing and the project does not perform it; what it does is identify where a claim outruns its evidence.',
        'The shelf-life derivation rests on a die-off rate that the learner must source or assume, and an assumed rate produces an illustrative shelf life, marked as such.']
    });

  /* ------------------------------------------------------------------ P12 */
  P('APG-P12', 'biosafety-assessment', 'Biosafety Assessment Portfolio', 'bi-shield-check',
    'Assessing an organism for what it might do besides what it is wanted for', 'Supervised professional laboratory activity',
    'biologicals', 'Advanced', '5 weeks',
    'A biosafety assessment of a microbial agent, performed partly as documentation and partly as ' +
    'supervised laboratory work, because some of what a biosafety assessment needs can only be ' +
    'established at a bench. The learner, under a qualified supervisor in a laboratory with the ' +
    'appropriate containment, performs identity confirmation and purity checks on a biosafety-level-one ' +
    'organism, and documents the remainder of the assessment — pathogenicity to non-targets, persistence, ' +
    'antimicrobial resistance determinants, toxin potential — from published evidence. The project is ' +
    'written this way because the honest position is that a complete biosafety assessment is beyond any ' +
    'student exercise, and pretending otherwise would teach the wrong lesson about what assessment means.',
    {
      aim: ['Is the organism what it is claimed to be, and is the culture pure?',
        'What is published about its pathogenicity to humans, to other vertebrates and to non-target invertebrates?',
        'Does it carry transferable antimicrobial resistance determinants, and how would that be established?',
        'What in this assessment could be established here, and what could only be established by work this project cannot do?'],
      deliver: [['Supervision record', 'The supervisor, the facility, the containment level and the approval under which the work ran', 'First deliverable and a precondition: work without it did not happen and is not assessed.'],
        ['Identity and purity results', 'The confirmation performed, the result, and the level of identification it supports', 'With the level stated, which is the same discipline as P11 applied to the learner own result.'],
        ['Published-evidence review', 'Pathogenicity, persistence, resistance determinants and toxin potential, each with sources', 'Each with sources and each with a statement of how strong the evidence is.'],
        ['Risk assessment', 'Hazard, exposure route, likelihood and consequence, with the control for each', 'Standard structure; the content is the organism-specific part.'],
        ['Honest boundary statement', 'What could not be assessed here and what work would be needed', 'The deliverable the project exists to produce. An assessment that does not say what it did not cover is not an assessment.']],
      method: [['Obtain approval first', 'Supervisor, facility, containment and institutional approval, documented before any work', 'Before. This is not a formality and the project does not proceed without it.'],
        ['Confirm identity', 'The method the facility supports, to the level it supports', 'Morphology and biochemistry in most teaching laboratories; the level reached is stated rather than overstated.'],
        ['Check purity', 'Streak for isolation, examine for contaminants', 'A mixed culture invalidates everything downstream and is found at this step or not at all.'],
        ['Review the published evidence', 'Pathogenicity, persistence, resistance, toxins; by organism, from the literature', 'Systematically, with the search recorded, so that absence of evidence can be distinguished from absence of search.'],
        ['Assess the risk', 'Per hazard: route, likelihood, consequence, control, residual risk', 'The safety school structure, applied to a biological agent.'],
        ['State the boundary', 'What was assessed here, what was taken from the literature, what remains unassessed', 'Three categories, kept separate, which is the same measured-modelled-assumed discipline the capstone requires.']],
      mats: [['Laboratory and supervisor', 'A laboratory with at least containment level one and a qualified supervisor', 'Required', 'Not a material but the precondition. The project does not exist without it.'],
        ['Organism', 'A biosafety-level-one organism supplied by the facility, from a documented source', '1 culture', 'Supplied by the facility, documented, and at the lowest containment level — not collected from the environment, whose identity and hazard are both unknown.'],
        ['Media and consumables', 'As the facility standard methods specify', 'As needed', 'The facility methods, not methods from this site.'],
        ['Incubator and microscope', 'Facility equipment', '1 each', 'Facility equipment under facility procedures.'],
        ['Disinfectant and autoclave', 'Facility waste procedure', 'As needed', 'Every culture produced is inactivated by the facility procedure. There is no disposal route in this project other than the facility one.']],
      assess: [['Supervision and approval documented before any laboratory work', 'Pass or fail on its own.'],
        ['Identification level stated honestly, not overstated', 'The recurring criterion of this school.'],
        ['Literature search recorded so absence of evidence is distinguishable from absence of search', 'The methodological criterion.'],
        ['Risk assessment complete per hazard with controls and residual risk', 'The structural criterion.'],
        ['Boundary statement names what remains unassessed', 'The criterion that defines the project.']],
      safety: ['This is the one category in which a learner is in a laboratory with a live organism, and it runs under a qualified supervisor in an approved facility or it does not run.',
        'Biosafety level one only. An organism of unknown identity or of higher containment requirement is outside this project entirely.',
        'No environmental isolate. An organism collected from soil or water has unknown identity and unknown hazard, and culturing it enriches whatever grows fastest, which may not be what was wanted.',
        'All cultures are inactivated by the facility procedure before disposal. Nothing leaves the laboratory alive.',
        'The assessment produced is an educational exercise. A real biosafety assessment supporting a product registration is prepared by qualified people under a regulatory framework, and this document says so on its first page.'],
      calc: [],
      lessons: [['biologicals', 'biosafety-documentation'], ['biologicals', 'microbial-identity'],
        ['biologicals', 'contamination-control'], ['biologicals', 'microbial-ecology'],
        ['safety', 'hazard-and-risk'], ['safety', 'laboratory-emergency-procedures']],
      limits: ['Pathogenicity, persistence and toxin potential are taken from the literature and are not tested here; testing them is animal and ecological work that no student project performs.',
        'Identification is to the level the facility methods reach, which is normally genus or species and not strain.',
        'The assessment is not a regulatory submission and the project says so repeatedly, because a well-structured document is exactly the kind that gets reused as one.']
    });

  /* ------------------------------------------------------------------ P13 */
  P('APG-P13', 'production-facility-design', 'Conceptual Production Facility Design', 'bi-building-gear',
    'A plant laid out so that the material flow and the people flow do not cross', 'Industrial engineering documentation exercise',
    'manufacturing', 'Advanced', '6 weeks',
    'A conceptual design for a formulation plant: block layout, material flow, personnel flow, ' +
    'segregation, utilities, and the room classification that follows from the products made. The ' +
    'project is conceptual and documentary because designing a real plant is engineering practice under ' +
    'professional liability, and the academy says so. What the exercise does teach is the discipline ' +
    'that distinguishes a plant from a shed: raw materials enter at one end and product leaves at the ' +
    'other, waste never crosses product, people never cross a dusty transfer, and every one of those ' +
    'rules shows on a drawing or it is not a design.',
    {
      aim: ['Where does material enter, where does it leave, and does any path cross another?',
        'Which operations generate dust or vapour, and what separates them from the operations that must not receive it?',
        'What utilities does each area need, and what does the plant do when one fails?',
        'What changeover procedure does this layout imply between two products, and how long does it take?'],
      deliver: [['Block layout drawing', 'Areas, scaled, with material and personnel flows marked as separate arrows', 'Separate arrows, because a single flow arrow conceals exactly the crossing the project is about.'],
        ['Flow matrix', 'Every material movement, from where to where, by what means', 'A matrix rather than a narrative, so a crossing is visible as a cell and not buried in a sentence.'],
        ['Segregation and classification table', 'Each area with its classification, the hazard it segregates, and the barrier', 'Barrier named: a wall, an airlock, a pressure cascade or a time separation are different things with different costs.'],
        ['Utility schedule', 'Water, power, compressed air, steam and extraction by area, with the quality required', 'Quality, not just quantity: compressed air that contacts product is a different specification from air that drives a cylinder.'],
        ['Changeover procedure', 'The sequence between two named products, with the cleaning and verification steps', 'The procedure that tests whether the layout works; a layout that makes changeover impossible is a bad layout that looked fine.'],
        ['Design basis statement', 'Capacity, product mix, shift pattern and the assumptions behind them', 'Stated, because every area size in the drawing follows from them.']],
      method: [['Fix the design basis', 'Products, batch sizes, annual volume, shift pattern, written down first', 'First, and arithmetically consistent with the business school figures if the learner is carrying a case through.'],
        ['List the operations', 'Every unit operation from goods-in to despatch', 'Including the ones people forget: sampling, quarantine, rejected-material holding, and waste.'],
        ['Classify by hazard', 'Dust-generating, vapour-generating, wet, clean, and personnel-only', 'Five classes is enough to drive a layout, and the classification determines what may be adjacent to what.'],
        ['Draw the flows separately', 'Material, personnel and waste, as three overlays', 'Three overlays, so crossings are found rather than hidden.'],
        ['Resolve the crossings', 'For each crossing: separate in space, separate in time, or accept with a stated control', 'Three options and no fourth. Accepting with a control is legitimate and must be written down.'],
        ['Schedule the utilities', 'By area, with quality and failure consequence', 'And what the area does when the utility fails, which is where an interlock requirement comes from.'],
        ['Write the changeover', 'Two products, the full sequence, with cleaning verification', 'And the time it takes, because that number goes straight into the utilisation arithmetic of school 15.']],
      mats: [['None', 'Drawing tool, the lessons of school 07, and a design basis', '—', 'Clause 7.11 category five. The output is drawings and schedules.']],
      assess: [['Material, personnel and waste flows drawn separately', 'The structural requirement.'],
        ['Every crossing resolved by space, time or a stated accepted control', 'No unresolved crossings and no silent ones.'],
        ['Design basis stated and every area size traceable to it', 'An area with no basis is a guess with a border round it.'],
        ['Utilities specified by quality as well as quantity', 'The criterion most often missed.'],
        ['Changeover procedure complete, with a time', 'The test of whether the layout is operable.']],
      safety: ['No construction, no equipment, no material. A drawing.',
        'The design identifies dust and vapour hazards and specifies extraction and segregation for them. It does not specify a fire protection system, an explosion-relief design or a pressure-vessel specification, all of which are the work of qualified engineers to the applicable codes, and the drawing says so where they appear.',
        'The document carries the statement that it is a conceptual educational design, not a construction design, and must not be used to build anything.'],
      calc: ['apgma-batch', 'apgma-premix'],
      lessons: [['manufacturing', 'factory-layout'], ['manufacturing', 'material-flow'],
        ['manufacturing', 'process-segregation'], ['manufacturing', 'utility-systems'],
        ['manufacturing', 'manufacturing-concepts'], ['safety', 'ventilation-concepts']],
      limits: ['Conceptual only: no structural design, no equipment specification, no fire or explosion protection design, no pressure systems.',
        'Room classification here follows the product hazards and does not claim equivalence with any pharmaceutical classification scheme.',
        'The layout is not reviewed by a professional engineer and is not a design that could be built, which the design basis statement says in its first paragraph.']
    });

  /* ------------------------------------------------------------------ P14 */
  P('APG-P14', 'water-only-process-flow', 'Water-Only Process Flow Engineering', 'bi-diagram-2',
    'Running the process with water, and finding out what the drawing got wrong', 'Nonhazardous educational demonstration',
    'manufacturing', 'Advanced', '5 weeks',
    'The project clause 6 of the specification names, and one of the best in the academy: build the ' +
    'process flow of a formulation plant and run it with water only. Water has the wrong viscosity, the ' +
    'wrong density and none of the chemistry, and it will still find most of the errors in a process ' +
    'design — a transfer line that will not drain, a vessel that cannot be emptied, a pump that cavitates ' +
    'at the suction lift specified, a mass balance that does not close, a sampling point that cannot be ' +
    'reached. The learner builds a water rig at small scale, runs the sequence, and compares what the ' +
    'drawing predicted with what happened.',
    {
      aim: ['Does the mass balance close when the process is actually run, and where does the loss go?',
        'Which lines drain and which hold up material, and how much?',
        'Does every vessel empty, and does every sampling point give a sample representative of the vessel?',
        'How long does the sequence actually take, against the drawing estimate, and where did the extra time go?'],
      deliver: [['Process flow diagram', 'The design, with every stream numbered and quantified before any water flows', 'Before. The comparison is the project and it needs a prediction to compare against.'],
        ['Mass balance, predicted', 'Every stream in and out, closing to zero, with hold-up estimated', 'With hold-up estimated, because the usual reason a real balance does not close is hold-up nobody predicted.'],
        ['Rig build record', 'What was built, at what scale, with what deviations from the drawing', 'Deviations recorded as they happen; a deviation discovered at the end cannot be attributed.'],
        ['Run data', 'Measured masses in and out, times, and observations per step', 'Masses, not volumes, wherever possible: a balance closes on mass and a volume measurement adds a density assumption.'],
        ['Reconciliation', 'Predicted against measured, with every discrepancy explained or declared unexplained', 'Declared unexplained is permitted and is better than an explanation invented to close a gap.'],
        ['Design revision', 'The changes the run showed were needed, with the reason for each', 'The deliverable with commercial value: this is what a water run is for.']],
      method: [['Design and quantify first', 'Flow diagram, stream table, mass balance, predicted timings', 'A full prediction, written and dated, so the comparison is real.'],
        ['Build at a workable scale', 'Tens of litres, with transparent lines where possible', 'Transparent lines, so hold-up and air locks are visible rather than inferred.'],
        ['Weigh everything', 'Tare and gross for every vessel and transfer', 'Weighing is the measurement; everything else is an observation.'],
        ['Run the full sequence', 'In order, timed, with every step recorded', 'In order, including the steps that feel unnecessary, because the drawing includes them.'],
        ['Drain and measure hold-up', 'Line by line and vessel by vessel', 'Hold-up is measured by draining into a tared vessel, which is the only way to get a number rather than an impression.'],
        ['Sample and test representativeness', 'Take samples at the designed points and compare with the bulk', 'With a tracer, such as a measured salt addition, so representativeness is a number.'],
        ['Reconcile and revise', 'Predicted against measured; then revise the drawing', 'And state, for each revision, whether it was a design error, a build error or a measurement error.']],
      mats: [['Water', 'Tap water, with the hardness noted', '200 L', 'Hardness noted because a salt tracer measurement depends on the background conductivity.'],
        ['Tracer', 'Food-grade salt, for conductivity tracing', '2 kg', 'A conductivity tracer makes mixing and representativeness measurable with a cheap meter.'],
        ['Vessels', 'Food-grade containers, 20 to 50 L, with drain valves, graduated or tared', '4', 'Drain valves, because a vessel emptied by tipping tells you nothing about whether it drains.'],
        ['Pump', 'Small centrifugal or peristaltic pump with a measurable head', '1', 'Centrifugal shows cavitation at suction lift, which is one of the faults the project exists to find.'],
        ['Tubing and fittings', 'Transparent food-grade tubing, valves, and quick-connect fittings', 'As needed', 'Transparent is the specification; everything else is convenience.'],
        ['Balance', 'Platform balance, 100 kg capacity, 10 g resolution or better', '1', 'The mass balance closes on this instrument, so its resolution sets the resolution of the whole project.'],
        ['Conductivity meter', 'Calibrated, with a standard', '1', 'For the tracer work.'],
        ['Stopwatch and data sheet', 'Timings and observations, recorded as they happen', '1', 'As they happen; reconstructed timings are not data.']],
      assess: [['Prediction written and dated before the rig was run', 'The precondition of the whole comparison.'],
        ['Mass balance attempted on measured masses, with hold-up measured separately', 'Measured, not estimated after the fact.'],
        ['Representativeness tested with a tracer rather than asserted', 'The methodological criterion.'],
        ['Every discrepancy explained or honestly declared unexplained', 'The honesty criterion.'],
        ['Design revisions attributed to design, build or measurement error', 'The analytical criterion, and the one an employer would value most.']],
      safety: ['Water and food-grade salt. Nothing in this rig is hazardous as a material.',
        'The hazards are physical and real: water and electricity together, vessels heavy when full, a pump that can deadhead, and tubing that can come off a fitting under pressure. Electrical equipment is kept off the floor and on a protected supply, full vessels are moved on a trolley or not at all, and every pressurised joint is clamped.',
        'No active ingredient, no solvent, no surfactant. The rig models the process and not the product, which is the whole idea.',
        'The rig is not a plant and nothing made in it is a product; the water is disposed of to drain and the salt load is trivial.'],
      calc: ['apgma-batch', 'apgma-premix', 'apgma-dilution'],
      lessons: [['manufacturing', 'process-flow-diagrams'], ['manufacturing', 'mass-balance-concepts'],
        ['manufacturing', 'mixing-equipment'], ['manufacturing', 'material-flow'],
        ['manufacturing', 'process-documentation'], ['quality', 'sampling-plans']],
      limits: ['Water is not the product. Viscosity, density, foaming, wetting and every chemical interaction are absent, and the report states what the run therefore could not test.',
        'Scale effects are not modelled: mixing time, heat transfer and solids suspension all change with scale, and a result at 50 L does not transfer to 5000 L. The lessons give the scale-up rules and the project does not pretend to have validated them.',
        'No heating, no cooling, no pressure above a few metres of head, no milling.']
    });

  /* ------------------------------------------------------------------ P15 */
  P('APG-P15', 'laboratory-quality-system', 'Laboratory Quality System', 'bi-journal-check',
    'The documents that make a result defensible, written as a working set', 'Industrial engineering documentation exercise',
    'quality', 'Advanced', '5 weeks',
    'A working quality system for a small analytical laboratory: the quality manual, the standard ' +
    'operating procedures, the document control scheme, the calibration programme, the training records ' +
    'and the deviation and corrective-action process. The project is a documentation exercise and is ' +
    'assessed as a system rather than as a pile of documents, which is the distinction that matters: a ' +
    'laboratory with forty excellent procedures and no document control has no quality system, because ' +
    'nobody can prove which version of a procedure produced a given result.',
    {
      aim: ['Given a result from eighteen months ago, can the system prove which procedure version produced it, on which calibrated instrument, by which trained analyst?',
        'What happens when a procedure is changed, and who has to know?',
        'What does the system do when a result is out of specification, and what does it forbid?',
        'Which records must be retained, for how long, and why that long?'],
      deliver: [['Quality manual', 'Scope, organisation, responsibilities, and the system map', 'Short. A quality manual nobody reads is a quality manual that does not work, and length is the usual reason.'],
        ['Procedure set', 'At least eight procedures covering the laboratory core activities, in a common format', 'Common format, controlled, each with an owner and a review date.'],
        ['Document control scheme', 'Numbering, versioning, approval, distribution, withdrawal and archive', 'Withdrawal included, because an obsolete procedure still on a bench is the defect this scheme exists to prevent.'],
        ['Calibration and maintenance programme', 'Every instrument, its interval, its acceptance criterion and its out-of-calibration procedure', 'The out-of-calibration procedure is the part that is always missing and always needed.'],
        ['Training matrix', 'Each person against each procedure, with the evidence of competence and its date', 'Evidence, not attendance. Having read a procedure is not competence in it.'],
        ['Deviation and CAPA process', 'How a deviation is raised, investigated, closed, and how effectiveness is verified', 'Effectiveness verification is what separates corrective action from a note in a file.'],
        ['Traceability walkthrough', 'One result traced back through every record the system holds', 'The deliverable that tests the system, and the one that finds the gap.']],
      method: [['Define the laboratory first', 'Scope of testing, instruments, staff, and the decisions its results support', 'The scope determines everything; a system written without one is written for an imaginary laboratory.'],
        ['Write the manual last, in draft first', 'Draft the map early and finalise after the procedures exist', 'A manual written first describes a system that does not exist yet and is rewritten anyway.'],
        ['Build the document control scheme before the procedures', 'Numbering and versioning in place before documents are created', 'Retro-fitting document control to an existing set is the single most tedious task in quality work.'],
        ['Write the procedures', 'Eight or more, one format, one owner each, each with a review date', 'Format includes a revision history block, which is how a reader knows what changed.'],
        ['Programme the calibration', 'Interval and acceptance per instrument, with the basis for the interval', 'Basis for the interval: manufacturer, historical drift, or a stated assumption.'],
        ['Build the training matrix', 'People against procedures, with competence evidence', 'And the rule for what happens when a procedure is revised: does training lapse?'],
        ['Write the deviation process', 'Raising, investigation, root cause, action, verification, closure', 'And what it forbids, explicitly: retesting into specification without an investigation.'],
        ['Walk one result back', 'Pick a result and trace every record; document the gaps found', 'The gaps found are the most valuable part of the submission.']],
      mats: [['None', 'The lessons of school 08, a document template, and a defined laboratory scope', '—', 'Clause 7.11 category five. The output is a controlled document set.']],
      assess: [['Document control exists and governs every document in the set', 'The system criterion; a set without it fails regardless of the quality of its procedures.'],
        ['Every procedure has an owner, a version, a review date and a revision history', 'Checkable on any document.'],
        ['Calibration intervals have a stated basis', 'Not merely a frequency.'],
        ['Deviation process includes effectiveness verification and forbids testing into specification', 'The two criteria that define whether it is a real process.'],
        ['Traceability walkthrough performed and its gaps documented', 'The criterion that tests the system against itself.']],
      safety: ['No material. The output is documents.',
        'The system includes the laboratory safety procedures by reference and does not reproduce them; a quality system that owns safety procedures tends to produce safety procedures written by quality people.',
        'The set carries a statement that it is an educational exercise and is not an accredited quality system; accreditation to ISO/IEC 17025 is an assessment by a competent authority, which the regulatory school covers and which no document set confers on itself.'],
      calc: ['apgma-titration', 'apgma-batch'],
      lessons: [['quality', 'quality-systems'], ['quality', 'sop-development'],
        ['quality', 'documentation-control'], ['quality', 'instrument-calibration'],
        ['quality', 'deviations-and-capa'], ['regulatory', 'iso-iec-17025']],
      limits: ['No accreditation, no external assessment, no real laboratory. A document set for a defined but hypothetical laboratory.',
        'Eight procedures is a teaching minimum; a real laboratory of the scope described would have several times that number, and the project says so.',
        'The system is not validated by use, which is the only thing that validates a quality system. A walkthrough finds structural gaps and not the gaps that appear when busy people use it on a Friday.']
    });

  /* ------------------------------------------------------------------ P16 */
  P('APG-P16', 'certificate-of-analysis', 'Certificate of Analysis Preparation', 'bi-file-earmark-check',
    'A one-page document that has to be exactly right', 'Pre-prepared specimen analysis',
    'quality', 'Intermediate', '3 weeks',
    'The learner analyses pre-prepared specimens against a given specification and issues the ' +
    'certificate of analysis. It sounds small and it is not: a certificate is the document on which a ' +
    'buyer releases a payment and a formulator releases a batch, and most of the ways it goes wrong are ' +
    'not analytical. A result reported to more figures than the method supports. A limit quoted from an ' +
    'obsolete specification version. A conforming verdict on a result that is within the limit but ' +
    'outside it once the measurement uncertainty is considered. A signature from somebody not authorised ' +
    'to give it. The project assesses all four.',
    {
      aim: ['Does each result conform, and does it still conform once measurement uncertainty is taken into account?',
        'Which specification version applies, and how do you know it is current?',
        'To how many figures may each result be reported, and on what basis?',
        'Who may sign this certificate, and what are they attesting to?'],
      deliver: [['Raw data package', 'Every measurement, every calibration, every calculation, in order', 'The certificate is a summary of this; a certificate with no data package behind it is an assertion.'],
        ['Uncertainty statement', 'The measurement uncertainty of each reported result, with its basis', 'Basis stated: from method validation, from replicate data, or from a published figure.'],
        ['Conformance assessment', 'Result against limit, with the uncertainty considered and the decision rule stated', 'Decision rule stated, because "within the limit" means different things with and without a guard band.'],
        ['The certificate', 'One page, with product, batch, specification version, results, limits, verdict, date and signatory', 'One page. A certificate that runs to three is a report wearing a certificate label.'],
        ['Authorisation note', 'Who may sign, under what delegation, and what the signature attests', 'The part learners most often treat as a formality and that an auditor treats as the first question.']],
      method: [['Receive specimens with their documentation', 'Specimens prepared by a qualified person, with identity and the specification to test against', 'The clause 7.11 division again: preparation by somebody qualified, analysis by the learner.'],
        ['Confirm the specification version', 'Current version obtained and its currency confirmed', 'Confirmed, not assumed. Testing against last version limits is a real and common failure.'],
        ['Calibrate and verify', 'Every instrument, with a check standard before and after the run', 'Before and after, so a drift during the run is detectable rather than invisible.'],
        ['Analyse in replicate', 'At least duplicate, with the acceptance criterion for replicate agreement stated beforehand', 'Beforehand, because a criterion set afterwards is set to accept the data obtained.'],
        ['Compute with uncertainty', 'Result and uncertainty, with the significant figures the uncertainty permits', 'The arithmetic that determines what may be written on the certificate.'],
        ['Apply the decision rule', 'Conformance with the uncertainty considered, by the stated rule', 'And record a borderline result as borderline rather than resolving it silently in either direction.'],
        ['Issue and file', 'Certificate issued, data package filed, traceable from one to the other', 'Traceable both ways: from certificate to data and from data to certificate.']],
      mats: [['Specimens', 'Pre-prepared specimens of known preparation, supplied with a specification to test against', '4', 'Pre-prepared. At least one should be deliberately borderline, which is how the decision rule gets exercised.'],
        ['Specification', 'A written specification with versions, supplied, including a superseded version', 'Required', 'A superseded version supplied deliberately, to see whether the learner checks.'],
        ['Instruments', 'pH meter, balance, and one method-specific instrument as the specification requires', '1 each', 'With their calibration records, which are part of the data package.'],
        ['Check standards', 'Certified or traceable standards for each instrument', 'As needed', 'The before-and-after verification depends on them.'],
        ['Glassware', 'Class A volumetric, as the methods require', 'As needed', 'Class A because the uncertainty budget depends on it and the project computes the budget.']],
      assess: [['Specification version confirmed current before testing', 'Checked directly; the trap is deliberate.'],
        ['Measurement uncertainty stated with its basis for every result', 'Not omitted and not asserted without a basis.'],
        ['Decision rule stated and applied, including to the borderline specimen', 'The central criterion.'],
        ['Significant figures on the certificate justified by the uncertainty', 'Mechanically checkable.'],
        ['Authorisation addressed: who may sign and what the signature attests', 'The governance criterion.']],
      safety: ['Specimens are prepared by a qualified person and are non-hazardous as supplied, or the project does not run with them.',
        'The learner does not prepare specimens, does not handle technical material and does not weigh out an active ingredient.',
        'Standard laboratory practice applies: eye protection, no mouth pipetting, and the facility rules for glassware and waste.',
        'The certificate issued is an educational document. A real certificate of analysis is issued by an authorised person in a laboratory operating under a quality system, and this one carries a statement that it is not one.'],
      calc: ['apgma-titration', 'apgma-ai-loading', 'apgma-dilution'],
      lessons: [['quality', 'certificate-of-analysis'], ['quality', 'measurement-uncertainty'],
        ['quality', 'acceptance-criteria'], ['quality', 'instrument-calibration'],
        ['quality', 'reference-standards'], ['quality', 'documentation-control']],
      limits: ['Four specimens, a limited parameter set, and no chromatography; a real release certificate for a formulated product normally rests on an active-ingredient assay this project does not perform.',
        'The uncertainty figures come from replicate data and published method performance, not from a full validation, and the report says which.',
        'No release decision is made on any real material, because nothing here is real material.']
    });

  /* ------------------------------------------------------------------ P17 */
  P('APG-P17', 'packaging-compatibility-study', 'Packaging Compatibility Study', 'bi-box-seam',
    'Finding out whether the container and the contents can live together', 'Nonhazardous educational demonstration',
    'packaging', 'Intermediate', '8 weeks',
    'A compatibility study run with surrogate contents — a food-grade solvent blend, a surfactant ' +
    'solution, a salt solution and water — against candidate container materials, measuring mass loss, ' +
    'dimensional change, closure torque retention and visual condition over eight weeks at two ' +
    'temperatures. The project is long because compatibility failures are slow: a container that looks ' +
    'fine after a week will have lost four per cent of its contents after a year, and the only way to ' +
    'see that in a student project is to accelerate it and extrapolate honestly, saying clearly that an ' +
    'extrapolation is what it is.',
    {
      aim: ['Which surrogate and material combinations lose mass, and at what rate at each temperature?',
        'Does closure torque fall over time, and does it fall differently with different contents?',
        'What does the measured permeation rate imply for a two-year shelf life, and how confident can that implication be?',
        'Which failure appeared first, and would a one-week study have found it?'],
      deliver: [['Test matrix', 'Four surrogates, at least three container materials, two temperatures, in replicate', 'The full factorial; a partial matrix cannot distinguish a material effect from a content effect.'],
        ['Mass-loss record', 'Gravimetric, at fixed intervals, with the balance resolution stated', 'Gravimetric is the measurement. Everything else in this project is an observation.'],
        ['Torque record', 'Closure removal torque at each interval, with the applied torque recorded at the start', 'The applied torque recorded at the start, because torque retention is a ratio and without the start value there is no ratio.'],
        ['Permeation rates', 'Mass loss per unit area per day, by combination and temperature', 'Normalised by area, so containers of different size are comparable.'],
        ['Extrapolation with its caveats', 'Projected two-year loss, with the assumptions and the Arrhenius caveat stated', 'The caveat is the deliverable: extrapolating eight weeks to two years assumes a constant rate, and whether that holds is unknown here.'],
        ['Early-failure note', 'Which failures appeared in the first week and which only later', 'The answer to whether a short study would have been adequate, which is a real commercial question.']],
      method: [['Choose surrogates to span the relevant properties', 'Aqueous, saline, surfactant-bearing and a food-grade solvent', 'Spanning polarity and surface tension, which are the two properties that drive permeation and stress cracking.'],
        ['Record the containers fully', 'Material, wall thickness, surface area, closure type and liner', 'Wall thickness and area, because permeation scales with both and a result without them cannot be normalised.'],
        ['Apply and record closure torque', 'To a specified value, with a torque driver', 'Specified and measured. Hand-tight is not a specification and is not reproducible.'],
        ['Weigh at fixed intervals', 'Same balance, same conditions, same operator, to a stated schedule', 'A schedule kept, including the inconvenient points, since the early points carry most of the rate information.'],
        ['Measure removal torque', 'At each interval, on dedicated samples not reused for later points', 'Dedicated, because removing a closure changes the sample and a reused sample is a different experiment from then on.'],
        ['Hold two temperatures', 'Ambient and an elevated temperature, both recorded continuously if possible', 'Recorded, because an unrecorded elevated temperature makes the whole acceleration uninterpretable.'],
        ['Normalise and extrapolate', 'Per unit area per day, then projected, with assumptions stated', 'And state the Arrhenius assumption explicitly rather than applying it silently.']],
      mats: [['Surrogate contents', 'Distilled water, a salt solution, a food-grade surfactant solution, and a food-grade solvent such as ethanol or propylene glycol', '2 L each', 'Food-grade throughout. The solvent is the one that will find stress cracking, which is the most instructive failure in the set.'],
        ['Containers', 'HDPE, PET and a coextruded or fluorinated bottle, identical size, with their specifications', '36', 'Three materials, four surrogates, two temperatures, in replicate, plus spares for the torque samples.'],
        ['Closures', 'Matching closures with their liner type recorded', '36', 'The liner is often where the permeation actually happens and is usually unrecorded.'],
        ['Torque driver', 'Adjustable torque screwdriver or a closure torque tester', '1', 'Without one, the torque data is not data.'],
        ['Balance', 'Four-decimal-place or three-decimal-place, depending on container mass', '1', 'Resolution matters: a 50 g bottle losing 0.5 per cent a month needs a three-place balance at least.'],
        ['Oven or incubator', 'Capable of a stable elevated temperature, with a logger', '1', 'With a logger. An oven that cycles widely is a different experiment every day.'],
        ['Calipers', 'For wall thickness and dimensional change', '1', 'Panelling and swelling are dimensional changes and should be measured, not described.']],
      assess: [['Full factorial run, with replicates', 'The design criterion.'],
        ['Container area and wall thickness recorded, and results normalised by area', 'Without them the numbers are not comparable.'],
        ['Closure torque applied to a specification and retention computed as a ratio', 'The criterion most often failed.'],
        ['Elevated temperature recorded continuously or at least logged', 'Required for the extrapolation to mean anything.'],
        ['Extrapolation states its assumptions, including the constant-rate assumption', 'The honesty criterion.']],
      safety: ['All contents are food-grade. Ethanol is flammable and is kept away from the oven; propylene glycol is the safer choice where an oven is involved and is the default.',
        'No pesticide formulation is used as a surrogate. A real compatibility study uses the real product, which is why a real study is run by the manufacturer and not in a classroom.',
        'The elevated-temperature cabinet contains sealed containers under internal pressure: they are cooled before opening, and a bottle that has distorted is opened behind a screen or not at all.',
        'Containers are not reused for food afterwards.'],
      calc: ['apgma-shelf', 'apgma-dilution'],
      lessons: [['packaging', 'material-compatibility'], ['packaging', 'permeability'],
        ['packaging', 'container-integrity'], ['packaging', 'container-properties'],
        ['packaging', 'shelf-life-validation'], ['quality', 'packaging-stability']],
      limits: ['Surrogates are not products. A surrogate matched on polarity and surface tension still lacks the active, the co-solvent and the adjuvants, and the report states what it therefore cannot predict.',
        'Eight weeks extrapolated to two years is an extrapolation of a factor of thirteen, and the report says so in the same sentence as the projection.',
        'No migration testing: what comes out of the container into the contents is not measured here, and that is a separate study requiring chromatography.']
    });

  /* ------------------------------------------------------------------ P18 */
  P('APG-P18', 'educational-label-design', 'Educational Product Label Design', 'bi-tag',
    'Every element a label must carry, and why each one is there', 'Industrial engineering documentation exercise',
    'packaging', 'Intermediate', '3 weeks',
    'A complete label for a fictitious product, with every mandatory element present, every GHS element ' +
    'derived from a stated classification rather than chosen, and every statement traceable to the ' +
    'requirement that demands it. The label is explicitly educational and is marked as such on its face, ' +
    'because a well-made label for a plausible product is the single most misusable artefact in this ' +
    'academy. The learner will find that the hard part is not the design: it is that the classification ' +
    'determines the pictograms, the signal word, the hazard statements and the precautionary statements, ' +
    'and that deriving them from a composition is arithmetic they have to do.',
    {
      aim: ['Which elements are mandatory in the chosen jurisdiction, and what is the authority for each?',
        'What classification does the stated composition produce, and which GHS elements follow from it?',
        'Which statements are mandatory, which are conditional, and what triggers the conditions?',
        'What is on this label because the law requires it, and what is on it because marketing wanted it?'],
      deliver: [['Element checklist', 'Every mandatory element against the requirement that mandates it', 'Requirement-by-element, so a missing element is visible as an unticked row.'],
        ['Classification working', 'The composition, the additivity arithmetic, and the resulting categories', 'The arithmetic shown, by calculator, with the inputs stated — this is the part that is a calculation and not a choice.'],
        ['GHS element derivation', 'Pictograms, signal word, hazard statements and precautionary statements, each derived from a category', 'Derived. A pictogram chosen because it looks right is the error this deliverable exists to prevent.'],
        ['Label artwork', 'The label, to scale, with the mandatory elements in the positions and sizes required', 'To scale, because minimum text heights and panel proportions are requirements and not suggestions.'],
        ['Mandatory-versus-marketing audit', 'Every statement on the label classified as required, conditional or voluntary', 'Three categories, which forces the learner to notice how much of a real label is voluntary.'],
        ['Educational marking', 'The statement on the face of the label that it is an educational exercise', 'On the face, not in a footnote, and it is a pass condition.']],
      method: [['Choose a jurisdiction and get its requirements', 'One jurisdiction, its labelling regulation, cited', 'One. Labelling requirements differ enough that a label for two jurisdictions is two labels.'],
        ['State a composition', 'A fictitious composition with stated toxicity values for each component', 'Fictitious and stated: the arithmetic needs numbers and the numbers must be declared as illustrative.'],
        ['Classify by the rules', 'Additivity for acute toxicity, summation for aquatic, by calculator', 'By the rules, which is the point: classification is derived from composition, not assigned by judgement.'],
        ['Derive the GHS elements', 'From the categories, via the published allocation tables', 'Via the tables, cited, so a reviewer can check the derivation.'],
        ['Lay out to the requirements', 'Panel sizes, text heights, pictogram sizes, order of elements', 'The regulation specifies most of this and a learner who has never read that part always underestimates it.'],
        ['Audit the content', 'Required, conditional or voluntary for every statement', 'And justify each conditional one by naming its trigger.'],
        ['Mark it educational', 'Clearly, on the face, in a way that cannot be cropped out of a photograph', 'Cannot be cropped out: a watermark across the artwork, not a line at the bottom.']],
      mats: [['None', 'The labelling regulation of the chosen jurisdiction, the GHS allocation tables, and a drawing tool', '—', 'Clause 7.11 category five. No product exists and no label is printed for any container.']],
      assess: [['Every mandatory element present and traced to its requirement', 'Mechanically checkable.'],
        ['Classification derived by arithmetic from a stated composition', 'The central criterion; an assigned classification fails it.'],
        ['GHS elements derived from the categories via cited tables', 'No chosen pictograms.'],
        ['Layout meets the specified sizes and order', 'Measured on the artwork.'],
        ['Educational marking on the face of the label, not croppable', 'A pass condition on its own.']],
      safety: ['No material and no product. The composition is fictitious and the toxicity values are illustrative, and both are marked as such wherever they appear.',
        'The label is marked as an educational exercise on its face. A label is a legal document and a realistic-looking label for a plausible product is the artefact in this academy most capable of being misused, which is why the marking is a pass condition rather than a courtesy.',
        'The label states no application rate, no dilution instruction and no use pattern for any real product, because those come from an approved registration and not from a design exercise.'],
      calc: ['apgma-ghs', 'apgma-ai-loading'],
      lessons: [['packaging', 'label-structure'], ['packaging', 'hazard-communication'],
        ['packaging', 'regulatory-statements'], ['packaging', 'product-identity'],
        ['safety', 'ghs-classification'], ['regulatory', 'labels-and-sds']],
      limits: ['One jurisdiction. Nothing on this label is valid in another, and the label says which one it was drawn for.',
        'Illustrative toxicity values, so an illustrative classification; the arithmetic is real and its inputs are not.',
        'No approval, no registration number, no real product. The label is a teaching artefact and is marked as one.']
    });

  /* ------------------------------------------------------------------ P19 */
  P('APG-P19', 'industrial-risk-assessment', 'Industrial Risk Assessment', 'bi-exclamation-triangle',
    'Hazards found systematically, not remembered', 'Industrial engineering documentation exercise',
    'safety', 'Advanced', '5 weeks',
    'A full risk assessment of a formulation process: hazard identification by a systematic method, ' +
    'consequence and likelihood assessment, existing controls, residual risk, and the additional ' +
    'controls required with the hierarchy of control applied in order. The reason this is advanced is ' +
    'that hazard identification done by recollection finds the hazards people already know about, which ' +
    'are the ones already controlled. A systematic method — a guideword study, a what-if, a checklist ' +
    'against a deviation set — finds the others, and the project is assessed on whether a method was ' +
    'actually used.',
    {
      aim: ['What hazards does a systematic study of this process find that a walk round would not?',
        'For each hazard, what is the consequence, what is the likelihood, and on what basis?',
        'Are the existing controls at the right level of the hierarchy, or are they personal protective equipment standing in for engineering?',
        'What is the residual risk after the recommended controls, and is it acceptable against a stated criterion?'],
      deliver: [['Process description and node breakdown', 'The process divided into study nodes with the design intent of each', 'Design intent per node, because a deviation is a departure from intent and without the intent there is nothing to deviate from.'],
        ['Hazard study worksheets', 'Guideword or what-if applied node by node, with every deviation recorded', 'Including the deviations with no consequence, which is how a reviewer knows the study was systematic rather than selective.'],
        ['Risk assessment table', 'Hazard, cause, consequence, likelihood, existing control, residual risk', 'With the likelihood basis stated per row: data, judgement, or a stated assumption.'],
        ['Hierarchy-of-control review', 'Every control classified by level, with the higher-level alternative considered', 'Considered and rejected with a reason, or adopted. A protective-equipment control with no engineering alternative examined fails this deliverable.'],
        ['Residual risk statement', 'Against a stated acceptability criterion, with the criterion justified', 'A criterion stated in advance, because a criterion chosen afterwards is chosen to accept what was found.'],
        ['Action register', 'Recommended actions, owners, and the risk each closes', 'Each action tied to a row of the table, so the study cannot generate actions that address nothing.']],
      method: [['Describe the process and divide it', 'Nodes with design intent, flows, materials and conditions', 'Materials and conditions, because the hazard is usually in the material and the deviation is usually in the condition.'],
        ['Choose and apply a systematic method', 'Guideword study, what-if, or a structured checklist, applied node by node', 'Applied and recorded; the worksheets are the evidence that a method was used rather than named.'],
        ['Assess consequence and likelihood', 'With the basis stated per hazard', 'Basis stated. Most likelihood figures in most risk assessments are judgements presented as data.'],
        ['Record existing controls', 'What is already in place, and at which level of the hierarchy', 'At which level, because that is what the next step examines.'],
        ['Apply the hierarchy', 'Elimination, substitution, engineering, administrative, protective equipment, in order', 'In order, and documented at each level even where the answer is that it is not practicable.'],
        ['State and test the residual risk', 'Against the stated criterion', 'And where it is not acceptable, say so rather than adjusting the likelihood until it is.'],
        ['Build the action register', 'Each action, owner, due date, and the row it closes', 'Traceable both ways.']],
      mats: [['None', 'A defined process, the hazard data for its materials, and the lessons of school 10', '—', 'Clause 7.11 category five. The process assessed is a documented process, not an operating one.'],
        ['Material hazard data', 'Published safety data for the materials in the process', '—', 'Published data, cited. Where a material has no published data that is itself a finding and goes in the register.']],
      assess: [['A systematic method applied and evidenced by worksheets', 'The criterion that defines the project; a list of remembered hazards fails it.'],
        ['Deviations with no consequence recorded as well as those with', 'Evidence of systematic coverage.'],
        ['Likelihood basis stated per hazard', 'Data, judgement or assumption, declared.'],
        ['Hierarchy applied in order with higher levels documented even when rejected', 'The control criterion.'],
        ['Acceptability criterion stated before the assessment, not after', 'Dated, and checked.']],
      safety: ['No material and no process is operated. The assessment is of a documented process.',
        'The project assesses a process that handles hazardous materials on paper. It does not handle them, does not acquire them and does not store them.',
        'The assessment is an educational exercise. A real process hazard study is conducted by a team including people with operating experience and a trained facilitator, and a single-person paper study is not equivalent, which the document says on its first page.'],
      calc: ['apgma-ghs', 'apgma-batch'],
      lessons: [['safety', 'process-hazard-identification'], ['safety', 'hazard-and-risk'],
        ['safety', 'equipment-safety'], ['safety', 'fire-and-explosion-prevention'],
        ['safety', 'personal-protective-equipment'], ['safety', 'emergency-planning']],
      limits: ['A single-person paper study, which is not a team study and finds less; the report states the difference rather than implying equivalence.',
        'No quantitative consequence modelling: dispersion, radiation and overpressure calculations are specialist work and the project does not attempt them.',
        'No fire or explosion protection design, no relief sizing, and no safety instrumented function specification, all of which are qualified engineering work to the applicable codes.']
    });

  /* ------------------------------------------------------------------ P20 */
  P('APG-P20', 'environmental-management-plan', 'Environmental Management Plan', 'bi-globe2',
    'Every stream that leaves the site, named and accounted for', 'Industrial engineering documentation exercise',
    'safety', 'Advanced', '5 weeks',
    'An environmental management plan for a formulation site: every waste and emission stream ' +
    'identified and classified, the treatment or disposal route for each, the monitoring that ' +
    'demonstrates compliance, the spill and incident response, and the improvement programme. The ' +
    'organising discipline is a mass balance on the site as a whole: everything that comes in leaves as ' +
    'product, as waste, as emission or as accumulation, and a plan with an unexplained gap in that ' +
    'balance has a stream nobody has identified.',
    {
      aim: ['What enters the site, what leaves as product, and what leaves by every other route?',
        'How is each waste stream classified, and what does that classification require of its disposal?',
        'What monitoring demonstrates compliance for each stream, at what frequency, and against what limit?',
        'What happens on the worst credible spill, and who has to be told?'],
      deliver: [['Site mass balance', 'Inputs against product, waste, emissions and accumulation, closing', 'Closing, or with the gap identified as an unknown stream; a plan whose balance does not close has found a problem rather than made an error.'],
        ['Stream register', 'Every stream, its composition, its classification and its route', 'Composition included, because the classification follows from it and a classified stream with no composition is a classification nobody can check.'],
        ['Treatment and disposal plan', 'The route for each stream, with the authorisation each route requires', 'Authorisation named: most disposal routes require a permitted receiver and the plan must say which.'],
        ['Monitoring programme', 'Parameter, method, frequency, limit and the basis of the limit, per stream', 'Basis of the limit: a consent condition, a regulation, or a stated internal standard.'],
        ['Spill and emergency response', 'Worst credible spill per material, the response, the containment and the notifications', 'Notifications with timescales, because a late notification is an offence in most jurisdictions regardless of the response.'],
        ['Improvement programme', 'Prioritised actions with the reduction each achieves', 'Prioritised by effect, which requires the mass balance to know what the effects are.']],
      method: [['Build the site mass balance first', 'Every input, every output, by stream', 'First, because every later deliverable is a row of it and a plan built the other way round misses streams.'],
        ['Identify and compose each stream', 'What is in it, in what concentration, at what rate', 'Rate as well as composition, since a dilute stream at high volume often matters more than a concentrated one at low volume.'],
        ['Classify by the applicable rules', 'Hazardous, non-hazardous, special, by the jurisdiction classification scheme', 'By the scheme, cited, and where a classification is uncertain the plan says so and names the test that would settle it.'],
        ['Assign a route and name the authorisation', 'Treatment, licensed disposal, discharge to consent, or recovery', 'With the authorisation for each, which is what makes the route lawful rather than merely available.'],
        ['Design the monitoring', 'Parameter, method, frequency, limit and basis, per stream', 'Frequency justified: a quarterly sample of a stream that varies daily demonstrates very little.'],
        ['Plan for the spill', 'Worst credible case per material; containment, response, notification', 'Worst credible, not worst conceivable: the whole tank, not the whole site.'],
        ['Prioritise improvements', 'By mass, by hazard and by cost', 'Three rankings, which rarely agree, and the plan must say which one it followed.']],
      mats: [['None', 'A defined site, its material inputs, and the applicable environmental regulations', '—', 'Clause 7.11 category five. The output is a plan.'],
        ['Regulatory texts', 'Waste classification, discharge consent and emissions requirements for the chosen jurisdiction', '—', 'Cited, not reproduced.']],
      assess: [['Site mass balance built and closing, or its gap identified', 'The structural criterion.'],
        ['Every stream classified by the applicable scheme, with its composition', 'No classification without a composition.'],
        ['Disposal routes named with their required authorisations', 'The lawfulness criterion.'],
        ['Monitoring frequency justified against stream variability', 'The criterion most often failed.'],
        ['Worst credible spill assessed per material, with notification timescales', 'The response criterion.']],
      safety: ['No material. The plan concerns a documented site.',
        'The plan addresses hazardous waste streams on paper. No waste is generated, handled, treated or disposed of in this project.',
        'An environmental management plan for a real site is prepared under the site environmental permit and in consultation with the regulator; this document is an educational exercise and says so, because a complete-looking plan is exactly what gets adopted.'],
      calc: ['apgma-pond', 'apgma-batch', 'apgma-residue'],
      lessons: [['safety', 'waste-classification'], ['safety', 'wastewater-concepts'],
        ['safety', 'environmental-monitoring'], ['safety', 'pollution-prevention'],
        ['safety', 'emergency-planning'], ['aquaculture', 'aquatic-impacts']],
      limits: ['No permit application, no regulator consultation, no site. A plan for a described site.',
        'No dispersion modelling for air emissions and no receiving-water modelling beyond the simple dilution the pond calculator performs, both of which are specialist work.',
        'The classification of a waste stream in the plan is a classification exercise; a real classification may require analysis of the actual waste, which the plan names as the step it has not taken.']
    });

  /* ------------------------------------------------------------------ P21 */
  P('APG-P21', 'regulatory-comparison', 'International Regulatory Comparison', 'bi-globe-americas',
    'The same product, four jurisdictions, four different answers', 'Industrial engineering documentation exercise',
    'regulatory', 'Advanced', '4 weeks',
    'A structured comparison of the registration requirements for one product type across at least four ' +
    'jurisdictions: the data package, the review process, the timelines, the fees, the classification ' +
    'consequences and the label differences. The value of the exercise is in the differences rather than ' +
    'the similarities, and the most useful finding is usually that a dossier assembled for one ' +
    'jurisdiction is not a dossier for another, which is a fact that companies discover expensively and ' +
    'learners can discover on paper.',
    {
      aim: ['What data does each jurisdiction require, and which requirements are unique to one of them?',
        'What are the realistic timelines and what drives the differences between them?',
        'Where does the same composition classify differently, and what does that change?',
        'What would a dossier strategy covering all four look like, and what would it cost to retrofit instead?'],
      deliver: [['Requirements matrix', 'Data requirement by jurisdiction, with the authority for each cell', 'A matrix, so a unique requirement shows as a row with one tick and a universal one as a full row.'],
        ['Process and timeline comparison', 'The review stages, their statutory and realistic durations, with sources', 'Statutory and realistic separately, because they differ substantially and only one of them is published.'],
        ['Classification comparison', 'The same composition classified under each jurisdiction rules', 'Which requires the classification arithmetic to be run four times with four sets of criteria.'],
        ['Label difference analysis', 'What differs on the label between jurisdictions, and why', 'Why, traced to the requirement; a label difference with no rule behind it is a transcription error.'],
        ['Strategy note', 'A dossier strategy for all four, against the cost of retrofitting after the first', 'The commercial deliverable, and the one the business school arithmetic supports.'],
        ['Currency statement', 'The date at which each requirement was checked, and the risk that it has changed', 'Regulatory requirements change; a comparison without a date is a comparison of unknown age.']],
      method: [['Choose one product type and four jurisdictions', 'Deliberately spanning different regulatory traditions', 'Spanning, because four similar jurisdictions produce a matrix of ticks and no learning.'],
        ['Collect the requirements from primary sources', 'The regulations and the authority guidance, cited with version and date', 'Primary sources. A secondary summary of a regulatory requirement is a starting point and not a citation.'],
        ['Build the matrix', 'Requirement by jurisdiction, with authority per cell', 'Per cell, which is laborious and is what makes the matrix usable afterwards.'],
        ['Run the classification four times', 'Same composition, four criteria sets', 'And record where the criteria themselves differ rather than only where the outcomes do.'],
        ['Compare the labels', 'Element by element, with the requirement behind each difference', 'Element by element; a side-by-side image comparison finds differences and not reasons.'],
        ['Cost the strategies', 'All-four-at-once against sequential-with-retrofit', 'With the study costs, the fee schedule and the time value, which the business school supplies.'],
        ['Date everything', 'Each requirement with the date it was checked', 'And a statement of the review interval the comparison would need to stay current.']],
      mats: [['None', 'Primary regulatory texts and authority guidance for four jurisdictions', '—', 'Clause 7.11 category five. The output is a comparison document.']],
      assess: [['Every matrix cell has a primary-source authority', 'Auditable on any ten cells.'],
        ['Statutory and realistic timelines distinguished', 'The criterion that shows whether the learner read beyond the statute.'],
        ['Classification run under each jurisdiction criteria, not assumed transferable', 'The central technical criterion.'],
        ['Every label difference traced to a requirement', 'No unexplained differences.'],
        ['Every requirement dated, with the currency risk stated', 'The honesty criterion for a document that ages.']],
      safety: ['No material. The output is a document.',
        'The comparison describes registration requirements. It does not constitute regulatory advice, and it carries that statement, because a well-made comparison looks exactly like advice.',
        'Requirements change and some of them change at short notice. The document states the date of each check and the interval at which it would need revisiting, which is the honest form of a statement that will go out of date.'],
      calc: ['apgma-ghs', 'apgma-residue'],
      lessons: [['regulatory', 'country-specific-requirements'], ['regulatory', 'registration-principles'],
        ['regulatory', 'data-requirements'], ['regulatory', 'national-authorities'],
        ['regulatory', 'regulatory-change-management'], ['regulatory', 'import-and-export']],
      limits: ['Four jurisdictions out of many, and the choice is stated along with what the choice omits.',
        'Realistic timelines come from published reviews and from authority performance reports where available, and are marked as estimates where they do not.',
        'Not regulatory advice. A registration strategy for a real product is prepared by qualified regulatory professionals, which the document says plainly.']
    });

  /* ------------------------------------------------------------------ P22 */
  P('APG-P22', 'mock-registration-dossier', 'Mock Registration Dossier', 'bi-folder2-open',
    'The full dossier structure, with the gaps shown rather than filled', 'Industrial engineering documentation exercise',
    'regulatory', 'Advanced', '6 weeks',
    'A mock registration dossier for a fictitious product, built to the structure the chosen ' +
    'jurisdiction requires, with every section present and every section either populated from ' +
    'legitimately available information or explicitly marked as a gap with the study that would fill ' +
    'it. The marking is the point. A real dossier is mostly study reports that cost millions and take ' +
    'years, and a mock dossier that invents their conclusions teaches a learner that the dossier is a ' +
    'writing exercise, which is the opposite of the truth. This one teaches the structure, the ' +
    'interdependencies and the cost.',
    {
      aim: ['What is the full structure of a dossier in this jurisdiction, and what does each section do?',
        'Which sections depend on which others, and what is the critical path through the study programme?',
        'What would the missing studies cost and how long would they take?',
        'Which sections can be written from public information and which cannot be written at all without the studies?'],
      deliver: [['Dossier structure', 'Every section and subsection of the required format, in order, with its purpose', 'Every one, including the administrative sections people skip, which are the ones that cause validation failures.'],
        ['Populated sections', 'Those that can be written from public information, written in full', 'In full and properly referenced; these are usually the product identity, the classification and parts of the physical chemistry.'],
        ['Gap register', 'Every section that needs a study, with the study, its guideline, its duration and its cost', 'With the guideline cited, because the study is defined by its guideline and a study to no guideline is not acceptable to a regulator.'],
        ['Dependency map', 'Which studies feed which sections and which studies depend on other studies', 'The map that produces the critical path, and the reason a dossier takes years rather than the sum of its study durations.'],
        ['Critical path and programme', 'The sequence, with the total duration and the cost profile over time', 'A cost profile over time, because that is what the business school capital arithmetic needs.'],
        ['Honest front matter', 'A statement of what this dossier is, and what it is not', 'First page, unambiguous: a structural exercise with marked gaps, not a submission.']],
      method: [['Get the required format', 'The jurisdiction dossier format, cited, current', 'Formats are published and are specific; writing to a remembered structure produces a document that would fail validation.'],
        ['Build the empty structure', 'Every section, with its purpose and its data requirement', 'Empty first, which is how the scale becomes visible.'],
        ['Populate what can be populated', 'From public information, fully referenced', 'And stop there. The boundary between what can be written and what cannot is the finding.'],
        ['Register the gaps', 'Study, guideline, duration, cost, and which section it fills', 'Cost from published study-cost ranges where available, marked as estimates.'],
        ['Map the dependencies', 'Study to study and study to section', 'Including the ones that are not obvious, such as a metabolism study that determines which residues the residue studies must measure.'],
        ['Schedule and cost', 'Critical path, total duration, spend profile', 'And compare the total with the development spend assumed in the business case, which is usually sobering.'],
        ['Write the front matter', 'What it is and is not, on the first page', 'A pass condition.']],
      mats: [['None', 'The jurisdiction dossier format, published test guidelines, and public product information', '—', 'Clause 7.11 category five. The product is fictitious and no study is performed.']],
      assess: [['Structure complete and matching the published format', 'Checkable against the format document.'],
        ['Populated sections fully referenced to public sources', 'No unreferenced content.'],
        ['Every gap registered with its guideline, duration and cost', 'The central criterion; a filled gap with invented data fails the project outright.'],
        ['Dependency map produces a defensible critical path', 'The analytical criterion.'],
        ['Front matter states plainly that this is not a submission', 'A pass condition.']],
      safety: ['No material, no study, no product. The product is fictitious and is labelled as fictitious throughout.',
        'No study conclusion is invented. A dossier section that would require a toxicology, ecotoxicology, residue or efficacy study is marked as a gap, with the study named, and is never filled with a plausible result. Inventing a study conclusion in a document shaped like a dossier is the most consequential dishonesty available in this academy.',
        'The dossier is marked on its first page as an educational structural exercise and is not a regulatory submission. Regulatory submissions are prepared by qualified professionals and are supported by real studies conducted under good laboratory practice.'],
      calc: ['apgma-ghs', 'apgma-residue', 'apgma-shelf'],
      lessons: [['regulatory', 'registration-dossiers'], ['regulatory', 'data-requirements'],
        ['regulatory', 'technical-dossiers'], ['regulatory', 'glp'],
        ['regulatory', 'risk-assessment'], ['capstone', 'registration-planning']],
      limits: ['Most sections are gaps and that is the correct outcome; a dossier with few gaps has invented data.',
        'Study costs and durations are published ranges, marked as estimates, and vary widely with the specific product and jurisdiction.',
        'No good laboratory practice compliance, because no study is conducted; the project explains what GLP compliance would require of every one of the registered gaps.']
    });

  /* ------------------------------------------------------------------ P23 */
  P('APG-P23', 'plant-growth-experiment', 'Plant Growth Experiment', 'bi-clipboard-data',
    'A real comparison, run properly, and reported with what it could not show', 'Nonhazardous educational demonstration',
    'efficacy', 'Advanced', '8 weeks',
    'The full experiment that P07 and P08 prepare for: a treated-against-control comparison on a growth ' +
    'or development endpoint, with the design powered from the variability P08 measured, randomised, ' +
    'blinded where possible, analysed as pre-specified, and reported with the effect size and its ' +
    'confidence interval rather than with a significance verdict. The treatment is a harmless one. The ' +
    'learning is not about the treatment; it is that an experiment reported as the effect size with its ' +
    'interval answers the question a reader has, and an experiment reported as significant or not ' +
    'significant does not.',
    {
      aim: ['What is the effect size, and what is its confidence interval?',
        'Was the experiment powered to detect the effect it was looking for, and how is that known?',
        'Did blinding change the measurements, where it was possible to test that?',
        'What does this experiment not establish, and what would be needed to establish it?'],
      deliver: [['Pre-registered design', 'Hypothesis, endpoint, treatments, replicates, randomisation, analysis, and the power calculation, written and dated before the start', 'Pre-registered in the sense that matters: written, dated, and not changed afterwards without a declared amendment.'],
        ['Power calculation', 'From the variability measured in P08 or from pilot data, with the detectable effect stated', 'From real variability, which is why P08 exists.'],
        ['Randomisation and blinding record', 'The allocation, its method, and the blinding arrangements with their limits', 'Limits included: most plant experiments cannot be fully blinded and saying how far it went is better than claiming more.'],
        ['Data and analysis', 'Raw data, the pre-specified analysis, effect size and confidence interval', 'Effect size with an interval as the primary report, with any significance test secondary.'],
        ['Deviation log', 'Every departure from the design, when it happened and why', 'Logged as it happens. An experiment with no deviations is an experiment whose deviations were not recorded.'],
        ['Negative-result discipline', 'The report written the same way whatever the result', 'Assessed: a report that is detailed when the result is positive and brief when it is not has failed this criterion.']],
      method: [['Design and power it first', 'From measured variability, to a stated detectable effect, written and dated', 'The power calculation decides the replicate number, and a replicate number chosen first and justified afterwards is the commonest failure in applied trials.'],
        ['Choose a harmless treatment', 'A horticultural product at label rate, a nutrient, or a physical treatment', 'Harmless, and at a rate its own label states, because the subject is the method and not the product.'],
        ['Randomise and blind as far as possible', 'Reproducible allocation; coded labels for the measurement stage', 'Coded labels are usually achievable even where full blinding is not, and they remove the largest measurement bias.'],
        ['Control everything else', 'One seed lot, one medium, one watering regime, rotation against position effects', 'The same discipline as P08 and for the same reason.'],
        ['Measure to a defined endpoint', 'Defined before the start, measured by one person, at fixed times', 'Defined before: an endpoint chosen after seeing the data is the most effective way to manufacture a result.'],
        ['Analyse as pre-specified', 'The stated test, the effect size, the interval', 'Deviations declared as amendments.'],
        ['Report fully either way', 'Same structure, same detail, whatever the outcome', 'And state what the experiment cannot establish, which for a pot experiment is most of what a grower would want to know.']],
      mats: [['Seed or plants', 'One lot, one species, enough for the powered replicate number plus losses', 'As powered', 'As powered, which is the number the calculation gives and not a round number chosen for convenience.'],
        ['Treatment', 'A harmless horticultural product used at its own label rate, a nutrient solution, or a physical treatment', 'As needed', 'Used at label rate. The project does not devise a rate for anything.'],
        ['Carrier for the control', 'Whatever the treatment is dissolved in, applied to the control arm', 'As needed', 'The carrier control, without which a treatment effect and a carrier effect are the same observation.'],
        ['Growing system', 'Identical pots, one medium batch, a watering regime, and a rotation schedule', 'As needed', 'Identical and rotated.'],
        ['Measuring equipment', 'As the endpoint requires: ruler, calipers, balance, drying oven', '1 each', 'Chosen to suit the endpoint, which was defined first.'],
        ['Coded labels', 'For blinding the measurement stage', 'As needed', 'Cheap, effective, and the single most valuable bias control available in this project.']],
      assess: [['Design and power calculation dated before the start', 'Pass or fail on its own.'],
        ['Replicate number follows from the power calculation', 'Checkable arithmetic.'],
        ['Carrier control present', 'The design criterion.'],
        ['Primary result reported as effect size with a confidence interval', 'Not as a significance verdict.'],
        ['Report equally full whatever the result, with limitations stated', 'The honesty criterion and the hardest one.']],
      safety: ['A harmless treatment used at its own label rate, or a nutrient, or a physical treatment. No pesticide and no technical-grade material.',
        'Potting medium and plant material are handled with ordinary hygiene; hands are washed and the medium is not inhaled.',
        'Treated plant material is not eaten and is disposed of as the local rules direct.',
        'The experiment measures what it measures. It does not establish that any product works, and the report says so: a pot experiment on one species in one season is a data point and not an efficacy claim, which is the distinction school 12 is built on.'],
      calc: ['apgma-dilution', 'apgma-sprayer'],
      lessons: [['efficacy', 'scientific-method'], ['efficacy', 'hypotheses'],
        ['efficacy', 'control-groups'], ['efficacy', 'randomization'],
        ['efficacy', 'experimental-bias'], ['efficacy', 'research-reporting']],
      limits: ['One species, one season, one location, pots rather than field. The report states all four as limitations.',
        'No efficacy claim of any kind follows from this experiment, and a submission that makes one fails the project however good the statistics are.',
        'Blinding is partial at best; the report states exactly how far it went and what bias therefore remains.']
    });

  /* ------------------------------------------------------------------ P24 */
  P('APG-P24', 'statistical-efficacy-analysis', 'Statistical Efficacy Analysis', 'bi-graph-up',
    'The analysis done properly, including the parts that weaken the conclusion', 'Theoretical simulation',
    'efficacy', 'Advanced', '4 weeks',
    'A statistical analysis project worked on supplied or published trial data rather than on the ' +
    'learner own, so that the analysis can be the whole focus: exploratory examination, assumption ' +
    'checking, the appropriate test, multiple comparison correction, effect sizes with intervals, and ' +
    'an honest account of what the data support. The project includes a deliberate element that most ' +
    'teaching omits: the learner must analyse one dataset whose result is not significant and write the ' +
    'conclusion for it, because writing a null result well is a skill and nobody practises it.',
    {
      aim: ['Do the data meet the assumptions of the test that was used, and what happens if they do not?',
        'What is the effect size and its interval, and is the interval compatible with an effect that matters?',
        'With how many comparisons, and what correction, and how does the conclusion change with and without it?',
        'For the null dataset: what does it support, what does it rule out, and what does it leave open?'],
      deliver: [['Exploratory analysis', 'Distributions, outliers, missing data, and the structure of the design as it appears in the data', 'Before any test. A test run before the data has been looked at is a test run on assumptions nobody checked.'],
        ['Assumption checks', 'Normality, variance homogeneity, independence, with what was done about each failure', 'With what was done, because the usual answer in practice is nothing and the project does not accept that.'],
        ['Primary analysis', 'The appropriate test, the effect size, the confidence interval', 'Appropriate to the design and the data, and justified in a sentence.'],
        ['Multiple comparison treatment', 'The number of comparisons, the correction, and the conclusion with and without it', 'Both, side by side, which is the most instructive comparison in the project.'],
        ['Null-result write-up', 'The conclusion for the non-significant dataset, written properly', 'Properly: what the interval rules out, what it leaves open, and the difference between no evidence of an effect and evidence of no effect.'],
        ['Reproducible analysis script', 'The whole analysis as a script or a documented spreadsheet, re-runnable', 'Re-runnable by somebody else from the raw data, which is the only meaningful definition of reproducible.']],
      method: [['Obtain real data', 'Published trial data, a public dataset, or data supplied with the project', 'Real, because manufactured data has no outliers, no missing values and no awkward distribution, and those are the whole difficulty.'],
        ['Explore before testing', 'Plots, summaries, missingness, and the design structure', 'And record what was seen, so the later choices are traceable to it.'],
        ['Check the assumptions', 'Formally and graphically, and decide what to do about each failure', 'Graphically as well, because a formal normality test on a small sample has almost no power and on a large one rejects trivially.'],
        ['Run the appropriate analysis', 'Matched to the design and the data type', 'Count data, proportions and continuous measures need different handling and the efficacy school says which.'],
        ['Handle the comparisons', 'Count them, correct them, and show both results', 'Count them honestly: every endpoint, every time point and every subgroup examined is a comparison.'],
        ['Write the null result', 'Fully, with the interval, and with the distinction stated', 'Fully; a null result written in one line is a null result nobody can use.'],
        ['Make it reproducible', 'Script or documented workbook, run end to end from raw data', 'Tested by running it again from a clean start, which finds the manual step everyone forgets.']],
      mats: [['None', 'Published or supplied trial data and a statistical tool', '—', 'Clause 7.11 category one: the analysis is performed on data, with no material at all.'],
        ['Statistical tool', 'Any tool that can be scripted or documented: a statistics package, a programming environment, or a spreadsheet with its formulas exposed', '1', 'Scriptable or documented, because reproducibility is a deliverable.']],
      assess: [['Exploratory analysis performed and documented before any test', 'Order matters and is checkable from the submission.'],
        ['Assumptions checked and failures acted on', 'Not merely reported.'],
        ['Multiple comparisons counted honestly and the conclusion shown with and without correction', 'The central criterion.'],
        ['Null result written in full, with the interval and the distinction stated', 'The criterion this project exists for.'],
        ['Analysis reproducible end to end from raw data by somebody else', 'Tested, not asserted.']],
      safety: ['No material. The project is analysis.',
        'The indirect safety content is substantial: an efficacy analysis that overstates a result leads to a product used at a rate that does not work, which leads to a second application, which is an exposure that need not have happened.',
        'Data supplied with this project, where any is, is published data cited to its source; no dataset here is fabricated, and a submission that generates its own data to analyse has not done the project.'],
      calc: [],
      lessons: [['efficacy', 'descriptive-statistics'], ['efficacy', 'variance'],
        ['efficacy', 'statistical-significance'], ['efficacy', 'efficacy-endpoints'],
        ['efficacy', 'research-reporting'], ['efficacy', 'replication']],
      limits: ['The analysis is only as good as the data, and published trial data usually lacks the design detail a full analysis needs; the project asks the learner to state what was missing.',
        'No meta-analysis: combining trials properly requires methods beyond this school and the project says so rather than averaging across them.',
        'A reanalysis is not a replication. Finding the same answer from the same data confirms the arithmetic and nothing about the result.']
    });

  /* ------------------------------------------------------------------ P25 */
  P('APG-P25', 'feed-label-evaluation', 'Animal Feed Label Evaluation', 'bi-upc-scan',
    'Reading a feed label the way a regulator reads it', 'Industrial engineering documentation exercise',
    'feed', 'Intermediate', '3 weeks',
    'An evaluation of commercially available animal feed and feed-additive labels against the labelling ' +
    'requirements of the jurisdiction: declared analysis, additive declarations with authorisation ' +
    'numbers, species and category restrictions, withdrawal periods, and the claims made. The project ' +
    'is an evaluation rather than a design, and the finding that makes it worthwhile is usually a claim ' +
    'on a real label that the authorisation behind the additive does not support, which is common and ' +
    'is instructive precisely because the label is otherwise compliant.',
    {
      aim: ['Which mandatory declarations are present on each label, and which are missing or incomplete?',
        'Is every additive declared with the authorisation under which it is permitted, for the species and category stated?',
        'Which claims are made, and does the authorisation for the additive support them?',
        'Where a label is compliant and a claim is still unsupported, how is that possible?'],
      deliver: [['Label corpus', 'At least eight labels, photographed or collected, with product and date', 'Date, because labels change and an evaluation of an undated label is an evaluation of nothing in particular.'],
        ['Requirements checklist', 'Every mandatory element for the jurisdiction, applied to every label', 'A grid: labels across, requirements down, which makes a systematic omission visible as a row.'],
        ['Additive audit', 'Each declared additive, its authorisation, and the species and categories it covers', 'And whether the product species falls within them, which is the check that most often fails.'],
        ['Claim analysis', 'Each claim, its type, and the evidence or authorisation that would be required', 'By type, because a nutritional claim, a functional claim and a health claim have different evidential requirements.'],
        ['Findings report', 'Non-compliances, borderline cases, and unsupported claims, separated', 'Separated, since a missing declaration and an overreaching claim are different findings with different consequences.']],
      method: [['Collect real labels', 'Commercially available products, photographed with the pack, dated', 'Real and current. A label copied from a website may be a previous version.'],
        ['Build the checklist from the regulation', 'Every mandatory element, cited', 'From the regulation and not from a summary.'],
        ['Apply it systematically', 'Every label against every requirement, recorded as present, absent or unclear', 'Unclear is a legitimate third state and is often the most interesting one.'],
        ['Audit the additives', 'Each against the authorisation register for the jurisdiction', 'Authorisation registers are public; this is a lookup and it is the core of the project.'],
        ['Classify and test the claims', 'Nutritional, functional or health, with the requirement for each', 'And then test whether the authorisation says what the label implies it says.'],
        ['Report the findings', 'Separated by type, with the evidence for each', 'With a photograph or a quotation for each finding, so the report is checkable.']],
      mats: [['Feed and feed-additive labels', 'At least eight commercially available products, labels recorded with date', '8', 'Clause 7.11 category five: labels are read, not products used. No feed is bought for feeding and no animal is involved.'],
        ['Regulatory texts', 'Feed labelling regulation and the additive authorisation register for the jurisdiction', '—', 'Public documents, cited.']],
      assess: [['Eight or more real, dated labels', 'The corpus requirement.'],
        ['Checklist built from the regulation, applied to every label', 'Systematic coverage.'],
        ['Every additive checked against its authorisation for species and category', 'The central criterion.'],
        ['Claims classified by type before being assessed', 'The analytical criterion.'],
        ['Findings evidenced by quotation or photograph', 'Checkable by a third party.']],
      safety: ['No animal, no feeding, no product used. Labels are read.',
        'The evaluation names products and identifies non-compliances. It is an educational exercise and not a regulatory complaint, and the report says so; a finding against a real product is reported as a teaching observation, with the date and the version examined, and is not sent anywhere.',
        'Where a finding concerns a safety-relevant element, such as a missing withdrawal period, the report says why that element matters, because the reason is the lesson.'],
      calc: ['apgma-dilution', 'apgma-residue'],
      lessons: [['feed', 'feed-additive-classification'], ['feed', 'species-authorization'],
        ['feed', 'feed-safety'], ['feed', 'traceability-and-compliance'],
        ['feed', 'evidence-evaluation'], ['regulatory', 'labels-and-sds']],
      limits: ['One jurisdiction and eight labels: a sample, not a survey, and the report states the sampling.',
        'A label evaluation cannot assess what is in the product; a declared analysis is a declaration and verifying it is P26.',
        'Not a regulatory complaint and not legal advice.']
    });

  /* ------------------------------------------------------------------ P26 */
  P('APG-P26', 'feed-quality-analysis', 'Feed Quality Analysis', 'bi-basket',
    'Checking the declaration against the material', 'Pre-prepared specimen analysis',
    'feed', 'Intermediate', '4 weeks',
    'Proximate analysis of pre-prepared feed specimens — moisture, ash, crude protein by a nitrogen ' +
    'method where the facility supports it, crude fibre and crude fat — compared against declared ' +
    'values, with the tolerance the regulation permits taken into account. The project is the ' +
    'counterpart to P25: the label declares and this project checks. The learner will discover that the ' +
    'permitted tolerances are wider than they expected, that their own analytical uncertainty is a ' +
    'significant part of the comparison, and that a result outside the declaration is not automatically ' +
    'a non-compliance.',
    {
      aim: ['Does each measured value fall within the declaration plus the permitted tolerance?',
        'How large is the analytical uncertainty relative to the permitted tolerance?',
        'Which analyte is hardest to measure reproducibly, and why?',
        'What would be required to turn this comparison into a compliance determination?'],
      deliver: [['Specimen and declaration record', 'Each specimen, its declared analysis, and its provenance', 'The declaration recorded before analysis, so the result cannot drift towards it.'],
        ['Analytical data', 'Each analyte in at least triplicate, with the method cited and its version', 'Triplicate, since the uncertainty comparison is the point of the project.'],
        ['Uncertainty estimate', 'For each analyte, from the replicate data and the published method performance', 'Both sources, compared: a repeatability from three replicates usually understates the real uncertainty.'],
        ['Comparison table', 'Measured against declared, with the permitted tolerance and the uncertainty shown', 'All four numbers in one row, which is the only way the comparison can be read correctly.'],
        ['Compliance discussion', 'What this comparison does and does not establish', 'With the requirements for a real determination named: accredited method, authorised sampling, and a laboratory under a quality system.']],
      method: [['Receive specimens with declarations', 'Prepared and supplied, with the declared analysis recorded', 'Prepared by somebody qualified; the learner analyses.'],
        ['Record the declaration first', 'Before analysis begins, in the data package', 'Before, and this matters more than it sounds: knowing the target moves a judgement call in gravimetric work.'],
        ['Determine moisture and ash', 'Gravimetric, to constant mass, at stated temperatures', 'Everything else is expressed on a dry basis or an as-received basis and the two differ by this result.'],
        ['Determine the remaining analytes', 'By the methods the facility supports, each cited with version', 'Where a method is not available the analyte is omitted and the omission is recorded, not estimated.'],
        ['Replicate and estimate uncertainty', 'Triplicate minimum; compare with published method reproducibility', 'And state which figure is used in the comparison and why.'],
        ['Compare properly', 'Measured, uncertainty, declared, tolerance, verdict', 'Verdict as conforming, non-conforming or indeterminate, with indeterminate as a legitimate outcome.'],
        ['Discuss the limits', 'What a real compliance determination would require', 'The deliverable that keeps the project honest.']],
      mats: [['Feed specimens', 'Pre-prepared, ground and homogenised specimens with documented declarations', '4', 'Pre-prepared and homogenised, because sampling a heterogeneous feed is its own discipline and is not this project.'],
        ['Drying oven and muffle furnace', 'For moisture and ash at stated temperatures', '1 each', 'The furnace is the limiting equipment; without it, ash is omitted.'],
        ['Analytical balance', 'Four-decimal-place', '1', 'Required for gravimetric work on these sample sizes.'],
        ['Protein method equipment', 'As the facility supports: a nitrogen determination system, or none', '1 if available', 'If the facility has no safe nitrogen method the analyte is omitted; the classical method uses concentrated sulphuric acid at temperature and is supervised work, not student work.'],
        ['Fibre and fat apparatus', 'As the facility supports', '1 if available', 'Both classical methods use hot solvents or hot acid and alkali, and are performed only where the facility supports them under supervision.'],
        ['Desiccator', 'With active desiccant', '1', 'Checked: exhausted desiccant is the commonest cause of a drifting gravimetric result.']],
      assess: [['Declarations recorded before analysis', 'Checkable from the data package order.'],
        ['Gravimetric determinations taken to constant mass', 'From the weighing records.'],
        ['Uncertainty estimated from both replicates and published method performance', 'Both, with the choice justified.'],
        ['Comparison shows measured, uncertainty, declared and tolerance together', 'The structural criterion.'],
        ['Indeterminate verdicts used where the comparison is indeterminate', 'The honesty criterion.']],
      safety: ['Specimens are pre-prepared, homogenised and non-hazardous as supplied.',
        'The classical protein, fibre and fat methods use concentrated acids, hot alkali and hot solvents. Where the facility supports them they are performed under supervision following the facility procedures; where it does not, the analyte is omitted and the report records the omission. Substituting an unsupervised improvisation for a supervised method is the one thing this project forbids absolutely.',
        'The muffle furnace and the drying oven are hot: tongs, desiccator cooling, and no hot glassware in the hand.',
        'No feed is fed to any animal and no specimen is consumed.'],
      calc: ['apgma-titration', 'apgma-dilution', 'apgma-ai-loading'],
      lessons: [['feed', 'feed-quality'], ['feed', 'protein-and-energy'],
        ['feed', 'feed-digestibility'], ['feed', 'nutrient-requirements'],
        ['quality', 'analytical-methods'], ['quality', 'measurement-uncertainty']],
      limits: ['Proximate analysis only: no amino acid profile, no vitamin assay, no mineral speciation, no mycotoxin screening.',
        'The specimens are supplied homogenised, so the sampling uncertainty that dominates real feed analysis is absent and the report says so.',
        'Not a compliance determination. That requires an accredited method, an authorised sampling procedure and a laboratory under a quality system, none of which this project has.']
    });

  /* ------------------------------------------------------------------ P27 */
  P('APG-P27', 'aquaculture-water-monitoring', 'Aquaculture Water Quality Monitoring', 'bi-thermometer-half',
    'Four parameters, measured properly, over long enough to see the pattern', 'Nonhazardous educational demonstration',
    'aquaculture', 'Intermediate', '6 weeks',
    'A monitoring programme on an aquarium or a tank system with no animals in it, or on a natural water ' +
    'body with permission: temperature, dissolved oxygen, pH and ammonia measured over six weeks at a ' +
    'frequency that can see the diurnal cycle. The finding that makes the project worth six weeks is ' +
    'that a single daily reading at a convenient hour misses most of what matters: dissolved oxygen in a ' +
    'planted system swings widely between dawn and afternoon, and a monitoring programme sampling at ' +
    'ten in the morning will report a system that is comfortable and never see the hour at dawn when it ' +
    'is not.',
    {
      aim: ['What is the diurnal range of each parameter, and how does it compare with the daily mean?',
        'At what time of day is each parameter at its worst, and would a single convenient reading find it?',
        'How does the un-ionised ammonia fraction change with the pH and temperature measured, rather than assumed?',
        'What sampling frequency is the minimum that would detect a developing problem in this system?'],
      deliver: [['Monitoring plan', 'Parameters, methods, frequency, times and the detection target, written first', 'Detection target: what the programme is designed to notice, which determines the frequency.'],
        ['Calibration records', 'Every instrument, before and during the programme', 'A six-week programme on an uncalibrated dissolved oxygen probe produces six weeks of drift.'],
        ['Data series', 'Every parameter at every time point, with the time recorded', 'Time recorded to the minute; a diurnal analysis on readings timed to the nearest half-day is not an analysis.'],
        ['Diurnal analysis', 'The range, the time of the minimum and maximum, per parameter', 'The core finding.'],
        ['Un-ionised ammonia computation', 'From the measured total ammonia, pH and temperature, at each time point', 'At each time point, because the fraction swings with pH and the worst hour for pH is not always the worst hour for total ammonia.'],
        ['Frequency recommendation', 'The minimum sampling frequency and times, justified by the data', 'Justified by the observed variation rather than by convention.']],
      method: [['Write the plan first', 'With the detection target and the frequency that follows from it', 'First and dated.'],
        ['Calibrate and verify throughout', 'Each instrument at the start and at intervals, with check standards', 'Dissolved oxygen probes drift fastest and matter most here.'],
        ['Sample across the diurnal cycle', 'At least four times a day on sampling days, including dawn and late afternoon', 'Dawn is the point of the exercise and is the one everybody skips.'],
        ['Record temperature with everything', 'Every reading with its temperature', 'Because the ammonia fraction, the oxygen saturation and the pH all depend on it.'],
        ['Compute the un-ionised fraction', 'By calculator, at every time point, from the measured values', 'From measured values, which is what distinguishes this from an exercise.'],
        ['Analyse the diurnal pattern', 'Range, timing of extremes, and the difference between the mean and the worst case', 'The difference between the mean and the worst case is the number a manager needs.'],
        ['Recommend a frequency', 'The minimum that would detect the target, with the reasoning', 'And state what a less frequent programme would miss, specifically.']],
      mats: [['Tank system without animals', 'An aquarium or tank with water, substrate and plants, cycling, and no fish or shrimp', '1', 'Without animals, deliberately: the project studies water chemistry and introducing animals turns it into an activity with welfare obligations it is not set up for.'],
        ['Dissolved oxygen meter', 'Optical or polarographic, with calibration capability', '1', 'Calibrated against air-saturated water at a known temperature, at minimum.'],
        ['pH meter and buffers', 'Calibrated, with temperature compensation', '1', 'Temperature compensation matters here because the readings span a diurnal temperature swing.'],
        ['Ammonia test', 'Colorimetric total ammonia test kit or a photometer method', '1', 'A test kit measures total ammonia nitrogen; the un-ionised fraction is computed and not measured, and the report says so.'],
        ['Thermometer or logger', 'Recording continuously if possible', '1', 'Continuous temperature is cheap and makes the whole dataset interpretable.'],
        ['Light source on a timer', 'For a reproducible photoperiod', '1', 'A reproducible photoperiod is what makes the diurnal pattern a pattern rather than weather.']],
      assess: [['Monitoring plan with a detection target, written before the first reading', 'Dated.'],
        ['Instruments calibrated at the start and verified during', 'From the records.'],
        ['Sampling covers the diurnal cycle including dawn', 'Checkable from the recorded times.'],
        ['Un-ionised ammonia computed at each time point from measured values', 'Not from assumed pH or temperature.'],
        ['Frequency recommendation justified by the observed variation', 'The analytical criterion.']],
      safety: ['Water, substrate, plants and test reagents. No animal is kept, which removes the welfare obligations this project is not equipped to meet.',
        'Ammonia test reagents are laboratory reagents: some colorimetric kits contain alkali and some contain mercury-free but still harmful reagents. They are used as their own instructions direct, kept off skin, and disposed of as the instructions say.',
        'Electrical equipment near water is on a protected supply, mounted above the waterline, and never handled with wet hands.',
        'No treatment product of any kind is added to the water. The project measures the water chemistry of an untreated system.'],
      calc: ['apgma-pond', 'apgma-dilution'],
      lessons: [['aquaculture', 'dissolved-oxygen'], ['aquaculture', 'ammonia-and-nitrite'],
        ['aquaculture', 'ph'], ['aquaculture', 'salinity-and-temperature'],
        ['aquaculture', 'disease-monitoring'], ['aquaculture', 'production-environments']],
      limits: ['A tank is not a pond: the thermal mass, the depth stratification and the biological loading of a production pond are all absent, and the diurnal ranges found here are smaller than a pond would show.',
        'No animals, so no respiration or excretion load, which is the dominant oxygen and ammonia driver in a real system; the report states this as the largest limitation.',
        'Un-ionised ammonia is computed from measured total ammonia, pH and temperature. It is not measured, and the computation carries the assumptions of the equilibrium relationship used.']
    });

  /* ------------------------------------------------------------------ P28 */
  P('APG-P28', 'aquaculture-input-assessment', 'Aquaculture Input Assessment', 'bi-clipboard-check',
    'Assessing what a product claims against what is authorised and what is evidenced', 'Industrial engineering documentation exercise',
    'aquaculture', 'Advanced', '4 weeks',
    'An assessment of aquaculture inputs — probiotics, water conditioners, nutritional products and ' +
    'authorised treatments — against three separate questions that are usually conflated: is it ' +
    'authorised for this species and this use, is the claim supported by evidence, and what is the ' +
    'residue and withdrawal position? The three answers are frequently different, and a product can be ' +
    'authorised with an unsupported claim, or evidenced with no authorisation in the jurisdiction, and ' +
    'the assessment separates them.',
    {
      aim: ['Is each product authorised for the species, the system and the use proposed?',
        'What evidence supports each claim, and what level of evidence is it?',
        'What residue and withdrawal requirements apply, and how are they verified?',
        'Where authorisation, evidence and residue position disagree, what should a farm do?'],
      deliver: [['Product register', 'Each product, its category, its composition as declared, and its supplier', 'Category first, because the regulatory position follows almost entirely from whether it is a feed additive, a veterinary medicine, a biocide or none of those.'],
        ['Authorisation check', 'Per product: authorised, not authorised, or outside the scheme, with the register entry', 'With the register entry cited, which is a public lookup.'],
        ['Evidence assessment', 'Each claim, the evidence offered, and its level', 'Level: controlled trial, uncontrolled observation, laboratory study, or supplier assertion, which is the commonest.'],
        ['Residue and withdrawal position', 'Where a residue limit applies, the withdrawal period and how it is verified', 'And where no limit exists, the reason: either no residue is expected or the question has not been asked.'],
        ['Decision note', 'For each product, what a farm should do, and the basis', 'Written as a recommendation with its reasoning visible, which is the deliverable a farm would actually use.']],
      method: [['Categorise before assessing', 'Feed additive, veterinary medicine, biocide, or outside the scheme', 'Before, because the whole assessment path depends on it and getting it wrong invalidates everything after.'],
        ['Check the authorisation register', 'Per product, per species, per use', 'Species and use both, since an authorisation for one species is not an authorisation for another.'],
        ['Collect and grade the evidence', 'What the supplier offers, what the literature holds, and what level each is', 'Graded, with supplier assertion recognised as the absence of evidence that it is.'],
        ['Establish the residue position', 'Maximum residue limit, withdrawal period, and the verification method', 'Verification method: a withdrawal period nobody can verify is a withdrawal period nobody can audit.'],
        ['Compare the three answers', 'Authorisation, evidence and residue, side by side per product', 'Side by side, which is what reveals the disagreements.'],
        ['Write the decision note', 'Per product, with the reasoning and the uncertainty', 'And say plainly where the honest answer is that a farm should not use it.']],
      mats: [['None', 'Product literature, authorisation registers and published evidence', '—', 'Clause 7.11 category five. No product is purchased, used or applied, and no animal is involved.'],
        ['Reference sources', 'Authorisation registers, residue limit tables and published trial literature', '—', 'Public sources, cited with dates.']],
      assess: [['Every product categorised before assessment', 'The precondition.'],
        ['Authorisation checked per species and per use, with the register entry cited', 'The regulatory criterion.'],
        ['Evidence graded by level, with supplier assertion identified as such', 'The evidential criterion and the one this project exists for.'],
        ['Residue position established, including where no limit exists and why', 'The safety criterion.'],
        ['Decision notes state reasoning and uncertainty, including where the answer is no', 'The honesty criterion.']],
      safety: ['No product and no animal. The assessment is documentary.',
        'The assessment may conclude that a product is unauthorised for a proposed use or that a claim is unsupported. It is an educational exercise, is not veterinary advice, and is not a regulatory report; treatment decisions on a real farm are made by or under a veterinarian, which the aquaculture school states repeatedly.',
        'Where a product falls outside any authorisation scheme, the assessment says so rather than treating absence of regulation as permission, because that is the gap through which most unevidenced aquaculture inputs are sold.'],
      calc: ['apgma-pond', 'apgma-residue', 'apgma-dilution'],
      lessons: [['aquaculture', 'probiotics'], ['aquaculture', 'water-conditioners'],
        ['aquaculture', 'authorized-treatments'], ['aquaculture', 'aquatic-residues'],
        ['aquaculture', 'aquatic-compliance'], ['feed', 'evidence-evaluation']],
      limits: ['One jurisdiction and a sample of products; the report states both.',
        'Composition is taken as declared and is not verified analytically, which for this product category is a real limitation and is stated as one.',
        'Not veterinary advice and not a regulatory determination.']
    });

  /* ------------------------------------------------------------------ P29 */
  P('APG-P29', 'manufacturing-cost-model', 'Manufacturing Cost Model', 'bi-calculator',
    'A model whose assumptions can be varied, and a tornado that says which one matters', 'Theoretical simulation',
    'business', 'Advanced', '4 weeks',
    'A full cost model for a formulation business: bill of materials, conversion cost, fixed cost ' +
    'absorption, channel margins worked backwards from a realised price, and a sensitivity analysis that ' +
    'ranks the assumptions. The requirement that makes this a project rather than a spreadsheet is that ' +
    'every assumption must be a parameter, so the model can be varied; a model with the volume ' +
    'assumption typed into nine formulas cannot be sensitivity-tested and will be wrong in at least one ' +
    'of them.',
    {
      aim: ['What does a litre of this product cost to make, and what proportion of that is materials?',
        'At what volume does the business break even, and how far is that from the planned volume?',
        'Which assumption does the answer depend on most, and how well is that assumption evidenced?',
        'What is the cost of goods ceiling implied by the channel margins and the target price?'],
      deliver: [['Bill of materials', 'Every component, its inclusion rate, its price and its source', 'With the overage and the yield loss, which are the two lines that are always forgotten.'],
        ['Conversion cost build-up', 'Labour, utilities, consumables, depreciation and overhead, per unit', 'With the basis of each absorption rate stated, because an absorption rate is an allocation and not a cost.'],
        ['Channel cascade', 'Realised price worked backwards from the grower price through every margin', 'Backwards, which is the direction that produces a cost ceiling rather than a hoped-for margin.'],
        ['Parameterised model', 'Every assumption a named parameter, used by reference throughout', 'Testable: changing one cell must change every dependent result, and the submission is checked by doing exactly that.'],
        ['Tornado', 'Each assumption varied across its plausible range, ranked by swing', 'Ranked, with the ranges stated and justified.'],
        ['Evidence note', 'For each assumption in the top three: its basis, and what would improve it', 'The deliverable that connects the model to the market research that should precede it.']],
      method: [['Define the product and the basis', 'Formulation type, pack size, annual volume, plant and shift pattern', 'Written first; every rate in the model derives from it.'],
        ['Build the bill of materials', 'Components, rates, prices, overage and yield', 'Overage from the stability work and yield from the process; both are real costs and both are commonly omitted.'],
        ['Build the conversion cost', 'Each element with its absorption basis', 'And state which costs are variable and which are fixed, because the break-even depends entirely on that split.'],
        ['Work the channel backwards', 'Grower price, retail margin, distributor margin, to the realised price', 'And then to the cost of goods ceiling at the target gross margin.'],
        ['Parameterise everything', 'Assumptions in one block, referenced everywhere', 'One block, so the sensitivity analysis is possible at all.'],
        ['Run the sensitivity', 'Each assumption low and high, with the others at base, ranked by swing', 'The arithmetic the capstone cost defence lesson works through.'],
        ['Assess the evidence', 'For the dominant assumptions, the basis and the improvement', 'Which usually finds that the dominant assumptions are the least evidenced, and says so.']],
      mats: [['None', 'A spreadsheet or modelling tool, and the lessons of school 15', '—', 'Clause 7.11 category one. Nothing is made.'],
        ['Price data', 'Raw material prices, utility tariffs and labour rates, sourced or stated as assumptions', '—', 'Sourced where possible and marked as assumptions where not; both are acceptable and the difference must be visible.']],
      assess: [['Every assumption is a referenced parameter, verified by changing one and checking the dependents', 'Tested directly.'],
        ['Bill of materials includes overage and yield loss', 'The completeness criterion.'],
        ['Variable and fixed costs separated, with the break-even computed from the split', 'The structural criterion.'],
        ['Channel worked backwards to a cost ceiling', 'The commercial criterion.'],
        ['Tornado ranked, with the evidence basis of the top assumptions stated', 'The analytical and honesty criteria together.']],
      safety: ['No material. The output is a model.',
        'Price and cost data are sourced where public and are stated as assumptions where not. A model built on unmarked assumed prices looks exactly like one built on sourced prices and is worth much less, which is why the marking is assessed.',
        'The model is an educational exercise for a fictitious product and is not a business case for any real one.'],
      calc: ['apgma-batch', 'apgma-ai-loading', 'apgma-premix'],
      lessons: [['business', 'product-costing'], ['business', 'cost-accounting'],
        ['business', 'operating-expenditure'], ['business', 'capital-expenditure'],
        ['business', 'product-pricing'], ['business', 'distribution']],
      limits: ['A model, not a forecast. It states what follows from its assumptions and nothing about what will happen.',
        'No working capital modelling, no tax, no financing structure; the project names them as the next layer and does not attempt them.',
        'The dominant assumptions are usually volume and price, both of which are judgements, and the model cannot improve them — only market research can, which is the conclusion the project is designed to reach.']
    });

  /* ------------------------------------------------------------------ P30 */
  P('APG-P30', 'factory-feasibility-study', 'Factory Feasibility Study', 'bi-building-check',
    'The whole case, with the decision it actually supports', 'Industrial engineering documentation exercise',
    'business', 'Advanced', '6 weeks',
    'A feasibility study for a formulation facility: market, product, technical concept, capital ' +
    'estimate, operating cost, financial evaluation, risk and recommendation. The study integrates P13 ' +
    'and P29 and adds the one thing neither contains, which is a recommendation that states what it ' +
    'depends on. A feasibility study that concludes "feasible" has not finished; one that concludes ' +
    '"feasible if the treated share is at least the assumed figure, which has not been researched, and ' +
    'the research costs a fraction of the exposure" has.',
    {
      aim: ['Is there a market of the assumed size, and what is that assumption based on?',
        'Can the product be made at the assumed cost in a plant of the assumed capital cost?',
        'What is the financial outcome, and what is it at the pessimistic end of each assumption?',
        'What decision does this study actually support, and what should be done before it is taken?'],
      deliver: [['Market section', 'Size, segments, treated share, competition and the basis of each figure', 'Basis of each figure, because this section carries the dominant assumption of the whole study.'],
        ['Technical concept', 'Process, capacity, plant concept and the capital estimate with its accuracy class', 'Accuracy class stated: a concept estimate is plus or minus a large fraction and presenting it as a number is the error.'],
        ['Operating cost model', 'From P29, with its parameters', 'Reused rather than rebuilt, and reconciled: two cost models in one study that disagree is the commonest defect.'],
        ['Financial evaluation', 'Net present value, internal rate of return, payback, break-even, with the basis', 'And the pessimistic case for each, not only the base case.'],
        ['Risk register', 'Market, technical, regulatory, commercial and execution risks, with mitigations', 'Including the regulatory timeline, which is often the longest item on the critical path and is often omitted.'],
        ['Recommendation', 'What to do, what it depends on, and what should be established first', 'The deliverable that distinguishes a study from a document.']],
      method: [['Start from the market and be honest about it', 'Size, share, growth, with sources or marked assumptions', 'Honest: this is where a feasibility study is usually weakest and where its conclusion is usually determined.'],
        ['Specify the product and the process', 'From the formulation and manufacturing schools', 'Consistently with the plant concept, which means P13 and this study must use one design basis.'],
        ['Estimate the capital with a class', 'Factored or itemised, with the accuracy class and the contingency', 'Contingency stated separately so that it can be seen rather than buried.'],
        ['Reuse the cost model', 'The same parameters, reconciled', 'Reconciled explicitly; a statement that the two agree, with the check shown.'],
        ['Evaluate financially', 'Base case and every pessimistic case, with the sensitivity', 'From the tornado, which says which pessimistic cases are worth computing.'],
        ['Build the risk register', 'By category, with likelihood, consequence and mitigation', 'And with the regulatory timeline as an item, since a two-year registration delays everything.'],
        ['Write the recommendation', 'Conditional, with what should be established before commitment', 'Conditional, which is what makes it useful.']],
      mats: [['None', 'The outputs of P13 and P29, market sources, and the lessons of school 15', '—', 'Clause 7.11 category five. The output is a study.']],
      assess: [['Every market figure has a source or is marked an assumption', 'The honesty criterion, applied where it matters most.'],
        ['Capital estimate carries an accuracy class and a separately stated contingency', 'The estimating criterion.'],
        ['One design basis across the technical and cost sections, reconciled explicitly', 'The consistency criterion.'],
        ['Pessimistic cases computed and reported alongside the base case', 'The analytical criterion.'],
        ['Recommendation is conditional and names what should be established first', 'The criterion that defines the project.']],
      safety: ['No material. The output is a study.',
        'The study concerns a facility handling hazardous materials and includes the safety and environmental requirements by reference to P19 and P20 rather than reproducing them, with the capital and operating cost of those requirements included, because a feasibility study that omits them understates the cost of the thing it is assessing.',
        'The study is an educational exercise for a fictitious business and is not an investment document.'],
      calc: ['apgma-batch', 'apgma-premix', 'apgma-shelf'],
      lessons: [['business', 'business-models'], ['business', 'market-research'],
        ['business', 'capital-expenditure'], ['business', 'business-performance'],
        ['capstone', 'feasibility-assessment'], ['capstone', 'cost-feasibility-defence']],
      limits: ['A concept-level study: the capital estimate accuracy class is wide and the study says so rather than presenting a single number.',
        'The market section rests on assumptions that only primary research could improve, and the study names that research and its cost rather than substituting confidence for it.',
        'Not an investment document, not a business plan for any real company, and not reviewed by anybody with capital at risk.']
    });

  /* ------------------------------------------------------------------ P31 */
  P('APG-P31', 'product-development-dossier', 'Product Development Dossier', 'bi-archive',
    'The whole development, documented so that someone else could continue it', 'Industrial engineering documentation exercise',
    'capstone', 'Advanced', '10 weeks',
    'The first capstone project and the integration of most of the academy: a complete development ' +
    'dossier for a fictitious product, from problem statement and target product profile through ' +
    'specification, design record, process design, quality plan, batch documentation, regulatory ' +
    'classification, safety documentation and the efficacy evidence plan, with every claim traceable ' +
    'and every gap marked. The test the dossier must pass is the handover test: could a competent ' +
    'person who has never seen the project pick it up and continue the development from where it stops?',
    {
      aim: ['Is the development internally consistent, with one design basis running through every section?',
        'Is every claim traceable to a result, a calculation, a citation or a stated assumption?',
        'Are the gaps marked, with the work that would fill each one?',
        'Could somebody else continue this development from the dossier alone?'],
      deliver: [['Problem statement and target product profile', 'The need, the user, the requirement set, with acceptance criteria', 'Acceptance criteria, because a profile with no criteria cannot be met or missed.'],
        ['Design record', 'Options considered, the basis of selection, and the options rejected with reasons', 'Rejected options included; a record showing only the chosen path records a decision that looks inevitable and was not.'],
        ['Specification', 'Release and shelf-life limits, with the arithmetic connecting them', 'The arithmetic shown, including the uncertainty allowance, as the capstone specification lesson works through.'],
        ['Process design and quality plan', 'Flow, mass balance, critical parameters, control strategy and capability targets', 'With the capability computed against the release window rather than the shelf-life window.'],
        ['Documentation set', 'Batch record, equipment list with traceability matrix, and the procedure index', 'The traceability matrix, which finds the requirement with no equipment and the equipment with no requirement.'],
        ['Regulatory and safety sections', 'Classification with its arithmetic, and the safety documentation that follows', 'Derived, not asserted, throughout.'],
        ['Efficacy evidence plan', 'What would be required, at what replication, to support each claim', 'Planned, not performed; the number of trials is computed from the variability and the difference to be shown.'],
        ['Claim-evidence table', 'Every substantive claim in the dossier against its referent', 'The deliverable that makes the whole thing auditable.'],
        ['Gap register', 'Every gap, the work that would fill it, its duration and its cost', 'And the critical path through them.']],
      method: [['Fix one design basis and never deviate from it silently', 'Volume, batch size, pack, price, plant, written once and referenced', 'Once and referenced; a dossier with two inconsistent volume assumptions is the defect a reviewer finds in the first hour.'],
        ['Work forward through the capstone chapters', 'Concept, specification, process, documentation, regulatory, evidence', 'In that order, because each depends on the one before and reordering produces rework.'],
        ['Derive rather than assert, everywhere', 'Every limit, every classification, every capability, computed', 'With the arithmetic in an appendix and the result in the body.'],
        ['Mark the gaps as you go', 'Each one registered when it is found, not collected at the end', 'As you go, because a gap found and not registered becomes an assumption by Friday.'],
        ['Build the claim-evidence table while writing', 'Each claim numbered and referenced as it is written', 'While writing, as the technical report lesson insists; built afterwards it is an audit and takes three times as long.'],
        ['Reconcile the numbers independently', 'Recompute every worked figure by a second route', 'The academy own practice, applied to the learner own dossier.'],
        ['Run the handover test', 'Give it to somebody who has not seen it and ask them what they would do next', 'The test that finds what is missing, and the only one that finds the things the author cannot see.']],
      mats: [['None', 'The whole academy, a document set and a design basis', '—', 'Clause 7.11 category five. No product is made and none of the registered gaps is filled with invented data.']],
      assess: [['One design basis, consistent across every section, reconciled explicitly', 'The first thing a reviewer checks.'],
        ['Every limit, classification and capability derived with the arithmetic shown', 'No assertions.'],
        ['Claim-evidence table complete, with assumptions flagged', 'The auditability criterion.'],
        ['Gap register complete, with duration and cost, and no gap filled with invented data', 'The honesty criterion and a pass condition.'],
        ['Handover test performed and its findings acted on', 'The criterion that tests the dossier as a dossier.']],
      safety: ['No material. The product is fictitious and is labelled as fictitious throughout.',
        'The dossier contains no synthesis route and no formulation recipe for any real product. It contains a formulation design record for a fictitious product, in which components are named by function and by class and the composition is illustrative, which is what the academy teaches and the boundary it does not cross.',
        'No study conclusion is invented. Every section requiring a study that has not been done is a registered gap, named, costed and scheduled.',
        'The dossier states on its first page that it is an educational exercise, that it is not a registration submission, and that manufacture, registration and application of any real product are licensed activities carried out by qualified people under regulatory authority.'],
      calc: ['apgma-batch', 'apgma-ghs', 'apgma-shelf', 'apgma-ai-loading', 'apgma-premix'],
      lessons: [['capstone', 'product-specification'], ['capstone', 'formulation-design-record'],
        ['capstone', 'process-design'], ['capstone', 'quality-planning'],
        ['capstone', 'regulatory-classification'], ['capstone', 'technical-report']],
      limits: ['A fictitious product. Every composition is illustrative and is marked as such.',
        'Most of the evidence sections are registered gaps, which is the correct and honest outcome; a dossier with few gaps has invented data and fails.',
        'Not a registration submission and not a development that could be executed as written, which the front matter states.']
    });

  /* ------------------------------------------------------------------ P32 */
  P('APG-P32', 'manufacturing-facility-proposal', 'Professional Manufacturing Facility Proposal', 'bi-send-check',
    'The case, made to people who will decide, and defended', 'Industrial engineering documentation exercise',
    'capstone', 'Advanced', '8 weeks',
    'The final project of the academy: a proposal for a manufacturing facility, written for a decision ' +
    'audience rather than for an examiner, presented and defended. It draws P13, P19, P20, P29, P30 and ' +
    'P31 together and asks for what none of them asks for, which is a document somebody would act on. ' +
    'The difference is not length and it is not polish. It is that the proposal states the decision ' +
    'required, what it depends on, what the pessimistic case looks like, and what should be established ' +
    'before the money is committed — and that the author can defend all four under questioning.',
    {
      aim: ['What decision is being asked for, by whom, and by when?',
        'What does the recommendation depend on, and what happens at the pessimistic end of each dependency?',
        'What should be established before commitment, at what cost, against what exposure?',
        'Can every number in the proposal be defended, and does the author know which ones cannot?'],
      deliver: [['Executive summary', 'The decision required, the recommendation, the basis and the conditions, in one page', 'One page, conclusion first, as the technical report lesson requires.'],
        ['The proposal', 'Market, product, technical concept, capital, operating cost, financial case, risk, implementation', 'Each section reusing the earlier projects rather than rebuilding them, reconciled explicitly.'],
        ['Sensitivity and pessimistic case', 'The tornado, the dominant assumptions, and the outcome at the low end of each', 'Presented rather than appended, because it is the part the decision rests on.'],
        ['Pre-commitment programme', 'What should be established first, the cost, the duration and the exposure it reduces', 'The deliverable that converts a recommendation into a decision somebody can take.'],
        ['Implementation outline', 'Phases, the critical path including the regulatory timeline, and the decision gates', 'Decision gates, so that the proposal asks for the first commitment rather than for all of it.'],
        ['Presentation', 'Twenty minutes, with the time budget and the back-up slides for the predictable questions', 'To the structure the scientific presentation lesson sets out.'],
        ['Defence record', 'The questions asked, the answers given, and the ones that could not be answered', 'Including the ones that could not be answered, with what would be needed to answer them.']],
      method: [['Identify the audience and the decision', 'Who decides, what they are deciding, and what they need to decide it', 'First. A proposal written without a decision in mind becomes a report.'],
        ['Assemble from the earlier projects', 'Reusing, reconciling, and stating where the figures come from', 'Reconciling explicitly; the commonest defect in an assembled proposal is two sections disagreeing.'],
        ['Lead with the conclusion', 'Executive summary written to be read alone', 'Written to be read alone, because it usually is.'],
        ['Present the sensitivity in the body', 'The tornado and the pessimistic case, not in an appendix', 'In the body, which is an argument about what honesty looks like as much as about layout.'],
        ['Design the pre-commitment programme', 'The research, its cost, its duration, and the exposure it closes', 'With the arithmetic: the research cost against the swing it addresses.'],
        ['Stage the implementation', 'Phases with gates, so each commitment is sized to the knowledge at that point', 'Gates are the structural answer to an uncertain dominant assumption.'],
        ['Prepare the defence', 'Anticipate the predictable questions and prepare the figures that will be examined', 'And prepare the four-part answer for the questions that cannot be answered.'],
        ['Present and record', 'Deliver it; record the questions and the answers, including the failures', 'The record is a deliverable and the failures in it are the most valuable part.']],
      mats: [['None', 'The outputs of the earlier projects and the lessons of the capstone school', '—', 'Clause 7.11 category five. The output is a proposal and a defence.']],
      assess: [['Executive summary states the decision, the recommendation and the conditions in one page', 'Read alone, as a reader would.'],
        ['Figures reconciled across sections, with the reconciliation shown', 'The consistency criterion.'],
        ['Sensitivity and pessimistic case in the body, not appended', 'The honesty criterion.'],
        ['Pre-commitment programme costed against the exposure it reduces', 'The analytical criterion.'],
        ['Defence record includes the questions that could not be answered and what would answer them', 'The criterion that closes the academy.']],
      safety: ['No material. The output is a document and a presentation.',
        'The proposal concerns a facility that would handle hazardous materials, and it carries the safety, environmental and regulatory requirements and their costs as integral parts of the case rather than as an appendix, because a proposal that treats them as an appendix understates what it is proposing.',
        'The proposal is an educational exercise for a fictitious business. It is not an investment proposal, it is not reviewed by anybody with capital at risk, and completing it confers no qualification to build, operate, register or run anything.',
        'The academy boundary is restated on the front page of the proposal: this is a course of study, and manufacture, formulation, registration and application of agricultural inputs are licensed activities carried out by qualified people under regulatory authority.'],
      calc: ['apgma-batch', 'apgma-premix', 'apgma-ghs', 'apgma-shelf'],
      lessons: [['capstone', 'technical-report'], ['capstone', 'scientific-presentation'],
        ['capstone', 'cost-feasibility-defence'], ['capstone', 'final-examination'],
        ['business', 'business-performance'], ['business', 'capital-expenditure']],
      limits: ['A fictitious business and a fictitious product; every figure is traceable to a stated assumption and many of the assumptions are illustrative.',
        'The defence is before an examiner and not before a board with money at stake, which is a different and harder audience, and the project says so.',
        'Completing it demonstrates that the author can structure, justify and defend a development. It does not and cannot authorise them to make, register or apply anything.']
    });

  /* ---- Accessors -------------------------------------------------------- */

  G.projects = PROJECTS;

  G.project = function (key) {
    for (var i = 0; i < PROJECTS.length; i += 1) {
      if (PROJECTS[i].slug === key || PROJECTS[i].id === key) return PROJECTS[i];
    }
    return null;
  };

  G.count = function () { return PROJECTS.length; };

  G.ofSchool = function (slug) {
    return PROJECTS.filter(function (p) { return p.school === slug; });
  };

  G.categories = function () {
    var out = {};
    PROJECTS.forEach(function (p) { out[p.cat] = (out[p.cat] || 0) + 1; });
    return out;
  };

  G.ofCategory = function (cat) {
    return PROJECTS.filter(function (p) { return p.cat === cat; });
  };

  /* The three projects that require a real laboratory and a qualified supervisor, and the one
     category in which a hazardous material appears at all. The projects page lists them apart,
     because a learner should know which three they are before starting any of them. */
  G.supervised = function () {
    return G.ofCategory('Supervised professional laboratory activity');
  };

  G.calcIds = function () {
    var seen = {}, out = [];
    PROJECTS.forEach(function (p) {
      (p.calc || []).forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(id); } });
    });
    return out;
  };

  G.selfCheck = function () {
    var errs = [], seen = {};
    var S = AR.apgmaSrs;
    var cats = {};
    if (S) S.practicalCategories.forEach(function (c) { cats[c[0]] = 1; });
    PROJECTS.forEach(function (p) {
      if (seen[p.id]) errs.push('duplicate project id ' + p.id);
      seen[p.id] = 1;
      if (S && !cats[p.cat]) errs.push(p.id + ': category "' + p.cat + '" is not one of clause 7.11');
      if (!p.aim.length) errs.push(p.id + ' has no aims');
      if (!p.deliver.length) errs.push(p.id + ' has no deliverables');
      if (!p.method.length) errs.push(p.id + ' has no method');
      if (!p.assess.length) errs.push(p.id + ' has no assessment criteria');
      if (!p.safety.length) errs.push(p.id + ' has no safety statement');
      if (!p.limits.length) errs.push(p.id + ' has no limits statement');
      if (AR.apgma) {
        p.lessons.forEach(function (pair) {
          if (!AR.apgma.lesson(pair[0], pair[1])) {
            errs.push(p.id + ': no lesson ' + pair[0] + '/' + pair[1]);
          }
        });
      }
      if (AR.calc && AR.calc.get) {
        (p.calc || []).forEach(function (id) {
          if (!AR.calc.get(id)) errs.push(p.id + ': unknown calculator ' + id);
        });
      }
    });
    if (S && PROJECTS.length !== S.projectCount()) {
      errs.push('projects: ' + PROJECTS.length + ', specification names ' + S.projectCount());
    }
    /* Clause 6 gives two projects per school; a school with a different number means one was
       dropped or doubled, which is the kind of error nobody notices by reading. */
    if (AR.apgma) {
      AR.apgma.schools.forEach(function (sc) {
        var n = G.ofSchool(sc.slug).length;
        if (n !== 2) errs.push('school ' + sc.code + ' has ' + n + ' projects, not 2');
      });
    }
    return errs;
  };

  var problems = G.selfCheck();
  if (problems.length) {
    throw new Error('data-apgma-projects.js self-check failed (' + problems.length + '): ' +
      problems.slice(0, 8).join('; '));
  }

  AR.apgmaProj = G;
}());
