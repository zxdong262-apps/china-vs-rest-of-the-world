/**
 * English (US) Locale
 */

export default {
  householdConsumption: {
    title: 'China’s household consumption in global context',
    intro: 'China is a large market for products such as electric cars. To assess overall consumption, compare total spending across economies, its share of each economy’s GDP, and changes in spending per person within China.',
    caption: 'Final consumption expenditure by households and nonprofit institutions serving households',
    economy: 'Economy',
    gdpShare: 'Share of GDP',
    amount: 'Current US$ trillions',
    economies: { CHN: 'China', WLD: 'World', USA: 'United States', DEU: 'Germany', JPN: 'Japan', IND: 'India', KOR: 'South Korea' },
    tableNote: 'China accounted for about 11.8% of world spending on this measure in 2024. Its total in current US dollars was below that of the United States. As a share of China’s GDP, spending rose from 34.6% in 2010 to 40.0% in 2024, when the world share was 56.6%. Current-dollar totals reflect population, prices, and exchange rates. For living standards, another measure is actual individual consumption per person at purchasing power parity, which also counts education, health care, and other services the government provides to households in kind.',
    topics: [
      {
        title: 'What does the video argue?',
        paragraphs: [
          {
            text: 'The October 2026 video uploaded by 子宸丨灬 starts from China’s roughly 17% share of world population and lists figures for pork, clothing, electric vehicles, high-speed rail, steel, and parcel deliveries. It calls China the largest single consumer market and uses US medical bills and tuition to question what higher spending means. With a common year, geography, and unit, dividing a product’s global volume share by the population share gives its per-person volume relative to the world average. Rail length measures infrastructure, while crude steel and cement also serve construction and industrial production.',
            sources: ['video']
          },
          {
            text: 'The IEA reports that China sold more than 13 million electric passenger cars in 2025, roughly six in ten worldwide. This series covers battery-electric and plug-in hybrid passenger cars. The World Steel Association reports apparent use of 796 million tonnes of finished steel in China, about 46% of the 1.72 billion tonnes used globally that year. Finished steel has a different product scope from crude steel, and the IEA series differs from the video’s category of new energy vehicles.',
            sources: ['electricCars', 'steel']
          }
        ]
      },
      {
        title: 'How fast is spending growing within China?',
        paragraphs: [
          {
            text: 'In the first three quarters of 2026, disposable income per person was 34,230 yuan, up 4.4% after inflation. Household consumption expenditure per person was 22,354 yuan, up 2.7% after inflation. Median disposable income was 28,388 yuan, or 82.9% of the average. Real spending per person grew 2.1% in urban areas and 3.5% in rural areas.',
            sources: ['householdSurvey']
          },
          {
            text: 'Total retail sales of consumer goods rose 1.0% in nominal terms in January–October 2026. That series mainly measures goods and catering sales, while the household survey also covers services such as education and health care. The periods, price adjustments, and coverage differ.',
            sources: ['retail', 'householdSurvey']
          }
        ]
      },
      {
        title: 'What shapes household spending?',
        paragraphs: [
          {
            text: 'Income and job prospects shape household budgets. The IMF and World Bank also point to the effects of the property downturn on wealth and confidence, as well as precautionary saving in response to health and retirement costs and limited access to public services for migrant workers. These mechanisms can operate together. The descriptive data cannot quantify each one’s contribution.',
            sources: ['imf', 'worldBankReport']
          },
          {
            text: 'China’s 2025 consumption action plan includes income support, higher benefits in some social programs, and expanded trade-ins for consumer goods. Trade-ins change the purchase price of eligible goods. Income support and social protection address household budgets and risks over time. Sales of eligible goods alone cannot show how much total spending the measures generated.',
            sources: ['policy']
          }
        ]
      }
    ],
    sources: {
      video: 'Bilibili video',
      gdpShare: 'World Bank GDP shares',
      amount: 'World Bank current US$',
      methodology: 'OECD consumption definitions',
      electricCars: 'IEA Global EV Outlook',
      steel: 'World Steel Association',
      householdSurvey: 'NBS household survey',
      retail: 'NBS retail sales',
      imf: 'IMF China analysis',
      worldBankReport: 'World Bank China Economic Update',
      policy: 'China’s consumption action plan'
    }
  },

  // Site information
  site: {
    title: 'China vs Rest of the World',
    subtitle: 'Statistical Comparison',
    description: 'Compare China\'s key statistics with the rest of the world including population, economy, energy, and more.'
  },
  
  // Navigation
  nav: {
    home: 'Home',
    about: 'About',
    dataSources: 'Data Sources',
    language: 'Language'
  },
  
  // Header
  header: {
    title: 'China vs Rest of the World',
    subtitle: 'Statistical Data Comparison'
  },
  
  // Categories
  categories: {
    population: 'Population',
    economy: 'Economy',
    energy: 'Energy',
    agriculture: 'Agriculture',
    environment: 'Environment',
    industry: 'Industry'
  },
  
  // Data labels
  data: {
    population: 'Population',
    landArea: 'Land Area',
    gdp: 'GDP',
    gdpGrowth: 'GDP Growth Rate',
    gdpPerCapita: 'GDP per Capita',
    ppp: 'GDP (PPP)',
    electricityProduction: 'Electricity Production',
    steelProduction: 'Steel Production',
    coalProduction: 'Coal Production',
    manufacturingOutput: 'Manufacturing Output',
    windPower: 'Wind Power',
    solarPower: 'Solar Power',
    hydroPower: 'Hydropower',
    energyProduction: 'Energy Production',
    agricultureProduction: 'Agriculture Production',
    grainProduction: 'Grain Production',
    fertilizer: 'Fertilizer',
    porkProduction: 'Pork Production',
    chickenProduction: 'Chicken Production',
    eggProduction: 'Egg Production',
    vegetableProduction: 'Vegetable Production',
    fishProduction: 'Fish Production',
    mariculture: 'Mariculture',
    distantWaterFishing: 'Distant Water Fishing',
    watermelon: 'Watermelon',
    automobile: 'Automobile',
    newEnergyVehicles: 'New Energy Vehicles',
    mobilePhones: 'Mobile Phones',
    shipbuilding: 'Shipbuilding',
    expressway: 'Expressway',
    highSpeedRail: 'High-Speed Rail',
    co2Emissions: 'CO2 Emissions',
    aluminum: 'Aluminum',
    tenNonferrousMetals: 'Ten Nonferrous Metals',
    industrialRobots: 'Industrial Robots'
  },
  
  // Countries/Regions
  regions: {
    china: 'China',
    restOfWorld: 'Rest of World',
    world: 'World'
  },
  
  // Units
  units: {
    millions: 'millions',
    millionKm2: 'million km²',
    trillionUsd: 'trillion USD',
    percent: '%',
    twh: 'TWh',
    millionTonnes: 'million tonnes',
    billionTonnes: 'billion tonnes',
    trillionRmb: 'trillion RMB',
    billionM3: 'billion m³',
    usd: 'USD',
    millionTonnesSCE: 'million tonnes SCE',
    'trillion USD': 'trillion USD',
    'billion USD': 'billion USD',
    'million tonnes': 'million tonnes',
    'million km²': 'million km²',
    'TWh': 'TWh',
    'billion tonnes': 'billion tonnes',
    'km': 'km',
    'GW': 'GW',
    'million vehicles': 'million vehicles',
    'million units': 'million units',
    'million CGT': 'million CGT',
    'thousand units': 'thousand units',
    'million tonnes SCE': 'million tonnes SCE',
    'trillion RMB': 'trillion RMB',
    'billion m³': 'billion m³',
    'USD': 'USD'
  },
  
  // Source information
  source: {
    dataSource: 'Data Source',
    year: 'Year',
    source: 'Source'
  },
  
  // Footer
  footer: {
    title: 'Data Sources',
    tools: 'Tools',
    project: 'Project',
    matrix: 'Matrix Project Series',
    disclaimer: 'Data is for informational purposes only. Please verify with official sources.',
    copyright: 'All rights reserved.'
  },
  
  // About page
  about: {
    title: 'About',
    description: 'This website provides a statistical comparison between China and the rest of the world.',
    purpose: 'Our purpose is to present factual data from official sources to help people understand global statistics.'
  },
  
  // Data sources page
  dataSources: {
    title: 'Data Sources',
    description: 'All data is sourced from official and reputable international organizations.',
    worldBank: 'World Bank - Global development data',
    imf: 'IMF - World Economic Outlook',
    chinaGov: 'National Bureau of Statistics of China'
  },
  
  // Common
  common: {
    loading: 'Loading...',
    error: 'Error loading data',
    notAvailable: 'N/A',
    lastUpdated: 'Last Updated'
  },
  
  // Data table
  dataTable: {
    dataTable: 'Data Overview',
    downloadImage: 'Download as Image',
    share: 'Share',
    year: 'Year',
    category: 'Category'
  }
};
