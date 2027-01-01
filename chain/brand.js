/* Specul shared runtime. Loaded with defer before styles; the inline head boot
 * paints the stored theme before first paint.
 * Language is decided by the path: /en/... is English, everything else is Chinese.
 * Preferences live in first-party cookies (specul.com) + localStorage, never in
 * the query string; no ?lang= or ?theme= is written into links or the address bar.
 */
(function () {
  'use strict';
  if (window.Specul) return;
  var root = document.documentElement;
  var path = location.pathname;
  var isEnPath = /(?:^|\/)en(?:\/|$)/.test(path);
  var host = location.hostname;
  var lang = isEnPath ? 'en' : 'zh';
  var validLang = function (v) { return /^(zh|en)$/.test(v || ''); };
  var validTheme = function (v) { return /^(light|dark)$/.test(v || ''); };
  function stored(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function cookie(name) {
    try {
      var m = new RegExp('(?:^|;\\s*)' + name + '=([^;]+)').exec(document.cookie);
      return m ? decodeURIComponent(m[1]) : null;
    } catch (_) { return null; }
  }
  function writeCookie(name, value) {
    try {
      var parts = [name + '=' + encodeURIComponent(value), 'Path=/', 'Max-Age=31536000', 'SameSite=Lax'];
      if (/(^|\.)specul\.com$/i.test(host)) parts.push('Domain=specul.com');
      if (location.protocol === 'https:') parts.push('Secure');
      document.cookie = parts.join('; ');
    } catch (_) {}
  }
  function legacyShared() {
    try {
      var m = /(?:^|;\s*)specul-ui=(zh|en)\.(light|dark)(?:;|$)/.exec(document.cookie);
      return m ? { lang: m[1], theme: m[2] } : {};
    } catch (_) { return {}; }
  }
  function shared() {
    var l = cookie('specul-lang'), t = cookie('specul-theme'), legacy = legacyShared();
    if (!validLang(l) && legacy.lang) l = legacy.lang;
    if (!validTheme(t) && legacy.theme) t = legacy.theme;
    return { lang: validLang(l) ? l : null, theme: validTheme(t) ? t : null };
  }
  function systemTheme() { return window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'; }
  var common = shared();
  var theme = common.theme || stored('specul-theme');
  if (!validTheme(theme)) theme = systemTheme();
  function rememberLang(value) {
    if (!validLang(value)) return;
    try { localStorage.setItem('specul-lang', value); } catch (_) {}
    writeCookie('specul-lang', value);
  }
  function persistTheme() {
    try { localStorage.setItem('specul-theme', theme); } catch (_) {}
    writeCookie('specul-theme', theme);
  }
  function paint() {
    root.lang = lang === 'en' ? 'en' : 'zh-CN';
    root.dataset.lang = lang;
    if (theme === 'light') root.dataset.theme = 'light'; else root.removeAttribute('data-theme');
    root.style.colorScheme = theme;
  }
  paint(); root.classList.add('js-on'); root.dataset.speculBoot = document.readyState;

  /* Path mapping for the language switch. Prefer the page's own hreflang
     alternate so runtime and SEO share one source of truth; fall back to
     inserting/removing the leading /en/ segment. `prefix` preserves local
     mirror directories (e.g. /learn.specul) and is empty on production domains. */
  var sitePrefix = null;
  function prefix() {
    if (sitePrefix !== null) return sitePrefix;
    sitePrefix = '';
    var can = document.querySelector('link[rel="canonical"]');
    if (!can) return sitePrefix;
    try {
      var cp = new URL(can.getAttribute('href') || can.href, location.href).pathname;
      var norm = function (p) { return String(p || '').replace(/\/index\.html$/, '/'); };
      var cur = norm(path), target = norm(cp);
      if (target !== '/' && cur.length > target.length && cur.slice(-target.length) === target) {
        sitePrefix = cur.slice(0, -target.length).replace(/\/$/, '');
      } else if (target === '/' && cur !== '/' && /\/$/.test(cur)) {
        sitePrefix = cur.slice(0, -1);
      }
    } catch (_) {}
    return sitePrefix;
  }
  function cleanSearch() {
    var s = location.search || '';
    if (s.charAt(0) === '?') s = s.slice(1);
    if (!s) return '';
    var kept = s.split('&').filter(function (part) { return part && !/^(?:lang|theme)=/.test(part); });
    return kept.length ? '?' + kept.join('&') : '';
  }
  function languageUrl(targetLang) {
    if (!validLang(targetLang)) targetLang = lang === 'en' ? 'zh' : 'en';
    var pre = prefix();
    var alt = document.querySelector(targetLang === 'en'
      ? 'link[rel="alternate"][hreflang="en"]'
      : 'link[rel="alternate"][hreflang="zh-CN"], link[rel="alternate"][hreflang="zh"]');
    var p = null;
    if (alt) {
      try { p = new URL(alt.getAttribute('href') || alt.href, location.href).pathname; } catch (_) {}
    }
    if (!p) {
      var base = pre && path.indexOf(pre) === 0 ? path.slice(pre.length) : path;
      base = (base || '/').replace(/\/index\.html$/, '/');
      if (base.charAt(0) !== '/') base = '/' + base;
      var baseEn = /(?:^|\/)en(?:\/|$)/.test(base);
      if (targetLang === 'en') p = baseEn ? base : (base === '/' ? '/en/' : '/en' + base);
      else p = baseEn ? (base.replace(/(^|\/)en\//, '$1') || '/') : base;
    }
    if (p.charAt(0) !== '/') p = '/' + p;
    return ((pre + p).replace(/\/{2,}/g, '/') || '/') + cleanSearch() + (location.hash || '');
  }
  function labels() {
    var en = lang === 'en', button = document.getElementById('langBtn');
    if (button) {
      var nextLang = en ? 'zh' : 'en';
      button.textContent = en ? '中' : 'EN';
      button.title = en ? 'Switch to Chinese' : '切换到英文';
      button.setAttribute('aria-label', button.title);
      button.setAttribute('hreflang', nextLang === 'en' ? 'en' : 'zh-CN');
      button.lang = nextLang === 'en' ? 'en' : 'zh-CN';
      if (button.tagName === 'A') button.setAttribute('href', languageUrl(nextLang));
    }
    button = document.getElementById('themeBtn');
    if (button) {
      button.textContent = theme === 'light' ? '☀' : '☾';
      button.title = en ? (theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme') : (theme === 'light' ? '切换到深色' : '切换到浅色');
      button.setAttribute('aria-label', button.title);
    }
    var name = document.getElementById('markName');
    if (name) name.textContent = (en ? name.dataset.enName : name.dataset.zhName) || name.textContent;
    document.querySelectorAll('#markSub, .nav-drawer .brand-sub').forEach(function (s) {
      var text = en ? (s.dataset.enSub || '') : (s.dataset.zhSub || ''); s.textContent = text; s.hidden = !text;
    });
    document.querySelectorAll('.nav-links, .nav-drawer').forEach(function (n) { n.setAttribute('aria-label', en ? 'Site navigation' : '站点导航'); });
    var close = document.querySelector('.nav-dclose');
    if (close) close.setAttribute('aria-label', en ? 'Close menu' : '关闭菜单');
    var burger = document.querySelector('.nav-burger');
    if (burger) burger.setAttribute('aria-label', burger.getAttribute('aria-expanded') === 'true' ? (en ? 'Close menu' : '关闭菜单') : (en ? 'Open menu' : '打开菜单'));
    var commonLabels = { '关闭':'Close', '打开菜单':'Open menu', '关闭菜单':'Close menu', '快捷导航':'Quick navigation', '页脚导航':'Footer navigation', '法律':'Legal', '站点导航':'Site navigation', '搜索':'Search', '搜索名词':'Search terms', '排布方式':'Arrange terms', '上一篇 / 下一篇':'Previous and next', '面包屑':'Breadcrumb', '站内大类':'Tool categories' };
    document.querySelectorAll('[aria-label]').forEach(function (el) {
      var original = el.getAttribute('data-ui-aria-label-zh') || el.getAttribute('aria-label');
      if (commonLabels[original]) { el.setAttribute('data-ui-aria-label-zh', original); el.setAttribute('data-ui-aria-label-en', commonLabels[original]); }
    });
    ['placeholder', 'aria-label', 'title'].forEach(function (attribute) {
      document.querySelectorAll('[data-ui-' + attribute + '-zh]').forEach(function (el) {
        var text = el.getAttribute('data-ui-' + attribute + '-' + lang);
        if (text !== null) el.setAttribute(attribute, text);
      });
    });
    document.querySelectorAll('option[data-zh][data-en]').forEach(function (o) {
      var t = o.getAttribute(lang === 'en' ? 'data-en' : 'data-zh'); if (t !== null) o.textContent = t;
    });
    document.querySelectorAll('[data-ui-text-zh]').forEach(function (el) {
      var text = el.getAttribute('data-ui-text-' + lang); if (text !== null) el.textContent = text;
    });
    [['.foot-links','Footer navigation','页脚导航'],['.foot-legal-links','Legal','法律'],['.nav-tabbar','Quick navigation','快捷导航']].forEach(function (item) {
      document.querySelectorAll(item[0]).forEach(function (el) { el.setAttribute('aria-label', en ? item[1] : item[2]); });
    });
    var home = document.querySelector('.site-header .brand');
    if (home) { home.title = en ? 'Specul home' : '投机取巧首页'; home.setAttribute('aria-label', home.title); }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
  }
  function updateTheme(nextTheme) {
    if (!validTheme(nextTheme)) return;
    theme = nextTheme; paint(); persistTheme(); labels();
    document.dispatchEvent(new CustomEvent('specul:preferences', { detail: { lang: lang, theme: theme } }));
  }
  window.Specul = Object.freeze({
    get lang() { return lang; }, get theme() { return theme; },
    setLanguage: function (value) {
      if (!validLang(value)) return;
      rememberLang(value);
      if (value === lang) return;
      location.assign(languageUrl(value));
    },
    setTheme: function (value) { updateTheme(value); },
    syncLinks: function () {}
  });
  function init() {
    labels();
    var langButton = document.getElementById('langBtn'), themeButton = document.getElementById('themeBtn');
    if (langButton) {
      langButton.addEventListener('click', function (e) {
        var targetLang = lang === 'en' ? 'zh' : 'en';
        rememberLang(targetLang);
        if (langButton.tagName === 'A' && langButton.getAttribute('href')) return;
        e.preventDefault();
        location.assign(languageUrl(targetLang));
      });
    }
    if (themeButton) themeButton.addEventListener('click', function () { updateTheme(theme === 'light' ? 'dark' : 'light'); });
    window.addEventListener('storage', function (e) {
      if (e.key === 'specul-theme') {
        var next = stored('specul-theme');
        if (validTheme(next)) updateTheme(next);
      }
    });
    /* bfcache 返回：只同步主题（语言由当前 URL 路径决定，不在冻住页面里强改）。 */
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      var c = shared();
      var nextTheme = c.theme || stored('specul-theme');
      if (validTheme(nextTheme) && nextTheme !== theme) {
        theme = nextTheme; paint(); labels();
        document.dispatchEvent(new CustomEvent('specul:preferences', { detail: { lang: lang, theme: theme } }));
      }
    });
    setupBatchLists();
    setupDrawer();
  }

  /* ── 长列表分批加载（2026-12-29 · 全站 UI 第 2 阶段）──────────────────────
   * SSR 列表保持完整可爬取；有 JS 时默认只展示首批卡片，点「展开其余」再分批显示。
   * 无脚本时本函数不执行：所有卡片可见、不出现按钮（渐进增强 / 优雅降级）。
   * 覆盖：www 新闻、agent 首页/分类、models 首页/家族/指南/系列/量化档、
   *       nav 分类目录、2026 专题页 u26 列表；其它站由生成器各自控制初始条数。 */
  function setupBatchLists() {
    var RULES = [
      ['.hm-news-grid', 12, 12],
      ['.need-grid', 4, 4],
      ['.tm-mobile', 6, 6],
      ['.fam-block .grid', 4, 4],
      ['.family-list .famcards', 4, 4],
      ['.closed-list .famcards', 2, 2],
      ['.guide-list .famcards', 2, 3],
      ['.scards', 3, 3],
      ['.qchips', 6, 12],
      ['.cat-group .grid', 6, 6],
      ['.u26-grid', 2, 3]
    ];
    var done = [];
    function directCards(container) {
      return Array.prototype.filter.call(container.children, function (el) {
        return el.nodeType === 1 && el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE' &&
          (el.matches('a[href],article,li,button') || !!el.querySelector('a[href]'));
      });
    }
    function apply(container, first, step) {
      if (!container || done.indexOf(container) >= 0) return;
      if (container.closest('[data-show-all], [data-lazy-list], .nav-drawer, .nav-tabbar, .site-header, .site-footer, table, form, figure')) return;
      if (container.hasAttribute('data-batch-ready')) return;
      done.push(container);
      var cards = directCards(container);
      if (cards.length <= first) return;
      container.setAttribute('data-batch-ready', '');
      var id = container.id || ('batch-' + done.length);
      if (!container.id) container.id = id;
      var next = container.nextElementSibling;
      var lazyRoot = next && next.matches && next.matches('[data-lazy-list]') ? next : null;
      if (lazyRoot) lazyRoot.hidden = true;
      var shown = first, total = cards.length;
      var wrap = document.createElement('div');
      wrap.className = 'spec-lazy batch-more-wrap';
      wrap.innerHTML = '<button type="button" class="spec-lazy-btn batch-more" aria-controls="' + id + '">' +
        '<span data-zh>展开其余 <b class="batch-rem">0</b> 项</span><span data-en>Show <b class="batch-rem">0</b> more</span></button>' +
        '<p class="spec-lazy-status batch-status" aria-live="polite"></p>';
      var btn = wrap.querySelector('button');
      var status = wrap.querySelector('.batch-status');
      function hideCard(c) {
        if (c.classList.contains('batch-out')) return;
        c.setAttribute('data-batch-display', c.style.display || '');
        c.classList.add('batch-out');
        c.style.display = 'none';
      }
      function showCard(c) {
        if (!c.classList.contains('batch-out')) return;
        c.classList.remove('batch-out');
        c.style.display = c.getAttribute('data-batch-display') || '';
      }
      function render() {
        var rem = total - shown;
        Array.prototype.forEach.call(wrap.querySelectorAll('.batch-rem'), function (el) { el.textContent = String(rem); });
        if (rem > 0) {
          btn.hidden = false;
          status.innerHTML = '<span data-zh>已显示 ' + shown + ' / ' + total + ' 项</span><span data-en>Showing ' + shown + ' of ' + total + '</span>';
        } else {
          btn.hidden = true;
          status.innerHTML = '<span data-zh>已显示全部 ' + total + ' 项</span><span data-en>All ' + total + ' shown</span>';
        }
      }
      function revealTo(n) {
        var wasFocused = document.activeElement === btn;
        var firstNew = null;
        for (var i = shown; i < Math.min(total, n); i++) {
          if (!firstNew) firstNew = cards[i];
          showCard(cards[i]);
        }
        shown = Math.min(total, n);
        render();
        if (shown >= total && lazyRoot) lazyRoot.hidden = false;
        if (wasFocused && btn.hidden && firstNew) {
          var target = firstNew.matches('a[href]') ? firstNew : firstNew.querySelector('a[href]');
          if (target) target.focus({ preventScroll: true });
        }
      }
      for (var i = shown; i < total; i++) hideCard(cards[i]);
      render();
      container.parentNode.insertBefore(wrap, container.nextSibling);
      btn.addEventListener('click', function () { revealTo(shown + step); });
      /* 深链指向被折叠的卡片时，自动展开到该条（含后续 hashchange）。 */
      function revealHash() {
        var raw = location.hash ? location.hash.slice(1) : '';
        var hash = raw;
        try { hash = decodeURIComponent(raw); } catch (_) { /* 非法百分号编码：忽略，不应抛错打断页面 */ }
        if (!hash) return;
        var anchor = document.getElementById(hash);
        if (!anchor || !container.contains(anchor)) return;
        for (var j = 0; j < total; j++) {
          if (cards[j] === anchor || cards[j].contains(anchor)) { if (j >= shown) revealTo(j + 1); break; }
        }
      }
      revealHash();
      window.addEventListener('hashchange', revealHash);
    }
    RULES.forEach(function (r) {
      document.querySelectorAll(r[0]).forEach(function (el) { apply(el, r[1], r[2]); });
    });
    /* 兜底：站点分类页等长卡片网格（≥16 张且总高 ≥3000px），不碰骨架/表格/图表。 */
    document.querySelectorAll('main .grid').forEach(function (el) {
      if (done.indexOf(el) >= 0) return;
      var cards = directCards(el);
      if (cards.length < 16) return;
      var h = 0;
      for (var i = 0; i < cards.length; i++) h += cards[i].getBoundingClientRect().height;
      if (h < 3000) return;
      apply(el, 6, 6);
    });
  }
  function setupDrawer() {
    var burger = document.querySelector('.nav-burger'), drawer = document.querySelector('.nav-drawer');
    if (!burger || !drawer) return;
    var scrim = document.querySelector('.nav-scrim'), close = document.querySelector('.nav-dclose');
    var more = document.querySelector('.nav-tabbar [aria-controls]'), previousFocus, previousOverflow, open = false;
    root.classList.add('js-on'); drawer.inert = true; drawer.setAttribute('role', 'dialog');
    function set(value, trigger) {
      if (value === open) return;
      open = value;
      if (open) { previousFocus = trigger || document.activeElement; previousOverflow = document.body.style.overflow; }
      drawer.inert = !open; drawer.classList.toggle('open', open);
      if (scrim) scrim.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if (open) drawer.setAttribute('aria-modal', 'true'); else drawer.removeAttribute('aria-modal');
      burger.setAttribute('aria-expanded', String(open));
      if (more) more.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : (previousOverflow || ''); labels();
      if (open && close) close.focus({ preventScroll: true });
      else if (previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    }
    burger.addEventListener('click', function () { set(!open, burger); });
    if (more) more.addEventListener('click', function () { set(!open, more); });
    if (close) close.addEventListener('click', function () { set(false); });
    if (scrim) scrim.addEventListener('click', function () { set(false); });
    drawer.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) {
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); set(false); }
      if (e.key !== 'Tab') return;
      var nodes = Array.from(drawer.querySelectorAll('a[href], button:not([disabled])')).filter(function (el) { return el.getClientRects().length > 0; });
      var first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    matchMedia('(min-width: 901px)').addEventListener('change', function (e) { if (e.matches) set(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
