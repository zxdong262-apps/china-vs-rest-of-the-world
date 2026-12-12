const markets = {
  // Battery-electric and plug-in hybrid passenger car sales. The world total
  // sums the IEA's China, Europe, United States, and rest-of-world series.
  // https://www.iea.org/data-and-statistics/charts/global-electric-car-sales-2020-2026
  electricCarSales: {
    china: 13.2,
    restOfWorld: 7.7,
    world: 20.9,
    source: 'International Energy Agency',
    year: 2025,
    unit: 'million cars'
  },

  // Apparent use of finished steel products.
  // https://worldsteel.org/wp-content/uploads/World-Steel-in-Figures-2026.pdf#page=9
  apparentSteelUse: {
    china: 796,
    restOfWorld: 922.2,
    world: 1718.2,
    source: 'World Steel Association',
    year: 2025,
    unit: 'million tonnes'
  },

  // FAO Food Outlook, November 2025, estimated utilization in carcass weight.
  // https://www.v-d-f.de/download/welt-schweinefleisch.pdf-1#page=1
  porkUtilization: {
    china: 59.531,
    restOfWorld: 65.292,
    world: 124.823,
    source: 'FAO',
    year: 2024,
    unit: 'million tonnes'
  },

  // Mainland China and worldwide shipments, rounded to millions.
  // https://omdia.tech.informa.com/pr/2026/jan/mainland-chinas-smartphone-market-declined-1eprcent-in-2025-as-huawei-reclaimed-the-top-spot-after-five-years
  // https://omdia.tech.informa.com/pr/2026/jan/global-smartphone-market-grew-2percent-in-2025-while-memory-headwinds-set-the-stage-for-a-challenging-2026
  smartphoneShipments: {
    china: 282,
    restOfWorld: 968,
    world: 1250,
    source: 'Omdia',
    year: 2025,
    unit: 'million units'
  }
};

export default markets;
