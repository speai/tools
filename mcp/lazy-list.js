/* Specul 通用折叠列表运行时（2026-12-20 Core-2）
 * 用法：根节点 [data-lazy-list]，内含 [data-lazy-btn] / [data-lazy-status] / 可选 <noscript>；
 * 数据脚本设置 window[data-global] = { items: { [data-lazy-key]: [html, ...] } }，仅在首次点击/深链命中时动态加载。
 * 追加目标默认为根节点紧邻的前一个元素（列表容器），可选 data-lazy-target 选择器覆盖。
 * 特性：分批追加、剩余计数、双语状态（data-zh/data-en）、可选深链占位锚点替换（data-reveal-hash）、
 *       可选追加后触发 storage 重绘（data-repaint="storage"，用于课程进度勾选）。 */
(function () {
  'use strict';
  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-lazy-list]'));
  if (!roots.length) return;
  var waits = {};

  function bi(zh, en) {
    return '<span data-zh>' + zh + '</span><span data-en>' + en + '</span>';
  }
  function getCards(data, key) {
    if (!data || !data.items || !Array.isArray(data.items[key])) return [];
    return data.items[key];
  }
  function loadScript(root, cb) {
    var g = root.getAttribute('data-global');
    if (g && window[g]) { cb(window[g], false); return; }
    var src = root.getAttribute('data-src');
    if (!src) { cb(null, true); return; }
    if (waits[src]) { waits[src].push(cb); return; }
    waits[src] = [cb];
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = function () {
      var d = g ? window[g] : null;
      var q = waits[src] || []; delete waits[src];
      q.forEach(function (fn) { try { fn(d, !d); } catch (_) {} });
    };
    s.onerror = function () {
      var q = waits[src] || []; delete waits[src];
      q.forEach(function (fn) { try { fn(null, true); } catch (_) {} });
    };
    document.head.appendChild(s);
  }

  function init(root) {
    var btn = root.querySelector('[data-lazy-btn]');
    var status = root.querySelector('[data-lazy-status]');
    if (!btn) return;
    var key = root.getAttribute('data-lazy-key') || 'all';
    var unitZh = root.getAttribute('data-unit-zh') || '条';
    var unitEn = root.getAttribute('data-unit-en') || 'entries';
    var batch = parseInt(root.getAttribute('data-batch'), 10);
    if (!(batch > 0)) batch = 12;
    var totalAttr = parseInt(root.getAttribute('data-total'), 10) || 0;
    var targetSel = root.getAttribute('data-lazy-target');
    var target = targetSel ? document.querySelector(targetSel) : root.previousElementSibling;
    if (!target) return;
    var state = { shown: 0, cards: null, loading: false, done: false, total: totalAttr };

    function setStatus(zh, en) {
      if (status) status.innerHTML = bi(zh, en);
    }
    function updateStatus() {
      if (!state.cards) return;
      var remaining = Math.max(0, state.cards.length - state.shown);
      var loaded = state.total ? Math.max(0, state.total - remaining) : state.shown;
      var rems = btn.querySelectorAll('[data-lazy-rem]');
      Array.prototype.forEach.call(rems, function (x) { x.textContent = String(remaining); });
      if (remaining <= 0) {
        state.done = true;
        btn.hidden = true;
        var t = state.total || loaded;
        setStatus('已显示全部 ' + t + ' ' + unitZh, 'All ' + t + ' ' + unitEn + ' shown');
      } else {
        btn.hidden = false;
        setStatus('已显示 ' + loaded + ' / ' + state.total + ' ' + unitZh, 'Showing ' + loaded + ' of ' + state.total + ' ' + unitEn);
      }
    }
    function appendCards(n) {
      var slice = state.cards.slice(state.shown, state.shown + n);
      if (!slice.length) return 0;
      var tpl = document.createElement('template');
      tpl.innerHTML = slice.join('');
      var frag = tpl.content;
      Array.prototype.forEach.call(frag.querySelectorAll('[id]'), function (el) {
        var ex = document.getElementById(el.id);
        if (ex && ex !== el && ex.classList && ex.classList.contains('spec-lazy-anchor') && ex.parentNode) {
          ex.parentNode.removeChild(ex);
        }
      });
      target.appendChild(frag);
      state.shown += slice.length;
      try {
        document.dispatchEvent(new CustomEvent('specul:lazy-list-appended', { detail: { root: root, key: key, count: slice.length } }));
      } catch (_) {}
      if (root.getAttribute('data-repaint') === 'storage') {
        try { window.dispatchEvent(new Event('storage')); } catch (_) {}
      }
      return slice.length;
    }

    // 有 JavaScript 时才显示按钮；无脚本时按钮保持 hidden，只显示 <noscript> 精简列表
    btn.hidden = false;
    btn.addEventListener('click', function () {
      if (state.loading || state.done) return;
      state.loading = true;
      btn.disabled = true;
      setStatus('正在加载…', 'Loading…');
      loadScript(root, function (data, err) {
        if (err && !data) {
          state.loading = false;
          btn.disabled = false;
          btn.hidden = false;
          setStatus('加载失败，请刷新后重试。', 'Could not load. Please refresh and retry.');
          return;
        }
        if (!state.cards) state.cards = getCards(data, key);
        appendCards(batch);
        state.loading = false;
        btn.disabled = false;
        updateStatus();
        if (state.cards.length === 0) { btn.hidden = true; }
      });
    });

    // 深链：#id 指向被折叠的卡片时自动加载到该条；占位锚点由 appendCards 替换
    if (root.hasAttribute('data-reveal-hash')) {
      var hash = '';
      try { hash = decodeURIComponent(location.hash.replace(/^#/, '')); } catch (_) { hash = location.hash.replace(/^#/, ''); }
      if (hash) {
        var cur = document.getElementById(hash);
        if (!cur || (cur.classList && cur.classList.contains('spec-lazy-anchor'))) {
          state.loading = true;
          btn.disabled = true;
          loadScript(root, function (data, err) {
            if (!err && data) {
              if (!state.cards) state.cards = getCards(data, key);
              while (state.shown < state.cards.length) {
                appendCards(batch);
                var now = document.getElementById(hash);
                if (now && !(now.classList && now.classList.contains('spec-lazy-anchor'))) {
                  try { now.scrollIntoView(); } catch (_) {}
                  break;
                }
              }
            }
            state.loading = false;
            btn.disabled = false;
            if (state.cards) updateStatus();
          });
        }
      }
    }
  }

  roots.forEach(init);
})();