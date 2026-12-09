/* FoodLegacy 公共交互：导航/页脚复用、站内搜索、目录高亮、进度条、返回顶部 */
(function (w, d) {
  'use strict';
  if (!w.FL) return;
  var SITE = w.FL.SITE, NAV = w.FL.NAV, TOP_NAV = w.FL.TOP_NAV, INDEX = w.FL.SEARCH_INDEX;
  var meta = d.querySelector('meta[name="site-root"]');
  var root = meta ? (meta.getAttribute('content') || './') : './';
  if (root.slice(-1) !== '/') root += '/';

  var icons = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.6" cy="10.6" r="6.6"/><path d="M15.4 15.4 21 21"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>'
  };
  var mark = '<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true">' +
    '<rect x="1" y="1" width="38" height="38" rx="2" fill="#183D32"/>' +
    '<path d="M20 31V11" stroke="#B89A61" stroke-width="1.4"/>' +
    '<path d="M20 15c-4.2-1.2-6.4-3.6-7-7 4.1.6 6.5 2.8 7 7Zm0 0c4.2-1.2 6.4-3.6 7-7-4.1.6-6.5 2.8-7 7Zm0 7c-4.2-1.2-6.4-3.6-7-7 4.1.6 6.5 2.8 7 7Zm0 0c4.2-1.2 6.4-3.6 7-7-4.1.6-6.5 2.8-7 7Z" fill="#E4D4B4"/>' +
    '<path d="M12 32h16" stroke="#B89A61" stroke-width="1.4"/></svg>';

  function href(path) { return root + path; }

  function renderHeader() {
    var host = d.getElementById('site-header');
    if (!host) return;
    var current = d.body.getAttribute('data-page') || '';
    var navHtml = TOP_NAV.map(function (n) {
      var active = n.path === current ? ' aria-current="page"' : '';
      return '<a href="' + href(n.path) + '"' + active + '>' + n.text + '</a>';
    }).join('');
    var allHtml = NAV.map(function (n) {
      var active = n.path === current ? ' aria-current="page"' : '';
      return '<a href="' + href(n.path) + '"' + active + '>' + n.text + '</a>';
    }).join('');
    host.innerHTML =
      '<header class="site-header"><div class="wrap header-inner">' +
      '<a class="brand" href="' + href('index.html') + '" aria-label="FoodLegacy 首页">' + mark +
      '<span class="brand-text"><span class="brand-en">FoodLegacy</span><span class="brand-cn">中国食品产业创业与传承研究</span></span></a>' +
      '<nav class="main-nav" aria-label="主导航">' + navHtml + '</nav>' +
      '<div class="nav-tools">' +
      '<button class="icon-btn" id="search-open" type="button" aria-label="打开站内搜索" title="站内搜索">' + icons.search + '</button>' +
      '<button class="icon-btn menu-btn" id="menu-toggle" type="button" aria-label="打开导航菜单" aria-expanded="false" aria-controls="mobile-panel">' + icons.menu + '</button>' +
      '</div></div>' +
      '<div class="mobile-panel" id="mobile-panel"><nav aria-label="移动端导航">' + allHtml + '</nav>' +
      '<div class="panel-note">共 12 个研究栏目 · 6 个细分赛道 · 8 个交互工具</div></div></header>';

    var toggle = d.getElementById('menu-toggle');
    var panel = d.getElementById('mobile-panel');
    toggle.addEventListener('click', function () {
      var open = panel.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.innerHTML = open ? icons.close : icons.menu;
      toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    });
    panel.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        panel.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = icons.menu;
      }
    });
  }

  function renderFooter() {
    var host = d.getElementById('site-footer');
    if (!host) return;
    var cols = NAV.slice(1, 8);
    var cols2 = NAV.slice(8, 13);
    var sectors = w.FL.SECTORS;
    host.innerHTML =
      '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand">' + mark.replace('brand-mark', 'brand-mark') +
      '<div class="brand-en" style="margin-top:12px">FoodLegacy</div>' +
      '<p>' + SITE.tagline + '<br>本站点所有评分为研究判断，不构成投资、法律或生产经营建议。</p></div>' +
      '<div class="footer-col"><h4>核心研究栏目</h4>' + cols.map(function (n) { return '<a href="' + href(n.path) + '">' + n.text + '</a>'; }).join('') + '</div>' +
      '<div class="footer-col"><h4>管理与传承</h4>' + cols2.map(function (n) { return '<a href="' + href(n.path) + '">' + n.text + '</a>'; }).join('') +
      '<a href="' + href('pages/tools.html') + '">交互工具</a></div>' +
      '<div class="footer-col"><h4>细分赛道研究</h4>' + sectors.map(function (s) { return '<a href="' + href(s.path) + '">' + s.name + '</a>'; }).join('') + '</div>' +
      '</div><div class="footer-bottom"><span>© 2026 FoodLegacy · 中国食品产业创业与传承研究</span>' +
      '<span>数据统计口径与来源见各页面说明 · <a href="' + href('ASSETS_SOURCES.md') + '" style="color:#cbd8cf">素材来源说明</a></span></div>' +
      '</div></footer>';
  }

  function renderSearch() {
    var box = d.createElement('div');
    box.className = 'search-overlay';
    box.id = 'search-overlay';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', '站内搜索');
    box.innerHTML = '<div class="search-dialog"><h2>站内内容检索</h2>' +
      '<label class="small muted" for="search-input">输入关键词，例如“冷链”“OEM”“股权”</label>' +
      '<input class="search-input" id="search-input" type="search" placeholder="搜索栏目、赛道与工具…" autocomplete="off">' +
      '<div class="search-results" id="search-results"><div class="search-empty">输入关键词后显示匹配页面。</div></div>' +
      '<div class="small muted" style="margin-top:14px">按 Esc 关闭 · 仅检索本站已收录内容</div></div>';
    d.body.appendChild(box);

    var input = d.getElementById('search-input');
    var results = d.getElementById('search-results');
    var openBtn = d.getElementById('search-open');

    function run(q) {
      q = q.trim().toLowerCase();
      if (!q) { results.innerHTML = '<div class="search-empty">输入关键词后显示匹配页面。</div>'; return; }
      var hits = INDEX.filter(function (item) {
        return (item.t + item.d + item.k).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 12);
      if (!hits.length) { results.innerHTML = '<div class="search-empty">未找到相关内容，请尝试更短的关键词。</div>'; return; }
      results.innerHTML = hits.map(function (item) {
        return '<a href="' + href(item.p) + '"><strong>' + item.t + '</strong><small>' + item.d + '</small></a>';
      }).join('');
    }
    function open() { box.classList.add('open'); input.focus(); }
    function close() { box.classList.remove('open'); }
    if (openBtn) openBtn.addEventListener('click', open);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    input.addEventListener('input', function () { run(input.value); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
    });
  }

  function renderUtilities() {
    var bar = d.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    d.body.appendChild(bar);
    var top = d.createElement('button');
    top.className = 'back-top';
    top.type = 'button';
    top.setAttribute('aria-label', '返回页面顶部');
    top.innerHTML = '↑';
    d.body.appendChild(top);
    top.addEventListener('click', function () { w.scrollTo({ top: 0, behavior: 'smooth' }); });

    var ticking = false;
    function update() {
      var h = d.documentElement.scrollHeight - w.innerHeight;
      var ratio = h > 0 ? Math.min(1, w.scrollY / h) : 0;
      bar.style.width = (ratio * 100).toFixed(2) + '%';
      top.classList.toggle('show', w.scrollY > 500);
      ticking = false;
    }
    w.addEventListener('scroll', function () {
      if (!ticking) { w.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();

    var links = Array.prototype.slice.call(d.querySelectorAll('.toc a'));
    if (!links.length) return;
    var targets = links.map(function (a) { return d.querySelector(a.getAttribute('href')); });
    if (!w.IntersectionObserver) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 });
    targets.forEach(function (t) { if (t) obs.observe(t); });
  }

  d.addEventListener('DOMContentLoaded', function () {
    renderHeader();
    renderFooter();
    renderSearch();
    renderUtilities();
    var section = new URLSearchParams(w.location.search).get('section');
    if (section) {
      var target = d.getElementById(section);
      if (target) target.scrollIntoView({ block: 'start' });
    }
  });
})(window, document);
