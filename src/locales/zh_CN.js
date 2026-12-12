/**
 * 简体中文语言包
 */

export default {
  householdConsumption: {
    title: '中国居民消费与世界对比',
    intro: '中国在电动汽车等单项市场规模很大。衡量整体消费时，可以同时比较各经济体的支出总额、居民消费占本国经济的比重，以及国内人均消费的变化。',
    caption: '住户及为住户服务的非营利机构最终消费支出',
    economy: '经济体',
    gdpShare: '占 GDP 比重',
    amount: '现价金额（万亿美元）',
    economies: { CHN: '中国', WLD: '世界', USA: '美国', DEU: '德国', JPN: '日本', IND: '印度', KOR: '韩国' },
    tableNote: '2024 年，中国占全球同口径支出约 11.8%，现价美元总额低于美国。在中国经济内部，这项支出占 GDP 的比重从 2010 年的 34.6% 升至 2024 年的 40.0%，同期世界值为 56.6%。现价美元总额受人口、价格和汇率影响。比较生活水平还要看按购买力平价调整的人均实际个人消费，其中计入政府为居民提供的教育、医疗等实物转移。',
    topics: [
      {
        title: '视频说了什么？',
        paragraphs: [
          {
            text: '子宸丨灬于 2026 年 10 月发布的视频，以约 17% 的中国人口占比为基准，列举猪肉、服装、电动车、高铁里程、钢材和快递等指标，片尾据此把中国称为最大的单一消费市场，并以美国医疗和学费举例讨论高支出的含义。如果年份、地区和单位一致，某一商品的全球数量份额除以人口份额，可以算出该商品人均量相对世界平均值的倍数。高铁里程衡量基础设施存量，粗钢和水泥还用于建设与生产，这些指标各自回答不同的问题。',
            sources: ['video']
          },
          {
            text: '国际能源署估计，2025 年中国电动乘用车销量超过 1,300 万辆，约占全球六成。该口径包括纯电和插电式混合动力乘用车。世界钢铁协会统计的同年成品钢材表观使用量，中国为 7.96 亿吨，全球为 17.18 亿吨，约占 46%。钢材表观使用量和视频里的粗钢数字在产品口径上有差异，电动车销量也与视频中所称新能源汽车的范围有差异。',
            sources: ['electricCars', 'steel']
          }
        ]
      },
      {
        title: '国内消费增长有多快？',
        paragraphs: [
          {
            text: '2026 年前三季度，全国居民人均可支配收入 34,230 元，扣除价格因素同比增长 4.4%。人均消费支出 22,354 元，实际增长 2.7%。收入中位数为 28,388 元，是平均数的 82.9%。同期城镇、农村居民人均消费支出分别实际增长 2.1% 和 3.5%。',
            sources: ['householdSurvey']
          },
          {
            text: '2026 年 1–10 月，社会消费品零售总额名义增长 1.0%。社零主要统计商品零售和餐饮收入，住户调查还覆盖教育、医疗等服务支出。两种数据的时间范围、价格处理和统计对象各有差异。',
            sources: ['retail', 'householdSurvey']
          }
        ]
      },
      {
        title: '哪些因素影响家庭支出？',
        paragraphs: [
          {
            text: '收入和就业预期影响家庭预算。IMF 和世界银行的研究还指出，房地产调整会通过财富和信心影响消费，医疗、养老等风险以及流动人口获得公共服务的限制也会促使家庭增加预防性储蓄。这些机制可以同时存在，描述性数据无法估计各自的贡献。',
            sources: ['imf', 'worldBankReport']
          },
          {
            text: '2025 年《提振消费专项行动方案》同时列出增收、提高部分社保待遇和扩大消费品以旧换新等措施。以旧换新直接影响符合条件的商品购买成本，增收和社保措施着眼于家庭未来的预算和风险。仅凭相关品类销量，难以判断消费总额增加了多少。',
            sources: ['policy']
          }
        ]
      }
    ],
    sources: {
      video: 'B 站视频',
      gdpShare: '世界银行 · GDP 占比',
      amount: '世界银行 · 现价美元',
      methodology: 'OECD · 消费统计口径',
      electricCars: 'IEA · 电动汽车展望',
      steel: '世界钢铁协会 · 钢材用量',
      householdSurvey: '国家统计局 · 居民收支',
      retail: '国家统计局 · 社会消费品零售',
      imf: 'IMF · 中国消费研究',
      worldBankReport: '世界银行 · 中国经济简报',
      policy: '提振消费专项行动方案'
    }
  },

  // 站点信息
  site: {
    title: '中国 vs 世界其他国家',
    subtitle: '统计数据对比',
    description: '对比中国与世界其他国家的关键统计数据，包括人口、经济、能源等。'
  },
  
  // 导航
  nav: {
    home: '首页',
    about: '关于',
    dataSources: '数据来源',
    language: '语言'
  },
  
  // 头部
  header: {
    title: '中国 vs 世界其他国家',
    subtitle: '统计数据对比'
  },
  
  // 分类
  categories: {
    population: '人口',
    economy: '经济',
    energy: '能源',
    agriculture: '农业',
    environment: '环境',
    industry: '工业'
  },
  
  // 数据标签
  data: {
    population: '人口',
    landArea: '陆地面积',
    gdp: '国内生产总值',
    gdpGrowth: 'GDP增长率',
    gdpPerCapita: '人均GDP',
    ppp: '购买力平价GDP',
    electricityProduction: '发电量',
    steelProduction: '钢铁产量',
    coalProduction: '煤炭产量',
    manufacturingOutput: '制造业产出',
    windPower: '风电装机总量',
    solarPower: '太阳能装机总量',
    hydroPower: '水电装机总量',
    energyProduction: '能源产量',
    agricultureProduction: '农业产量',
    grainProduction: '粮食产量',
    fertilizer: '化肥产量',
    porkProduction: '猪肉产量',
    chickenProduction: '鸡肉产量',
    eggProduction: '鸡蛋产量',
    vegetableProduction: '蔬菜产量',
    fishProduction: '鱼类产量',
    mariculture: '海产养殖',
    distantWaterFishing: '远洋捕捞',
    watermelon: '西瓜产量',
    automobile: '汽车产量',
    newEnergyVehicles: '新能源汽车产量',
    mobilePhones: '手机产量',
    shipbuilding: '造船完工量',
    expressway: '高速公路里程',
    highSpeedRail: '高铁里程',
    co2Emissions: '二氧化碳排放量',
    aluminum: '铝产量',
    tenNonferrousMetals: '十种主要有色金属产量',
    industrialRobots: '工业机器人产量'
  },
  
  // 国家/地区
  regions: {
    china: '中国',
    restOfWorld: '世界其他地区',
    world: '全球'
  },
  
  // 单位
  units: {
    millions: '百万',
    millionKm2: '百万平方公里',
    trillionUsd: '万亿美元',
    percent: '%',
    twh: '太瓦时',
    millionTonnes: '百万吨',
    billionTonnes: '十亿吨',
    trillionRmb: '万亿人民币',
    billionM3: '十亿立方米',
    usd: '美元',
    millionTonnesSCE: '百万吨标准煤',
    'trillion USD': '万亿美元',
    'billion USD': '十亿美元',
    'million tonnes': '百万吨',
    'million km²': '百万平方公里',
    'TWh': '太瓦时',
    'billion tonnes': '十亿吨',
    'km': '公里',
    'GW': '吉瓦',
    'million vehicles': '万辆',
    'million units': '百万台',
    'million CGT': '万总吨',
    'thousand units': '千台',
    'million tonnes SCE': '百万吨标准煤',
    'trillion RMB': '万亿人民币',
    'trillion Int$': '万亿国际元',
    'billion m³': '十亿立方米',
    'USD': '美元'
  },
  
  // 来源信息
  source: {
    dataSource: '数据来源',
    year: '年份',
    source: '来源'
  },
  
  // 页脚
  footer: {
    title: '数据来源',
    tools: '工具',
    project: '项目',
    matrix: 'Matrix 项目系列',
    disclaimer: '数据仅供信息参考，请以官方来源为准。',
    copyright: '保留所有权利。'
  },
  
  // 关于页面
  about: {
    title: '关于',
    description: '本网站提供中国与世界其他国家之间的统计数据对比。',
    purpose: '我们的目的是展示来自官方来源的真实数据，帮助人们了解全球统计数据。'
  },
  
  // 数据来源页面
  dataSources: {
    title: '数据来源',
    description: '所有数据均来自官方和权威的国际组织。',
    worldBank: '世界银行 - 全球发展数据',
    imf: '国际货币基金组织 - 世界经济展望',
    chinaGov: '中国国家统计局'
  },
  
  // 通用
  common: {
    loading: '加载中...',
    error: '加载数据出错',
    notAvailable: '暂无',
    lastUpdated: '最后更新'
  },
  
  // 数据表格
  dataTable: {
    dataTable: '数据概览',
    downloadImage: '下载为图片',
    share: '分享',
    year: '年份',
    category: '类别'
  }
};
