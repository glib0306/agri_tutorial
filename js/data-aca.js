/* AgroRobot Academy — AgriMaker Academy (ACA) catalog and schools.
   Built from ACA-HAD-001 v1.0, ACA-ICD-001 v1.0, ACA-CAT-001 v1.0 and ACA-TMP-001 v1.0 (supplied 2026-12-15).
   Equipment names, IDs, measurement principles, component families and development levels keep the
   catalog's wording. Explanations, measurement targets, channel designs, calibration notes and every
   link are written for this site and are labelled as such on the page.
   Part 2 of the data (curriculum, hardware, interfaces, references, traceability) is js/data-aca-plan.js.
   Used by agrimaker.html, agrimaker-hardware.html and agrimaker-interfaces.html. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var A = (AR.aca = AR.aca || {});

  A.source = { had: 'ACA-HAD-001 v1.0', icd: 'ACA-ICD-001 v1.0', cat: 'ACA-CAT-001 v1.0', tmp: 'ACA-TMP-001 v1.0', supplied: '2026-12-15' };

  /* ------------------------------------------------------------------ 15 engineering schools (ACA-CAT-001 §2–§16) */
  A.schools = [
    { id: '01', key: 'soil', sch: 'ACA-SCH-001', title: 'Soil Engineering', icon: 'bi-moisture', tone: '',
      about: 'Everything that is measured in or about the soil: acidity, salts, water, temperature, strength, density and nutrients. Soil is not uniform, so where and how you take the sample decides more about the answer than the instrument does.',
      flagship: 'Build a Digital Soil Analysis Station.',
      courses: ['Introduction to soil science.', 'Soil measurement fundamentals.', 'Soil sampling.', 'Soil pH measurement.', 'Soil EC measurement.', 'Soil moisture measurement.', 'Soil temperature measurement.', 'Soil compaction measurement.', 'Soil nutrient analysis.', 'Soil bulk density.', 'Soil infiltration.', 'Soil mapping.', 'Soil instrument calibration.', 'Complete soil measurement laboratory.'],
      refs: ['topp1980', 'rhoades1989', 'adamchuk2004', 'kargas2012'] },
    { id: '02', key: 'weather', sch: 'ACA-SCH-002', title: 'Weather Engineering', icon: 'bi-cloud-sun', tone: 'sky',
      about: 'Measuring the atmosphere above the crop. Most weather instruments are simple; the hard parts are exposure (where the sensor sits), weather protection, and keeping a record that is still trustworthy a year later.',
      flagship: 'Build a Complete Agricultural Weather Station.',
      courses: ['Agricultural meteorology.', 'Weather measurement principles.', 'Temperature sensors.', 'Humidity sensors.', 'Rain gauges.', 'Wind speed measurement.', 'Wind direction measurement.', 'Solar radiation measurement.', 'PAR measurement.', 'Leaf wetness measurement.', 'Data logging.', 'Weather station construction.', 'Weather station calibration.', 'Weather station validation.'],
      refs: ['zhang2002'] },
    { id: '03', key: 'plant', sch: 'ACA-SCH-003', title: 'Plant Engineering', icon: 'bi-flower1', tone: 'teal',
      about: 'Measuring the plant itself: its size, its colour, how much light it absorbs and how fast it grows. Nearly all of it is optical or dimensional, and nearly all of it needs a scale reference in the picture.',
      flagship: 'Build an Intelligent Plant Growth Measurement Station.',
      courses: ['Plant morphology.', 'Plant measurement fundamentals.', 'Plant height measurement.', 'Stem diameter measurement.', 'Leaf area measurement.', 'Chlorophyll measurement.', 'Optical sensing.', 'NDVI measurement.', 'Photosynthesis analysis.', 'Plant growth monitoring.', 'Image measurement.', 'Calibration and validation.'],
      refs: ['markwell1995', 'bellon2010'] },
    { id: '04', key: 'water', sch: 'ACA-SCH-004', title: 'Water Engineering', icon: 'bi-droplet-half', tone: 'sky',
      about: 'Irrigation water and the water in tanks, channels and nutrient solutions: its chemistry, its quantity and its pressure. Water measurements drift fastest of all, because the sensor sits in the thing it measures.',
      flagship: 'Build a Multiparameter Water Quality Monitoring System.',
      courses: ['Agricultural water science.', 'Water sampling.', 'Water pH.', 'Water EC.', 'Dissolved oxygen.', 'Turbidity.', 'Water temperature.', 'Flow measurement.', 'Pressure measurement.', 'Water level.', 'Irrigation monitoring.', 'Water analyzer construction.', 'Calibration and validation.'],
      refs: ['li2015', 'rhoades1989'] },
    { id: '05', key: 'grain', sch: 'ACA-SCH-005', title: 'Grain Engineering', icon: 'bi-basket', tone: 'amber',
      about: 'Measuring harvested grain: its moisture, its mass, its size and its soundness. Moisture is the measurement that decides whether a crop stores safely, and it is the one most often done badly.',
      flagship: 'Build an Intelligent Grain Quality Measurement System.',
      courses: ['Grain science.', 'Grain sampling.', 'Moisture measurement.', 'Weight measurement.', 'Density measurement.', 'Grain size analysis.', 'Optical grain inspection.', 'Protein analysis principles.', 'Grain quality classification.', 'Calibration and validation.'],
      refs: ['nelson2011', 'bellon2010'] },
    { id: '06', key: 'fruit', sch: 'ACA-SCH-006', title: 'Fruit Engineering', icon: 'bi-apple', tone: 'rose',
      about: 'Measuring fruit quality: sugar, firmness, size, colour and defects. Most of these are judged by hand in practice, so an instrument has to agree with a trained person before anyone will use it.',
      flagship: 'Build an Intelligent Fruit Quality Analyzer.',
      courses: ['Fruit quality science.', 'Fruit sampling.', 'Brix measurement.', 'Firmness measurement.', 'Weight measurement.', 'Size measurement.', 'Colour measurement.', 'Maturity detection.', 'Defect detection.', 'Fruit sorting.', 'Calibration and validation.'],
      refs: ['fathizadeh2020', 'blasco2003'] },
    { id: '07', key: 'gh', sch: 'ACA-SCH-007', title: 'Greenhouse Engineering', icon: 'bi-house', tone: 'teal',
      about: 'Measurement inside a controlled environment, where the readings are used to run the house, not only to record it. A climate sensor that fails silently will cook a crop, so fault detection matters as much as accuracy.',
      flagship: 'Build a Complete Smart Greenhouse Measurement System.',
      courses: ['Controlled environment agriculture.', 'Temperature monitoring.', 'Humidity monitoring.', 'CO2 measurement.', 'Light measurement.', 'PAR measurement.', 'VPD calculations.', 'Nutrient solution analysis.', 'Irrigation automation.', 'Greenhouse monitoring.', 'Control system construction.', 'Calibration and validation.'],
      refs: ['zhang2002'] },
    { id: '08', key: 'live', sch: 'ACA-SCH-008', title: 'Livestock Engineering', icon: 'bi-heart-pulse', tone: 'rose',
      about: 'Measuring animals and the buildings they live in. Animals move, push and chew, so the mechanical design and the hygiene matter more than the electronics.',
      flagship: 'Build an Intelligent Livestock Measurement Station.',
      courses: ['Livestock measurement fundamentals.', 'Electronic weighing.', 'Load cell construction.', 'Animal body dimensions.', 'Temperature monitoring.', 'Respiration monitoring.', 'RFID identification.', 'Milk analysis principles.', 'Body condition measurement.', 'Environmental monitoring.', 'Calibration and validation.'],
      refs: ['okayama2021'] },
    { id: '09', key: 'geo', sch: 'ACA-SCH-009', title: 'Geospatial Engineering', icon: 'bi-geo-alt', tone: 'violet',
      about: 'Knowing where a measurement was taken. A reading without a position is half a measurement, and a position without a stated coordinate system and quality indicator is not much better.',
      flagship: 'Build an Agricultural Field Mapping and Measurement System.',
      courses: ['Coordinate systems.', 'GPS fundamentals.', 'GNSS fundamentals.', 'RTK positioning.', 'Field surveying.', 'Agricultural mapping.', 'Terrain measurement.', 'Soil sampling mapping.', 'Drone measurement.', 'Spatial data processing.', 'Position accuracy and validation.'],
      refs: ['adamchuk2004', 'zhang2002'] },
    { id: '10', key: 'img', sch: 'ACA-SCH-010', title: 'Imaging Engineering', icon: 'bi-camera', tone: 'violet',
      about: 'Measuring from pictures. A camera is a measuring instrument only once the geometry, the lighting and the scale are fixed and documented; otherwise it produces pictures, not measurements.',
      flagship: 'Build an Agricultural Machine Vision Measurement System.',
      courses: ['Digital imaging fundamentals.', 'Camera selection.', 'Lens and lighting.', 'Image acquisition.', 'Camera calibration.', 'RGB image processing.', 'Multispectral imaging.', 'Thermal imaging.', 'Depth imaging.', 'Object segmentation.', 'Dimensional measurement.', 'Imaging system validation.'],
      refs: ['zhangz2000', 'blasco2003'] },
    { id: '11', key: 'lab', sch: 'ACA-SCH-011', title: 'Laboratory Engineering', icon: 'bi-eyedropper', tone: 'amber',
      about: 'The bench equipment that every other measurement depends on: balances, ovens, sieves, germination chambers and sample tracking. Dull, and the first place a measurement goes wrong.',
      flagship: 'Build an Integrated Agricultural Testing Laboratory.',
      courses: ['Laboratory fundamentals.', 'Sample preparation.', 'Analytical weighing.', 'Seed counting.', 'Germination testing.', 'Drying systems.', 'Soil sieving.', 'Sample identification.', 'Laboratory data acquisition.', 'Laboratory safety.', 'Calibration and validation.'],
      refs: ['taverniers2004'] },
    { id: '12', key: 'elec', sch: 'ACA-SCH-012', title: 'Electronics Engineering', icon: 'bi-cpu', tone: 'violet',
      about: 'The boards every instrument in the catalog is built on: analog front ends, ADCs, microcontrollers, power and protection. This school is where the other fourteen get their electronics.',
      flagship: 'Build a Modular Agricultural Measurement Controller.',
      courses: ['Electrical fundamentals.', 'Electronic components.', 'Analog electronics.', 'Digital electronics.', 'Microcontrollers.', 'ADC systems.', 'Signal conditioning.', 'Sensor interfaces.', 'Power systems.', 'PCB design.', 'Firmware development.', 'Electronic instrument construction.', 'Electrical safety and testing.'],
      refs: ['adamchuk2004'] },
    { id: '13', key: 'iot', sch: 'ACA-SCH-013', title: 'IoT Engineering', icon: 'bi-diagram-3', tone: 'sky',
      about: 'Getting readings from where they are taken to where they are stored, on a farm with no reliable internet. All of it is local: RS485, Modbus, MQTT on the LAN, and a gateway that logs its own failures.',
      flagship: 'Build an Offline Agricultural Sensor Network.',
      courses: ['IoT fundamentals.', 'Sensor networking.', 'UART.', 'I2C.', 'SPI.', 'RS485.', 'Modbus RTU.', 'Modbus TCP.', 'MQTT.', 'Local gateways.', 'Data acquisition.', 'Offline dashboards.', 'Network security.'],
      refs: ['zhang2002'] },
    { id: '14', key: 'ai', sch: 'ACA-SCH-014', title: 'AI Measurement Engineering', icon: 'bi-robot', tone: 'violet',
      about: 'Using a trained model as part of a measuring instrument. The engineering question is not how good the model looks, but what its error does to the measurement it feeds, and how you prove it on data the model never saw.',
      flagship: 'Build an AI Agricultural Measurement and Inspection System.',
      courses: ['AI fundamentals.', 'Machine learning.', 'Computer vision.', 'Dataset preparation.', 'Image annotation.', 'Object detection.', 'Image segmentation.', 'Dimensional measurement.', 'Spectral classification.', 'Model evaluation.', 'Local inference.', 'AI instrument integration.', 'Validation and limitations.'],
      refs: ['blasco2003', 'zhangz2000'] },
    { id: '15', key: 'met', sch: 'ACA-SCH-015', title: 'Calibration and Metrology', icon: 'bi-rulers', tone: 'amber',
      about: 'The school that makes the other fourteen mean something: references, calibration curves, repeatability, uncertainty and traceability. Without it, every number on this site is an opinion.',
      flagship: 'Build a Digital Calibration and Measurement Validation Laboratory.',
      courses: ['Measurement science.', 'Accuracy and precision.', 'Resolution.', 'Repeatability.', 'Reproducibility.', 'Reference standards.', 'Calibration methods.', 'Calibration curves.', 'Linear regression.', 'Nonlinear calibration.', 'Measurement uncertainty.', 'Traceability.', 'Validation.', 'Calibration reporting.', 'Equipment maintenance.'],
      refs: ['taverniers2004', 'bellon2010'] }
  ];
})();
