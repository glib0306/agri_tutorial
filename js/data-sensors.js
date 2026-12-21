/* AgroRobot Academy — field and plant sensors shown on the Reference page ("Field sensors" tab).
   Photos are local PNG files in images/sensors/, made from freely licensed or public-domain originals
   (resized to 640 px wide; the sap-flow photo is cropped from page 4 of the scanned report).
   A photo shows the TYPE of instrument; it is not necessarily the model named under "Known models". */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.fieldSensors = [
    { id: 'ndvi', name: 'NDVI Crop Sensor',
      measures: 'Measures vegetation reflectance to evaluate crop vigor and spatial variability.',
      how: 'An active sensor flashes red and near-infrared light at the canopy and measures what comes back. Healthy leaves reflect much more near-infrared than red, so NDVI = (NIR − Red) / (NIR + Red) rises with green biomass and nitrogen status.',
      models: 'Famous model: Trimble GreenSeeker.',
      img: 'images/sensors/yara-n-sensor-als-tractor.png', alt: 'Yara N-Sensor ALS crop sensor mounted on the cab roof of a green tractor',
      caption: 'Tractor-mounted active crop sensor (Yara N-Sensor ALS) at the DLG field days 2010. Same measuring idea as the handheld GreenSeeker; not the GreenSeeker itself.',
      credit: { author: 'bdk', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Yara_N-Sensor_ALS.jpg' },
      related: ['crop-inspection-rover', 'fertilizer-application-robot'] },
    { id: 'sapflow', name: 'Sap Flow Meter',
      measures: 'Measures water movement through plant stems.',
      how: 'Needle probes go into the stem: one heats the sap with a short pulse and temperature probes above and below time how fast the heat is carried upward. Heat-pulse velocity, sapwood area and wood properties give the sap flow, an index of transpiration.',
      models: 'Famous model: ICT International SFM1.',
      img: 'images/sensors/sap-flow-heat-pulse-meter-1968.png', alt: 'Black-and-white photo of a forester reading a portable sap-movement detector strapped to a pine trunk',
      caption: 'An early portable heat-pulse sap-movement detector in use on a small ponderosa pine (Swanson, USDA Forest Service, 1960s). Modern meters such as the SFM1 use the same heat-pulse principle with automatic logging.',
      credit: { author: 'Robert H. Swanson, Rocky Mountain Forest and Range Experiment Station, USDA Forest Service', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:An_instrument_for_detecting_sap_movement_in_woody_plants_(IA_instrumentfordet68swan).pdf' },
      related: ['drip-irrigation-robot', 'plant-growth-measurement-robot'] },
    { id: 'dendrometer', name: 'Plant Dendrometer',
      measures: 'Continuously measures stem diameter changes, growth and water-related responses.',
      how: 'A band or point dendrometer is fixed to the stem and records tiny changes in its diameter. Stems shrink during the day as the plant loses water and swell again at night, so the daily curve shows water stress as well as long-term growth.',
      models: 'Manufacturers: Ecomatik, ICT International.',
      img: 'images/sensors/dendrometer-barro-colorado.png', alt: 'Metal band dendrometer with a millimetre scale fixed around a tree trunk in a forest',
      caption: 'Band dendrometer with a reading scale on a tree on Barro Colorado Island, Panama (2012). Electronic models add a displacement sensor and data logger.',
      credit: { author: 'Katja Schulz', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Dendrometer_-_Flickr_-_treegrow.jpg' },
      related: ['plant-growth-measurement-robot'] }
  ];
})();
