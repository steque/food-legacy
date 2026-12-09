/* FoodLegacy 本地 SVG 图表：不依赖第三方图表库，所有数据均以研究判断标注。 */
(function (w, d) {
  'use strict';
  var C = { forest: '#183D32', gold: '#B89A61', soft: '#E4D4B4', ink: '#202521', muted: '#667068', line: '#DCD7C9', paper: '#FFFDF8' };
  var SECTORS = w.FL ? w.FL.SECTORS : [];
  var DIMS = ['需求', '竞争', '毛利', '复购', '门槛', '供应链'];

  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function avg(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
  function composite(s) { return (s[0] * .24 + (5 - s[1]) * .16 + s[2] * .2 + s[3] * .18 + (5 - s[4]) * .1 + (5 - s[5]) * .12).toFixed(2); }

  function comparison() {
    var rows = SECTORS.map(function (s, i) {
      var y = 34 + i * 50;
      var val = Number(composite(s.scores));
      var x2 = 190 + val / 5 * 340;
      return '<text x="176" y="' + (y + 17) + '" text-anchor="end" font-size="13" fill="' + C.ink + '">' + esc(s.short) + '</text>' +
        '<rect x="190" y="' + y + '" width="340" height="26" fill="#EEE8DA"/>' +
        '<rect x="190" y="' + y + '" width="' + (x2 - 190).toFixed(1) + '" height="26" fill="' + (i % 2 ? C.soft : C.gold) + '"/>' +
        '<text x="' + (x2 + 8).toFixed(1) + '" y="' + (y + 18) + '" font-size="13" font-family="Georgia,serif" fill="' + C.forest + '">' + val + '</text>';
    }).join('');
    return '<svg viewBox="0 0 680 342" role="img" aria-label="六大赛道综合机会评分比较，研究判断示意">' +
      '<text x="190" y="18" font-size="11" fill="' + C.muted + '">综合机会评分（0—5，研究判断，非官方统计）</text>' + rows +
      '<line x1="190" y1="334" x2="530" y2="334" stroke="' + C.line + '"/>' +
      '<text x="190" y="341" font-size="10" fill="' + C.muted + '">0</text>' +
      '<text x="530" y="341" font-size="10" fill="' + C.muted + '" text-anchor="end">5</text></svg>';
  }

  function trend() {
    var years = ['2019', '2021', '2023', '2025', '2027E'];
    var lines = [
      { name: '健康化', color: C.forest, pts: [2.5, 3.1, 3.6, 4.2, 4.6] },
      { name: '便捷化', color: C.gold, pts: [2.8, 3.4, 3.9, 4.3, 4.6] },
      { name: '冷链渗透', color: '#7A9E8E', pts: [2.2, 2.8, 3.4, 3.9, 4.3] },
      { name: '品牌集中度', color: '#A4473B', pts: [2.0, 2.3, 2.7, 3.1, 3.5] }
    ];
    var x = function (i) { return 74 + i * 133; };
    var y = function (v) { return 232 - (v - 1) / 4 * 180; };
    var grid = [1, 2, 3, 4, 5].map(function (v) {
      return '<line x1="70" y1="' + y(v) + '" x2="648" y2="' + y(v) + '" stroke="' + C.line + '" stroke-dasharray="3 5"/>' +
        '<text x="58" y="' + (y(v) + 4) + '" text-anchor="end" font-size="11" fill="' + C.muted + '">' + ['', '低', '', '中', '', '高'][v] + '</text>';
    }).join('');
    var paths = lines.map(function (l) {
      var pts = l.pts.map(function (v, i) { return x(i) + ',' + y(v); }).join(' ');
      var dots = l.pts.map(function (v, i) { return '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="3" fill="' + l.color + '"/>'; }).join('');
      return '<polyline points="' + pts + '" fill="none" stroke="' + l.color + '" stroke-width="2.4"/>' + dots +
        '<text x="' + (x(4) + 8) + '" y="' + (y(l.pts[4]) + 4) + '" font-size="11" fill="' + l.color + '">' + l.name + '</text>';
    }).join('');
    var axis = years.map(function (t, i) { return '<text x="' + x(i) + '" y="260" text-anchor="middle" font-size="11" fill="' + C.muted + '">' + t + '</text>'; }).join('');
    return '<svg viewBox="0 0 680 280" role="img" aria-label="中国食品消费趋势强度示意，研究判断而非统计数据">' +
      '<text x="70" y="20" font-size="11" fill="' + C.muted + '">趋势强度示意 · 研究判断，不代表统计数值 · 2027E 为方向性判断</text>' +
      grid + paths + axis +
      '<line x1="70" y1="240" x2="648" y2="240" stroke="' + C.line + '"/></svg>';
  }

  function radar(scores, labels) {
    scores = scores || [3, 3, 3, 3, 3, 3];
    labels = labels || DIMS;
    var cx = 180, cy = 156, r = 100;
    function pt(i, v) {
      var a = -Math.PI / 2 + i * Math.PI / 3;
      return [cx + Math.cos(a) * r * v / 5, cy + Math.sin(a) * r * v / 5];
    }
    var rings = [1, 2, 3, 4, 5].map(function (v) {
      var p = labels.map(function (_, i) { return pt(i, v).join(','); }).join(' ');
      return '<polygon points="' + p + '" fill="none" stroke="' + C.line + '" stroke-width="1"/>';
    }).join('');
    var axes = labels.map(function (_, i) {
      var p = pt(i, 5);
      return '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="' + C.line + '"/>';
    }).join('');
    var poly = scores.map(function (v, i) { return pt(i, v).join(','); }).join(' ');
    var dots = scores.map(function (v, i) { var p = pt(i, v); return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="' + C.forest + '"/>'; }).join('');
    var lbl = labels.map(function (t, i) {
      var a = -Math.PI / 2 + i * Math.PI / 3;
      var x = cx + Math.cos(a) * (r + 24), y = cy + Math.sin(a) * (r + 22) + 4;
      var anchor = Math.cos(a) > .2 ? 'start' : (Math.cos(a) < -.2 ? 'end' : 'middle');
      return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + anchor + '" font-size="12" fill="' + C.muted + '">' + esc(t) + '</text>';
    }).join('');
    return '<svg viewBox="0 0 360 300" role="img" aria-label="赛道评分雷达图">' + rings + axes +
      '<polygon points="' + poly + '" fill="rgba(184,154,97,.30)" stroke="' + C.gold + '" stroke-width="2"/>' + dots + lbl +
      '<text x="180" y="294" text-anchor="middle" font-size="10" fill="' + C.muted + '">各维度 0—5 分 · 用户自评 · 研究模型</text></svg>';
  }

  function renderAll() {
    var hosts = d.querySelectorAll('[data-chart]');
    Array.prototype.forEach.call(hosts, function (h) {
      var type = h.getAttribute('data-chart');
      if (type === 'sector-compare') h.innerHTML = comparison();
      if (type === 'trend') h.innerHTML = trend();
    });
  }

  w.FLCharts = { comparison: comparison, trend: trend, radar: radar, composite: composite, avg: avg, DIMS: DIMS };
  d.addEventListener('DOMContentLoaded', renderAll);
})(window, document);
