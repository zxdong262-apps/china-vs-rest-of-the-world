// World Bank WDI, common year across all rows. Amounts in current trillion USD.
// GDP shares are from NE.CON.PRVT.ZS, amounts from NE.CON.PRVT.CD.
export default {
  year: 2024,
  economies: [
    { code: 'CHN', gdpShare: 40.0, amount: 7.49 },
    { code: 'WLD', gdpShare: 56.6, amount: 63.19 },
    { code: 'USA', gdpShare: 67.9, amount: 19.90 },
    { code: 'DEU', gdpShare: 52.7, amount: 2.47 },
    { code: 'JPN', gdpShare: 53.1, amount: 2.22 },
    { code: 'IND', gdpShare: 56.5, amount: 2.12 },
    { code: 'KOR', gdpShare: 48.5, amount: 0.91 }
  ],
  sources: {
    video: 'https://www.bilibili.com/video/BV1rCnv6pE3f/',
    gdpShare: 'https://data.worldbank.org/indicator/NE.CON.PRVT.ZS?locations=CN-1W-US-DE-JP-IN-KR',
    amount: 'https://data.worldbank.org/indicator/NE.CON.PRVT.CD?locations=CN-1W-US-DE-JP-IN-KR',
    methodology: 'https://www.oecd.org/en/publications/oecd-handbook-on-the-compilation-of-household-distributional-results-on-income-consumption-and-saving-in-line-with-national-accounts-totals_5a3b9119-en/full-report/component-4.html',
    electricCars: 'https://www.iea.org/reports/global-ev-outlook-2026/trends-in-electric-cars',
    steel: 'https://worldsteel.org/wp-content/uploads/World-Steel-in-Figures-2026.pdf#page=9',
    householdSurvey: 'https://www.stats.gov.cn/sj/zxfbhjd/202610/t20261019_1965612.html',
    retail: 'https://www.stats.gov.cn/sj/zxfb/202611/t20261116_1965839.html',
    imf: 'https://www.imf.org/en/news/articles/2026/02/18/cf-how-chinas-economy-can-pivot-to-consumption-led-growth',
    worldBankReport: 'https://www.worldbank.org/en/news/press-release/2025/12/11/advancing-reforms-can-enhance-prospects-china-economic-update',
    policy: 'https://www.mee.gov.cn/zcwj/zyygwj/202503/t20250316_1104111.shtml'
  }
};
