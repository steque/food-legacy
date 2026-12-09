/* FoodLegacy 交互工具：所有结果由输入实时计算，演示值均为假设数据。 */
(function (w, d) {
  'use strict';

  function $(id) { return d.getElementById(id); }
  function num(id, fallback) {
    var el = $(id); if (!el) return fallback;
    var v = parseFloat(el.value); return isFinite(v) ? v : fallback;
  }
  function fmt(v, digits) {
    if (!isFinite(v)) return '—';
    return Number(v).toLocaleString('zh-CN', { minimumFractionDigits: digits || 0, maximumFractionDigits: digits === undefined ? 0 : digits });
  }
  function money(v) { return '¥' + fmt(v, 2); }
  function pct(v) { return (isFinite(v) ? v.toFixed(1) : '—') + '%'; }
  function set(id, value) { var el = $(id); if (el) el.textContent = value; }
  function bind(ids, fn) {
    ids.forEach(function (id) {
      var el = $(id); if (!el) return;
      el.addEventListener('input', fn);
      el.addEventListener('change', fn);
    });
  }

  /* 1. 赛道评分 */
  function initSector() {
    if (!$('s-demand')) return;
    var keys = ['s-demand', 's-comp', 's-margin', 's-repeat', 's-barrier', 's-supply'];
    var labels = ['需求强度', '竞争环境', '毛利潜力', '复购潜力', '进入门槛', '供应链难度'];
    var presets = w.FL ? w.FL.SECTORS : [];
    var preset = $('sector-preset');
    if (preset && presets.length) {
      presets.forEach(function (s) {
        var o = d.createElement('option'); o.value = s.id; o.textContent = s.name; preset.appendChild(o);
      });
      preset.addEventListener('change', function () {
        var s = presets.filter(function (x) { return x.id === preset.value; })[0];
        if (!s) return;
        keys.forEach(function (k, i) { $(k).value = s.scores[i]; $(k + '-out').textContent = s.scores[i].toFixed(1); });
        calc();
      });
    }
    function calc() {
      var vals = keys.map(function (k) { return num(k, 3); });
      keys.forEach(function (k) { var o = $(k + '-out'); if (o) o.textContent = num(k, 3).toFixed(1); });
      var score = vals[0] * .24 + (5 - vals[1]) * .16 + vals[2] * .2 + vals[3] * .18 + (5 - vals[4]) * .1 + (5 - vals[5]) * .12;
      set('sector-score', score.toFixed(2));
      set('sector-verdict', score >= 3.8 ? '优先验证：综合条件较优，建议进入小样本需求验证。' :
        score >= 3.0 ? '谨慎推进：存在结构性机会，需先解决短板维度。' :
          '暂缓进入：当前假设下风险高于收益，建议重新选品。');
      var host = $('sector-radar');
      if (host && w.FLCharts) host.innerHTML = w.FLCharts.radar(vals, labels);
      var bars = $('sector-bars');
      if (bars) {
        bars.innerHTML = labels.map(function (l, i) {
          var v = vals[i], p = v / 5 * 100;
          return '<div class="small" style="margin-top:8px;display:flex;justify-content:space-between"><span>' + l + '</span><b class="serif-num">' + v.toFixed(1) + '</b></div>' +
            '<div class="score-bar"><i style="width:' + p.toFixed(1) + '%"></i></div>';
        }).join('');
      }
    }
    bind(keys, calc); calc();
  }

  /* 2. 产品成本 */
  function initCost() {
    if (!$('c-raw')) return;
    var keys = ['c-raw', 'c-pack', 'c-labor', 'c-process', 'c-logistics', 'c-loss'];
    function calc() {
      var parts = keys.slice(0, 5).map(function (k) { return num(k, 0); });
      var loss = Math.max(0, num('c-loss', 0)) / 100;
      var base = parts.reduce(function (a, b) { return a + b; }, 0);
      var total = base * (1 + loss);
      set('c-base', money(base));
      set('c-lossamount', money(base * loss));
      set('c-total', money(total));
      set('c-total2', money(total));
      set('c-share-raw', parts[0] ? pct(parts[0] / total * 100) : '—');
      set('c-share-pack', parts[1] ? pct(parts[1] / total * 100) : '—');
    }
    bind(keys, calc); calc();
  }

  /* 3. 毛利率 */
  function initMargin() {
    if (!$('m-price')) return;
    function calc() {
      var price = Math.max(0, num('m-price', 0)), cost = Math.max(0, num('m-cost', 0)), fee = Math.max(0, num('m-fee', 0)) / 100;
      var profit = price - cost;
      var rate = price ? profit / price * 100 : 0;
      var feeAmt = price * fee;
      var net = profit - feeAmt;
      set('m-profit', money(profit));
      set('m-rate', pct(rate));
      set('m-feeamount', money(feeAmt));
      set('m-net', money(net));
      set('m-netrate', price ? pct(net / price * 100) : '—');
      set('m-note', net < 0 ? '当前假设下渠道费用后为负毛利，需要重定价或调整渠道结构。' :
        rate < 25 ? '毛利偏薄，需关注规模化降本与渠道费用。' : '毛利结构处于可持续区间，仍应复核隐性成本。');
    }
    bind(['m-price', 'm-cost', 'm-fee'], calc); calc();
  }

  /* 4. 盈亏平衡 */
  function initBreakEven() {
    if (!$('b-fixed')) return;
    function calc() {
      var fixed = Math.max(0, num('b-fixed', 0)), price = Math.max(0, num('b-price', 0)), variable = Math.max(0, num('b-var', 0));
      var contrib = price - variable;
      var units = contrib > 0 ? Math.ceil(fixed / contrib) : Infinity;
      set('b-contrib', money(contrib));
      set('b-units', isFinite(units) ? fmt(units) + ' 件/月' : '无法达到');
      set('b-revenue', isFinite(units) ? money(units * price) : '—');
      set('b-days', isFinite(units) ? fmt(units / 30, 1) + ' 件/天' : '—');
      set('b-note', contrib <= 0 ? '单件贡献毛利小于或等于零，增加销量无法覆盖固定成本。' :
        '未计入资金占用、退货损耗与营销波动，实际安全边际应高于此值。');
    }
    bind(['b-fixed', 'b-price', 'b-var'], calc); calc();
  }

  /* 5. 启动资金 */
  function initBudget() {
    if (!$('budget-rd')) return;
    function calc() {
      var ids = ['budget-rd', 'budget-cert', 'budget-prod', 'budget-pack', 'budget-channel', 'budget-team'];
      var sum = ids.reduce(function (a, k) { return a + Math.max(0, num(k, 0)); }, 0);
      var months = Math.max(0, num('budget-months', 3)), burn = Math.max(0, num('budget-burn', 0)), buffer = Math.max(0, num('budget-buffer', 10)) / 100;
      var working = months * burn;
      var subtotal = sum + working;
      var total = subtotal * (1 + buffer);
      set('budget-working', money(working));
      set('budget-subtotal', money(subtotal));
      set('budget-total', money(total));
      set('budget-runway', burn > 0 ? fmt(total / burn, 1) + ' 个月' : '—');
    }
    bind(['budget-rd', 'budget-cert', 'budget-prod', 'budget-pack', 'budget-channel', 'budget-team', 'budget-months', 'budget-burn', 'budget-buffer'], calc);
    calc();
  }

  /* 6. OEM 与自建工厂 */
  function initFactory() {
    if (!$('f-volume')) return;
    function calc() {
      var volume = Math.max(0, num('f-volume', 10)) * 10000;
      var oemPrice = Math.max(0, num('f-oemprice', 2.4));
      var ownCost = Math.max(0, num('f-unitcost', 1.5));
      var capex = Math.max(0, num('f-capex', 3000000));
      var fixed = Math.max(0, num('f-fixed', 250000));
      var oem = volume * 12 * oemPrice;
      var own = capex + fixed * 12 + volume * 12 * ownCost;
      var diff = oem - own;
      var unitGap = oemPrice - ownCost;
      var beMonthly = unitGap > 0 ? (capex / 12 + fixed) / unitGap : Infinity;
      set('f-oemtotal', money(oem));
      set('f-owntotal', money(own));
      set('f-diff', (diff >= 0 ? '自建节省 ' : '自建多支出 ') + money(Math.abs(diff)));
      set('f-bemonthly', isFinite(beMonthly) ? fmt(Math.ceil(beMonthly)) + ' 件/月' : '不成立（单件成本无优势）');
      set('f-note', '仅比较显性制造成本；未计入品控、资金利息、产能闲置、资质办理与组织管理成本。');
    }
    bind(['f-volume', 'f-oemprice', 'f-unitcost', 'f-capex', 'f-fixed'], calc); calc();
  }

  /* 7. 项目评估清单 */
  function initChecklist() {
    var items = d.querySelectorAll('.check-item input[type="checkbox"]');
    if (!items.length) return;
    var totalWeight = Array.prototype.reduce.call(items, function (a, el) { return a + Number(el.getAttribute('data-weight') || 1); }, 0);
    function calc() {
      var got = 0, groups = {}, groupTotals = {};
      Array.prototype.forEach.call(items, function (el) {
        var wt = Number(el.getAttribute('data-weight') || 1);
        var g = el.getAttribute('data-group') || '其他';
        groupTotals[g] = (groupTotals[g] || 0) + wt;
        if (!el.checked) return;
        got += wt;
        groups[g] = (groups[g] || 0) + wt;
      });
      var score = totalWeight ? Math.round(got / totalWeight * 100) : 0;
      set('check-score', score + ' / 100');
      set('check-verdict', score >= 80 ? '准备度较高：可进入小规模试产与真实订单验证。' :
        score >= 55 ? '准备度中等：建议先补齐低分项，再投入批量生产。' :
          '准备度不足：暂不建议投入量产资金。');
      var host = $('check-groups');
      if (host) {
        host.innerHTML = Object.keys(groupTotals).map(function (g) {
          var v = groupTotals[g] ? (groups[g] || 0) / groupTotals[g] * 100 : 0;
          return '<div class="small" style="margin-top:8px;display:flex;justify-content:space-between"><span>' + g + '</span><b>' + Math.round(v) + '</b></div><div class="score-bar"><i style="width:' + v.toFixed(0) + '%"></i></div>';
        }).join('');
      }
    }
    Array.prototype.forEach.call(items, function (el) { el.addEventListener('change', calc); });
    calc();
  }

  /* 8. 家族传承成熟度 */
  function initLegacy() {
    if (!$('l-strategy')) return;
    var keys = ['l-strategy', 'l-ownership', 'l-governance', 'l-successor', 'l-manager', 'l-ip', 'l-risk', 'l-communication', 'l-culture', 'l-dispute'];
    var labels = ['战略清晰', '股权结构', '治理机制', '接班培养', '经理人制度', '知识产权', '风险隔离', '家族沟通', '文化沉淀', '争议机制'];
    function calc() {
      var vals = keys.map(function (k) { return num(k, 2); });
      keys.forEach(function (k) { var o = $(k + '-out'); if (o) o.textContent = num(k, 2).toFixed(1); });
      var score = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length * 20;
      var level = score >= 80 ? '成熟期：治理与传承机制较完整，仍建议定期复核法律文件。' :
        score >= 60 ? '建设期：已有基础制度，关键缺口应优先补齐。' :
          score >= 40 ? '起步期：依赖创始人个人经验，需尽早书面化规则。' :
            '脆弱期：治理高度集中，建议先完成股权与家族沟通的基础工作。';
      set('legacy-score', score.toFixed(0) + ' / 100');
      set('legacy-level', level);
      var host = $('legacy-bars');
      if (host) {
        host.innerHTML = labels.map(function (l, i) {
          return '<div class="small" style="margin-top:7px;display:flex;justify-content:space-between"><span>' + l + '</span><b class="serif-num">' + vals[i].toFixed(1) + '</b></div><div class="score-bar"><i style="width:' + (vals[i] / 5 * 100).toFixed(0) + '%"></i></div>';
        }).join('');
      }
    }
    bind(keys, calc); calc();
  }

  d.addEventListener('DOMContentLoaded', function () {
    initSector(); initCost(); initMargin(); initBreakEven();
    initBudget(); initFactory(); initChecklist(); initLegacy();
  });

  w.FLCalculators = { fmt: fmt, money: money, pct: pct };
})(window, document);
