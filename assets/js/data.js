/* FoodLegacy 公共数据：站点配置、导航、检索索引、赛道研究判断。
   档位评分均为“研究判断”，不是官方统计。 */
(function (w) {
  'use strict';

  var SITE = {
    name: 'FoodLegacy',
    cn: '中国食品产业创业与传承研究',
    origin: 'https://yuxinrun.github.io',
    base: '/food-legacy/',
    tagline: '研究中国食品产业的机会、商业模式、供应链、品牌建设与家族企业传承。'
  };

  var NAV = [
    { text: '首页', path: 'index.html' },
    { text: '行业全景', path: 'pages/industry.html' },
    { text: '细分赛道', path: 'pages/sectors.html' },
    { text: '创业与选品', path: 'pages/entrepreneurship.html' },
    { text: '研发与产品', path: 'pages/product-development.html' },
    { text: '工厂与OEM', path: 'pages/factory-oem.html' },
    { text: '供应链', path: 'pages/supply-chain.html' },
    { text: '品牌与包装', path: 'pages/branding.html' },
    { text: '销售渠道', path: 'pages/channels.html' },
    { text: '财务模型', path: 'pages/finance.html' },
    { text: '合规', path: 'pages/compliance.html' },
    { text: '企业管理', path: 'pages/management.html' },
    { text: '家族传承', path: 'pages/legacy.html' },
    { text: '交互工具', path: 'pages/tools.html' }
  ];

  var TOP_NAV = [0, 1, 2, 3, 9, 12, 13].map(function (i) { return NAV[i]; });

  var SECTORS = [
    { id: 'healthy', name: '健康食品与营养食品', path: 'research/sector-healthy-food.html', short: '健康营养', scores: [4.5, 3.2, 4.0, 3.8, 3.0, 3.2], summary: '需求长期向好，但功能声称与证据门槛高。' },
    { id: 'regional', name: '地方特色食品现代化', path: 'research/sector-regional-food.html', short: '地方特色', scores: [3.8, 3.0, 3.6, 4.0, 4.0, 3.4], summary: '文化资产明确，标准化与规模化是关键。' },
    { id: 'frozen', name: '冷冻食品与便捷食品', path: 'research/sector-frozen-food.html', short: '冷冻便捷', scores: [4.2, 4.2, 3.0, 3.9, 2.6, 2.8], summary: '冷链能力决定成本与品质上限。' },
    { id: 'condiments', name: '调味品与复合调味料', path: 'research/sector-condiments.html', short: '调味品', scores: [4.0, 4.4, 3.8, 4.4, 3.4, 3.6], summary: '复购稳定，口味与渠道壁垒需长期积累。' },
    { id: 'pet', name: '宠物食品', path: 'research/sector-pet-food.html', short: '宠物食品', scores: [4.3, 4.1, 3.9, 4.2, 3.0, 3.2], summary: '增长逻辑清晰，但适用宠物饲料监管体系。' },
    { id: 'senior', name: '银发食品', path: 'research/sector-senior-food.html', short: '银发食品', scores: [4.0, 2.8, 3.6, 3.4, 2.8, 3.0], summary: '需求真实但细分复杂，须防止概念先行。' }
  ];

  var SEARCH_INDEX = [
    { t: '首页：中国食品产业创业与传承研究', p: 'index.html', d: '产业趋势、六大赛道、产业链全景、创业路线图与研究入口。', k: '首页 产业趋势 产业链 创业路线图' },
    NAV.slice(1).map(function (n) {
      var names = {
        'pages/industry.html': '产业结构、上游原料、中游制造、下游渠道、消费趋势、产业集群与竞争格局。',
        'pages/sectors.html': '六大赛道比较表、机会评估模型与研究判断说明。',
        'pages/entrepreneurship.html': '机会识别、消费者调研、竞品分析、选品、MVP 与小批量测试。',
        'pages/product-development.html': '产品定位、配方、打样、保质期、检测、包装与成本核算。',
        'pages/factory-oem.html': '自建工厂与委托生产、工厂筛选、许可核查、MOQ、合同与审厂。',
        'pages/supply-chain.html': '采购、供应商、冷链、仓储、库存周转、损耗与风险管理。',
        'pages/branding.html': '定位、命名、商标、故事、包装法规、视觉系统与品牌资产。',
        'pages/channels.html': '电商、内容电商、商超、经销商、社区零售、餐饮供应链与私域。',
        'pages/finance.html': '成本、毛利、贡献毛利、盈亏平衡、现金流、压力测试与计算器。',
        'pages/compliance.html': '食品安全法、许可、标签标准、添加剂、检测、召回与特殊类别提示。',
        'pages/management.html': '组织架构、岗位职责、SOP、KPI、内控与创始人退出机制。',
        'pages/legacy.html': '所有权经营权、股权架构、家族宪章、接班人培养与风险隔离。',
        'pages/tools.html': '八个可交互的创业评估与财务计算工具。'
      };
      return { t: n.text, p: n.path, d: names[n.path] || '', k: n.text };
    })
  ];

  SEARCH_INDEX = [SEARCH_INDEX[0]].concat(SEARCH_INDEX[1]);
  SECTORS.forEach(function (s) {
    SEARCH_INDEX.push({ t: '赛道研究：' + s.name, p: s.path, d: s.summary, k: '赛道 ' + s.short + ' 研究' });
  });

  w.FL = { SITE: SITE, NAV: NAV, TOP_NAV: TOP_NAV, SECTORS: SECTORS, SEARCH_INDEX: SEARCH_INDEX };
})(window);
