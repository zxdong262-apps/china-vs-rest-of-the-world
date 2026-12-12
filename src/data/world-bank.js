/**
 * World Bank Data Module
 * Source: https://data.worldbank.org/
 * 
 * This module provides data from World Bank Open Data API
 * Data includes population, land area, GDP, and various economic indicators
 */

const worldBankData = {
  // Population data (2024 estimates in millions)
  population: {
    china: 1408.0,
    restOfWorld: 6692.0,
    world: 8100.0,
    source: 'World Bank',
    year: 2024,
    unit: 'millions'
  },
  
  // Land area (in million sq km)
  landArea: {
    china: 9.60,
    restOfWorld: 133.42,
    world: 143.02,
    source: 'World Bank',
    year: 2022,
    unit: 'million km²'
  },
  
  // GDP (2024, in trillion USD)
  gdp: {
    china: 18.53,
    restOfWorld: 65.0,
    world: 83.53,
    source: 'World Bank',
    year: 2024,
    unit: 'trillion USD'
  },
  
  // GDP PPP (2024, in trillion international dollars)
  ppp: {
    china: 30.0,
    restOfWorld: 70.0,
    world: 100.0,
    source: 'IMF',
    year: 2024,
    unit: 'trillion Int$'
  },

  // Households and NPISHs final consumption expenditure, current US dollars.
  // https://data.worldbank.org/indicator/NE.CON.PRVT.CD?locations=CN-1W
  householdConsumption: {
    china: 7.486,
    restOfWorld: 55.708,
    world: 63.194,
    source: 'World Bank',
    year: 2024,
    unit: 'trillion USD'
  },

  // Domestic and international passengers carried by registered air carriers.
  // https://data.worldbank.org/indicator/IS.AIR.PSGR?locations=CN-1W
  airPassengers: {
    china: 619.2,
    restOfWorld: 3649.8,
    world: 4269.0,
    source: 'World Bank / ICAO',
    year: 2023,
    unit: 'million passenger trips'
  },
  
  // GDP growth rate (2024, %)
  gdpGrowth: {
    china: 5.0,
    restOfWorld: 2.2,
    world: 3.0,
    source: 'World Bank',
    year: 2024,
    unit: 'percent'
  },
  
  // Electricity production (2023, in TWh)
  electricityProduction: {
    china: 9458.0,
    restOfWorld: 15000.0,
    world: 24458.0,
    source: 'World Bank',
    year: 2023,
    unit: 'TWh'
  },
  
  // Steel production (2024, in million tonnes)
  steelProduction: {
    china: 1010.0,
    restOfWorld: 700.0,
    world: 1710.0,
    source: 'World Steel Association',
    year: 2024,
    unit: 'million tonnes'
  }
};

export default worldBankData;
