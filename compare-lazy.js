/* compare-lazy.js — 索引页的两张全量对照表按需渲染。
 * 这两张表与卡片/详情页内容重复，只是横向视图；条目多的类目（automation / office）
 * 把它们写进 HTML 会把首屏撑到 200KB、DOM 4200+。
 * 这里只在用户展开 <details data-lazy-table> 时加载对应类目的 compare-<key>.js，
 * 再把双语句柄填进空的 <tbody data-lazy-rows>。无脚本时卡片列表仍完整可用。 */
(function () {
  if (window.__SPECUL_CMP_LAZY_BOUND) return;
  window.__SPECUL_CMP_LAZY_BOUND = true;
  var loading = {};

  function fill(details) {
    var track = details.getAttribute('data-track');
    var kind = details.getAttribute('data-lazy-table');
    var tbody = details.querySelector('tbody[data-lazy-rows]');
    if (!tbody || tbody.getAttribute('data-filled') === '1') return;
    var data = (window.__SPECUL_CMP || {})[track];
    if (!data || !data[kind]) return;
    tbody.innerHTML = data[kind].join('');
    tbody.setAttribute('data-filled', '1');
  }

  function fillOpen(track) {
    var all = document.querySelectorAll('details[data-lazy-table]');
    for (var i = 0; i < all.length; i++) {
      var d = all[i];
      if (d.open && d.getAttribute('data-track') === track) fill(d);
    }
  }

  function load(details) {
    var track = details.getAttribute('data-track');
    if ((window.__SPECUL_CMP || {})[track]) { fill(details); return; }
    var src = details.getAttribute('data-src');
    if (!src) return;
    if (loading[src]) return;
    loading[src] = true;
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = function () { fillOpen(track); };
    s.onerror = function () {
      loading[src] = false;
      var tbody = details.querySelector('tbody[data-lazy-rows]');
      if (tbody && !tbody.getAttribute('data-filled')) {
        tbody.innerHTML = '<tr><td colspan="6"><span data-zh>表格加载失败，请刷新页面重试。</span><span data-en>Failed to load the table; please refresh and try again.</span></td></tr>';
      }
    };
    document.head.appendChild(s);
  }

  var detailsList = document.querySelectorAll('details[data-lazy-table]');
  for (var i = 0; i < detailsList.length; i++) {
    (function (d) {
      d.addEventListener('toggle', function () { if (d.open) load(d); });
      if (d.open) load(d);
    })(detailsList[i]);
  }
})();