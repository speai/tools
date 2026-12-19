(function () {
  'use strict';
  const data = window.SPECUL_DECISION_DATA;
  const form = document.getElementById('finder-form');
  const results = document.getElementById('finder-results');
  const title = document.getElementById('finder-title');
  const excludedBox = document.getElementById('finder-excluded');
  const compareBox = document.getElementById('finder-compare');
  const compareHead = document.getElementById('finder-compare-head');
  const compareBody = document.getElementById('finder-compare-body');
  const share = document.getElementById('finder-share');
  const shareStatus = document.getElementById('finder-share-status');
  if (!data || !form || !results) return;

  const EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  const L = (zh, en) => EN ? en : zh;
  const SEP = () => L('、', ', ');

  const TASK_LABEL = EN ? {
    research: 'Research / finding information', coding: 'Writing / editing code', meeting: 'Meeting notes',
    writing: 'Writing / editing documents', tables: 'Spreadsheets / data', image: 'Images', video: 'Video',
    local: 'Running models locally', transcription: 'Speech transcription', automation: 'Workflow automation',
    chat: 'General Q&A', privacy: 'Privacy / offline', search: 'Search', evidence: 'Evidence / citations',
    docs: 'Documents', slides: 'Slides', summary: 'Summaries', audio: 'Audio', voice: 'Voice',
    music: 'Music', design: 'Design', presentation: 'Presentations', workflow: 'Workflows',
    agent: 'Agents', build: 'Building', integration: 'Integration', tools: 'Tool calling',
    deploy: 'Deployment', safety: 'Safety', compliance: 'Compliance', read: 'Reading papers',
    notes: 'Notes', crm: 'CRM', terminal: 'Terminal', refactor: 'Refactoring', review: 'Review',
    test: 'Testing', github: 'GitHub', cloud: 'Cloud follow-up',
  } : {
    research: '找资料/做研究', coding: '写代码/改代码', meeting: '会议记录',
    writing: '写文档/改稿', tables: '表格/数据', image: '图像', video: '视频',
    local: '本地跑模型', transcription: '语音转写', automation: '搭工作流',
    chat: '通用问答', privacy: '隐私/离线', search: '搜索', evidence: '证据/引用',
    docs: '文档', slides: '演示', summary: '摘要', audio: '音频', voice: '语音',
    music: '音乐', design: '设计', presentation: '演示', workflow: '工作流',
    agent: '智能体', build: '构建', integration: '集成', tools: '工具调用',
    deploy: '部署', safety: '安全', compliance: '合规', read: '读文献',
    notes: '笔记', crm: 'CRM', terminal: '终端', refactor: '重构', review: '评审',
    test: '测试', github: 'GitHub', cloud: '云端续跑',
  };

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const itemName = (item) => EN ? (item.nameEn || item.name) : item.name;
  const pageUrl = (raw) => {
    if (!EN || !raw) return raw;
    try {
      const u = new URL(raw, location.origin);
      if (/specul\.com$/i.test(u.hostname) && !u.pathname.startsWith('/en/')) u.pathname = '/en' + u.pathname;
      return u.href;
    } catch (_) { return raw; }
  };
  const local = (path) => (EN ? '/en' + path : path);

  const selectedIds = new Set();
  let latestMatches = [];

  function checkedValues(name) {
    return Array.from(form.querySelectorAll('input[name="' + name + '"]:checked')).map((x) => x.value);
  }

  function oneValue(name) {
    const x = form.querySelector('input[name="' + name + '"]:checked');
    return x ? x.value : '';
  }

  function pricingLabel(p) {
    if (!p) return L('以官方页为准', 'See the official page');
    if (EN) {
      return {
        'open-source': 'Open source / self-hosted',
        freemium: 'Freemium',
        paid: 'Paid (see official page)',
      }[p.model] || 'See the official page';
    }
    return p.label || { 'open-source': '开源 / 自备算力', freemium: '免费增值', paid: '付费（以官方页为准）' }[p.model] || '以官方页为准';
  }

  function ageDays(checked) {
    if (!checked) return null;
    const t = Date.parse(checked + 'T00:00:00Z');
    if (!Number.isFinite(t)) return null;
    return Math.floor((Date.now() - t) / 86400000);
  }

  function freshness(checked) {
    if (!checked) return { label: L('未标核验日', 'No verification date'), stale: true };
    const days = ageDays(checked);
    if (days == null) return { label: L('核验日格式异常', 'Invalid verification date'), stale: true };
    if (days > 90) return { label: L('核验 ' + checked + ' · 待复核', 'Verified ' + checked + ' · needs recheck'), stale: true };
    return { label: L('核验 ' + checked, 'Verified ' + checked), stale: false };
  }

  function modelPass(item, model) {
    if (model === 'any') return true;
    const p = item.pricing || {};
    if (model === 'open-source') return p.model === 'open-source';
    if (model === 'freemium') return p.model === 'freemium' || p.free === true;
    if (model === 'paid') return p.model === 'paid';
    return true;
  }

  function modelLabel(model) {
    if (EN) return { 'open-source': 'Open source / self-hosted', freemium: 'Freemium', paid: 'Paid', any: 'Any billing model' }[model] || model;
    return { 'open-source': '开源 / 自备算力', freemium: '免费增值', paid: '付费', any: '计费形态不限' }[model] || model;
  }

  function taskHit(item, tasks) {
    return (item.tasks || []).filter((t) => tasks.includes(t));
  }

  function reasonsFor(item, tasks, opts) {
    const reasons = [];
    const flags = [];
    const hit = taskHit(item, tasks);
    if (hit.length) reasons.push(L('任务命中：' + hit.map((t) => TASK_LABEL[t] || t).join('、'), 'Task match: ' + hit.map((t) => TASK_LABEL[t] || t).join(', ')));

    if (opts.cite && (item.outputs || []).includes('citations')) {
      reasons.push(L('产物含引用/来源', 'Output includes citations / sources'));
    }
    if (opts.cn) {
      if (item.cn.direct === 'yes') reasons.push(L('国内直连已核验', 'Direct access in mainland China verified'));
      else if (item.cn.direct === 'unknown') flags.push(L('国内直连未核验', 'Direct access in mainland China not verified'));
    }
    if (opts.local) {
      if (item.hardware === 'local') reasons.push(L('可在本地运行', 'Can run locally'));
    }
    if (opts.sensitive === 'confidential') {
      if (item.hardware === 'local') reasons.push(L('数据可不出机器', 'Data can stay on the machine'));
      else flags.push(L('云端处理，机密数据需额外评估', 'Cloud processing; confidential data needs extra review'));
    }
    reasons.push(L('计费形态：', 'Billing model: ') + pricingLabel(item.pricing));
    if (item.pricing && item.pricing.checked) {
      const fresh = freshness(item.pricing.checked);
      if (fresh.stale) flags.push(L('计费形态', 'Billing model: ') + fresh.label);
    } else {
      flags.push(L('计费形态未核验', 'Billing model not verified'));
    }
    if (item.cn && item.cn.direct === 'no') flags.push(L('需网络环境', 'Needs network access'));
    if (item.limits && /未核验|unknown/.test(item.limits.data_training || '')) flags.push(L('数据训练口径未核验', 'Data-training practice not verified'));
    if (item.license && /unknown|other|专有/.test(item.license)) flags.push(L('许可需读原文', 'Read the original licence'));
    return { reasons, flags, hit };
  }

  function hardFailReason(item, tasks, opts) {
    const hit = taskHit(item, tasks);
    if (!hit.length) return L('任务不匹配', 'Task does not match');
    if (!modelPass(item, opts.model)) return L('计费形态不符合（' + modelLabel(opts.model) + '）', 'Billing model does not match (' + modelLabel(opts.model) + ')');
    if (opts.cn && item.cn.direct === 'no') return L('国内直连不可用', 'Direct access in mainland China unavailable');
    if (opts.local && item.hardware !== 'local') return L('不是本地运行形态', 'Not a local execution form');
    if (opts.cite && !(item.outputs || []).includes('citations')) return L('不提供引用/来源', 'Does not provide citations / sources');
    if (opts.sensitive === 'confidential' && item.hardware !== 'local') return L('云端处理，不适合机密数据', 'Cloud processing; not suitable for confidential data');
    return '';
  }

  function currentOpts() {
    return {
      model: oneValue('model') || 'any',
      cn: form.querySelector('input[name="cn"]').checked,
      local: form.querySelector('input[name="local"]').checked,
      cite: form.querySelector('input[name="cite"]').checked,
      sensitive: oneValue('sensitive') || 'public',
    };
  }

  function applyUrl() {
    const params = new URLSearchParams(location.search);
    const tasks = params.getAll('task');
    form.querySelectorAll('input[name="task"]').forEach((x) => { x.checked = tasks.includes(x.value); });
    const model = params.get('model');
    if (['open-source', 'freemium', 'paid', 'any'].includes(model)) {
      const radio = form.querySelector('input[name="model"][value="' + model + '"]');
      if (radio) radio.checked = true;
    }
    for (const key of ['cn', 'local', 'cite']) {
      const box = form.querySelector('input[name="' + key + '"]');
      if (box) box.checked = params.get(key) === '1';
    }
    const sensitive = params.get('sensitive');
    if (['public', 'internal', 'confidential'].includes(sensitive)) {
      const radio = form.querySelector('input[name="sensitive"][value="' + sensitive + '"]');
      if (radio) radio.checked = true;
    }
    const cmp = (params.get('cmp') || '').split(',').filter(Boolean);
    selectedIds.clear();
    cmp.slice(0, 2).forEach((id) => selectedIds.add(id));
  }

  function syncUrl(tasks) {
    try {
      const u = new URL(location.href);
      u.search = '';
      tasks.forEach((t) => u.searchParams.append('task', t));
      const opts = currentOpts();
      if (opts.model && opts.model !== 'any') u.searchParams.set('model', opts.model);
      for (const key of ['cn', 'local', 'cite']) if (opts[key]) u.searchParams.set(key, '1');
      if (opts.sensitive !== 'public') u.searchParams.set('sensitive', opts.sensitive);
      if (selectedIds.size) u.searchParams.set('cmp', Array.from(selectedIds).join(','));
      history.replaceState(null, '', u);
    } catch (_) { /* URL may be unavailable in a sandbox; filtering still works. */ }
  }

  function renderCompare() {
    if (!compareBox || !compareHead || !compareBody) return;
    const picked = latestMatches.map((x) => x.item).filter((x) => selectedIds.has(x.id));
    if (picked.length < 2) {
      compareBox.hidden = true;
      compareHead.innerHTML = '';
      compareBody.innerHTML = '';
      return;
    }
    compareBox.hidden = false;
    compareHead.innerHTML = '<tr><th scope="col">' + esc(L('字段', 'Field')) + '</th>' + picked.map((x) => '<th scope="col">' + esc(itemName(x)) + '</th>').join('') + '</tr>';
    const row = (label, fn) => '<tr><th scope="row">' + label + '</th>' + picked.map((x) => '<td>' + fn(x) + '</td>').join('') + '</tr>';
    compareBody.innerHTML = [
      row(L('类型', 'Type'), (x) => x.type === 'model' ? L('模型', 'Model') : L('工具', 'Tool')),
      row(L('厂商', 'Vendor'), (x) => esc(x.vendor)),
      row(L('计费形态', 'Billing model'), (x) => esc(pricingLabel(x.pricing)) + (x.pricing && x.pricing.checked ? '<br><span class="t-xs">' + esc(freshness(x.pricing.checked).label) + '</span>' : '')),
      row(L('许可', 'Licence'), (x) => esc(x.license || L('未核验', 'Not verified'))),
      row(L('国内直连', 'China direct access'), (x) => x.cn && x.cn.direct === 'yes' ? L('是', 'Yes') : x.cn && x.cn.direct === 'no' ? L('否', 'No') : L('未核验', 'Not verified')),
      row(L('本地运行', 'Runs locally'), (x) => x.hardware === 'local' ? L('是', 'Yes') : L('否/未核验', 'No / not verified')),
      row(L('数据训练口径', 'Data-training practice'), (x) => esc((x.limits && x.limits.data_training) || L('未核验', 'Not verified'))),
      row(L('档案核验', 'Profile verified'), (x) => { const f = freshness(x.last_verified || (x.pricing && x.pricing.checked)); return esc(f.label); }),
      row(L('档案', 'Profile'), (x) => '<a href="' + esc(pageUrl(x.url)) + '">' + esc(L('打开 →', 'Open →')) + '</a>'),
    ].join('');
  }

  function render() {
    const tasks = checkedValues('task');
    if (!tasks.length) {
      title.textContent = L('先选任务', 'Pick a task first');
      results.innerHTML = '<p class="finder-empty">' + esc(L('先在上面的“要它干什么”里至少选一项。', 'Choose at least one option under “What do you want it for?” above.')) + '</p>';
      if (excludedBox) { excludedBox.hidden = true; excludedBox.innerHTML = ''; }
      latestMatches = [];
      if (compareBox) compareBox.hidden = true;
      syncUrl(tasks);
      return;
    }
    const opts = currentOpts();
    const pool = data.tools.concat(data.models || []);
    const candidates = pool.filter((item) => taskHit(item, tasks).length > 0);
    const scored = candidates
      .filter((item) => !hardFailReason(item, tasks, opts))
      .map((item) => Object.assign({ item }, reasonsFor(item, tasks, opts)))
      .sort((a, b) => b.hit.length - a.hit.length || String(itemName(a.item)).localeCompare(String(itemName(b.item)), EN ? 'en' : 'zh'));

    latestMatches = scored;
    title.textContent = L('按你的硬条件，先看这 ' + Math.min(3, scored.length) + ' 个', 'Based on your hard requirements, start with these ' + Math.min(3, scored.length));
    if (!scored.length) {
      const relax = [];
      if (opts.model && opts.model !== 'any') relax.push(L('把“计费形态”放宽到不限', 'relax “Billing model” to Any'));
      if (opts.local) relax.push(L('去掉“必须本地运行”', 'remove “Must run locally”'));
      if (opts.cn) relax.push(L('去掉“必须国内直连”', 'remove “Must connect directly within China”'));
      if (opts.cite) relax.push(L('去掉“必须给引用/来源”', 'remove “Must provide citations/sources”'));
      if (opts.sensitive === 'confidential') relax.push(L('把数据敏感度改成“内部资料”', 'change data sensitivity to “Internal documents”'));
      results.innerHTML = '<p class="finder-empty">' + esc(L('没有候选同时满足这些硬条件。可以先试：', 'No candidate meets all these hard requirements. Try:')) +
        (relax.length ? relax.map((x) => '<br>· ' + esc(x)).join('') : '<br>· ' + esc(L('换一个任务标签', 'Change a task tag'))) +
        '</p><p class="finder-empty"><a href="' + esc(local('/mcp/guides/compare-research-tools.html')) + '">' + esc(L('去逐项对照里手动找 →', 'Browse the comparison guide manually →')) + '</a></p>';
      if (excludedBox) { excludedBox.hidden = true; excludedBox.innerHTML = ''; }
      if (compareBox) compareBox.hidden = true;
      syncUrl(tasks);
      return;
    }

    results.innerHTML = scored.slice(0, 3).map((x, i) => {
      const item = x.item;
      const strong = x.flags.length === 0;
      const cls = strong ? 'is-strong' : 'is-warn';
      const flagHtml = x.flags.length
        ? x.flags.map((f) => '<span class="flag flag-warn">' + esc(f) + '</span>').join('')
        : '<span class="flag flag-ok">' + esc(L('主要条件已对上', 'Main requirements match')) + '</span>';
      const taskText = x.hit.map((t) => TASK_LABEL[t] || t).join(SEP());
      const fresh = freshness(item.last_verified || (item.pricing && item.pricing.checked));
      const checked = selectedIds.has(item.id) ? ' checked' : '';
      const nm = itemName(item);
      const href = pageUrl(item.url);
      return '<article class="finder-result ' + cls + '" data-id="' + esc(item.id) + '">' +
        '<div class="finder-rank"><span>' + esc(L('候选 ', 'Candidate ')) + (i + 1) + '</span><span>' + esc(item.type === 'model' ? L('模型', 'Model') : L('工具', 'Tool')) + '</span></div>' +
        '<h3><a href="' + esc(href) + '">' + esc(nm) + '</a></h3>' +
        '<p class="finder-vendor">' + esc(item.vendor) + ' · ' + esc(item.category || '') + '</p>' +
        '<ul class="finder-why">' +
          x.reasons.map((r) => '<li>' + esc(r) + '</li>').join('') +
          '<li>' + esc(L('匹配任务：', 'Matched tasks: ')) + esc(taskText) + '</li>' +
          '<li>' + esc(L('许可：', 'Licence: ')) + esc(item.license || L('未核验', 'Not verified')) + '</li>' +
        '</ul>' +
        '<p class="finder-fresh ' + (fresh.stale ? 'is-stale' : '') + '">' + esc(fresh.label) + '</p>' +
        '<div class="finder-flags">' + flagHtml + '</div>' +
        '<div class="finder-links"><a href="' + esc(href) + '">' + esc(L('看档案 →', 'View profile →')) + '</a><a href="' + esc(local('/costs/')) + '">' + esc(L('算成本', 'Estimate cost')) + '</a><a href="' + esc(local('/guides/')) + '">' + esc(L('找任务手册', 'Task guides')) + '</a></div>' +
        '<label class="finder-compare-check"><input type="checkbox" data-compare="' + esc(item.id) + '"' + checked + '> ' + esc(L('加入对比', 'Add to compare')) + '</label>' +
      '</article>';
    }).join('');

    const notPicked = candidates
      .filter((item) => !scored.some((x) => x.item.id === item.id))
      .map((item) => ({ item, why: hardFailReason(item, tasks, opts) }))
      .filter((x) => x.why)
      .slice(0, 3);
    if (excludedBox) {
      excludedBox.hidden = notPicked.length === 0;
      excludedBox.innerHTML = notPicked.length
        ? '<h3>' + esc(L('为什么没选它', 'Why it was excluded')) + '</h3><p class="t-sm">' + esc(L('下面这些也命中了任务，但被你的一条硬条件排除了。不是“它不好”，是“现在不适合”。', 'These also matched the task but were excluded by one of your hard requirements. It does not mean they are bad — just not a fit right now.')) + '</p><ul class="finder-excluded-list">' +
          notPicked.map((x) => '<li><a href="' + esc(pageUrl(x.item.url)) + '">' + esc(itemName(x.item)) + '</a><span>' + esc(x.why) + '</span></li>').join('') +
          '</ul>'
        : '';
    }
    renderCompare();
    syncUrl(tasks);
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); render(); });
  form.addEventListener('change', render);
  if (results) {
    results.addEventListener('change', function (e) {
      const box = e.target.closest('input[data-compare]');
      if (!box) return;
      if (box.checked) {
        if (selectedIds.size >= 2) { box.checked = false; render(); return; }
        selectedIds.add(box.dataset.compare);
      } else {
        selectedIds.delete(box.dataset.compare);
      }
      renderCompare();
      syncUrl(checkedValues('task'));
    });
  }
  if (share) {
    share.addEventListener('click', function () {
      const url = location.href;
      const done = function () {
        if (shareStatus) shareStatus.textContent = L('链接已复制；换台设备打开也是同一组条件。', 'Link copied; opening it on another device keeps the same filters.');
        if (share) share.textContent = L('已复制', 'Copied');
        setTimeout(function () { if (share) share.textContent = L('复制结果链接', 'Copy result link'); }, 1600);
      };
      const fail = function () {
        if (shareStatus) shareStatus.textContent = L('复制失败，可直接复制地址栏链接。', 'Copy failed; copy the address bar URL instead.');
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(fail);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = url; document.body.appendChild(tmp); tmp.select();
        try { document.execCommand('copy'); done(); } catch (_) { fail(); }
        document.body.removeChild(tmp);
      }
    });
  }

  applyUrl();
  const initialTasks = checkedValues('task');
  if (initialTasks.length) render();
  else syncUrl([]);
})();