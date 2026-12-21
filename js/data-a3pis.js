/* AgroRobot Academy — A3PIS Agricultural 3D Printing Academy: curriculum and lessons.

   A3PIS specifies a system and contains no curriculum. The nine courses and fifty-one lessons
   below are this site's own, built over the document's twenty-four functional modules: every
   lesson names the module it is built from, and the module requirement lists it teaches are
   reproduced verbatim in js/data-a3pis-srs.js. Where a lesson states an engineering fact that the
   document does not — a bond-strength mechanism, an emitter exponent, a flow limit — the fact
   comes from a reference in the catalogue and the reference is named on the lesson.

   Nothing here claims the system was built. The academy teaches it, calculates what can be
   calculated deterministically, and generates the hardware and software artefacts that a page
   running from a file system can honestly generate. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = {};

  /* Lesson builder. `n` is the number within the course, `t` the title, `x` the one-line summary
     that the index pages show, and `o` everything else. */
  function L(n, t, x, o) {
    o = o || {}; o.n = n; o.t = t; o.x = x; return o;
  }
  /* Course builder. Lesson ids are assigned here rather than typed, so they can never disagree
     with the order the lessons are read in. */
  function C(code, slug, title, icon, part, modules, level, about, arch, lessons) {
    lessons.forEach(function (m, i) {
      m.id = code + '-' + (i + 1 < 10 ? '0' : '') + (i + 1);
      m.course = slug;
    });
    return { code: code, slug: slug, title: title, icon: icon, part: part, modules: modules,
      level: level, about: about, arch: arch, lessons: lessons, n: lessons.length };
  }

  var COURSES = [];

  /* ================================================================ C01 foundations */
  COURSES.push(C('A3P-C01', 'foundations', 'Foundations of Agricultural Additive Manufacturing',
    'bi-box', 'Part I', 'Modules 01, 22, 24', 'Beginner',
    'What additive manufacturing is as a process, what it is good for on a farm and what it is ' +
    'bad at, and what a fully offline engineering platform has to carry before anybody can design ' +
    'anything. Nothing in this course needs a printer. Everything after it assumes one exists.',
    'stack', [
      L(1, 'What Additive Manufacturing Is',
        'The seven process families, why material extrusion is the one A3PIS starts with, and what ' +
        'the farm actually gains.',
        { mod: 'Module 01',
          topics: ['Additive, subtractive and formative processes.', 'The seven process families.',
            'Material extrusion in outline.', 'Why A3PIS begins with FDM/FFF.',
            'What a farm can make and what it cannot.', 'Replacement parts versus new design.',
            'Distributed manufacturing.', 'The A3PIS system in one page.'],
          svg: 'families',
          pts: ['Additive processes buy geometric freedom and pay for it in anisotropy, surface ' +
              'finish and rate. Every lesson in this academy is a consequence of that trade.',
            'A3PIS names FDM/FFF as the first fully integrated technology and the others as later ' +
              'phases. That is not timidity: extrusion is the only family whose consumables, ' +
              'safety case and failure modes a farm workshop can own outright.',
            'The economic case for printing on a farm is not unit cost. It is the cost of the ' +
              'tractor standing still, which is why the literature on distributed manufacturing ' +
              'measures return on investment per household rather than per part.'],
          ref: ['gibson2015', 'kharat2023', 'wittbrodt2013', 'petersen2017', 'pearce2010'],
          project: 'A3P-P1',
          calc: ['a3p-material-cost'],
          ex: 'Level 1. List ten parts that have failed on equipment you can actually see. For ' +
            'each, write the material, the function the part performs, and whether the loading is ' +
            'mainly tensile, bearing, sealing or cosmetic. Then mark the ones a polymer extrusion ' +
            'process could replace without changing the function. Judged on how few you mark.',
          q: [{ q: 'Why does A3PIS make FDM/FFF the first integrated technology rather than ' +
              'resin or powder?',
            o: ['Because it is the newest', 'Because its consumables, ventilation and failure ' +
              'modes are the ones a workshop can manage without a separate safety case, which is ' +
              'exactly what the specification says the other families each require',
              'Because it is the most accurate', 'Because resin cannot make agricultural parts'],
            a: 1,
            why: 'Section 9.4 puts SLA, SLS, metal and food printing in a later phase and requires ' +
              'separate equipment safety, material qualification and operational validation for ' +
              'each.' },
            { q: 'A printed bracket costs more per unit than a bought one. What makes printing it ' +
                'the cheaper decision?',
              o: ['It never is', 'That the bought one arrives in eleven days and the machine it ' +
                'belongs to earns nothing while it waits', 'Printed parts are always stronger',
                'The farm can sell the file'],
              a: 1,
              why: 'Distributed manufacturing economics are dominated by availability, not by unit ' +
                'cost; the life-cycle analyses in the catalogue measure exactly this.' }] }),
      L(2, 'The Material Extrusion Process',
        'What happens between the spool and the part: melting, extrusion, deposition, bonding and ' +
        'solidification.',
        { mod: 'Module 01',
          topics: ['Filament feed and the drive.', 'Melting in the hot end.', 'Pressure and flow.',
            'Deposition and the deposited road.', 'Neck growth and bonding.',
            'Cooling and solidification.', 'Why the process is anisotropic.',
            'The five parameters that matter most.'],
          svg: 'extrusion',
          pts: ['The part is a stack of welds. Strength across layers is the strength of a ' +
              'polymer weld formed in a fraction of a second, which is why interlayer strength is ' +
              'reported as a fraction of in-plane strength rather than as a material property.',
            'Bond formation is driven by the time the interface spends above the glass transition ' +
              'temperature: wetting, then neck growth, then molecular diffusion across the ' +
              'interface. Everything that keeps the interface hot for longer helps.',
            'Anisotropy is not a defect to be eliminated. It is a design input, and the ' +
              'orientation decision in a later lesson is where it gets used.'],
          ref: ['bellehumeur2004', 'sun2008', 'coogan2017', 'turner2014', 'turner2015', 'yin2018'],
          project: 'A3P-P5',
          calc: ['a3p-flow-limit', 'a3p-filament-length'],
          f: { n: 'Volumetric flow through the nozzle', e: 'Q = w · h · v',
            where: [['Q', 'volumetric flow rate', 'mm³/s'],
              ['w', 'extrusion width, normally 1.0 to 1.2 times the nozzle diameter', 'mm'],
              ['h', 'layer height', 'mm'], ['v', 'print speed along the path', 'mm/s']],
            ex: 'A 0.4 mm nozzle run at 0.45 mm extrusion width and 0.2 mm layer height at ' +
              '60 mm/s asks for 5.4 mm³/s. A stock hot end melts somewhere between 8 and ' +
              '12 mm³/s, so the setting is comfortable; raising the speed to 150 mm/s asks for ' +
              '13.5 mm³/s and the extruder will skip or under-extrude long before the motion ' +
              'system complains.',
            assume: 'The relation assumes the deposited road fully fills the rectangle of width ' +
              'and height, which is an idealisation: real roads have rounded sides, so the true ' +
              'cross-section is usually a few per cent smaller. The melting limit of a given hot ' +
              'end is a measured quantity and varies with material, temperature and filament ' +
              'diameter; the figures quoted here are illustrative and must be measured for the ' +
              'machine in front of you.' },
          ex: 'Level 2. Measure the volumetric limit of one hot end. Print the same single-wall ' +
            'tube at a fixed layer height and a series of speeds, weigh each, and plot measured ' +
            'mass against the mass the flow equation predicts. The speed at which the two diverge ' +
            'is the limit. Judged on the plot having a visible knee and on your having weighed ' +
            'rather than guessed.',
          q: [{ q: 'Interlayer strength is reported as a fraction of in-plane strength. Why not ' +
              'as a material property?',
            o: ['Because nobody has measured it', 'Because it is the strength of a weld formed by ' +
              'the process, so it depends on temperature, speed, cooling and layer time rather ' +
              'than on the polymer alone', 'Because the layers do not actually bond',
              'Because standards forbid it'],
            a: 1,
            why: 'The bond-formation literature treats the interface as a coalescence problem ' +
              'driven by time above the glass transition, not as a property of the bulk polymer.' },
            { q: 'A part must be stronger across the layer direction. Which change helps most ' +
                'per unit of effort?',
              o: ['A larger nozzle', 'Raising the chamber or nozzle temperature and lengthening ' +
                'the time the interface stays hot', 'Printing faster', 'More infill'],
              a: 1,
              why: 'Bond strength is governed by time above the glass transition temperature; ' +
                'infill adds material in the wrong direction.' }] }),
      L(3, 'What the Farm Needs Printed',
        'Six design domains from the specification, and the honest boundary between a printed ' +
        'part and a part that must not be printed.',
        { mod: 'Module 01',
          topics: ['Crop equipment.', 'Irrigation components.', 'Greenhouse fittings.',
            'Hydroponic and aeroponic parts.', 'Livestock and poultry equipment.',
            'Robotics components.', 'Parts that must not be printed.',
            'Food contact and chemical contact.'],
          svg: 'domains',
          pts: ['The document names six design studios, and they are not arbitrary: each has a ' +
              'different dominant failure mode — wear, pressure, ultraviolet, hygiene, impact ' +
              'and fatigue — and therefore a different material decision.',
            'Pressure-bearing, load-bearing-in-a-lifting-path, and food-contact parts are the ' +
              'three categories where a printed replacement needs qualification rather than ' +
              'confidence. The academy says so in every lesson that touches them.',
            'Layer lines are a hygiene problem before they are a cosmetic one. The cleanability ' +
              'literature on structured surfaces is the reason food-contact printed parts are ' +
              'treated as a separate case throughout.'],
          ref: ['kharat2023', 'vanderwalt2022', 'hanisch2022', 'oskui2015', 'gu2020'],
          project: 'A3P-P3',
          ex: 'Level 2. Take the six domains and write one part per domain that you would print ' +
            'and one you would refuse, with the reason for the refusal in engineering terms rather ' +
            'than in caution. Judged on the refusals: "it might break" is not a reason, "it is in ' +
            'the lifting path and the interlayer strength is a weld I cannot inspect" is.',
          q: [{ q: 'Why is a food-contact printed part treated as a separate case?',
            o: ['Because it looks worse', 'Because the layer structure gives bacteria shelter that ' +
              'a smooth moulded surface does not, and because unreacted process chemistry can ' +
              'migrate — both are measured problems, not precautions',
              'Because printing is dirty', 'Because the plastics are different'],
            a: 1,
            why: 'Both the cleanability work on macro-structured surfaces and the toxicity and ' +
              'migration work on printed parts are in the reference catalogue for this lesson.' },
            { q: 'Which of these printed parts needs qualification rather than judgement?',
              o: ['A cable clip', 'A pressurised irrigation fitting on a 4 bar line',
                'A seed-tray label', 'A sensor housing'],
              a: 1,
              why: 'A pressure boundary fails suddenly and the stored energy is released at once; ' +
                'the hoop-stress calculator in this academy is the first step, and a pressure ' +
                'test is the second.' }] }),
      L(4, 'The Offline Knowledge Repository',
        'Module 22: what an engineering platform with no internet has to carry, and how it stays ' +
        'trustworthy.',
        { mod: 'Module 22',
          topics: ['Material datasheets.', 'Engineering standards references.',
            'Printer documentation.', 'Maintenance procedures.', 'Design guidelines.',
            'Calculation references.', 'Versioning and checksums.', 'Searchability offline.',
            'What must never be cached.'],
          svg: 'repository',
          pts: ['An offline platform is only as good as what it brought with it. The repository ' +
              'is not a nicety: without the datasheet, the material row in the database is a name ' +
              'and a price.',
            'Every stored engineering file gets a checksum and a version. A file whose integrity ' +
              'cannot be demonstrated is not an engineering record, and a restored backup that ' +
              'nobody hashed is not a restoration.',
            'This site is itself an offline repository, which is why every reference here carries ' +
              'a DOI rather than a URL: the identifier survives, the link does not.'],
          ref: ['pearce2012', 'gibson2015', 'ashby2011'],
          project: 'A3P-P4',
          ex: 'Level 2. Build the minimum offline repository for one printer and one material: ' +
            'the material datasheet, the printer manual, the maintenance schedule, the slicing ' +
            'profile, and a checksum file covering all of them. Verify the checksums from a ' +
            'different machine. Judged on the verification being done, not the folder existing.',
          q: [{ q: 'Why does every stored engineering file need a checksum?',
            o: ['To save space', 'Because a silent corruption in a STEP or G-code file produces a ' +
              'plausible wrong part rather than an error, and the checksum is the only cheap way ' +
              'to notice', 'Because the law requires it', 'To make search faster'],
            a: 1,
            why: 'Section 6.4 requires the database to hold storage identifiers and checksums for ' +
              'binary engineering files precisely because corruption is otherwise invisible.' },
            { q: 'A reference is stored with a URL and no DOI. What is the engineering problem?',
              o: ['URLs are long', 'The URL identifies a location that can move or vanish, while ' +
                'a DOI identifies the work itself — and an offline repository cannot follow a ' +
                'redirect', 'Nothing', 'URLs cannot be printed'],
              a: 1,
              why: 'Offline means the link cannot be resolved later; the identifier has to be ' +
                'self-sufficient.' }] }),
      L(5, 'Roles, Permissions and the Dashboard',
        'Modules 01 and 24: fourteen roles, fourteen permission areas, and why the designer must ' +
        'not be the approver.',
        { mod: 'Module 24',
          topics: ['The fourteen user roles.', 'The fourteen permission areas.',
            'Role-based access control in outline.', 'Dashboard views per role.',
            'Approval separation.', 'Audit logging.', 'System settings.',
            'Administrative access control.'],
          svg: 'roles',
          pts: ['Fourteen roles against fourteen permission areas is a matrix, and the matrix is ' +
              'the specification. A role list without the permission list it maps onto is ' +
              'decoration.',
            'The separation that carries the engineering weight is between creating geometry and ' +
              'approving it. Sections 4.4 and 8.4 both require that an AI proposal, and anything ' +
              'derived from one, stays unapproved until a person with the approval permission ' +
              'signs it.',
            'Audit logging is what makes an approval mean something a year later. An approval ' +
              'with no record of who, when and against which version is a conversation, not a ' +
              'control.'],
          ref: ['gibson2015', 'thompson2016'],
          project: 'A3P-P4',
          ex: 'Level 3. Draw the full fourteen-by-fourteen permission matrix for a workshop of ' +
            'four people, assigning each person the roles they would really hold. Then find every ' +
            'cell where one person can both create and approve the same artefact, and write what ' +
            'you would do about it when there is nobody else to ask. Judged on the answer being ' +
            'a procedure rather than a hope.',
          q: [{ q: 'Why must the engineer who creates a design not also approve it?',
            o: ['Because engineers are careless', 'Because approval is a second independent ' +
              'judgement, and a judgement made by the same person against their own work is the ' +
              'same judgement written twice', 'Because the software forbids it',
              'Because approval takes longer'],
            a: 1,
            why: 'The value of an approval step is the independence, not the signature.' },
            { q: 'What makes an audit log an engineering control rather than a log file?',
              o: ['Its size', 'That it records who acted, when, and against which version, so an ' +
                'approval can be reconstructed after the person has left', 'That it is encrypted',
                'That it is backed up'],
              a: 1,
              why: 'Reconstructability is the whole point; section 17.1 lists auditability ' +
                'alongside access control for that reason.' }] })
    ]));

  /* ================================================================ C02 geometry */
  COURSES.push(C('A3P-C02', 'geometry', 'Geometry and the CAD Kernel', 'bi-bounding-box',
    'Part II', 'Module 02', 'Intermediate',
    'How a solid is represented, why there are two incompatible representations and not one, what ' +
    'a geometry kernel actually guarantees, and what has to be true of a mesh before it can be ' +
    'printed. This is the course that makes the difference between a model that looks right and a ' +
    'model that is right.',
    'kernel', [
      L(1, 'Representations for Solids',
        'Boundary representation, constructive solid geometry and meshes: three answers to the ' +
        'same question, with different guarantees.',
        { mod: 'Module 02',
          topics: ['What a solid model has to answer.', 'Boundary representation.',
            'Constructive solid geometry.', 'Polygon meshes.', 'Exact versus approximate.',
            'Topology and geometry as separate things.', 'Validity.',
            'Why A3PIS names Open CASCADE as authoritative.'],
          svg: 'brep',
          pts: ['A solid model exists to answer one question reliably: is this point inside the ' +
              'solid? Boundary representation answers it from an exact surface description; a ' +
              'mesh answers it from a triangulation, which is an approximation with a tolerance.',
            'Topology and geometry are separate. The topology says which face borders which edge; ' +
              'the geometry says where that edge is in space. Most CAD failures are topological ' +
              'and look geometric.',
            'A3PIS makes Open CASCADE authoritative and Three.js a viewer, which is the right way ' +
              'round. The viewer may triangulate freely because nothing is decided from the ' +
              'triangles.'],
          ref: ['requicha1980', 'keyser2000', 'livesu2017'],
          project: 'A3P-P4',
          ex: 'Level 2. Take one simple part and describe it three ways: as a CSG tree of ' +
            'primitives and boolean operations, as a list of faces with their surface types, and ' +
            'as a triangle count at two different tolerances. State which of the three you could ' +
            'edit a dimension in. Judged on noticing that only one of them has a dimension to edit.',
          q: [{ q: 'Why is a mesh not a substitute for a boundary representation in a CAD kernel?',
            o: ['Meshes are larger', 'Because a mesh is an approximation with a tolerance baked ' +
              'in, so a dimension taken from it is only as true as the tolerance, and the original ' +
              'surfaces are gone', 'Because meshes cannot be rendered',
              'Because meshes have no topology'],
            a: 1,
            why: 'Once a cylinder becomes triangles, the fact that it was a cylinder of a known ' +
              'radius is not recoverable without fitting.' },
            { q: 'A model opens and renders, but a boolean subtraction fails. What is the most ' +
                'likely cause?',
              o: ['The renderer', 'A topological defect — an edge that does not close, a face ' +
                'with an inconsistent orientation — which rendering tolerates and a kernel does ' +
                'not', 'Too many triangles', 'The units'],
              a: 1,
              why: 'Rendering only needs facets to shade; a boolean needs a watertight, ' +
                'consistently oriented boundary.' }] }),
      L(2, 'Parametric Modelling and Feature History',
        'Sketches, constraints, features and the history tree, and why a parametric model is a ' +
        'program.',
        { mod: 'Module 02',
          topics: ['Sketch geometry.', 'Geometric and dimensional constraints.',
            'Degrees of freedom.', 'Extrude, revolve, sweep and loft.',
            'Fillets, chamfers and shells.', 'Patterns and mirrors.', 'The feature tree.',
            'Rebuild failures and why they happen.'],
          svg: 'parametric',
          pts: ['A fully constrained sketch has zero degrees of freedom, and counting them is the ' +
              'only reliable way to know. A sketch that looks fixed and is not will move when a ' +
              'dimension upstream of it changes.',
            'The feature tree is a program whose variables are dimensions. Like any program it ' +
              'can be written so that changing one input breaks everything downstream, and that ' +
              'is a design decision made by whoever ordered the features.',
            'A3PIS requires parametric feature history as a stored entity, which means the ' +
              'history is part of the engineering record and not a private convenience of the ' +
              'person who modelled it.'],
          ref: ['requicha1980', 'thompson2016'],
          project: 'A3P-P4',
          ex: 'Level 3. Model one agricultural bracket parametrically, then change the three ' +
            'dimensions a real user would change — the bolt spacing, the plate thickness and the ' +
            'overall length — and record which features fail. Reorder the tree to survive all ' +
            'three. Judged on the reordering being deliberate and explained.',
          q: [{ q: 'What does it mean for a sketch to be fully constrained?',
            o: ['It has no gaps', 'That its degrees of freedom are zero, so no point in it can ' +
              'move without a dimension or constraint changing',
              'That it has been dimensioned', 'That it is closed'],
            a: 1,
            why: 'Dimensions can be present and still leave freedom; the count is the test.' },
            { q: 'Why does A3PIS store feature history as a database entity?',
              o: ['To save disk space', 'Because the history is how the part can be changed and ' +
                'audited later, so it is an engineering record rather than a private file',
                'Because Open CASCADE requires it', 'To speed up rendering'],
              a: 1,
              why: 'Section 6.3 lists cad_features alongside cad_models for exactly this reason.' }] }),
      L(3, 'Assemblies, Units and Measurement',
        'Assembly structure, component instances, and the unit discipline that stops a part being ' +
        'a thousand times too big.',
        { mod: 'Module 02',
          topics: ['Assembly trees and component instances.', 'Mates and degrees of freedom.',
            'Interference checking.', 'Bills of materials from assemblies.', 'Unit systems.',
            'Unit conversion at import.', 'Engineering measurements.', 'Tolerance stack-up.'],
          svg: 'assembly',
          pts: ['An assembly is a tree of instances, not of copies. Editing the part edits every ' +
              'instance, and that is the whole value and the whole danger.',
            'STL carries no units. A model exported in inches and imported as millimetres is a ' +
              'part 25.4 times too small, and nothing in the file will tell you — which is why ' +
              'A3PIS requires unit management as a first-class CAD requirement.',
            'Tolerance stack-up is arithmetic, and it is the arithmetic that decides whether an ' +
              'assembly of printed parts goes together. Worst-case stacking is pessimistic and ' +
              'statistical stacking is optimistic; say which you used.'],
          ref: ['requicha1980', 'mohamed2017', 'mishra2023'],
          project: 'A3P-P4',
          calc: ['a3p-tolerance'],
          f: { n: 'Worst-case and statistical tolerance stack', e: 'T_wc = Σ|t_i|   and   T_rss = √(Σ t_i²)',
            where: [['T_wc', 'worst-case stack: every part at its extreme in the same direction', 'mm'],
              ['T_rss', 'root-sum-square stack, for independent and roughly normal deviations', 'mm'],
              ['t_i', 'tolerance of the i-th contributing dimension', 'mm']],
            ex: 'Four printed spacers each held to ±0.15 mm stack to ±0.60 mm worst case and ' +
              '±0.30 mm root-sum-square. If the gap they have to fit into is 0.45 mm, the ' +
              'worst-case answer says the assembly cannot be guaranteed and the statistical answer ' +
              'says most of them will fit. Both are true, and which one you may use depends ' +
              'entirely on whether a non-fitting assembly is an inconvenience or a failure.',
            assume: 'The root-sum-square form assumes the contributing deviations are independent ' +
              'and approximately normally distributed. Printed dimensions often violate both: ' +
              'parts from one build share a thermal history, so their deviations are correlated, ' +
              'and shrinkage gives a biased rather than centred distribution. Where the ' +
              'deviations are correlated the worst-case form is the only defensible one.' },
          ex: 'Level 3. Measure ten nominally identical printed spacers with a micrometer, ' +
            'compute the mean and the standard deviation, and compare the measured spread with ' +
            'both stack formulae for a four-part assembly. Judged on reporting the bias as well ' +
            'as the spread.',
          q: [{ q: 'An STL exported in inches is imported as millimetres. What happens?',
            o: ['The import fails', 'The part is silently 25.4 times too small, because STL ' +
              'carries no unit declaration at all', 'The units are converted automatically',
              'The triangles are corrupted'],
            a: 1,
            why: 'This is the reason unit management appears in the CAD requirements of §5.1.' },
            { q: 'Why can root-sum-square stacking be the wrong tool for printed parts?',
              o: ['It is harder to compute', 'Because parts from one build share a thermal ' +
                'history, so their deviations are correlated rather than independent, and the ' +
                'formula assumes independence', 'Because printed parts have no tolerance',
                'Because it gives a larger answer'],
              a: 1,
              why: 'Correlation breaks the statistical assumption and the worst-case form has to ' +
                'be used.' }] }),
      L(4, 'Meshes, Validity and Repair',
        'Watertightness, the Euler relation, orientation and the defects that make a file ' +
        'unprintable.',
        { mod: 'Module 02',
          topics: ['Triangle soup versus a mesh.', 'Watertight and manifold.',
            'The Euler characteristic.', 'Normal orientation.', 'Degenerate triangles.',
            'Duplicate vertices and T-junctions.', 'Self-intersection.', 'Repair strategies.',
            'What repair cannot fix.'],
          svg: 'mesh',
          pts: ['For a closed, orientable surface of genus g, the Euler relation V − E + F = 2 − 2g ' +
              'holds, and for a triangulated closed surface 2E = 3F. Together they give a ' +
              'cheap arithmetic test that catches a large class of defects before anything is ' +
              'sliced.',
            'Repair is not a single operation. Hole filling, orientation correction and ' +
              'self-intersection removal are different problems with different failure modes, and ' +
              'the literature treats them separately for good reason.',
            'There are defects no repair can fix, because the information is not in the file. A ' +
              'mesh that is missing a wall does not say how thick the wall was.'],
          ref: ['attene2013', 'ju2004', 'livesu2017'],
          project: 'A3P-P4',
          calc: ['a3p-layer-count'],
          f: { n: 'Euler test for a closed triangulated surface', e: 'V − E + F = 2 − 2g,  with  2E = 3F',
            where: [['V', 'vertex count', '—'], ['E', 'edge count', '—'],
              ['F', 'triangle count', '—'], ['g', 'genus: the number of handles through the solid', '—']],
            ex: 'A closed triangulated sphere has genus 0, so V − E + F = 2. Take a mesh with ' +
              '5 002 vertices and 10 000 triangles: 2E = 3F gives E = 15 000, and ' +
              '5 002 − 15 000 + 10 000 = 2. It passes. A mesh of 5 000 vertices and the same ' +
              '10 000 triangles gives 0, which means two vertices are duplicated or a boundary is ' +
              'open — and that is a result you get from three integers, before opening a slicer.',
            assume: 'The relation holds only for a closed, orientable, connected surface, and the ' +
              'identity 2E = 3F only when every edge is shared by exactly two triangles. A mesh ' +
              'in several disconnected shells needs the relation applied per shell. Passing the ' +
              'test does not prove the mesh is printable: self-intersection and inverted normals ' +
              'both leave the counts intact.' },
          ex: 'Level 4. Write or use a checker that reports vertex, edge and triangle counts, ' +
            'the genus implied by the Euler relation, the number of boundary edges, the number of ' +
            'degenerate triangles and the number of inconsistently oriented faces, and run it on ' +
            'five models from any public library. Judged on the report naming what it cannot ' +
            'detect as well as what it did.',
          q: [{ q: 'A mesh passes the Euler test. Is it printable?',
            o: ['Yes', 'Not necessarily — self-intersecting geometry and inverted normals leave ' +
              'the counts unchanged', 'Only if it is a sphere', 'Only after repair'],
            a: 1,
            why: 'The test is a cheap necessary condition, not a sufficient one.' },
            { q: 'Why can no repair algorithm restore a missing wall thickness?',
              o: ['Because the algorithms are immature', 'Because the information was never in ' +
                'the file — a surface with a hole does not record what was on the other side of ' +
                'it', 'Because it would take too long', 'Because the normals are wrong'],
              a: 1,
              why: 'Repair can close a hole plausibly; it cannot know the designer’s intent.' }] }),
      L(5, 'Exchange Formats and What They Lose',
        'STEP, STL, 3MF, OBJ, AMF, DXF and glTF: twelve formats, and what each one throws away.',
        { mod: 'Module 02',
          topics: ['STEP and exact geometry.', 'IGES and its surfaces.', 'STL and its silence.',
            '3MF and what it adds.', 'OBJ and materials.', 'AMF.', 'DXF for drawings.',
            'SVG for two-dimensional output.', 'GLB and glTF for viewing.',
            'Preserving the original and the export.'],
          svg: 'formats',
          pts: ['Every exchange is a lossy translation unless both ends share a representation. ' +
              'STEP to STL loses the surfaces; STL to STEP cannot get them back.',
            'STL carries no units, no colour, no material and no metadata — only triangles. 3MF ' +
              'was designed to carry the rest, which is why the specification lists both.',
            'A3PIS requires the original engineering file to be preserved alongside every export, ' +
              'and that is the only policy that survives a format being superseded.'],
          ref: ['livesu2017', 'oropallo2015', 'gibson2015'],
          project: 'A3P-P4',
          ex: 'Level 3. Take one parametric model and round-trip it: native to STEP to native, ' +
            'and native to STL to a mesh editor and back. Measure the same three dimensions at ' +
            'each stage and tabulate the loss. Judged on the table showing where the loss is zero ' +
            'and where it is not.',
          q: [{ q: 'Why does the specification require the original file to be kept as well as ' +
              'the export?',
            o: ['For backup', 'Because the export is lossy and cannot be promoted back to the ' +
              'original, so discarding the original discards the ability to change the part',
              'Because exports expire', 'To satisfy the database schema'],
            a: 1,
            why: 'Section 11 states the requirement in exactly those terms.' },
            { q: 'What does 3MF carry that STL does not?',
              o: ['Nothing', 'Units, colour, materials, multiple objects and metadata, which STL ' +
                'has no fields for at all', 'More triangles', 'Exact surfaces'],
              a: 1,
              why: 'STL is a triangle list and nothing else.' }] }),
      L(6, 'Design for Additive Manufacturing',
        'Overhangs, bridges, wall thickness, holes, clearances and the rules that come from the ' +
        'process rather than from taste.',
        { mod: 'Module 02',
          topics: ['Overhang angle and why 45 degrees.', 'Bridging.', 'Minimum wall thickness.',
            'Hole accuracy and the first layer.', 'Clearances for moving parts.',
            'Fillets at the build plate.', 'Avoiding supports by design.',
            'Orientation as a design decision.', 'Designing for the weld, not the material.'],
          svg: 'dfam',
          pts: ['The overhang rule is geometric, not magical: at 45 degrees each layer is ' +
              'supported over half its width by the one below, which is about the least that ' +
              'reliably stays put.',
            'Wall thickness should be an integer multiple of the extrusion width. A 1.1 mm wall ' +
              'printed at 0.45 mm width is two perimeters and a 0.2 mm gap the slicer will either ' +
              'leave empty or fill badly.',
            'The strongest design change available is usually free: reorient the part so the load ' +
              'runs along the roads rather than across the welds.'],
          ref: ['thompson2016', 'zhang2015', 'ahn2002', 'essaid2000', 'ziemian2012'],
          project: 'A3P-P4',
          calc: ['a3p-layer-count', 'a3p-shrinkage'],
          f: { n: 'Staircase error on a sloped surface', e: 'e = h · cos θ',
            where: [['e', 'cusp height: the deviation between the stepped surface and the ' +
              'intended one', 'mm'], ['h', 'layer height', 'mm'],
              ['θ', 'angle of the surface from the build plate', 'degrees']],
            ex: 'A surface at 20 degrees from horizontal printed at 0.2 mm layers has a cusp ' +
              'height of 0.188 mm — nearly the whole layer, because the surface is almost flat ' +
              'and each layer steps a long way sideways. At 70 degrees the same layer height ' +
              'gives 0.068 mm. This is why a dome prints well at its sides and badly at its top, ' +
              'and why adaptive layer height exists.',
            assume: 'The relation is the geometric cusp of an ideal stack of rectangular layers ' +
              'and ignores the rounding of the deposited road, which in practice softens the step ' +
              'a little, and ignores any post-processing. It also assumes a locally planar ' +
              'surface; on a tight convex radius the step is larger than the formula gives.' },
          ex: 'Level 4. Print the same test geometry — a 45 degree overhang, a 30 mm bridge, four ' +
            'wall thicknesses, four hole diameters and four clearance gaps — in one build, measure ' +
            'everything, and write the design rules for your machine as numbers rather than as ' +
            'advice. Judged on the numbers being yours.',
          q: [{ q: 'Why is 45 degrees the conventional overhang limit?',
            o: ['Tradition', 'Because at 45 degrees each layer is supported over half its width ' +
              'by the layer beneath, and less support than that tends to curl or droop',
              'Because slicers cannot compute other angles', 'Because of gravity'],
            a: 1,
            why: 'It is a geometric consequence of the layer offset, which is why the limit shifts ' +
              'with extrusion width and cooling.' },
            { q: 'A wall is specified at 1.1 mm and printed at 0.45 mm extrusion width. What ' +
                'happens?',
              o: ['It prints at 1.1 mm', 'The slicer fits two perimeters at 0.90 mm and must ' +
                'either leave a 0.2 mm gap or widen the roads, so the wall is not 1.1 mm either ' +
                'way', 'It fails to slice', 'It prints at 1.35 mm'],
              a: 1,
              why: 'Wall thicknesses that are not multiples of the extrusion width are resolved by ' +
                'the slicer, not by the designer.' }] })
    ]));

  /* ================================================================ C03 library and assistant */
  COURSES.push(C('A3P-C03', 'library', 'Design Library and the AI Assistant', 'bi-collection',
    'Part III', 'Modules 03, 04', 'Intermediate',
    'A library of approved parametric templates is the most valuable thing a farm workshop can ' +
    'build, and the most dangerous thing to build carelessly. This course covers what belongs in ' +
    'one, what approval means, and the five AI models the specification describes — taught ' +
    'without a model, because this academy ships none.',
    'library', [
      L(1, 'What Belongs in a Design Library',
        'Categories, templates, parameters and the difference between a file store and a library.',
        { mod: 'Module 03',
          topics: ['Design categories.', 'Parametric templates.', 'Parameter ranges and limits.',
            'Validated versus submitted designs.', 'Versioning.', 'Search and classification.',
            'Reuse metrics.', 'Retiring a design.'],
          svg: 'catalogue',
          pts: ['A library is a file store plus three things: a parameter range each template is ' +
              'valid inside, an approval record, and a version history. Without all three it is a ' +
              'folder with ambitions.',
            'The parameter range is the part people forget. A bracket template validated between ' +
              '40 and 120 mm span, used at 300 mm, is not the validated design any more and ' +
              'nothing in the file says so unless somebody wrote the range down.',
            'Retirement matters as much as approval. A template found to fail must be withdrawn ' +
              'in a way that reaches the parts already printed from it, which means the library ' +
              'has to know what was printed from what.'],
          ref: ['thompson2016', 'gibson2015', 'pearce2010'],
          project: 'A3P-P4',
          ex: 'Level 3. Take three parts you have designed and turn them into library entries: ' +
            'parameters with ranges, the approval record naming who validated them and against ' +
            'what evidence, and the version. Then write the withdrawal procedure for one of them. ' +
            'Judged on the ranges being justified rather than generous.',
          q: [{ q: 'What turns a folder of models into a design library?',
            o: ['A search box', 'A validated parameter range, an approval record and a version ' +
              'history for every entry', 'Consistent file names', 'A database'],
            a: 1,
            why: 'Those three are what let a later user know whether the template applies to their ' +
              'case.' },
            { q: 'Why must a library record what was printed from each template?',
              o: ['For billing', 'So that withdrawing a template that has been found to fail can ' +
                'reach the parts already made from it', 'For analytics', 'It need not'],
              a: 1,
              why: 'A withdrawal that does not reach the field is a note to the archive.' }] }),
      L(2, 'Approval, Review and the Engineering Record',
        'Module 03: design approvals as a database entity, and what an approval has to contain to ' +
        'be worth anything.',
        { mod: 'Module 03',
          topics: ['The approval entity.', 'Who may approve.', 'Evidence for an approval.',
            'Approval against a version, not a name.', 'Conditional approval.',
            'Rejection and rework.', 'Expiry and re-review.', 'Audit trail.'],
          svg: 'approval',
          pts: ['An approval attaches to a version, never to a model. "The bracket is approved" ' +
              'is meaningless the moment somebody changes a dimension.',
            'Evidence is what separates approval from permission. A calculation, a test report or ' +
              'a measured sample — something a reviewer could check — has to be part of the ' +
              'record.',
            'Conditional approval is the honest middle ground, and it needs the condition written ' +
              'into the record in a form a later user will actually see.'],
          ref: ['gibson2015', 'thompson2016'],
          project: 'A3P-P4',
          ex: 'Level 3. Write a complete approval record for one printed part: the version, the ' +
            'evidence, the conditions, the approver, the date and the review interval. Then have ' +
            'somebody else try to use the part outside the conditions and see whether the record ' +
            'stopped them. Judged on whether it did.',
          q: [{ q: 'Why does an approval attach to a version rather than to a model?',
            o: ['For tidiness', 'Because any change to the geometry invalidates the evidence the ' +
              'approval rested on, and only a version identifier pins which geometry was judged',
              'Because versions are easier to store', 'Because the database requires it'],
            a: 1,
            why: 'Evidence applies to the thing it was gathered on.' },
            { q: 'What distinguishes an approval from a permission?',
              o: ['Nothing', 'Evidence a reviewer could independently check',
                'The approver’s seniority', 'The date'],
              a: 1,
              why: 'Without checkable evidence, an approval records only that somebody was ' +
                'willing.' }] }),
      L(3, 'What the AI Assistant Is For',
        'Module 04: five models, what each is fed, and the line between a recommendation and a ' +
        'decision.',
        { mod: 'Module 04',
          topics: ['Material recommendation.', 'Design recommendation.',
            'Print failure prediction.', 'Defect detection.', 'Design optimisation.',
            'The engineering assistant.', 'Inputs each model needs.',
            'Recommendation versus decision.'],
          svg: 'aimodels',
          pts: ['Each of the five models is a different problem: a ranking, a classification, a ' +
              'detection, an optimisation and a retrieval. Calling all five "the AI" hides that ' +
              'they fail in different ways.',
            'Section 8.4 is the clause that matters: AI-generated geometry requires engineering ' +
              'validation, AI-generated G-code is not automatically trusted, and ' +
              'safety-critical calculations use validated deterministic methods. A recommender ' +
              'that can commit is not a recommender.',
            'This academy ships no trained model and runs no inference. A model trained on no ' +
              'data from any real printer would be a confident guess wearing the clothes of a ' +
              'measurement, and saying so is more useful than shipping one.'],
          ref: ['delli2018', 'brion2022', 'jin2019', 'baumann2016'],
          project: 'A3P-P5',
          ex: 'Level 3. For each of the five models, write down the dataset it would need, where ' +
            'that data comes from on a real farm, and what the model would do wrong if the data ' +
            'were six months stale. Judged on at least one of your five answers being "it should ' +
            'not be built yet".',
          q: [{ q: 'Why does the specification forbid AI-generated G-code from being trusted ' +
              'automatically?',
            o: ['Because models are slow', 'Because G-code drives heaters and motion directly, so ' +
              'a wrong output is a physical event rather than a bad suggestion',
              'Because G-code is proprietary', 'Because the printer would reject it'],
            a: 1,
            why: 'Clause 8.4 pairs this with the requirement that printer commands be validated ' +
              'and restricted.' },
            { q: 'What is the strongest argument against shipping an untrained model with this ' +
                'academy?',
              o: ['It would be slow', 'That its outputs would look like measurements while being ' +
                'guesses, which is worse than having no output', 'Models are large',
                'Browsers cannot run them'],
              a: 1,
              why: 'A plausible number with no provenance is the failure mode the whole site is ' +
                'built to avoid.' }] }),
      L(4, 'Datasets, Training and the Model Lifecycle',
        'The eleven steps from dataset collection to retraining, and why nine of them are not ' +
        'about the model.',
        { mod: 'Module 04',
          topics: ['Dataset collection.', 'Validation and annotation.', 'Dataset versioning.',
            'Training.', 'Evaluation metrics.', 'Approval.', 'Deployment.',
            'Inference monitoring.', 'Rollback.', 'Retraining.', 'Model checksums.'],
          svg: 'lifecycle',
          pts: ['Of the eleven lifecycle steps the specification lists, only one is training. ' +
              'That ratio is the lesson.',
            'Precision and recall answer different questions and a defect detector has to be ' +
              'tuned for the cost of being wrong in each direction. A false accept ships a bad ' +
              'part; a false reject throws away a good one.',
            'Rollback requires that the previous model version and its checksum still exist. A ' +
              'deployment that overwrote its predecessor has no rollback, only a retrain.'],
          ref: ['delli2018', 'brion2022', 'baumann2016', 'kritzinger2018'],
          project: 'A3P-P5',
          f: { n: 'Precision, recall and their harmonic mean',
            e: 'P = TP/(TP+FP),  R = TP/(TP+FN),  F1 = 2PR/(P+R)',
            where: [['TP', 'true positives: defects correctly flagged', '—'],
              ['FP', 'false positives: good parts flagged as defective', '—'],
              ['FN', 'false negatives: defects missed', '—'],
              ['F1', 'harmonic mean of precision and recall', '—']],
            ex: 'A detector flags 40 parts, of which 30 really are defective, and misses 10 ' +
              'defects. Precision is 0.75, recall is 0.75 and F1 is 0.75. Now move the threshold ' +
              'so it flags 70 parts and catches 38 of the 40 defects: recall rises to 0.95 and ' +
              'precision falls to 0.54. Neither setting is correct in the abstract — it depends ' +
              'entirely on whether a missed defect costs more than a wasted part.',
            assume: 'These metrics assume a fixed threshold and a test set drawn from the same ' +
              'distribution as production, which for a printer changes whenever the material, ' +
              'the profile or the camera position changes. They also ignore the cost asymmetry ' +
              'entirely, which is why §15.4 lists false positive and false negative rates ' +
              'separately rather than reporting F1 alone.' },
          ex: 'Level 4. Build a confusion matrix by hand for any binary decision you make in a ' +
            'workshop — accept or reject a printed part, for instance — by recording your own ' +
            'decisions and then measuring the parts. Compute precision and recall for yourself as ' +
            'the detector. Judged on being honest about your own false accepts.',
          q: [{ q: 'A defect detector is tuned to maximise F1. What has been assumed?',
            o: ['Nothing', 'That a false accept and a false reject cost the same, because the ' +
              'harmonic mean weights precision and recall equally', 'That the data is clean',
              'That the model is accurate'],
            a: 1,
            why: 'F1 is symmetric; real costs rarely are.' },
            { q: 'Why does rollback require the previous model’s checksum?',
              o: ['To save space', 'Because rolling back to a model you cannot verify is ' +
                'rolling back to an unknown model', 'For licensing', 'It does not'],
              a: 1,
              why: 'Clause 8.5 requires model checksums to be verified for this reason.' }] }),
      L(5, 'Optimisation: Topology, Orientation and Support',
        'Where optimisation genuinely helps, and why the manufacturing constraint has to be in the ' +
        'objective rather than applied afterwards.',
        { mod: 'Module 04',
          topics: ['What topology optimisation does.', 'Self-supporting constraints.',
            'Build orientation as a variable.', 'Support structures and their cost.',
            'Multi-objective trade-offs.', 'Printability as a constraint.',
            'Verifying an optimised part.', 'When not to optimise.'],
          svg: 'optimise',
          pts: ['An optimised shape that cannot be printed without support has moved the cost ' +
              'rather than removed it. The self-supporting constraint belongs inside the ' +
              'optimisation, which is what the topology-optimisation literature has been doing ' +
              'since the mid-2010s.',
            'Build orientation is a genuine design variable with real consequences for strength, ' +
              'surface finish, support volume and time, and it can be optimised for several parts ' +
              'at once.',
            'Verification of an optimised part is harder, not easier: the shape is unfamiliar, so ' +
              'intuition about where it will fail is worth less and the test matters more.'],
          ref: ['langelaar2016', 'mezzadri2018', 'zhang2015', 'thompson2016'],
          project: 'A3P-P4',
          calc: ['a3p-beam-stress'],
          ex: 'Level 4. Take one loaded bracket, optimise it by hand for mass at a fixed ' +
            'stiffness by removing material where the stress is low, and then check whether your ' +
            'result can be printed in any orientation without support. If it cannot, redo it with ' +
            'the 45 degree rule as a hard constraint and compare the masses. Judged on the ' +
            'comparison being a number.',
          q: [{ q: 'Why does the self-supporting constraint belong inside the optimisation?',
            o: ['To make it faster', 'Because an optimum found without it is usually unprintable, ' +
              'and adding support afterwards adds mass, time and a surface you did not design',
              'Because supports are expensive', 'Because solvers require it'],
            a: 1,
            why: 'Applying a manufacturing constraint after optimisation discards the optimality.' },
            { q: 'Why is an optimised part harder to verify?',
              o: ['It has more surfaces', 'Because the shape is unfamiliar, so engineering ' +
                'intuition about the failure location is weaker and physical testing carries more ' +
                'of the burden', 'Because it is lighter', 'It is not'],
              a: 1,
              why: 'Unfamiliar geometry is exactly where judgement is least reliable.' }] })
    ]));

  /* ================================================================ C04 agricultural design */
  COURSES.push(C('A3P-C04', 'agricultural', 'Designing Agricultural Equipment', 'bi-tree',
    'Part IV', 'Modules 05 to 10', 'Intermediate',
    'Six design studios, six dominant failure modes. Crop equipment wears, irrigation parts hold ' +
    'pressure, greenhouse fittings sit in ultraviolet for ten years, hydroponic parts live wet, ' +
    'livestock equipment has to be cleaned, and robotics parts are loaded in fatigue. Each lesson ' +
    'takes one studio and the arithmetic that governs it.',
    'studios', [
      L(1, 'Crop Equipment',
        'Module 05: seed metering, planting, harvesting and handling parts, where abrasion decides ' +
        'everything.',
        { mod: 'Module 05',
          topics: ['Seed plates and metering discs.', 'Seed tubes and dividers.',
            'Planting components.', 'Harvesting components.', 'Handling and conveying parts.',
            'Abrasive wear.', 'Dimensional accuracy for metering.', 'Replaceable wear faces.'],
          svg: 'crop',
          pts: ['A seed plate is a dimensional part, not a strength part. Its cell geometry ' +
              'decides singulation, and a 0.3 mm error in the cell is a measurable change in the ' +
              'miss and double rate.',
            'Abrasive wear from soil and seed dust is the dominant failure mode, and printed ' +
              'polymers are poor at it. The design answer is a replaceable wear face, not a ' +
              'tougher polymer.',
            'Hole and slot accuracy on a printed part is systematically undersized by the ' +
              'extrusion width and the first-layer squish; measuring one test part and applying a ' +
              'correction is the whole technique.'],
          ref: ['mishra2023', 'mohamed2017', 'pandey2003', 'gu2020'],
          project: 'A3P-P4',
          calc: ['a3p-shrinkage', 'a3p-tolerance'],
          ex: 'Level 3. Print one seed plate with cells at nominal and at four corrections, ' +
            'measure every cell with pin gauges, and establish the correction for your machine and ' +
            'material. Then run 200 seeds through each and count misses and doubles. Judged on ' +
            'the counts, not on the plate looking right.',
          q: [{ q: 'Why is a replaceable wear face the right answer to abrasion on a printed ' +
              'part?',
            o: ['It is cheaper', 'Because no commonly printed polymer resists soil abrasion well, ' +
              'so the design should concentrate the wear where it can be renewed rather than ' +
              'spread it over the whole part', 'Because it prints faster',
              'Because it is stronger'],
            a: 1,
            why: 'Designing for replacement is the standard response to a material limit you ' +
              'cannot engineer away.' },
            { q: 'A printed hole measures 0.35 mm smaller than nominal. What is the first thing ' +
                'to do?',
              o: ['Ream it', 'Measure several, establish whether the error is consistent, and ' +
                'apply a dimensional correction in the model', 'Change material',
                'Reduce layer height'],
              a: 1,
              why: 'A consistent error is a correction; an inconsistent one is a process problem, ' +
                'and you cannot tell which from one hole.' }] }),
      L(2, 'Irrigation Components and Emitter Hydraulics',
        'Module 06: the discharge law, emitter uniformity, and why a printed emitter is a ' +
        'measurable object.',
        { mod: 'Module 06',
          topics: ['Emitters and drippers.', 'The discharge exponent.',
            'Pressure-compensating and non-compensating devices.', 'Manifolds and laterals.',
            'Filters and screens.', 'Nozzles and sprayers.', 'Emission uniformity.',
            'Clogging and the minimum passage.'],
          svg: 'emitter',
          pts: ['Emitter discharge follows q = k·h^x, and the exponent x is the whole ' +
              'classification: 0.5 for a pure orifice, around 0.7 for a long path in turbulent ' +
              'flow, near 1.0 for laminar flow, and near 0 for a working pressure compensator.',
            'A printed emitter is one of the few agricultural parts whose performance can be ' +
              'measured on a bench with a stopwatch and a measuring cylinder, which makes it the ' +
              'best teaching object in the whole academy.',
            'The minimum passage dimension decides clogging, and it is exactly the dimension a ' +
              'printed part is worst at holding. Below about 0.8 mm an extruded passage is not a ' +
              'reliable dimension at all.'],
          ref: ['karmeli1977', 'keller1974', 'gu2020'],
          project: 'A3P-P3',
          calc: ['a3p-emitter-flow', 'a3p-nozzle-discharge', 'a3p-pipe-loss'],
          f: { n: 'Emitter discharge law', e: 'q = k · h^x',
            where: [['q', 'emitter discharge', 'L/h'],
              ['k', 'discharge coefficient of the device', 'L/h per m^x'],
              ['h', 'pressure head at the emitter', 'm'],
              ['x', 'discharge exponent, from the flow regime in the passage', '—']],
            ex: 'An emitter delivering 4.0 L/h at 10 m head with x = 0.5 gives k = 1.265. At 15 m ' +
              'head it delivers 4.90 L/h, a 22 per cent rise for a 50 per cent rise in pressure. ' +
              'The same emitter with x = 0.9 would deliver 5.78 L/h — a 45 per cent rise — which ' +
              'is why the exponent, not the nominal rating, decides whether a long lateral on a ' +
              'slope waters evenly.',
            assume: 'The power law is empirical and fits a device over the pressure range it was ' +
              'characterised in; extrapolating beyond that range, or across the transition where a ' +
              'pressure compensator starts to work, gives wrong answers. Temperature changes the ' +
              'viscosity and therefore k for laminar-path devices, and the law says nothing about ' +
              'partial clogging, which changes both constants.' },
          ex: 'Level 4. Characterise one emitter — printed or bought — over at least five ' +
            'pressures by collecting the discharge for a timed period at each. Fit k and x by ' +
            'least squares on the logarithms, state the pressure range of validity, and classify ' +
            'the device from the exponent. Judged on reporting the range.',
          q: [{ q: 'Two emitters are both rated 4 L/h. One has x = 0.5 and the other x = 0.9. ' +
              'Which gives better uniformity on a sloping lateral?',
            o: ['They are the same', 'The one with x = 0.5, because its discharge responds less ' +
              'to the pressure variation the slope causes', 'The one with x = 0.9',
              'It depends on the pipe'],
            a: 1,
            why: 'A lower exponent means a flatter response to pressure, which is exactly what ' +
              'uniformity along a lateral needs.' },
            { q: 'Why is 0.8 mm a practical lower limit for a printed flow passage?',
              o: ['Slicers cannot make it smaller', 'Because below roughly two extrusion widths ' +
                'the passage dimension is set by the deposited roads rather than by the model, ' +
                'and it varies build to build', 'Because water will not flow',
                'Because of surface tension'],
              a: 1,
              why: 'A dimension smaller than the process can hold repeatably is not a dimension.' }] }),
      L(3, 'Pressure-Bearing Printed Parts',
        'Hoop stress, burst margin and the qualification a printed fitting needs before it goes on ' +
        'a line.',
        { mod: 'Module 06',
          topics: ['Thin-walled pressure vessels.', 'Hoop and longitudinal stress.',
            'Layer orientation against hoop stress.', 'Safety factor selection.',
            'Creep under sustained pressure.', 'Pressure testing.', 'Failure mode and energy.',
            'When to refuse.'],
          svg: 'pressure',
          pts: ['In a thin-walled cylinder the hoop stress is twice the longitudinal stress, and ' +
              'in a printed pipe the hoop direction is usually the weld direction. That ' +
              'combination is the reason printed pressure parts fail along a layer line.',
            'Polymers creep. A stress that is safe for an hour is not necessarily safe for a ' +
              'season, and the allowable for sustained pressure is a long-term value, not the ' +
              'tensile strength from a datasheet.',
            'A pressure boundary releases its stored energy at once. The decision to print one is ' +
              'a decision to test it, and a test means to burst, with the result written down.'],
          ref: ['ahn2002', 'essaid2000', 'ziemian2012', 'cantrell2017', 'ashby2011'],
          project: 'A3P-P3',
          calc: ['a3p-pressure-pipe', 'a3p-beam-stress'],
          f: { n: 'Hoop stress in a thin-walled cylinder', e: 'σ_h = p · d / (2 t)',
            where: [['σ_h', 'hoop (circumferential) stress', 'MPa'],
              ['p', 'internal gauge pressure', 'MPa'], ['d', 'internal diameter', 'mm'],
              ['t', 'wall thickness', 'mm']],
            ex: 'A 20 mm bore printed fitting with a 2.5 mm wall at 4 bar (0.4 MPa) carries ' +
              '1.6 MPa of hoop stress. Against a short-term PLA strength near 50 MPa that looks ' +
              'like a factor of 30; against an interlayer strength of perhaps 20 MPa, a long-term ' +
              'creep allowable of perhaps a fifth of that, and a stress concentration at the ' +
              'barb, the real margin is far smaller — and the only way to know it is to burst one.',
            assume: 'The thin-wall relation assumes t is small compared with d, roughly t < d/10, ' +
              'and it ignores stress concentrations at barbs, threads and layer transitions, ' +
              'which is where printed fittings actually fail. The strength figures quoted in the ' +
              'example are illustrative magnitudes for discussion, not datasheet values: ' +
              'interlayer strength depends on the process settings and must be measured for the ' +
              'machine, material and profile in use.' },
          ex: 'Level 5. Print five identical fittings, pressure-test them to destruction with ' +
            'water behind a shield, record the burst pressure of each, and compute the mean and ' +
            'the spread. Compare the mean with the hoop-stress prediction using a measured ' +
            'interlayer strength. Judged on using water rather than air and on reporting the ' +
            'spread.',
          q: [{ q: 'Why does a printed pipe usually fail along a layer line?',
            o: ['Because layers are thin', 'Because the hoop stress is the largest stress and in a ' +
              'pipe printed upright it acts across the welds between layers',
              'Because of the infill', 'Because of the nozzle size'],
            a: 1,
            why: 'The weakest direction and the largest stress coincide, which is the worst ' +
              'possible arrangement.' },
            { q: 'Why is a pressure test with air more dangerous than with water?',
              o: ['Air is dirtier', 'Because a gas stores far more energy at the same pressure, ' +
                'so the failure is an explosion rather than a leak', 'Air leaks faster',
                'It is not'],
              a: 1,
              why: 'Compressibility is the whole difference; hydrostatic testing exists for this ' +
                'reason.' }] }),
      L(4, 'Greenhouse and Protected-Cropping Parts',
        'Module 07: fittings that live in ultraviolet, wind and condensation for a decade.',
        { mod: 'Module 07',
          topics: ['Structural connectors.', 'Glazing clips and film fixings.',
            'Ventilation hardware.', 'Gutter and drainage fittings.', 'Sensor mounts.',
            'Ultraviolet degradation.', 'Thermal cycling.', 'Material choice for outdoor life.'],
          svg: 'greenhouse',
          pts: ['Ultraviolet exposure is the governing environment, and it is the one a bench ' +
              'test will not show you. PLA outdoors is a season; ASA and polycarbonate are ' +
              'chosen for exactly this reason.',
            'Thermal cycling between a July noon and a January night is tens of degrees daily, ' +
              'and a connector that constrains a long member in two directions will either creep ' +
              'or crack.',
            'A sensor mount is a structural part: if it moves, the measurement moves with it, and ' +
              'a drifting measurement is worse than no measurement because it is believed.'],
          ref: ['ashby2011', 'kharat2023', 'gu2020'],
          project: 'A3P-P7',
          calc: ['a3p-thermal-stress', 'a3p-beam-stress'],
          f: { n: 'Stress from fully restrained thermal strain', e: 'σ = E · α · ΔT',
            where: [['σ', 'stress developed when the strain is fully prevented', 'MPa'],
              ['E', 'elastic modulus', 'MPa'],
              ['α', 'coefficient of linear thermal expansion', '1/K'],
              ['ΔT', 'temperature change', 'K']],
            ex: 'A polymer with a modulus of 2 000 MPa and an expansion coefficient of ' +
              '70 × 10⁻⁶ per kelvin, restrained and cooled by 40 K, develops 5.6 MPa. That is ' +
              'well below a short-term strength but a large fraction of a long-term allowable, ' +
              'and it is applied and released every single day. The design answer is a slot, not ' +
              'a stronger bracket.',
            assume: 'Full restraint is the worst case and real joints are partially compliant, so ' +
              'the true stress is lower by an amount that depends on the stiffness of everything ' +
              'around it. The relation also treats the modulus as constant, which for a polymer ' +
              'near its glass transition it is not, and ignores stress relaxation, which over ' +
              'days reduces the stress while leaving a permanent strain behind.' },
          ex: 'Level 3. Design one glazing clip twice: once rigidly constrained and once with a ' +
            'deliberate slot sized from the thermal expansion of the member it holds over the real ' +
            'annual range. State the slot length as a calculation. Judged on the calculation ' +
            'existing.',
          q: [{ q: 'Why is PLA a poor choice for an outdoor greenhouse fitting?',
            o: ['It is too soft', 'Because ultraviolet exposure and moisture degrade it over a ' +
              'season, and the degradation is not visible until the part fails',
              'It cannot be printed accurately', 'It is too expensive'],
            a: 1,
            why: 'Outdoor life is a material-selection problem, and the catalogue material for it ' +
              'is not the easy-printing one.' },
            { q: 'A connector rigidly constrains a 3 m aluminium purlin at both ends. What ' +
                'happens over a year?',
              o: ['Nothing', 'The thermal expansion of the purlin is forced into the connector, ' +
                'which creeps or cracks, because the purlin will win', 'The purlin bends',
                'The glazing breaks first'],
              a: 1,
              why: 'A printed polymer part cannot restrain the expansion of a metal member; the ' +
                'joint has to accommodate it.' }] }),
      L(5, 'Hydroponics, Aeroponics and Wet Service',
        'Module 08: channels, net pots, nozzles and fittings that live in nutrient solution.',
        { mod: 'Module 08',
          topics: ['Channel and gully components.', 'Net pots and supports.',
            'Nutrient distribution fittings.', 'Aeroponic nozzles.', 'Drain and return parts.',
            'Biofilm and cleanability.', 'Water absorption by the polymer.',
            'Light exclusion and algae.'],
          svg: 'hydro',
          pts: ['Layer lines are a biofilm habitat. The cleanability work on macro-structured ' +
              'surfaces is directly relevant: a textured surface holds organisms where a cleaning ' +
              'flow cannot reach them.',
            'Several printable polymers absorb water, and a part that absorbs water changes ' +
              'dimension and loses stiffness. For wet service the absorption figure matters more ' +
              'than the tensile strength.',
            'Light reaching nutrient solution grows algae, so an opaque part is a functional ' +
              'requirement and a translucent print is a design defect, not a finish issue.'],
          ref: ['hanisch2022', 'vanderwalt2022', 'oskui2015', 'ashby2011'],
          project: 'A3P-P3',
          calc: ['a3p-pipe-loss', 'a3p-nozzle-discharge'],
          ex: 'Level 3. Print one channel fitting in two orientations so that the wetted surface ' +
            'is layer-stepped in one and smooth in the other, run both in the same system for a ' +
            'month, and compare what grows on them. Judged on photographing both at the start.',
          q: [{ q: 'Why is a printed surface in nutrient solution a hygiene concern?',
            o: ['Because plastic is porous', 'Because the layer structure shelters organisms from ' +
              'the cleaning flow, which is a measured effect on structured surfaces rather than a ' +
              'precaution', 'Because of the colour', 'Because of water absorption'],
            a: 1,
            why: 'The cleanability literature in the catalogue measures exactly this.' },
            { q: 'Which material property matters most for a part permanently in water?',
              o: ['Tensile strength', 'Water absorption, because dimensional change and stiffness ' +
                'loss follow from it', 'Colour', 'Print speed'],
              a: 1,
              why: 'A part that swells changes its fit and its stiffness, whatever its dry ' +
                'strength was.' }] }),
      L(6, 'Livestock and Poultry Equipment',
        'Module 09: feeders, drinkers, housing fittings and the cleaning regime they must survive.',
        { mod: 'Module 09',
          topics: ['Feeder components.', 'Drinker and nipple parts.', 'Housing fittings.',
            'Ventilation components.', 'Handling equipment.', 'Cleaning and disinfection.',
            'Chemical compatibility.', 'Animal contact and chewing.', 'Food and feed contact.'],
          svg: 'livestock',
          pts: ['The cleaning regime, not the animal, is usually what destroys the part: hot ' +
              'water, caustic or acid cleaners and a pressure washer are a harsher environment ' +
              'than anything the livestock does.',
            'Anything an animal can chew will be chewed, and a printed part that sheds fragments ' +
              'is a foreign-body risk in the feed. Design so that failure is a crack, not a ' +
              'crumble.',
            'Feed contact is food contact one step removed. The migration and toxicity work on ' +
              'printed parts applies, and the honest answer for a feed-contact part is often a ' +
              'moulded one.'],
          ref: ['vanderwalt2022', 'oskui2015', 'hanisch2022', 'gunjal2022'],
          project: 'A3P-P7',
          ex: 'Level 3. Take the cleaning procedure actually used in one building, write down ' +
            'every chemical, temperature and pressure in it, and check one candidate polymer ' +
            'against each. Then redesign one feeder part so that the surfaces the cleaner must ' +
            'reach are reachable. Judged on the chemical list being real.',
          q: [{ q: 'What usually destroys a printed part in a livestock building?',
            o: ['The animals', 'The cleaning regime — hot water, caustic or acid cleaners and ' +
              'pressure washing', 'Ultraviolet light', 'Vibration'],
            a: 1,
            why: 'Cleaning is a deliberately aggressive chemical and thermal cycle, repeated ' +
              'often.' },
            { q: 'Why should a chewable printed part be designed to crack rather than crumble?',
              o: ['Cracks are easier to see', 'Because fragments in feed are a foreign-body ' +
                'hazard, while a crack is a visible failure that does not shed material',
                'Because cracking is stronger', 'It makes no difference'],
              a: 1,
              why: 'The failure mode matters as much as the failure load when the part is in a ' +
                'feed path.' }] }),
      L(7, 'Robotics Components',
        'Module 10: mounts, grippers, housings and drive parts, where fatigue and stiffness ' +
        'govern.',
        { mod: 'Module 10',
          topics: ['Structural mounts and brackets.', 'Gripper and end-effector parts.',
            'Sensor and camera housings.', 'Cable management.', 'Gears and drive components.',
            'Fatigue under cyclic load.', 'Stiffness and deflection.',
            'Threaded inserts and fasteners.', 'Field repair.'],
          svg: 'robot',
          pts: ['Robotics parts are loaded cyclically, and fatigue in a printed polymer is ' +
              'governed by the welds. A part that passes a static test can still fail in ten ' +
              'thousand cycles.',
            'Threads cut directly into printed plastic strip at a fraction of the load a heat-set ' +
              'brass insert carries. For anything that will be undone more than once, the insert ' +
              'is not a luxury.',
            'Deflection, not strength, usually sets the size of a robotics bracket: a mount that ' +
              'is strong enough and flexible enough to move the camera is a failed mount.'],
          ref: ['song2017', 'cantrell2017', 'rankouhi2016', 'banjanin2018', 'sayyidmousavi2022'],
          project: 'A3P-P4',
          calc: ['a3p-beam-stress', 'a3p-thread-pullout'],
          f: { n: 'Tip deflection of a cantilever under an end load', e: 'δ = F L³ / (3 E I)',
            where: [['δ', 'deflection at the free end', 'mm'], ['F', 'end load', 'N'],
              ['L', 'cantilever length', 'mm'], ['E', 'elastic modulus', 'MPa'],
              ['I', 'second moment of area of the section', 'mm⁴']],
            ex: 'A 60 mm arm of rectangular section 20 mm wide and 8 mm deep has ' +
              'I = 20 × 8³/12 = 853 mm⁴. With a 20 N camera on the end and a modulus of ' +
              '2 000 MPa the tip moves 0.84 mm. Deepening the section to 12 mm raises I to ' +
              '2 880 mm⁴ and drops the deflection to 0.25 mm — a cube law in the depth, which is ' +
              'why adding depth beats adding width or material every time.',
            assume: 'Simple beam theory assumes small deflections, a prismatic section, an ' +
              'isotropic modulus and a perfectly rigid root. A printed bracket violates the ' +
              'isotropy — the effective modulus depends on the raster direction — and the root is ' +
              'as stiff as its fixing, which is often the real source of the movement. Use it to ' +
              'size, then measure.' },
          ex: 'Level 4. Print one camera mount, load it with a known mass, and measure the tip ' +
            'deflection with a dial gauge. Compare with the beam prediction using a modulus you ' +
            'measured on a printed coupon rather than one from a datasheet. Judged on the coupon ' +
            'existing.',
          q: [{ q: 'A bracket passes a static load test and fails after a week in service. What ' +
              'was not tested?',
            o: ['The material', 'Fatigue — the part is loaded cyclically, and interlayer welds ' +
              'propagate cracks under repeated load at stresses a static test passes',
              'The fixings', 'The temperature'],
            a: 1,
            why: 'Static strength and fatigue life are different properties, and printed parts are ' +
              'worse at the second.' },
            { q: 'Why use a heat-set insert rather than a thread cut into the plastic?',
              o: ['It looks better', 'Because a tapped plastic thread strips at a small fraction ' +
                'of the insert’s pull-out load and degrades every time it is undone',
                'Because inserts are cheaper', 'Because plastic threads cannot be printed'],
              a: 1,
              why: 'The insert transfers load into a much larger area of plastic in shear.' }] })
    ]));

  /* ================================================================ C05 materials */
  COURSES.push(C('A3P-C05', 'materials', 'Materials for Agricultural Printing', 'bi-droplet',
    'Part V', 'Module 11', 'Intermediate',
    'Module 11 asks for materials, batches, properties and compatibility as four separate things, ' +
    'and the separation is the lesson. This course covers what the common polymers actually do, ' +
    'how moisture ruins them, how properties are measured rather than looked up, and how a batch ' +
    'is traced.',
    'materials', [
      L(1, 'The Common Polymers and What They Are For',
        'PLA, PETG, ABS, ASA, nylon, polycarbonate and the composites, judged by failure mode ' +
        'rather than by strength.',
        { mod: 'Module 11',
          topics: ['PLA.', 'PETG.', 'ABS and ASA.', 'Nylon and its moisture problem.',
            'Polycarbonate.', 'TPU and flexibles.', 'Fibre-filled composites.',
            'Selecting by environment.', 'Selecting by failure mode.'],
          svg: 'polymers',
          pts: ['Strength is rarely the deciding property. Ultraviolet resistance, temperature ' +
              'limit, water absorption, chemical compatibility and impact toughness decide most ' +
              'agricultural parts, and the easiest polymer to print is poor at nearly all of them.',
            'Fibre filling raises stiffness and lowers toughness, and it abrades nozzles. It is ' +
              'the right answer for a stiff bracket and the wrong one for a snap fit.',
            'Material selection with explicit property indices — the method set out in the ' +
              'selection literature — is a discipline that works just as well with eight ' +
              'candidate filaments as with a thousand engineering materials.'],
          ref: ['ashby2011', 'kharat2023', 'cantrell2017', 'kuznetsov2018', 'chalgham2021'],
          project: 'A3P-P1',
          ex: 'Level 3. Write the selection table for one real part: the five properties that ' +
            'matter, each with a limit rather than a preference, and every filament you can ' +
            'actually buy scored against them. Judged on at least one property having a limit that ' +
            'eliminates your favourite material.',
          q: [{ q: 'Why does fibre filling make a polymer a poor choice for a snap fit?',
            o: ['It is too stiff to print', 'Because it raises stiffness and lowers toughness and ' +
              'strain to failure, and a snap fit needs exactly the strain it removes',
              'Because it abrades nozzles', 'Because it is expensive'],
            a: 1,
            why: 'A snap fit works by elastic deflection; fibre filling trades that away.' },
            { q: 'What is wrong with selecting a filament by tensile strength?',
              o: ['Nothing', 'That tensile strength is rarely the property that fails the part — ' +
                'ultraviolet, temperature, water and chemicals usually get there first',
                'Strength is hard to measure', 'Datasheets are unreliable'],
              a: 1,
              why: 'Selection has to be against the real service environment, not against a single ' +
                'headline number.' }] }),
      L(2, 'Moisture, Drying and Storage',
        'Why a wet spool prints badly, what drying actually does, and the dew-point arithmetic of ' +
        'a dry box.',
        { mod: 'Module 11',
          topics: ['Hygroscopic polymers.', 'What absorbed water does in the melt.',
            'Symptoms of a wet filament.', 'Drying temperatures and times.',
            'Desiccant and dry boxes.', 'Relative humidity, absolute humidity and dew point.',
            'Storage policy.', 'Measuring rather than guessing.'],
          svg: 'moisture',
          pts: ['Water in the filament flashes to steam in the hot end. The visible symptoms — ' +
              'popping, stringing, a rough and weak surface — are all one cause, and no slicer ' +
              'setting fixes it.',
            'Drying is not a temperature, it is a temperature and a time below the glass ' +
              'transition. Too hot and the spool fuses; too brief and only the surface dries.',
            'A dry box is only as good as the dew point inside it, and dew point is the quantity ' +
              'to measure because it is independent of temperature while relative humidity is ' +
              'not.'],
          ref: ['valerga2018', 'mendenhall2023', 'turner2015', 'mackay2018'],
          project: 'A3P-P1',
          calc: ['a3p-dewpoint'],
          f: { n: 'Magnus relation for saturation vapour pressure and dew point',
            e: 'e_s(T) = 6.112 · exp(17.62 T / (243.12 + T));   T_d = 243.12 · ln(e/6.112) / (17.62 − ln(e/6.112))',
            where: [['e_s', 'saturation vapour pressure', 'hPa'],
              ['T', 'air temperature', '°C'], ['e', 'actual vapour pressure, e = RH · e_s / 100', 'hPa'],
              ['T_d', 'dew-point temperature', '°C'], ['RH', 'relative humidity', '%']],
            ex: 'Air at 25 °C and 50 per cent relative humidity has a saturation pressure of ' +
              '31.6 hPa, an actual vapour pressure of 15.8 hPa and a dew point of 13.9 °C. Warm ' +
              'the same air to 50 °C in a drier without removing any water and the relative ' +
              'humidity falls to 13 per cent while the dew point does not move at all — which is ' +
              'the whole reason a heated box with no desiccant and no air exchange dries far less ' +
              'than its humidity reading suggests.',
            assume: 'The Magnus coefficients used here are the WMO form for water over a liquid ' +
              'surface and are accurate to a few hundredths of a degree between roughly −40 °C ' +
              'and +50 °C; over ice a different coefficient pair applies. The relation describes ' +
              'the air, not the filament: it says what the air can hold, and says nothing about ' +
              'how fast water leaves the polymer, which is a diffusion problem governed by ' +
              'temperature, time and spool geometry.' },
          ex: 'Level 3. Log temperature and humidity inside a dry box for a week, convert every ' +
            'reading to dew point, and plot both. Then open the box for ten minutes and watch how ' +
            'long the dew point takes to recover. Judged on the plot being in dew point.',
          q: [{ q: 'A heated box shows 13 per cent relative humidity. Is the filament drying well?',
            o: ['Yes, that is very dry', 'Not necessarily — heating air lowers relative humidity ' +
              'without removing any water, so the dew point may be unchanged and the air can hold ' +
              'no less moisture than before', 'Only if it is above 60 °C', 'Cannot tell'],
            a: 1,
            why: 'Relative humidity is a ratio to a temperature-dependent saturation value; dew ' +
              'point is the absolute measure.' },
            { q: 'Why does no slicer setting fix a wet filament?',
              o: ['Slicers are limited', 'Because the defect is steam forming inside the melt, ' +
                'which is upstream of everything a slicer controls', 'Because of the nozzle',
                'It does fix it, with retraction'],
              a: 1,
              why: 'The cause is in the material, not in the toolpath.' }] }),
      L(3, 'Measuring Mechanical Properties',
        'Why a printed coupon and not a datasheet, and what the process parameters do to the ' +
        'numbers.',
        { mod: 'Module 11',
          topics: ['Why datasheet values do not apply.', 'Coupon design and orientation.',
            'Tensile, flexural and impact testing.', 'Raster angle effects.',
            'Layer height effects.', 'Infill density effects.', 'Temperature effects.',
            'Reporting a measured property.'],
          svg: 'coupon',
          pts: ['A filament datasheet reports the polymer, not the part. The printed part is a ' +
              'structure made of welded roads, and its properties depend on raster angle, layer ' +
              'height, temperature and cooling as much as on the resin.',
            'The effects are large and repeatedly measured: changing raster angle and layer ' +
              'height moves printed strength by tens of per cent, which is far more than the ' +
              'difference between two filament brands.',
            'A measured property has to be reported with the process settings that produced it, ' +
              'or it is not reusable. This is the single most common omission in printed-part ' +
              'engineering.'],
          ref: ['ahn2002', 'sood2010', 'wu2015', 'lanzotti2015', 'chacon2017', 'popescu2018',
            'tymrak2014'],
          project: 'A3P-P4',
          calc: ['a3p-beam-stress', 'a3p-infill-mass'],
          ex: 'Level 5. Print tensile coupons at three raster angles and two layer heights, six ' +
            'of each, test them, and report the mean and standard deviation for each condition ' +
            'with the full process settings. Judged on the report being complete enough that ' +
            'somebody else could reproduce it.',
          q: [{ q: 'Why can a filament datasheet value not be used as a design allowable?',
            o: ['Datasheets are wrong', 'Because it describes the polymer, while the part is a ' +
              'welded structure whose properties depend on the process settings',
              'Because of safety factors', 'Because units differ'],
            a: 1,
            why: 'The printed part and the moulded test bar are different objects.' },
            { q: 'A measured strength is reported without the process settings. What is lost?',
              o: ['Nothing important', 'Everything that makes it reusable — the same material at ' +
                'a different raster angle or layer height gives a materially different number',
                'Only the date', 'The material name'],
              a: 1,
              why: 'Reproducibility requires the settings; this is why §5.3 insists on recording ' +
                'inputs and assumptions.' }] }),
      L(4, 'Batches, Traceability and Compatibility',
        'Module 11: four tables, and why a spool number is an engineering record.',
        { mod: 'Module 11',
          topics: ['The material entity.', 'The batch entity.', 'The property entity.',
            'The compatibility entity.', 'Lot-to-lot variation.', 'Traceability from part to spool.',
            'Material and printer compatibility.', 'Material and application compatibility.',
            'Recording what was actually used.'],
          svg: 'batches',
          pts: ['Materials, batches, properties and compatibility are four tables because they ' +
              'change at four different rates. A material is a decision, a batch is a purchase, ' +
              'a property is a measurement and a compatibility is a rule.',
            'Lot-to-lot variation in filament is real and measurable, so a property measured on ' +
              'one spool belongs to that batch unless you have evidence that it generalises.',
            'Traceability from a failed part back to the spool it came from is what turns one ' +
              'failure into a cause. Without it, every failure is a separate mystery.'],
          ref: ['valerga2018', 'banjanin2018', 'tymrak2014', 'dey2019'],
          project: 'A3P-P1',
          ex: 'Level 3. Set up batch traceability for one workshop: a spool identifier, a record ' +
            'of which parts were printed from which spool, and a measured property per batch. Then ' +
            'take one part off a shelf and trace it back. Judged on the trace succeeding.',
          q: [{ q: 'Why are materials and batches separate tables?',
            o: ['To save space', 'Because a material is a selection decision while a batch is a ' +
              'specific purchase with its own measured properties and its own variation',
              'Because of the database engine', 'They need not be'],
            a: 1,
            why: 'They change at different rates and carry different evidence.' },
            { q: 'A printed part fails in the field. What does batch traceability give you?',
              o: ['Someone to blame', 'The ability to ask whether other parts from the same spool ' +
                'are at risk, and to check whether that batch measured differently',
                'A warranty claim', 'Nothing'],
              a: 1,
              why: 'It converts a single failure into a population question.' }] }),
      L(5, 'Food, Feed and Chemical Contact',
        'The honest boundary: migration, cleanability and where a printed part should be refused.',
        { mod: 'Module 11',
          topics: ['Food-contact requirements in outline.', 'Migration from printed parts.',
            'Process chemistry and additives.', 'Cleanability of layered surfaces.',
            'Biofilm.', 'Chemical compatibility with cleaners and agrochemicals.',
            'Food printing as a separate technology.', 'When to refuse.'],
          svg: 'contact',
          pts: ['Two separate problems get confused: what comes out of the part, and what grows ' +
              'on it. Migration is chemistry and cleanability is geometry, and a part can fail ' +
              'either independently.',
            'Food-grade filament does not make a food-grade part. The nozzle, the extruder, the ' +
              'surface finish and the cleaning regime are all part of the question, and the ' +
              'toxicity work on printed parts measured the difference.',
            'Food printing proper — the extrusion of edible material — is a different technology ' +
              'with its own literature and its own safety case, and A3PIS puts it in a later ' +
              'phase for that reason.'],
          ref: ['oskui2015', 'vanderwalt2022', 'hanisch2022', 'godoi2016', 'sun2015',
            'gunjal2022'],
          project: 'A3P-P3',
          ex: 'Level 3. Take one part that touches feed or produce and write the case for and ' +
            'against printing it: the material, the surface, the cleaning regime, the contact ' +
            'time and the consequence of being wrong. Then decide, and write the decision down. ' +
            'Judged on the decision being defensible either way.',
          q: [{ q: 'Does food-grade filament make a food-grade printed part?',
            o: ['Yes', 'No — the nozzle, the extrusion path, the surface texture and the cleaning ' +
              'regime all contribute, and the measured toxicity work shows the part is not the ' +
              'filament', 'Only for PLA', 'Only if printed hot'],
            a: 1,
            why: 'The part is the product of a process, and the process adds its own contamination ' +
              'routes.' },
            { q: 'Migration and cleanability are two different problems. What is the difference?',
              o: ['None', 'Migration is what leaves the material by chemistry; cleanability is ' +
                'what stays on the surface because of its geometry', 'One is legal and one is not',
                'Migration only affects liquids'],
              a: 1,
              why: 'They have different causes and different remedies, and a part can pass one and ' +
                'fail the other.' }] })
    ]));

  /* ================================================================ C06 slicing and production */
  COURSES.push(C('A3P-C06', 'manufacturing', 'Slicing, Printers and Production', 'bi-printer',
    'Part VI', 'Modules 12 to 15, 19', 'Advanced',
    'From a validated model to a finished part: what a slicer actually decides, what G-code ' +
    'contains, how a printer is talked to safely, what monitoring can and cannot see, and how a ' +
    'batch of parts is managed as production rather than as a hobby.',
    'production', [
      L(1, 'What a Slicer Decides',
        'Module 12: perimeters, infill, layers, temperatures and the eighteen settings that ' +
        'change the part.',
        { mod: 'Module 12',
          topics: ['Layer height and first layer.', 'Perimeter count and order.',
            'Infill pattern and density.', 'Top and bottom solid layers.',
            'Temperatures and cooling.', 'Speeds and accelerations.', 'Retraction.',
            'Seam placement.', 'Adhesion aids.', 'Profiles per printer and material.'],
          svg: 'slicer',
          pts: ['A slicer is a compiler: a model and a profile go in, a machine program comes ' +
              'out, and like any compiler its output is only as good as the flags.',
            'Perimeters carry load; infill mostly carries the top surface. For a loaded part, ' +
              'three perimeters and 20 per cent infill beats one perimeter and 60 per cent at ' +
              'lower mass and shorter time.',
            'A profile belongs to a printer and a material together. A3PIS stores slicing ' +
              'profiles as an entity keyed that way for exactly this reason, and a shared profile ' +
              'across two machines is a defect waiting to be found.'],
          ref: ['mohamed2015', 'dey2019', 'alafaghani2017', 'ambati2022', 'lanzotti2015'],
          project: 'A3P-P2',
          calc: ['a3p-infill-mass', 'a3p-print-time', 'a3p-filament-length'],
          f: { n: 'Mass of a printed part from shell and infill',
            e: 'm = ρ · (V_shell + f · V_core)',
            where: [['m', 'part mass', 'g'], ['ρ', 'density of the solid polymer', 'g/cm³'],
              ['V_shell', 'volume of perimeters and solid top and bottom layers', 'cm³'],
              ['V_core', 'remaining internal volume', 'cm³'],
              ['f', 'infill density as a fraction', '—']],
            ex: 'A box 100 × 60 × 40 mm with 1.2 mm walls, four solid layers top and bottom at ' +
              '0.2 mm and 20 per cent infill: the outer volume is 240 cm³, the shell works out at ' +
              '24.1 cm³ and the internal volume at 215.9 cm³, of which a fifth is filled. At ' +
              '1.24 g/cm³ the part weighs 29.9 + 53.5 = 83.5 g against 297.6 g if it were solid. ' +
              'Raising infill to 60 per cent takes it to 190.5 g — an extra 107 g — and roughly ' +
              'doubles the print time for a part that is no stronger in bending, because the ' +
              'added material sits at the neutral axis.',
            assume: 'The split into shell and core is a geometric idealisation: real slicers vary ' +
              'perimeter overlap, add solid regions over sparse infill and round the layer count, ' +
              'so the figure is typically within five to ten per cent rather than exact. The ' +
              'density used must be the solid polymer density, and the result excludes support, ' +
              'brim, purge and failed attempts — which on a real job are not negligible.' },
          ex: 'Level 3. Slice the same part at six infill densities and three perimeter counts, ' +
            'record the predicted mass and time from the slicer, print four of the eighteen, and ' +
            'weigh them. Judged on comparing the slicer’s own estimate against the scale.',
          q: [{ q: 'A loaded bracket is failing in bending. Infill or perimeters?',
            o: ['Infill, to 100 per cent', 'Perimeters, because they are furthest from the ' +
              'neutral axis and carry the bending stress, while infill near the centre adds mass ' +
              'without much stiffness', 'Neither', 'Layer height'],
            a: 1,
            why: 'Bending stiffness depends on material distance from the neutral axis, which is ' +
              'where the perimeters are.' },
            { q: 'Why is a slicing profile keyed to a printer and a material together?',
              o: ['For organisation', 'Because temperatures, flow and cooling that are correct on ' +
                'one machine with one filament are not correct on another, and a shared profile ' +
                'hides that', 'Because of licensing', 'It is not'],
              a: 1,
              why: 'Section 6.3 stores slicing_profiles as an entity for this reason.' }] }),
      L(2, 'G-code and Pre-flight Validation',
        'What the file actually contains, and the checks that have to pass before a machine is ' +
        'allowed to run it.',
        { mod: 'Module 12',
          topics: ['G-code as a command stream.', 'Motion commands and coordinates.',
            'Extrusion as a fourth axis.', 'Temperature commands.', 'Fan and auxiliary commands.',
            'Machine limits in the file.', 'Build volume bounds.', 'Allowed command sets.',
            'Pre-flight validation.', 'What validation cannot catch.'],
          svg: 'gcode',
          pts: ['G-code is a program that moves a hot object through space. Validating it before ' +
              'execution is the same discipline as validating any input that reaches an actuator.',
            'The checks that pay for themselves are cheap: every coordinate inside the build ' +
              'volume, every temperature inside the material limit, every command inside the ' +
              'allowed set, and the file’s declared machine matching the machine it is being ' +
              'sent to.',
            'Validation cannot tell you the part will be good. It can tell you the machine will ' +
              'not be driven into its own frame, which is a different and more urgent question.'],
          ref: ['livesu2017', 'oropallo2015', 'gibson2015'],
          project: 'A3P-P2',
          ex: 'Level 4. Write or adapt a pre-flight checker for one machine: bounds, ' +
            'temperatures, allowed commands and declared machine. Then deliberately corrupt three ' +
            'files — a coordinate outside the volume, a temperature above the material limit, and ' +
            'an unsupported command — and confirm it catches all three. Judged on the deliberate ' +
            'corruption being part of the test.',
          q: [{ q: 'Why validate G-code before execution rather than relying on firmware limits?',
            o: ['Firmware has no limits', 'Because firmware limits stop the machine at the point ' +
              'of damage, mid-print, while a pre-flight check costs a second and stops it before ' +
              'anything is heated', 'Because firmware is slow', 'Validation is not needed'],
            a: 1,
            why: 'Defence in depth: the firmware limit is the last line, not the first.' },
            { q: 'What can pre-flight validation not tell you?',
              o: ['Whether coordinates are in bounds', 'Whether the part will be any good',
                'Whether temperatures are legal', 'Whether commands are supported'],
              a: 1,
              why: 'It is a safety and legality check on the command stream, not a prediction of ' +
                'the outcome.' }] }),
      L(3, 'Printer Management and Capabilities',
        'Module 13: registration, profiles, capabilities and the maintenance record.',
        { mod: 'Module 13',
          topics: ['Printer registration.', 'Capability declaration.', 'Build volume and limits.',
            'Supported materials.', 'Printer profiles.', 'Calibration records.',
            'Maintenance scheduling.', 'Printer events and telemetry.',
            'Taking a printer out of service.'],
          svg: 'printers',
          pts: ['A printer is a machine with declared capabilities, and the declaration is what ' +
              'lets a job be assigned safely. A machine whose capabilities are not recorded can ' +
              'only be used by somebody who remembers them.',
            'Calibration drifts. A machine that was square last March is a machine that was square ' +
              'last March, and the maintenance entity exists so that the question has an answer.',
            'Taking a machine out of service has to be a state, not a note on the door, or jobs ' +
              'will be assigned to it.'],
          ref: ['gibson2015', 'gordon2015', 'mohamed2017'],
          project: 'A3P-P2',
          ex: 'Level 3. Write the capability declaration for one real printer: build volume, ' +
            'maximum temperatures, supported materials, nozzle sizes and known limits. Then take ' +
            'three jobs and decide, from the declaration alone, which the machine may run. Judged ' +
            'on the declaration being sufficient to decide.',
          q: [{ q: 'Why must a printer’s capabilities be recorded rather than known?',
            o: ['For audit', 'Because a job can only be assigned safely against a declaration, and ' +
              'knowledge that lives in one person’s head cannot be checked by software or by ' +
              'anybody else', 'Because printers change', 'They need not be'],
            a: 1,
            why: 'Clause 12.3 requires printer capabilities to be validated before operation.' },
            { q: 'A printer is faulty. Why is a state better than a note on the door?',
              o: ['Notes fall off', 'Because job assignment is done by the system, which cannot ' +
                'read the door', 'Because states are auditable', 'Both of the last two, but the ' +
                'first is the operative one'],
              a: 3,
              why: 'Assignment is automated; the note cannot reach it. Auditability is a genuine ' +
                'second benefit.' }] }),
      L(4, 'Printer Communication and Safety',
        'Module 14: five interfaces, an eleven-method adapter contract, and the one safety rule ' +
        'software cannot keep.',
        { mod: 'Module 14',
          topics: ['Klipper and Moonraker.', 'OctoPrint.', 'Marlin over serial.',
            'RepRapFirmware.', 'Vendor interfaces.', 'The adapter contract.',
            'Command allowlists.', 'Authorisation for printer operations.',
            'Network disconnection.', 'Emergency stop.'],
          svg: 'comms',
          pts: ['An adapter is a contract with eleven methods, and writing it against a document ' +
              'rather than a machine produces an untested adapter. The specification requires ' +
              'adapters to be validated, and validation means against hardware.',
            'Network disconnection is the normal case, not the exception. The question an adapter ' +
              'has to answer is what the machine is doing while nobody is watching, and the ' +
              'answer must be safe.',
            'Emergency stop is a hardware and firmware mechanism. A web application sending a ' +
              'cancel command over a network is not an emergency stop, because the network is the ' +
              'part that fails. The specification says this in clause 12.3 and this academy ' +
              'repeats it wherever printer control appears.'],
          ref: ['gibson2015', 'oropallo2015'],
          project: 'A3P-P2',
          ex: 'Level 4. Take one printer interface and write the eleven-method contract against ' +
            'it, marking each method as implemented, stubbed or impossible. Then pull the network ' +
            'cable mid-print and document exactly what happened. Judged on the disconnection test ' +
            'being performed.',
          q: [{ q: 'Why is a cancel command over a network not an emergency stop?',
            o: ['It is too slow', 'Because the network is the part most likely to have failed when ' +
              'you need it, so the stop must be a physical and firmware mechanism that does not ' +
              'depend on it', 'Because cancel is not stop', 'Because of latency'],
            a: 1,
            why: 'Clause 12.3 requires emergency stop to be handled through validated hardware and ' +
              'firmware mechanisms.' },
            { q: 'An adapter is written from the protocol documentation and never run against a ' +
                'printer. What is it?',
              o: ['A validated adapter', 'An untested adapter, whatever the documentation says',
                'A reference implementation', 'A simulator'],
              a: 1,
              why: 'Validation is an activity, not a property of careful reading.' }] }),
      L(5, 'Print Monitoring and Failure Detection',
        'Module 15: what telemetry can see, what a camera can see, and what rules beat models at.',
        { mod: 'Module 15',
          topics: ['Temperature and flow telemetry.', 'Progress and layer tracking.',
            'Power consumption as a signal.', 'Vibration and acoustics.', 'Camera monitoring.',
            'Rule-based detection.', 'Machine-learning detection.', 'False alarms and their cost.',
            'What to do when a failure is detected.'],
          svg: 'monitor',
          pts: ['A great deal of failure detection needs no model at all: a bed temperature that ' +
              'has fallen, an extruder motor current that has dropped, a power draw that has gone ' +
              'flat and a progress counter that has stopped are all rules, and rules can be ' +
              'explained.',
            'The published machine-learning work on in-process detection is real and it is good, ' +
              'but all of it was trained on data from specific machines. A detector is not ' +
              'transferable without evidence that it transferred.',
            'A detector with no defined response is an alarm. Deciding in advance whether a ' +
              'detection pauses, cancels or only notifies is the part that makes it useful.'],
          ref: ['delli2018', 'jin2019', 'brion2022', 'baumann2016'],
          project: 'A3P-P5',
          calc: ['a3p-energy'],
          ex: 'Level 4. Instrument one printer with the cheapest useful signals — chamber ' +
            'temperature, bed temperature and mains power — log a successful print and a ' +
            'deliberately failed one, and write the three rules that separate them. Judged on the ' +
            'rules being tested against the logs rather than invented.',
          q: [{ q: 'Why is a rule-based detector often better than a model for a single workshop?',
            o: ['Rules are more accurate', 'Because it needs no training data, can be explained ' +
              'to the operator, and does not silently stop working when the material or the ' +
              'camera position changes', 'Models are expensive', 'Rules are faster'],
            a: 1,
            why: 'Explicability and the absence of a data requirement are decisive at small scale.' },
            { q: 'A detector is deployed with no defined response. What has been built?',
              o: ['A monitoring system', 'An alarm, because nothing changes when it fires',
                'A quality system', 'A digital twin'],
              a: 1,
              why: 'Detection without a response is information nobody acts on.' }] }),
      L(6, 'Production Management',
        'Module 19: orders, routes, operations and the difference between a queue and production.',
        { mod: 'Module 19',
          topics: ['Manufacturing orders.', 'Production jobs.', 'Routes and operations.',
            'Job assignment to machines.', 'Batching.', 'Scheduling with one bottleneck.',
            'Completion and approval.', 'Rework.', 'Production records.'],
          svg: 'orders',
          pts: ['An order is a demand, a job is a commitment of a machine to a part, and an ' +
              'operation is a step in a route. Collapsing the three is the most common reason a ' +
              'workshop cannot say what it is doing.',
            'With one printer the schedule is a queue and the only decisions are order and batch ' +
              'size. With three printers of different capabilities it is an assignment problem, ' +
              'and the capability declaration is what makes it solvable.',
            'Completion is not the last step; approval is. A finished part that nobody inspected ' +
              'is work in progress with a misleading status.'],
          ref: ['gibson2015', 'gordon2015', 'kellens2017'],
          project: 'A3P-P6',
          calc: ['a3p-print-time', 'a3p-material-cost'],
          ex: 'Level 4. Run one real batch of ten parts as production: an order, a route with at ' +
            'least three operations, jobs assigned to machines, and a completion record with an ' +
            'inspection result for each part. Judged on the record being complete for all ten, ' +
            'including the ones that failed.',
          q: [{ q: 'What is the difference between an order and a job?',
            o: ['None', 'An order is a demand for parts; a job is a specific commitment of a ' +
              'specific machine to make some of them', 'An order is larger',
              'A job is approved and an order is not'],
            a: 1,
            why: 'The separation is what allows one order to be filled by several jobs on several ' +
              'machines.' },
            { q: 'Why is completion not the final production state?',
              o: ['Because of paperwork', 'Because a part that has finished printing but has not ' +
                'been inspected or approved is not yet known to be usable',
                'Because of packaging', 'It is the final state'],
              a: 1,
              why: 'Section 4.19 includes approval in the production chain for this reason.' }] }),
      L(7, 'Cost, Energy and Inventory',
        'Modules 20 and 21: what a part really costs, and what has to be in stock for it to be ' +
        'made at all.',
        { mod: 'Module 20',
          topics: ['Material cost per part.', 'Electricity per part.',
            'Machine depreciation and occupancy.', 'Labour.', 'Failure and rework cost.',
            'Cost models.', 'Inventory items and stock transactions.', 'Spare parts.',
            'Reorder points and lead time.'],
          svg: 'cost',
          pts: ['Material is usually the smallest term. Machine occupancy and labour dominate, ' +
              'and the failure rate multiplies everything, which is why a 10 per cent failure ' +
              'rate is an 11 per cent cost increase and a 50 per cent failure rate doubles the ' +
              'cost.',
            'Electricity per part is measurable with a plug meter and is almost always smaller ' +
              'than people expect for extrusion, which is one of the few places where additive ' +
              'compares well on energy with subtractive processes.',
            'Inventory is what makes the workshop real. A reorder point is lead time multiplied ' +
              'by consumption plus a buffer, and a workshop with no reorder point discovers its ' +
              'filament is gone on the day it is needed.'],
          ref: ['wittbrodt2013', 'petersen2017', 'yoon2014', 'kellens2017', 'gwamuri2014'],
          project: 'A3P-P6',
          calc: ['a3p-material-cost', 'a3p-energy', 'a3p-print-time'],
          f: { n: 'Cost of an accepted part including the failure rate',
            e: 'C = (m·c_m + E·c_e + t·(c_mach + c_lab)) / (1 − r)',
            where: [['C', 'cost per accepted part', 'currency'],
              ['m', 'material mass including purge and support', 'kg'],
              ['c_m', 'material cost', 'currency/kg'], ['E', 'electrical energy used', 'kWh'],
              ['c_e', 'electricity price', 'currency/kWh'], ['t', 'machine time', 'h'],
              ['c_mach', 'machine cost per hour, from depreciation and maintenance', 'currency/h'],
              ['c_lab', 'attributable labour per machine hour', 'currency/h'],
              ['r', 'fraction of parts rejected or failed', '—']],
            ex: 'An 88 g part at 25 per kilogram, 0.18 kWh at 0.30, and 3.1 machine hours at 0.60 ' +
              'machine and 0.25 labour gives 2.20 + 0.05 + 2.64 = 4.89 per good part at a zero ' +
              'failure rate. At a 12 per cent failure rate it is 5.56 — and the material term, ' +
              'which is the one everybody quotes, is less than half of the machine term.',
            assume: 'The failure divisor assumes failures are detected and the part remade, and ' +
              'that a failed part consumes a full share of material and time, which is ' +
              'pessimistic for early failures and optimistic for ones found at inspection. ' +
              'Machine cost per hour is an accounting choice — straight-line depreciation over ' +
              'an assumed life plus maintenance — and two workshops can legitimately differ by ' +
              'a factor of two. All prices in the example are illustrative.' },
          ex: 'Level 4. Cost one real part completely: weigh the material including purge and ' +
            'support, meter the electricity, time the machine, count your own labour honestly, and ' +
            'use your measured failure rate. Then compare with whatever the slicer told you. ' +
            'Judged on the honest labour figure.',
          q: [{ q: 'Which term usually dominates the cost of a printed part?',
            o: ['Material', 'Machine occupancy and labour, together', 'Electricity',
              'Post-processing'],
            a: 1,
            why: 'Extrusion is slow, and time costs more than the plastic it consumes.' },
            { q: 'A workshop has a 12 per cent failure rate. What does that do to cost per good ' +
                'part?',
              o: ['Adds 12 per cent', 'Divides the cost by 0.88, which adds about 14 per cent',
                'Nothing', 'Doubles it'],
              a: 1,
              why: 'The cost of the failures is carried by the parts that succeed.' }] })
    ]));

  /* ================================================================ C07 simulation */
  COURSES.push(C('A3P-C07', 'simulation', 'Engineering Calculation and Simulation', 'bi-calculator',
    'Part VII', 'Module 17', 'Advanced',
    'Clause 5.3 asks for deterministic engineering calculation that records units, assumptions and ' +
    'inputs. That is the clause this academy answers most completely, and this course is where the ' +
    'answer lives: mechanical, hydraulic and manufacturing calculation, what simulation adds, and ' +
    'what neither can do for a printed part without a measurement.',
    'calculation', [
      L(1, 'Deterministic Calculation and Its Record',
        'Why units, assumptions and inputs are part of the result, and what a calculation is worth ' +
        'without them.',
        { mod: 'Module 17',
          topics: ['What deterministic means here.', 'Units and dimensional consistency.',
            'Stating assumptions.', 'Recording inputs.', 'Reference cases.',
            'Independent verification.', 'Sensitivity.', 'Significant figures and false precision.'],
          svg: 'determinism',
          pts: ['A result without its units, its assumptions and its inputs is not a calculation, ' +
              'it is a number. Clause 5.3 requires all three, and every calculator on this site ' +
              'states all three.',
            'A reference case is what turns a formula into a tested implementation. Every ' +
              'calculator here carries reference cases, and every case is checked twice: once by ' +
              'the site test suite and once by an independent Python implementation written from ' +
              'the same equations.',
            'False precision is a failure of honesty. A hoop stress quoted to four decimal places ' +
              'from a wall thickness measured with a ruler is claiming something the input cannot ' +
              'support.'],
          ref: ['gibson2015', 'ashby2011', 'thompson2016'],
          project: 'A3P-P4',
          calc: ['a3p-beam-stress', 'a3p-pressure-pipe'],
          ex: 'Level 3. Take any calculation you already use and write it out properly: the ' +
            'equation, every symbol with its unit, every assumption stated as a condition that ' +
            'could be violated, the inputs with their measurement uncertainty, and one reference ' +
            'case with a result you can check. Judged on at least one assumption being one you ' +
            'had not noticed you were making.',
          q: [{ q: 'What does clause 5.3 require of every engineering calculation?',
            o: ['A safety factor', 'That it record its units, its assumptions and its input ' +
              'parameters', 'Peer review', 'A simulation to confirm it'],
            a: 1,
            why: 'That is the clause verbatim, and it is the one this academy satisfies most ' +
              'completely.' },
            { q: 'Why does every calculator here carry reference cases?',
              o: ['For teaching', 'Because a formula typed into code is an untested ' +
                'implementation until something checks it against a known answer',
                'For documentation', 'To satisfy the test suite'],
              a: 1,
              why: 'The reference case is what makes the implementation verifiable rather than ' +
                'merely plausible.' }] }),
      L(2, 'Mechanical Calculation for Printed Parts',
        'Stress, strain, deflection, buckling and the safety factor, with anisotropy as an input ' +
        'rather than a footnote.',
        { mod: 'Module 17',
          topics: ['Direct stress and strain.', 'Bending stress and section modulus.',
            'Deflection.', 'Torsion.', 'Euler buckling.', 'Stress concentration.',
            'Anisotropic allowables.', 'Safety factor selection.',
            'Fatigue as a separate question.'],
          svg: 'mechanics',
          pts: ['Beam theory works on printed parts as long as the allowable used is the one for ' +
              'the direction the stress acts in. The arithmetic is not the hard part; choosing the ' +
              'allowable is.',
            'A safety factor is a statement about ignorance, not about safety. Two is defensible ' +
              'against a measured allowable on a non-critical part; the same two against a ' +
              'datasheet number for a lifting path is not.',
            'Buckling is the failure mode printed parts are most often caught by, because a thin ' +
              'printed wall in compression fails at a load far below its compressive strength.'],
          ref: ['ahn2002', 'cantrell2017', 'song2017', 'rankouhi2016', 'ziemian2012',
            'sayyidmousavi2022'],
          project: 'A3P-P4',
          calc: ['a3p-beam-stress', 'a3p-thread-pullout', 'a3p-thermal-stress'],
          f: { n: 'Bending stress and the Euler critical load',
            e: 'σ = M·c/I = M/Z;   P_cr = π² E I / (K L)²',
            where: [['σ', 'maximum bending stress', 'MPa'], ['M', 'bending moment', 'N·mm'],
              ['c', 'distance from the neutral axis to the extreme fibre', 'mm'],
              ['I', 'second moment of area', 'mm⁴'], ['Z', 'section modulus, I/c', 'mm³'],
              ['P_cr', 'Euler critical buckling load', 'N'],
              ['K', 'effective length factor: 1.0 pinned, 0.5 fixed, 2.0 free-fixed', '—'],
              ['L', 'column length', 'mm']],
            ex: 'A printed strut 150 mm long, 15 × 4 mm in section, pinned at both ends, with a ' +
              'modulus of 2 000 MPa: the weak-axis I is 15 × 4³/12 = 80 mm⁴ and the critical load ' +
              'is π² × 2 000 × 80 / 150² = 70 N. Its compressive strength would suggest hundreds ' +
              'of newtons. The strut buckles at seventy, and no amount of infill changes that ' +
              'because buckling depends on the section, not on the material in the middle of it.',
            assume: 'Euler buckling assumes an initially straight, prismatic, elastic column with ' +
              'a concentric load, and gives an upper bound: real printed struts have initial ' +
              'curvature from warping and layer-to-layer variation, so they buckle lower. The ' +
              'formula is also only valid in the elastic range — for short, stocky columns ' +
              'material yielding governs instead — and the modulus must be the one for the ' +
              'load direction.' },
          ex: 'Level 5. Print five identical struts, load them in compression until they buckle, ' +
            'and compare the measured critical loads with the Euler prediction using a modulus ' +
            'measured on a coupon in the same orientation. Report the ratio. Judged on the ratio ' +
            'being below one and on your saying why.',
          q: [{ q: 'A thin printed wall in compression fails well below its compressive strength. ' +
              'Why?',
            o: ['Poor layer adhesion', 'Because it buckles, and buckling depends on the section ' +
              'stiffness and the length rather than on the material strength',
              'Because of the infill', 'Because of warping'],
            a: 1,
            why: 'Instability precedes yielding for slender members.' },
            { q: 'What does a safety factor of two actually express?',
              o: ['That the part is twice as strong as needed', 'How much the engineer does not ' +
                'know about the load, the material and the geometry', 'A legal requirement',
                'A test result'],
              a: 1,
              why: 'It is a margin against ignorance, which is why it has to be larger when the ' +
                'allowable came from a datasheet rather than a measurement.' }] }),
      L(3, 'Hydraulic Calculation',
        'Flow, velocity, pressure loss and discharge, for printed manifolds, nozzles and emitters.',
        { mod: 'Module 17',
          topics: ['Continuity and velocity.', 'Reynolds number and the flow regime.',
            'Darcy–Weisbach head loss.', 'Friction factor for laminar and turbulent flow.',
            'Minor losses.', 'Orifice discharge.', 'Emitter discharge.',
            'Manifold uniformity.', 'Cavitation and the limits.'],
          svg: 'hydraulics',
          pts: ['The Reynolds number decides which friction law applies, and in a printed ' +
              'manifold with small passages laminar flow is common — where head loss is ' +
              'proportional to velocity rather than to its square.',
            'Darcy–Weisbach with a properly chosen friction factor is general; the empirical ' +
              'formulae are convenient within the range they were fitted in and wrong outside it.',
            'Minor losses at bends, tees and sudden changes dominate in a compact printed ' +
              'manifold, where the straight runs are short and the fittings are many.'],
          ref: ['karmeli1977', 'keller1974'],
          project: 'A3P-P3',
          calc: ['a3p-pipe-loss', 'a3p-nozzle-discharge', 'a3p-emitter-flow'],
          f: { n: 'Darcy–Weisbach head loss with the laminar friction factor',
            e: 'h_f = f · (L/D) · v²/(2g),   with  Re = vD/ν  and  f = 64/Re for Re < 2300',
            where: [['h_f', 'head loss along the pipe', 'm'],
              ['f', 'Darcy friction factor', '—'], ['L', 'pipe length', 'm'],
              ['D', 'internal diameter', 'm'], ['v', 'mean velocity', 'm/s'],
              ['g', 'gravitational acceleration, 9.80665', 'm/s²'],
              ['Re', 'Reynolds number', '—'],
              ['ν', 'kinematic viscosity of water, about 1.004 × 10⁻⁶ at 20 °C', 'm²/s']],
            ex: 'A 4 mm printed passage 0.5 m long carrying 2 L/h: the velocity is 0.044 m/s, ' +
              'the Reynolds number is 176, so the flow is firmly laminar and f = 0.364. The head ' +
              'loss is 0.364 × 125 × 0.044²/19.61 = 0.0045 m — negligible. Raise the flow to ' +
              '200 L/h and the velocity is 4.4 m/s, Re is 17 600, the flow is turbulent, and the ' +
              'loss is over four metres. The same geometry behaves entirely differently, and only ' +
              'the Reynolds number tells you which régime you are in.',
            assume: 'The laminar friction factor 64/Re holds for fully developed laminar flow in a ' +
              'smooth circular pipe; a printed passage is neither perfectly circular nor smooth, ' +
              'and the entrance length at these diameters can be a large fraction of the passage, ' +
              'so the figure is a lower bound. Between Re 2 300 and about 4 000 the flow is in ' +
              'transition and no friction law is reliable. Minor losses are not included.' },
          ex: 'Level 4. Measure the head loss of one printed manifold at five flow rates with two ' +
            'pressure gauges, compute the Reynolds number at each, and plot measured loss against ' +
            'the Darcy–Weisbach prediction. Judged on identifying where the régime changes.',
          q: [{ q: 'Why does the Reynolds number have to be computed before the friction factor?',
            o: ['It is traditional', 'Because the friction law itself depends on the régime: ' +
              '64/Re in laminar flow and a different relation in turbulent flow',
              'To check the units', 'To find the velocity'],
            a: 1,
            why: 'Applying a turbulent correlation to laminar flow, or the reverse, gives answers ' +
              'that can be wrong by an order of magnitude.' },
            { q: 'In a compact printed manifold, where does most of the loss occur?',
              o: ['In the straight runs', 'At the bends, tees and sudden area changes, because ' +
                'there are many of them and the straight runs are short',
                'At the inlet only', 'It is evenly distributed'],
              a: 1,
              why: 'Minor losses are only minor when the pipe is long.' }] }),
      L(4, 'Manufacturing Calculation',
        'Material consumption, print time, energy and utilisation: the arithmetic a slicer reports ' +
        'and nobody checks.',
        { mod: 'Module 17',
          topics: ['Filament length from mass and from volume.', 'Material utilisation.',
            'Purge, support and brim.', 'Print time from path length and speed.',
            'Acceleration and the real time.', 'Energy per part and per kilogram.',
            'Machine utilisation.', 'Comparing additive with subtractive energy.'],
          svg: 'mfgcalc',
          pts: ['Filament length from part mass is one line of arithmetic and it is the number ' +
              'that tells you whether the spool will last. A 1.75 mm filament has a ' +
              'cross-section of 2.405 mm², so a metre of it is 2.405 cm³.',
            'Slicer time estimates are systematically optimistic on parts with many short moves, ' +
              'because acceleration limits mean the head never reaches the commanded speed. The ' +
              'error is largest exactly where it matters.',
            'The energy comparison between additive and subtractive processes depends entirely on ' +
              'the part: additive wins on low-volume complex parts and loses badly on bulk ' +
              'removal, and the published comparisons measure both.'],
          ref: ['yoon2014', 'kellens2017', 'mohamed2015', 'dey2019'],
          project: 'A3P-P6',
          calc: ['a3p-filament-length', 'a3p-print-time', 'a3p-energy', 'a3p-infill-mass'],
          f: { n: 'Filament length for a given part mass',
            e: 'L = m / (ρ · π d²/4)',
            where: [['L', 'filament length consumed', 'mm'], ['m', 'part mass', 'g'],
              ['ρ', 'polymer density', 'g/cm³'], ['d', 'filament diameter', 'mm']],
            ex: 'An 88 g PLA part at 1.24 g/cm³ needs 71.0 cm³ of material. On 1.75 mm filament ' +
              'the cross-section is 2.405 mm², so the length is 29.5 m. A 1 kg spool holds about ' +
              '335 m of it, so the spool makes eleven of these parts before purge and failures, ' +
              'and perhaps nine after. Doing this arithmetic before starting a batch of ten is the ' +
              'difference between a finished batch and a part that stopped at 94 per cent.',
            assume: 'Filament diameter varies along a spool — typically by a few hundredths of ' +
              'a millimetre, which enters as the square — and the polymer density is the solid ' +
              'density, so any entrained air in the extrudate makes the real consumption slightly ' +
              'higher. Purge, prime lines, support and skirt are not included and together are ' +
              'rarely less than a few per cent.' },
          ex: 'Level 3. Weigh a full spool, print a known batch, weigh the spool again, and ' +
            'compare the measured consumption with the slicer’s estimate and with the ' +
            'arithmetic. Judged on the three figures being tabulated and the differences explained.',
          q: [{ q: 'Why are slicer time estimates optimistic on parts with many short moves?',
            o: ['The slicer is badly written', 'Because acceleration limits mean the head never ' +
              'reaches the commanded speed on a short move, and simple estimates assume it does',
              'Because of retraction', 'Because of cooling'],
            a: 1,
            why: 'The estimate is a path length divided by a speed the machine cannot actually ' +
              'reach.' },
            { q: 'When does additive manufacturing win on energy against machining?',
              o: ['Always', 'On low-volume complex parts where machining would remove most of the ' +
                'stock, and not on bulk material removal', 'Never', 'Only for metals'],
              a: 1,
              why: 'The published comparisons are part-dependent, and this is the dependence.' }] }),
      L(5, 'Simulation: What It Adds and What It Assumes',
        'Finite element and flow simulation for printed parts, and the gap between a solved model ' +
        'and a real part.',
        { mod: 'Module 17',
          topics: ['What finite element analysis does.', 'Meshing and convergence.',
            'Boundary conditions as the real input.', 'Material models for printed polymers.',
            'Orthotropic properties.', 'Thermal analysis and warping.',
            'Flow simulation.', 'Validating a simulation.', 'When a calculation is better.'],
          svg: 'fea',
          pts: ['The boundary conditions are the simulation. A perfectly converged solution of ' +
              'the wrong constraint is a precise wrong answer, and it is the usual kind.',
            'A printed part is orthotropic at best, and most analyses run on it assume isotropy. ' +
              'That assumption is defensible only if it is stated and its direction of error is ' +
              'known — and for interlayer loading it errs unsafe.',
            'For most agricultural parts a hand calculation with a stated assumption beats a ' +
              'simulation with an unstated one, which is why this academy ships calculators and ' +
              'not a solver.'],
          ref: ['sayyidmousavi2022', 'bikas2015', 'zaldivar2017', 'thompson2016', 'song2017'],
          project: 'A3P-P4',
          calc: ['a3p-beam-stress', 'a3p-thermal-stress'],
          ex: 'Level 5. Take one bracket, calculate its deflection by hand, simulate it, and then ' +
            'measure it. Report all three and explain the two gaps. Judged on the measurement ' +
            'being the arbiter rather than the simulation.',
          q: [{ q: 'A simulation is fully converged and gives a confident answer. What is the most ' +
              'common remaining error?',
            o: ['Mesh density', 'The boundary conditions — a constraint or load that does not ' +
              'match how the part is really held or loaded', 'Round-off', 'The solver'],
            a: 1,
            why: 'Convergence is a property of the numerical solution, not of the physical model.' },
            { q: 'Running an isotropic material model on a printed part errs in which direction ' +
                'for interlayer loading?',
              o: ['Conservative', 'Unsafe, because it assigns the stronger in-plane property to ' +
                'the weaker interlayer direction', 'Neither', 'Depends on the mesh'],
              a: 1,
              why: 'The assumption overstates the strength exactly where printed parts are weakest.' }] })
    ]));

  /* ================================================================ C08 the platform */
  COURSES.push(C('A3P-C08', 'platform', 'Software, Data and the Offline Platform', 'bi-hdd-network',
    'Part VIII', 'Modules 01, 22 to 24', 'Advanced',
    'Fifty-four database entities in thirteen domains, fifty-four endpoints in nine groups, ten ' +
    'real-time events, twelve security requirements and seven dependency rules. This is the course ' +
    'that explains why an offline engineering platform is a harder piece of software than a ' +
    'connected one, not an easier one.',
    'platformarch', [
      L(1, 'The Database Architecture',
        'Fifty-four entities in thirteen domains, and the one rule that keeps the whole thing ' +
        'restorable.',
        { mod: 'Module 24',
          topics: ['The thirteen domains.', 'Identity and access entities.',
            'CAD and engineering entities.', 'Material and printer entities.',
            'Manufacturing and inventory entities.', 'AI, quality and repository entities.',
            'Referential integrity and keys.', 'Migrations.', 'Audit logging.',
            'Binary files outside the database.'],
          svg: 'schema',
          pts: ['The thirteen domains are not a filing convenience: each has a different owner, a ' +
              'different change rate and a different retention requirement, and the boundaries ' +
              'between them are where the permission model attaches.',
            'Clause 6.4 is the whole design of the repository in one sentence: binary engineering ' +
              'files live in local file storage and the database holds their metadata, storage ' +
              'identifiers and checksums. A 400 MB STEP file in a database column is a backup ' +
              'that takes hours and a restore nobody tests.',
            'Migrations are how a schema stays honest. A hand-edited production schema cannot be ' +
              'reproduced on a second site, and A3PIS is explicitly a multi-site local system.'],
          ref: ['gibson2015', 'pearce2012'],
          project: 'A3P-P6',
          ex: 'Level 4. Draw the thirteen domains as boxes with the entity counts, then draw ' +
            'every foreign key that crosses a domain boundary. Judged on the crossing keys being ' +
            'few and deliberate: a schema where every domain references every other has no ' +
            'domains.',
          q: [{ q: 'Why are binary engineering files kept outside the database?',
            o: ['Databases cannot store them', 'Because a database holding hundreds of megabytes ' +
              'per model produces backups too large to test and restores nobody rehearses, while ' +
              'the metadata and checksum give full queryability', 'For licensing',
              'To make them faster to render'],
            a: 1,
            why: 'Clause 6.4 states exactly this split.' },
            { q: 'What does a migration give that a hand-edited schema does not?',
              o: ['Speed', 'Reproducibility — the same schema can be created at a second site and ' +
                'verified to match', 'Smaller size', 'Better indexing'],
              a: 1,
              why: 'Section 13.3 requires database changes to use migrations for this reason.' }] }),
      L(2, 'The API and the Real-Time Surface',
        'Fifty-four endpoints in nine groups, ten WebSocket events, and why the split matters.',
        { mod: 'Module 24',
          topics: ['REST under /api/v1.', 'Authentication endpoints.', 'CAD endpoints.',
            'Agricultural design endpoints.', 'Material endpoints.', 'Manufacturing endpoints.',
            'Slicing and production endpoints.', 'AI endpoints.', 'WebSocket events.',
            'Long-running operations as jobs.'],
          svg: 'api',
          pts: ['Every long-running operation is a job with an identifier, not a request that ' +
              'blocks. Slicing, simulation and AI inference all take minutes, and clause 10.2 ' +
              'requires them to be asynchronous.',
            'The ten real-time events are all things that happen to the machine rather than ' +
              'things the user asked for. That is the correct boundary: request-response for ' +
              'intent, push for reality.',
            'Versioning the API path from the first release is cheap. Adding a version to a ' +
              'deployed API that has none is not.'],
          ref: ['gibson2015'],
          project: 'A3P-P2',
          ex: 'Level 3. Take the nine endpoint groups and classify every one of the fifty-four ' +
            'endpoints as safe, idempotent or neither. Then find the ones that start physical ' +
            'action and write the authorisation rule for each. Judged on the physical ones being ' +
            'identified correctly.',
          q: [{ q: 'Why must slicing be a job rather than a blocking request?',
            o: ['To save bandwidth', 'Because it takes minutes, and clause 10.2 requires ' +
              'long-running CAD, simulation, slicing and AI operations to execute asynchronously',
              'Because of the database', 'Because slicers are single-threaded'],
            a: 1,
            why: 'A request that holds a connection for ten minutes fails for reasons unrelated to ' +
              'the work.' },
            { q: 'What distinguishes the ten WebSocket events from the REST endpoints?',
              o: ['Nothing', 'They report what the machine is doing, which the user did not ask ' +
                'for and cannot poll for cheaply', 'They are faster', 'They are unauthenticated'],
              a: 1,
              why: 'Push is for reality arriving on its own schedule.' }] }),
      L(3, 'Security and the Offline Threat Model',
        'Twelve security requirements, ten risks, and why "offline" changes the threats rather ' +
        'than removing them.',
        { mod: 'Module 24',
          topics: ['Local authentication and Argon2id.', 'Role-based access control.',
            'HTTPS on a local network.', 'File upload validation.',
            'Printer command allowlists.', 'Audit logging.', 'Restricted database accounts.',
            'Signed packages and model checksums.', 'Encrypted backups.',
            'The ten risks and their mitigations.'],
          svg: 'security',
          pts: ['Offline removes the remote attacker and keeps everything else: the mistaken ' +
              'operator, the malicious insider, the corrupted file, the unpatched dependency and ' +
              'the stolen backup drive.',
            'Argon2id is named rather than left open because password hashing is one of the few ' +
              'places where a specific choice is the requirement. A memory-hard function is the ' +
              'whole point.',
            'The printer command allowlist is the security requirement with physical ' +
              'consequences. It is the difference between a compromised account that can read ' +
              'designs and one that can set a heater.'],
          ref: ['gibson2015', 'pearce2012'],
          project: 'A3P-P2',
          ex: 'Level 4. Write the threat model for one offline workshop: every actor, every ' +
            'asset, and for each of the ten listed risks either the mitigation you have or the ' +
            'reason you accept it. Judged on at least two risks being accepted explicitly rather ' +
            'than mitigated on paper.',
          q: [{ q: 'What does being offline remove from the threat model?',
            o: ['Almost everything', 'The remote network attacker, and nothing else — the ' +
              'operator, the insider, the corrupt file, the vulnerable dependency and the stolen ' +
              'backup all remain', 'Malware', 'The need for authentication'],
            a: 1,
            why: 'Air gaps address reachability, not the other nine-tenths of the model.' },
            { q: 'Why is the printer command allowlist the security control with physical ' +
                'consequences?',
              o: ['Because printers are expensive', 'Because an unrestricted command path lets an ' +
                'account set temperatures and drive motion, which is a fire and injury risk rather ' +
                'than a data risk', 'Because of the network', 'Because firmware is insecure'],
              a: 1,
              why: 'This is why clause 12.3 pairs command restriction with validated hardware stop ' +
                'mechanisms.' }] }),
      L(4, 'Dashboards, Reporting and Analytics',
        'Modules 01 and 23: what a dashboard is for, what a report is for, and why they are not ' +
        'the same artefact.',
        { mod: 'Module 23',
          topics: ['Dashboard views per role.', 'Live state versus history.',
            'Production reports.', 'Quality reports.', 'Cost reports.', 'Material usage.',
            'Printer utilisation.', 'Trends and what they hide.',
            'Exporting and archiving a report.'],
          svg: 'dashboard',
          pts: ['A dashboard answers "what is happening now" and a report answers "what happened ' +
              'and why". Building one and calling it the other is the commonest reporting failure ' +
              'in a workshop.',
            'Every figure on a dashboard should be traceable to a record. A number with no ' +
              'drill-down is a number nobody can argue with, which sounds like a virtue and is ' +
              'not.',
            'Normalise before comparing. Energy per kilogram, cost per accepted part and ' +
              'utilisation per machine-hour survive a change in volume; the absolute figures do ' +
              'not.'],
          ref: ['kellens2017', 'gordon2015', 'kritzinger2018'],
          project: 'A3P-P6',
          calc: ['a3p-material-cost', 'a3p-energy'],
          ex: 'Level 3. Build one dashboard and one report for the same workshop from the same ' +
            'data, and write down which question each answers. Then give both to somebody else and ' +
            'ask them what decision they would make. Judged on the two artefacts leading to ' +
            'different decisions.',
          q: [{ q: 'What is the difference between a dashboard and a report?',
            o: ['Refresh rate', 'A dashboard shows current state for action now; a report ' +
              'reconstructs what happened over a period, with enough detail to explain it',
              'Reports are printed', 'None'],
            a: 1,
            why: 'They answer different questions and need different data.' },
            { q: 'Why should every dashboard figure be traceable to a record?',
              o: ['For audit compliance', 'Because an untraceable figure cannot be challenged, ' +
                'corrected or understood when it looks wrong', 'To make it load faster',
                'For the database'],
              a: 1,
              why: 'A number you cannot drill into is a number you must either believe or ignore.' }] }),
      L(5, 'Development, Dependencies and Offline Packaging',
        'Section 13: the stack, the test tooling, and the seven dependency rules that make an ' +
        'offline install possible.',
        { mod: 'Module 24',
          topics: ['The declared stack.', 'Frontend and backend split.',
            'Engineering services in Python.', 'Test tooling.', 'Exact tested versions.',
            'Lockfiles and checksums.', 'The offline package mirror.', 'Licence compatibility.',
            'Reviewing an upgrade.', 'Reproducible installation.'],
          svg: 'stack',
          pts: ['The seven dependency rules are a single idea: the install must be reproducible ' +
              'from artefacts you already hold. Exact versions, locks, checksums and a local ' +
              'mirror are four faces of that one requirement.',
            'An offline install is harder than a connected one because nothing can be fetched to ' +
              'repair a mistake. Everything the installer will need has to be decided before it ' +
              'runs.',
            'Licence compatibility is a dependency rule for a reason: a local mirror is a ' +
              'redistribution, and redistributing is where licences actually bite.'],
          ref: ['pearce2012', 'pearce2010', 'gibson2015'],
          project: 'A3P-P6',
          ex: 'Level 4. Take any small project and make its install reproducible offline: pin ' +
            'every version, record every checksum, mirror every artefact locally, and then install ' +
            'it on a machine with the network physically disconnected. Judged on the ' +
            'disconnection being physical.',
          q: [{ q: 'Why is an offline installation harder than a connected one?',
            o: ['It is slower', 'Because nothing can be fetched to repair an omission, so every ' +
              'artefact the installer needs has to be decided and present before it starts',
              'Because of permissions', 'It is easier'],
            a: 1,
            why: 'There is no recovery path through the network, which is the usual one.' },
            { q: 'Why does the specification list licence compatibility among the dependency ' +
                'rules?',
              o: ['For legal tidiness', 'Because a local package mirror is a redistribution, and ' +
                'redistribution is the activity most licences actually constrain',
                'Because of patents', 'It does not'],
              a: 1,
              why: 'Mirroring changes your relationship to the licence.' }] })
    ]));

  /* ================================================================ C09 delivery and operation */
  COURSES.push(C('A3P-C09', 'delivery', 'Quality, Delivery and Operation', 'bi-clipboard-check',
    'Part IX', 'Modules 16, 18, 21, 24', 'Advanced',
    'Inspection, digital twins, spares, testing, the ten-phase roadmap, backup and recovery, and ' +
    'the fifteen things the specification leaves for later. This is the course about getting a ' +
    'system into service and keeping it there, which is where most engineering projects actually ' +
    'fail.',
    'delivery', [
      L(1, 'Quality Inspection',
        'Module 16: dimensional inspection, visual inspection, and the accept-or-reject decision.',
        { mod: 'Module 16',
          topics: ['Inspection jobs and results.', 'Quality standards as records.',
            'Dimensional inspection.', 'Measurement uncertainty.', 'Gauge repeatability.',
            'Visual and vision inspection.', 'Defect classification.',
            'Accept, rework or reject.', 'Inspection sampling.'],
          svg: 'inspect',
          pts: ['A measurement without an uncertainty is not a measurement. A caliper reading to ' +
              '0.01 mm on a warm printed part is claiming a precision the measurement does not ' +
              'have.',
            'Gauge repeatability has to be established before a tolerance can be policed: if the ' +
              'measurement system varies by more than a third of the tolerance band, it cannot ' +
              'decide anything.',
            'Classify defects rather than counting them. Warping, stringing, layer shift, ' +
              'under-extrusion and surface defects have different causes and different ' +
              'remedies, and a single reject count hides all five.'],
          ref: ['mohamed2017', 'mishra2023', 'pandey2003', 'baumann2016', 'brion2022'],
          project: 'A3P-P4',
          calc: ['a3p-tolerance', 'a3p-shrinkage'],
          f: { n: 'Process capability against a tolerance band',
            e: 'C_p = (USL − LSL)/(6σ);   C_pk = min[(USL − μ)/(3σ), (μ − LSL)/(3σ)]',
            where: [['C_p', 'potential capability, ignoring where the mean sits', '—'],
              ['C_pk', 'actual capability, accounting for the mean being off centre', '—'],
              ['USL', 'upper specification limit', 'mm'],
              ['LSL', 'lower specification limit', 'mm'],
              ['μ', 'mean of the measured dimension', 'mm'],
              ['σ', 'standard deviation of the measured dimension', 'mm']],
            ex: 'A 20.00 ± 0.20 mm feature measures a mean of 19.88 mm with a standard deviation ' +
              'of 0.045 mm. C_p is 0.40/0.27 = 1.48, which looks acceptable, but C_pk is ' +
              '(19.88 − 19.80)/0.135 = 0.59, which is not: the process is tight enough and aimed ' +
              'wrong. The fix is a 0.12 mm dimensional correction, not a tighter process, and only ' +
              'the second index shows that.',
            assume: 'Both indices assume a stable process producing an approximately normal ' +
              'distribution, and a sample large enough to estimate σ — thirty measurements is ' +
              'a common minimum and ten is not enough. Printed dimensions often have a systematic ' +
              'bias from shrinkage, which is what makes C_pk and C_p disagree, and a drifting ' +
              'process violates the stability assumption entirely, in which case neither index ' +
              'means anything.' },
          ex: 'Level 5. Measure one printed feature on thirty parts, compute the mean, the ' +
            'standard deviation, C_p and C_pk, and then conduct a gauge repeatability study by ' +
            'having three people measure ten of the parts twice each. Judged on the gauge study ' +
            'being done before the capability is believed.',
          q: [{ q: 'C_p is 1.48 and C_pk is 0.59. What is wrong?',
            o: ['The process is too variable', 'The process is tight enough but aimed off centre, ' +
              'so a dimensional correction fixes it', 'The tolerance is too wide',
              'The sample is too small'],
            a: 1,
            why: 'The gap between the two indices is exactly the off-centring.' },
            { q: 'Why establish gauge repeatability before policing a tolerance?',
              o: ['For certification', 'Because if the measurement system varies by more than ' +
                'about a third of the tolerance band, its readings cannot decide accept from ' +
                'reject', 'To train the operators', 'It is not necessary'],
              a: 1,
              why: 'Measurement variation is subtracted from the tolerance you actually have.' }] }),
      L(2, 'Digital Twins and Equipment Monitoring',
        'Module 18: what a twin is, what it needs, and why most things called twins are ' +
        'dashboards.',
        { mod: 'Module 18',
          topics: ['Definitions: model, shadow and twin.', 'What a twin is for.',
            'Data requirements.', 'Synchronisation.', 'Printer twins.',
            'Equipment condition monitoring.', 'Predictive maintenance.',
            'Twin validation.', 'When a twin is not worth building.'],
          svg: 'twin',
          pts: ['The literature distinguishes a digital model, a digital shadow and a digital ' +
              'twin by the direction of the data flow: none, one way, and both ways. Most ' +
              'commercial "twins" are shadows, and the distinction is the honest part of the ' +
              'field.',
            'A twin needs a validated model, a live data feed and a closed loop back to the ' +
              'asset. Missing any one of the three gives something useful but different, and ' +
              'calling it a twin anyway loses the ability to say what you have.',
            'For a single printer, a shadow with good records is usually worth more than a twin ' +
              'with a weak model. The model is the expensive part and the records are the useful ' +
              'part.'],
          ref: ['kritzinger2018', 'tao2017'],
          project: 'A3P-P5',
          ex: 'Level 4. Classify three systems you use as model, shadow or twin by the direction ' +
            'of data flow, and for the one closest to a twin write what is missing. Judged on at ' +
            'least one being demoted from what it is called.',
          q: [{ q: 'What distinguishes a digital twin from a digital shadow?',
            o: ['The visualisation', 'The data flows both ways: the twin acts back on the asset, ' +
              'while the shadow only observes it', 'The twin is three-dimensional',
              'The twin uses AI'],
            a: 1,
            why: 'This is the categorisation used in the review literature in the catalogue.' },
            { q: 'Why might a shadow be worth more than a twin for a single printer?',
              o: ['It is cheaper', 'Because the records it produces are immediately useful while ' +
                'a weak model closing a loop can act wrongly', 'Because twins are slow',
                'It is not'],
              a: 1,
              why: 'A closed loop is only as good as the model inside it.' }] }),
      L(3, 'Inventory, Spares and Keeping the Workshop Running',
        'Module 21: stock, transactions, spare parts and the arithmetic of not running out.',
        { mod: 'Module 21',
          topics: ['Inventory items.', 'Stock transactions.', 'Spare parts for the printers.',
            'Consumables.', 'Reorder point and lead time.', 'Safety stock.',
            'Critical spares and single points of failure.', 'Shelf life.',
            'Stocktaking and reconciliation.'],
          svg: 'inventory',
          pts: ['A reorder point is lead time multiplied by consumption rate plus a safety stock, ' +
              'and all three terms are measurable. A workshop that reorders when the shelf looks ' +
              'empty is using a measurement with a resolution of one shelf.',
            'Critical spares are the parts whose absence stops everything: a nozzle, a ' +
              'thermistor, a heater cartridge and a bed sheet are cheap and they are the whole ' +
              'difference between a day lost and an hour.',
            'Filament has a shelf life in any realistic storage, and a spool bought cheaply and ' +
              'stored damp for a year is not a saving.'],
          ref: ['wittbrodt2013', 'petersen2017', 'valerga2018'],
          project: 'A3P-P1',
          ex: 'Level 3. Compute the reorder point for the five consumables your workshop actually ' +
            'uses, from measured consumption and real supplier lead times, and list the critical ' +
            'spares with their cost. Judged on the lead times being the ones you have experienced ' +
            'rather than the ones advertised.',
          q: [{ q: 'What are the three terms in a reorder point?',
            o: ['Price, quantity and discount', 'Lead time, consumption rate and safety stock',
              'Minimum, maximum and average', 'Demand, supply and buffer'],
            a: 1,
            why: 'The first two give the quantity consumed while waiting; the third covers the ' +
              'variation in both.' },
            { q: 'Why is a cheap spool stored damp for a year not a saving?',
              o: ['It costs more to print', 'Because a hygroscopic polymer that has absorbed ' +
                'moisture prints badly and weakly until dried, and may not recover fully',
                'Because of the colour', 'Because of shelf space'],
              a: 1,
              why: 'Material condition is part of material cost.' }] }),
      L(4, 'Testing and Acceptance',
        'Sections 15 and 16: five testing groups, ten CAD test models, a thirteen-step offline ' +
        'test and twenty-one acceptance criteria.',
        { mod: 'Module 24',
          topics: ['Functional testing.', 'CAD testing with the ten models.',
            'Manufacturing testing.', 'AI testing metrics.',
            'The thirteen-step offline installation test.', 'Acceptance criteria.',
            'Sign-off by named personnel.', 'What a passed test proves.',
            'Recording a test that could not be run.'],
          svg: 'testing',
          pts: ['The ten CAD test models are chosen with care: a cube, a cylinder and a sphere ' +
              'test the kernel, and a gear, a nozzle, a seed plate, a gripper, a connector and a ' +
              'channel test the real workflows. A test suite made only of primitives tests only ' +
              'primitives.',
            'The thirteen-step offline test is the one that catches the dependency somebody ' +
              'forgot, and the specification is explicit that it runs with all external network ' +
              'connections disabled. "Mostly offline" is a test that passes for the wrong reason.',
            'A test that could not be run must be recorded as not run, with the reason. This ' +
              'academy records twenty-eight such steps across its seven projects, and reporting ' +
              'them as passes would be the same error as signing an acceptance test nobody ' +
              'performed.'],
          ref: ['gibson2015', 'oropallo2015', 'bikas2015'],
          project: 'A3P-P6',
          ex: 'Level 4. Run the thirteen-step offline installation test on any system you have ' +
            'built, with the network physically disconnected, and record each step as passed, ' +
            'failed or not applicable with a reason. Judged on at least one honest "not ' +
            'applicable".',
          q: [{ q: 'Why does the offline installation test require network connections to be ' +
              'disabled rather than merely unused?',
            o: ['For speed', 'Because an unused connection still resolves a forgotten dependency ' +
              'silently, so the test would pass for a reason that will not exist on site',
              'For security', 'Because of licensing'],
            a: 1,
            why: 'Section 15.5 states the requirement in those terms.' },
            { q: 'How should a test that could not be run be recorded?',
              o: ['As a pass, since nothing failed', 'As not run, with the reason it could not be ' +
                'run', 'It should be omitted', 'As a failure'],
              a: 1,
              why: 'Anything else misrepresents what was verified.' }] }),
      L(5, 'The Roadmap and Why Its Order Is an Argument',
        'Ten phases over eighteen months: geometry before design, manufacturing before simulation, ' +
        'simulation before AI.',
        { mod: 'Module 24',
          topics: ['Phase 1, foundation.', 'Phase 2, CAD engineering.',
            'Phase 3, agricultural design.', 'Phase 4, manufacturing.',
            'Phase 5, engineering simulation.', 'Phase 6, AI.',
            'Phase 7, advanced manufacturing.', 'Phase 8, digital twin and analytics.',
            'Phase 9, integration and testing.', 'Phase 10, production release.',
            'Why the order cannot be rearranged.'],
          svg: 'roadmap',
          pts: ['The ordering is the engineering argument: geometry before agricultural design, ' +
              'manufacturing before simulation, simulation before AI, and AI before anything ' +
              'advanced.',
            'A team that starts at phase 6 because the AI is the interesting part has no geometry ' +
              'to feed it and no production history to train it on. The dependency is real and it ' +
              'is one-directional.',
            'Integration and testing get a whole month of their own at phase 9, which is the ' +
              'honest answer to a question most schedules dodge.'],
          ref: ['gibson2015', 'thompson2016', 'bikas2015'],
          project: 'A3P-P6',
          ex: 'Level 3. Take the ten phases and, for each, write the one thing that would be ' +
            'impossible if the previous phase had not been completed. Judged on none of the ten ' +
            'answers being "nothing".',
          q: [{ q: 'Why does AI come at phase 6 rather than phase 2?',
            o: ['Because it is hardest', 'Because it needs geometry to work on and production ' +
              'history to train on, and neither exists until the earlier phases are done',
              'Because of cost', 'Because of hardware'],
            a: 1,
            why: 'The data dependency is one-directional.' },
            { q: 'What does giving integration and testing a whole phase acknowledge?',
              o: ['That the team is slow', 'That integrating separately built subsystems is real ' +
                'work with its own failures, rather than a step that happens automatically',
                'That testing is optional', 'That the schedule is padded'],
              a: 1,
              why: 'Integration failures are discovered, not predicted.' }] }),
      L(6, 'Backup, Recovery and Life After Handover',
        'Section 18 and 19: a six-hour recovery point, a four-hour recovery time, and fifteen ' +
        'things left for later.',
        { mod: 'Module 24',
          topics: ['The ten-item backup scope.', 'Backup schedule.', 'Offline backup rotation.',
            'Recovery point objective.', 'Recovery time objective.', 'Restoration testing.',
            'Encrypted backups.', 'Operational handover.', 'The fifteen expansion items.',
            'Integrating future modules through documented APIs.'],
          svg: 'backup',
          pts: ['A six-hour recovery point and a four-hour recovery time are only commitments if ' +
              'they are verified by restoration tests, which the specification says explicitly. A ' +
              'backup nobody has restored is a hypothesis.',
            'The backup scope has ten items and only one of them is the database. CAD files, ' +
              'meshes, drawings, G-code, AI models, datasets, printer profiles, configuration and ' +
              'release manifests are the other nine, and a database-only backup restores a system ' +
              'that knows everything and holds nothing.',
            'The fifteen expansion items share one rule: they integrate through documented ' +
              'internal APIs and adapters without changing the core. That rule is what makes a ' +
              'roadmap a roadmap rather than a wish list.'],
          ref: ['pearce2012', 'gibson2015', 'kritzinger2018'],
          project: 'A3P-P6',
          ex: 'Level 5. Restore one real system from backup onto different hardware, time it, and ' +
            'compare the elapsed time with your stated recovery time objective and the data loss ' +
            'with your recovery point objective. Judged on doing it rather than planning it.',
          q: [{ q: 'What makes a recovery time objective a commitment rather than a hope?',
            o: ['Writing it in the specification', 'A restoration test that measured it',
              'Buying faster disks', 'Encrypting the backup'],
            a: 1,
            why: 'Section 18.3 requires the targets to be verified through restoration tests.' },
            { q: 'A workshop backs up only the database. What has it got?',
              o: ['A complete backup', 'A system that can be restored knowing about files it no ' +
                'longer has', 'Nothing useful', 'A compliant backup'],
              a: 1,
              why: 'The database holds metadata and checksums; the engineering files are the other ' +
                'nine items of the scope.' }] })
    ]));

  G.courses = COURSES;

  /* ---------------------------------------------------------------- accessors
     Every lookup returns null rather than throwing: a hand-edited query string is a normal thing
     for a reader to try, and a blank page with a message beats a broken one. */
  G.course = function (slug) {
    for (var i = 0; i < COURSES.length; i++) {
      if (COURSES[i].slug === slug || COURSES[i].code === slug) return COURSES[i];
    }
    return null;
  };
  G.lesson = function (id) {
    for (var i = 0; i < COURSES.length; i++) {
      var ls = COURSES[i].lessons;
      for (var j = 0; j < ls.length; j++) if (ls[j].id === id) return ls[j];
    }
    return null;
  };
  G.lessons = function () {
    var out = [];
    COURSES.forEach(function (c) { c.lessons.forEach(function (l) { out.push(l); }); });
    return out;
  };
  G.lessonCount = function () { return G.lessons().length; };
  G.courseCount = function () { return COURSES.length; };
  /* Previous and next across the whole academy rather than within a course, so the last lesson of
     one part leads into the first of the next instead of a dead end. */
  G.neighbours = function (id) {
    var all = G.lessons(), i;
    for (i = 0; i < all.length; i++) {
      if (all[i].id === id) {
        return { prev: i > 0 ? all[i - 1] : null, next: i < all.length - 1 ? all[i + 1] : null };
      }
    }
    return null;
  };
  G.lessonsOfModule = function (mod) {
    return G.lessons().filter(function (l) { return l.mod === mod; });
  };
  G.courseOfLesson = function (id) {
    for (var i = 0; i < COURSES.length; i++) {
      for (var j = 0; j < COURSES[i].lessons.length; j++) {
        if (COURSES[i].lessons[j].id === id) return COURSES[i];
      }
    }
    return null;
  };
  G.topicTotal = function () {
    return G.lessons().reduce(function (a, l) { return a + (l.topics ? l.topics.length : 0); }, 0);
  };
  G.quizTotal = function () {
    return G.lessons().reduce(function (a, l) { return a + (l.q ? l.q.length : 0); }, 0);
  };
  G.formulaTotal = function () {
    return G.lessons().filter(function (l) { return !!l.f; }).length;
  };
  /* The calculators this academy uses, in the order the lessons first reach for them. */
  G.calcIds = function () {
    var seen = [], out = [];
    G.lessons().forEach(function (l) {
      (l.calc || []).forEach(function (c) {
        if (seen.indexOf(c) === -1) { seen.push(c); out.push(c); }
      });
    });
    return out;
  };
  /* Which references are actually cited, so a reference nobody cites can be found and removed. */
  G.citedRefs = function () {
    var seen = [];
    G.lessons().forEach(function (l) {
      (l.ref || []).forEach(function (r) { if (seen.indexOf(r) === -1) seen.push(r); });
    });
    return seen.sort();
  };

  AR.a3pis = G;
}());
