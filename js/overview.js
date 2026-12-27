/* ============================================================
   山河经纬 · 总序：历代王朝总览
   总序带（宽窄依国祚）+ 并立带 + 分组卡片 + 右侧要略
   ============================================================ */
(function () {
  'use strict';

  const D = window.DYNASTIES;
  const META = D.META;
  const LIST = D.LIST;
  const PERIODS = D.PERIODS;

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
  }[c]));

  const MIN = META.barRange[0];
  const MAX = META.barRange[1];
  const pctLeft = (y) => ((y - MIN) / (MAX - MIN)) * 100;
  const pctWidth = (a, b) => ((b - a) / (MAX - MIN)) * 100;

  const byId = {};
  LIST.forEach((d) => { byId[d.id] = d; });
  const periodById = {};
  PERIODS.forEach((p) => { periodById[p.id] = p; });

  let current = null; // null 表示总序要略（未选具体朝代）

  /* ---------- 卷首 ---------- */
  function renderIntro() {
    $('#ov-intro').textContent = META.intro;
    const readyVols = {};
    LIST.filter((d) => d.status === 'ready' && d.href).forEach((d) => { readyVols[d.href] = 1; });
    $('#ov-stats').innerHTML = [
      { n: LIST.length, u: '朝', label: '王朝与并立政权' },
      { n: '四千', u: '余年', label: '自夏至清' },
      { n: Object.keys(readyVols).length, u: '卷', label: '已开卷 · 历代玉牒序' }
    ].map((s) => (
      '<div class="ov-stat"><b>' + s.n + '</b><i>' + s.u + '</i>' +
      '<span>' + s.label + '</span></div>'
    )).join('');
  }

  /* ---------- 总序带 ---------- */
  function renderBand() {
    const bar = LIST.filter((d) => d.bar).sort((a, b) => a.from - b.from);
    $('#ov-track').innerHTML = bar.map((d, i) => {
      const left = pctLeft(d.from);
      const w = pctWidth(d.from, d.to);
      const narrow = w < 1.55;
      const slim = w < 3.4;
      const label = narrow ? '' : '<span class="band-name">' + esc(d.name) + '</span>';
      const title = d.name + '　' + d.span + '　' + d.years;
      return (
        '<button class="band-seg tone-' + d.period + (narrow ? ' is-thin' : '') + (slim ? ' is-narrow' : '') + '"' +
        ' data-id="' + d.id + '" style="left:' + left.toFixed(3) + '%;width:' + w.toFixed(3) + '%"' +
        ' title="' + esc(title) + '" aria-label="' + esc(title) + '">' +
        label + '</button>'
      );
    }).join('');

    const par = LIST.filter((d) => d.parallel).sort((a, b) => a.from - b.from);
    $('#ov-parallel-track').innerHTML = par.map((d) => {
      const left = pctLeft(d.from);
      const w = pctWidth(d.from, d.to);
      const lane = d.lane || 0;
      const title = d.name + '　' + d.span + '　' + d.years;
      return (
        '<button class="band-par tone-' + d.period + '" data-id="' + d.id + '"' +
        ' style="left:' + left.toFixed(3) + '%;width:' + w.toFixed(3) + '%;top:' + (3 + lane * 15) + 'px"' +
        ' title="' + esc(title) + '">' + esc(d.name) + '</button>'
      );
    }).join('');

    const ticks = [-2000, -1500, -1000, -500, 0, 500, 1000, 1500, 1900];
    const fmt = (y) => (y < 0 ? '前' + Math.abs(y) : (y === 0 ? '元年' : y));
    $('#ov-axis').innerHTML = ticks.map((y) => (
      '<span class="axis-tick" style="left:' + pctLeft(y).toFixed(3) + '%">' + fmt(y) + '</span>'
    )).join('');

    $('#ov-era-legend').innerHTML = PERIODS.map((p) => (
      '<span class="era-chip"><i class="tone-' + p.id + '"></i>' + esc(p.name) +
      '<em>' + esc(p.note) + '</em></span>'
    )).join('');
  }

  /* ---------- 卡片 ---------- */
  function renderCards() {
    let html = '';
    PERIODS.forEach((p) => {
      const items = LIST.filter((d) => d.period === p.id);
      html += (
        '<div class="ov-group" data-period="' + p.id + '">' +
        '<div class="ov-group-head"><h3>' + esc(p.name) + '</h3>' +
        '<span>' + esc(p.note) + '</span></div>' +
        '<div class="ov-card-grid">' +
        items.map((d) => (
          '<button class="ov-card tone-' + d.period + (d.parallel ? ' is-parallel' : '') + '" data-id="' + d.id + '">' +
          '<span class="ov-card-top"><span class="ov-card-name">' + esc(d.name) + '</span>' +
          (d.status === 'ready'
            ? '<span class="ov-card-badge">已开卷</span>'
            : '<span class="ov-card-badge is-soon">待续</span>') +
          '</span>' +
          '<span class="ov-card-span">' + esc(d.span) + '</span>' +
          '<span class="ov-card-years">' + esc(d.years) + '</span>' +
          '</button>'
        )).join('') +
        '</div></div>'
      );
    });
    $('#ov-cards').innerHTML = html;
  }

  /* ---------- 要略 ---------- */
  function renderDetail(d) {
    const p = periodById[d.period];
    const order = LIST.filter((x) => x.bar).findIndex((x) => x.id === d.id);
    const kicker = esc(p.name) + (order >= 0 ? ' · 总序第 ' + (order + 1) + ' 朝' : ' · 并立政权');
    const rows = [
      ['国祚', d.span + '（' + d.years + '）'],
      ['都城', d.capital],
      ['开国', d.founder],
      ['末帝', d.last]
    ].filter((r) => r[1] && r[1] !== '—');

    const events = d.events.map((e) => (
      '<li><span class="ev-year">' + esc(e.t) + '</span><span class="ev-text">' + esc(e.d) + '</span></li>'
    )).join('');

    const action = d.status === 'ready'
      ? '<a class="ov-enter" href="' + esc(d.href) + '"><span class="ov-enter-k">' + esc(d.volume) + '</span> ' +
        '<span class="ov-enter-t">入卷 · ' + esc(d.chapter) + '</span><b>→</b></a>' +
        '<p class="ov-enter-note">国祚带 · 玉牒序 · 本纪 · 纪年要事</p>'
      : '<div class="ov-soon">此卷待续<em>人物玉牒与疆域舆图，将依次开卷</em></div>';

    $('#ov-detail').innerHTML = (
      '<div class="detail-inner">' +
      '<div class="detail-kicker"><span>' + kicker + '</span>' +
      '<button class="detail-back" type="button" title="返回总序概览">总序</button></div>' +
      '<div class="detail-title-row">' +
      '<h2 class="detail-name">' + esc(d.name) + '</h2>' +
      '<div class="detail-full">' + esc(d.full) + '</div>' +
      '</div>' +
      '<dl class="detail-meta">' +
      rows.map((r) => '<div class="detail-meta-row"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('') +
      '</dl>' +
      '<p class="detail-summary">' + esc(d.summary) + '</p>' +
      '<div class="detail-events-label">纪年要事</div>' +
      '<ul class="detail-events">' + events + '</ul>' +
      action +
      '</div>'
    );
  }

  /* ---------- 总序要略（未选具体朝代时右侧所示） ---------- */
  function renderOverviewDetail() {
    const volSeen = {};
    LIST.filter((d) => d.status === 'ready' && d.href).forEach((d) => { volSeen[d.href] = 1; });
    const volCount = Object.keys(volSeen).length;

    const periodsHtml = PERIODS.map((p) => (
      '<li class="ovd-period">' +
      '<div class="ovd-period-top"><i class="ovd-dot tone-' + p.id + '" aria-hidden="true"></i>' +
      '<span class="ovd-period-name">' + esc(p.name) + '</span>' +
      '<span class="ovd-period-note">' + esc(p.note) + '</span></div>' +
      '<span class="ovd-period-span">' + esc(p.span) + '</span></li>'
    )).join('');

    $('#ov-detail').innerHTML = (
      '<div class="detail-inner">' +
      '<div class="detail-kicker"><span>总序 · 历代王朝</span></div>' +
      '<div class="detail-title-row">' +
      '<h2 class="detail-name">历代总览</h2>' +
      '<div class="detail-full">二十四朝</div>' +
      '</div>' +
      '<dl class="detail-meta">' +
      '<div class="detail-meta-row"><dt>时代</dt><dd>约前二千一百年 — 公元一九一二年（四千余年）</dd></div>' +
      '<div class="detail-meta-row"><dt>王朝</dt><dd>二十四朝，另有辽、西夏、金并立</dd></div>' +
      '<div class="detail-meta-row"><dt>卷帙</dt><dd>玉牒序已开 ' + volCount + ' 卷</dd></div>' +
      '</dl>' +
      '<p class="detail-summary">' + esc(META.intro) + '</p>' +
      '<div class="detail-events-label">分期</div>' +
      '<ul class="ovd-periods">' + periodsHtml + '</ul>' +
      '<p class="ovd-hint">点总序带色块、统绪图节点或王朝卡片，右栏即现该朝要略；已成卷者可直接入卷。</p>' +
      '<a class="ov-enter" href="tang.html"><span class="ov-enter-k">卷首</span> ' +
      '<span class="ov-enter-t">入卷 · 大唐玉牒序</span><b>→</b></a>' +
      '<p class="ov-enter-note">二十一帝 · 国祚带 · 玉牒序 · 世系谱</p>' +
      '</div>'
    );
  }

  /* ---------- 返回总序要略 ---------- */
  function selectOverview() {
    current = null;
    document.querySelectorAll('.band-seg, .band-par, .ov-card, .lin-node').forEach((el) => {
      el.classList.remove('is-selected');
    });
    renderOverviewDetail();
    if (window.history && history.replaceState) {
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    }
  }

  /* ---------- 历代统绪（自上而下的脉络线图） ---------- */
  const LINEAGE = {
    nodes: [
      { id: 'xia',      dyn: 'xia',        name: '夏',     span: '约前2070—前1600', row: 0,  col: 0,  tone: 'ancient' },
      { id: 'shang',    dyn: 'shang',      name: '商',     span: '约前1600—前1046', row: 1,  col: 0,  tone: 'ancient' },
      { id: 'xizhou',   dyn: 'xizhou',     name: '西周',   span: '前1046—前771',   row: 2,  col: 0,  tone: 'ancient' },
      { id: 'chunqiu',  dyn: 'chunqiu',    name: '春秋',   span: '前770—前476',    row: 3,  col: 0,  tone: 'ancient' },
      { id: 'zhanguo',  dyn: 'zhanguo',    name: '战国',   span: '前475—前221',    row: 4,  col: 0,  tone: 'ancient' },
      { id: 'qin',      dyn: 'qin',        name: '秦',     span: '前221—前207',    row: 5,  col: 0,  tone: 'qinhan' },
      { id: 'xihan',    dyn: 'xihan',      name: '西汉',   span: '前202—公元8',    row: 6,  col: 0,  tone: 'qinhan' },
      { id: 'xin',      dyn: 'xin',        name: '新',     span: '9—23 篡汉',      row: 7,  col: 1,  tone: 'qinhan' },
      { id: 'donghan',  dyn: 'donghan',    name: '东汉',   span: '25—220',         row: 8,  col: 0,  tone: 'qinhan' },
      { id: 'shu',      dyn: 'sanguo',     name: '蜀',     span: '221—263',        row: 9,  col: -1, tone: 'weijin' },
      { id: 'wei',      dyn: 'sanguo',     name: '魏',     span: '220—266',        row: 9,  col: 0,  tone: 'weijin' },
      { id: 'wu',       dyn: 'sanguo',     name: '吴',     span: '222—280',        row: 9,  col: 1,  tone: 'weijin' },
      { id: 'xijin',    dyn: 'xijin',      name: '西晋',   span: '266—316',        row: 10, col: 0,  tone: 'weijin' },
      { id: 'dongjin',  dyn: 'dongjin',    name: '东晋',   span: '317—420',        row: 11, col: -1, tone: 'weijin' },
      { id: 'shiliu',   dyn: 'dongjin',    name: '十六国', span: '304—439 并立',   row: 11, col: 1,  tone: 'weijin' },
      { id: 'nanchao',  dyn: 'nanbeichao', name: '南朝',   span: '宋齐梁陈 420—589', row: 12, col: -1, tone: 'weijin' },
      { id: 'beichao',  dyn: 'nanbeichao', name: '北朝',   span: '北魏至北周 386—581', row: 12, col: 1, tone: 'weijin' },
      { id: 'sui',      dyn: 'sui',        name: '隋',     span: '581—618',        row: 13, col: 0,  tone: 'suitang' },
      { id: 'tang',     dyn: 'tang',       name: '唐',     span: '618—907 · 含武周', row: 14, col: 0, tone: 'suitang', ready: true },
      { id: 'wudai',    dyn: 'wudai',      name: '五代',   span: '后梁至后周 907—960', row: 15, col: 0, tone: 'songyuan' },
      { id: 'shiguo',   dyn: 'wudai',      name: '十国',   span: '902—979 并立',   row: 15, col: 1,  tone: 'songyuan' },
      { id: 'beisong',  dyn: 'beisong',    name: '北宋',   span: '960—1127',       row: 16, col: 0,  tone: 'songyuan' },
      { id: 'liao',     dyn: 'liao',       name: '辽',     span: '916—1125 并立',  row: 16, col: -1, tone: 'songyuan' },
      { id: 'xixia',    dyn: 'xixia',      name: '西夏',   span: '1038—1227 并立', row: 16, col: 1,  tone: 'songyuan' },
      { id: 'nansong',  dyn: 'nansong',    name: '南宋',   span: '1127—1279',      row: 17, col: 0,  tone: 'songyuan' },
      { id: 'jin',      dyn: 'jin',        name: '金',     span: '1115—1234 并立', row: 17, col: -1, tone: 'songyuan' },
      { id: 'yuan',     dyn: 'yuan',       name: '元',     span: '1271—1368',      row: 18, col: 0,  tone: 'songyuan' },
      { id: 'ming',     dyn: 'ming',       name: '明',     span: '1368—1644',      row: 19, col: 0,  tone: 'mingqing' },
      { id: 'qing',     dyn: 'qing',       name: '清',     span: '1636—1912',      row: 20, col: 0,  tone: 'mingqing' }
    ],
    edges: [
      ['xia', 'shang', 'main'], ['shang', 'xizhou', 'main'], ['xizhou', 'chunqiu', 'main'],
      ['chunqiu', 'zhanguo', 'main'], ['zhanguo', 'qin', 'main'], ['qin', 'xihan', 'main'],
      ['xihan', 'xin', 'side'], ['xin', 'donghan', 'side'],
      ['xihan', 'donghan', 'main'],
      ['donghan', 'wei', 'main'], ['donghan', 'shu', 'side'], ['donghan', 'wu', 'side'],
      ['wei', 'xijin', 'main'], ['shu', 'xijin', 'war'], ['wu', 'xijin', 'war'],
      ['xijin', 'dongjin', 'main'], ['xijin', 'shiliu', 'side'],
      ['dongjin', 'nanchao', 'main'], ['shiliu', 'beichao', 'main'],
      ['beichao', 'sui', 'main'], ['nanchao', 'sui', 'war'],
      ['sui', 'tang', 'main'],
      ['tang', 'wudai', 'main'], ['tang', 'shiguo', 'side'],
      ['wudai', 'beisong', 'main'],
      ['beisong', 'nansong', 'main'], ['liao', 'jin', 'side'], ['beisong', 'jin', 'war'],
      ['nansong', 'yuan', 'war'], ['jin', 'yuan', 'war'], ['xixia', 'yuan', 'war'],
      ['yuan', 'ming', 'war'], ['ming', 'qing', 'war']
    ]
  };

  const LIN = { W: 760, CX: 380, COLW: 176, ROWH: 64, TOP: 28, NW: 132, NH: 40 };

  function renderLineage() {
    const pos = {};
    LINEAGE.nodes.forEach((n) => {
      pos[n.id] = { x: LIN.CX + n.col * LIN.COLW, y: LIN.TOP + n.row * LIN.ROWH + LIN.NH / 2, n: n };
    });
    const H = LIN.TOP + 21 * LIN.ROWH + 34;

    const pathFor = (a, b) => {
      const p = pos[a], c = pos[b];
      if (!p || !c) return '';
      const x1 = p.x, y1 = p.y + LIN.NH / 2,
        x2 = c.x, y2 = c.y - LIN.NH / 2 - 1;
      if (Math.abs(x1 - x2) < 1) return 'M' + x1 + ',' + y1 + ' L' + x1 + ',' + y2;
      // 跨越多行的连线（如西夏→元）贴近子节点再折返，避免横穿中间一行
      const multiRow = (c.n.row - p.n.row) > 1;
      const my = multiRow ? y2 - 13 : y1 + (y2 - y1) * 0.52;
      const dir = x2 > x1 ? 1 : -1;
      const r = Math.min(7, Math.abs(my - y1) - 1, Math.abs(y2 - my) - 1);
      return 'M' + x1 + ',' + y1 +
        ' L' + x1 + ',' + (my - r) +
        ' Q' + x1 + ',' + my + ' ' + (x1 + dir * r) + ',' + my +
        ' L' + (x2 - dir * r) + ',' + my +
        ' Q' + x2 + ',' + my + ' ' + x2 + ',' + (my + r) +
        ' L' + x2 + ',' + y2;
    };

    let svg = '<defs>' +
      '<marker id="ln-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">' +
      '<path d="M0,1 L7,4 L0,7 z" fill="#8b8073"/></marker>' +
      '<marker id="ln-arrow-red" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">' +
      '<path d="M0,1 L7,4 L0,7 z" fill="#b5452f"/></marker>' +
      '</defs>';

    LINEAGE.edges.forEach((e) => {
      const kind = e[2];
      svg += '<path class="lin-edge is-' + kind + '" d="' + pathFor(e[0], e[1]) + '"' +
        ' marker-end="url(#' + (kind === 'war' ? 'ln-arrow-red' : 'ln-arrow') + ')"/>';
    });

    LINEAGE.nodes.forEach((n) => {
      const p = pos[n.id];
      svg += '<g class="lin-node tone-' + n.tone + (n.ready ? ' is-ready' : '') + '"' +
        ' data-dyn="' + n.dyn + '" transform="translate(' + p.x + ',' + p.y + ')"' +
        ' role="button" tabindex="0" aria-label="' + esc(n.name + ' ' + n.span) + '">' +
        '<rect class="lin-card" x="' + (-LIN.NW / 2) + '" y="' + (-LIN.NH / 2) + '" width="' + LIN.NW + '" height="' + LIN.NH + '" rx="3"/>' +
        '<rect class="lin-strip" x="' + (-LIN.NW / 2) + '" y="' + (-LIN.NH / 2 + 1) + '" width="3" height="' + (LIN.NH - 2) + '"/>' +
        '<text class="lin-name" x="' + (-LIN.NW / 2 + 13) + '" y="-3">' + esc(n.name) + '</text>' +
        '<text class="lin-span" x="' + (-LIN.NW / 2 + 13) + '" y="13">' + esc(n.span) + '</text>' +
        (n.ready ? '<circle class="lin-ready-dot" cx="' + (LIN.NW / 2 - 11) + '" cy="' + (-LIN.NH / 2 + 11) + '" r="3"/>' : '') +
        '</g>';
    });

    svg += '<text class="lin-foot" x="' + (LIN.W / 2) + '" y="' + (H - 12) + '">凡二十九节 · 二十四朝 · 自夏至清约四千年</text>';

    document.getElementById('ov-lineage').innerHTML =
      '<svg viewBox="0 0 ' + LIN.W + ' ' + H + '" width="100%" role="img" aria-label="历代统绪图">' + svg + '</svg>';
  }

  /* ---------- 选中联动 ---------- */
  function select(id, opts) {
    if (!byId[id]) return;
    current = id;
    document.querySelectorAll('.band-seg, .band-par, .ov-card').forEach((el) => {
      el.classList.toggle('is-selected', el.getAttribute('data-id') === id);
    });
    document.querySelectorAll('.lin-node').forEach((el) => {
      el.classList.toggle('is-selected', el.getAttribute('data-dyn') === id);
    });
    renderDetail(byId[id]);
    if (window.history && history.replaceState) {
      try { history.replaceState(null, '', '#' + id); } catch (e) {}
    }
    if (opts && opts.scrollCard) {
      const card = document.querySelector('.ov-card[data-id="' + id + '"]');
      if (card && card.scrollIntoView) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  /* ---------- 统绪图 / 王朝卡片 切换 ---------- */
  function switchTab(which) {
    const isLineage = which === 'lineage';
    document.querySelectorAll('.ov-tab').forEach((t) => {
      const on = t.getAttribute('data-tab') === which;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const lp = $('#pane-lineage'), cp = $('#ov-cards');
    if (lp) lp.classList.toggle('is-hidden', !isLineage);
    if (cp) cp.classList.toggle('is-hidden', isLineage);
  }

  function bind() {
    document.querySelectorAll('.ov-tab').forEach((t) => {
      t.addEventListener('click', () => switchTab(t.getAttribute('data-tab')));
    });
    const onClick = (e) => {
      const el = e.target.closest('[data-id]');
      if (!el) return;
      const id = el.getAttribute('data-id');
      // 卡片点选后在窄屏上让要略滑入视野（仅在卡片面板可见时滚动卡片）
      const cardsVisible = !$('#ov-cards').classList.contains('is-hidden');
      select(id, { scrollCard: cardsVisible });
      if (window.innerWidth <= 980) {
        const det = $('#ov-detail');
        if (det && det.scrollIntoView) det.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    };
    $('#ov-track').addEventListener('click', onClick);
    $('#ov-parallel-track').addEventListener('click', onClick);
    $('#ov-cards').addEventListener('click', onClick);

    // 要略中的「总序」小按钮：回到总序概览
    $('#ov-detail').addEventListener('click', (e) => {
      if (e.target.closest('.detail-back')) selectOverview();
    });

    // 顶栏「总览」：已在总览页时回到总序概览（同文档点击否则会保留 #朝代 的 hash）
    const homeLink = document.querySelector('.toolbar a[href="index.html"]');
    if (homeLink) {
      homeLink.addEventListener('click', (e) => {
        e.preventDefault();
        selectOverview();
        if (window.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // 地址 hash 变化（前进/后退、手改地址）与要略状态保持同步
    window.addEventListener('hashchange', () => {
      const h = (location.hash || '').replace('#', '');
      if (h && byId[h]) {
        if (current !== h) select(h, { scrollCard: false });
      } else if (!h && current !== null) {
        selectOverview();
      }
    });

    // 统绪图节点：点击选中对应朝代（不滚动到卡片，保持图内位置）
    const linSelect = (g) => {
      select(g.getAttribute('data-dyn'), { scrollCard: false });
      if (window.innerWidth <= 980) {
        const det = $('#ov-detail');
        if (det && det.scrollIntoView) det.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    };
    $('#ov-lineage').addEventListener('click', (e) => {
      const g = e.target.closest('.lin-node');
      if (g) linSelect(g);
    });
    $('#ov-lineage').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const g = e.target.closest('.lin-node');
      if (!g) return;
      e.preventDefault();
      linSelect(g);
    });

    document.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const seq = LIST.slice().sort((a, b) => a.from - b.from);
      let i = seq.findIndex((d) => d.id === current);
      if (i < 0) {
        // 总序态下按方向键：→ 自首朝起，← 自末朝起
        i = e.key === 'ArrowRight' ? 0 : seq.length - 1;
      } else {
        i = Math.max(0, Math.min(seq.length - 1, i + (e.key === 'ArrowRight' ? 1 : -1)));
      }
      e.preventDefault();
      const cardsVisible = !$('#ov-cards').classList.contains('is-hidden');
      select(seq[i].id, { scrollCard: cardsVisible });
    });
  }

  /* ---------- 顶栏「玉牒序 · 卷目」下拉 ---------- */
  const CN_NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十',
    '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
    '二十一', '二十二', '二十三', '二十四'];
  function buildVolMenu() {
    const panel = $('#vol-menu-panel');
    const toggle = $('#vol-menu-toggle');
    if (!panel || !toggle) return;

    // 按卷去重（春秋、战国同属东周卷），依卷号先后排列
    const byHref = {};
    const vols = [];
    LIST.filter((d) => d.status === 'ready' && d.href).forEach((d) => {
      if (byHref[d.href]) { byHref[d.href].alias.push(d.name); return; }
      const item = { vol: d.volume, name: d.name, alias: [], href: d.href, lead: d.id === 'tang' };
      byHref[d.href] = item;
      vols.push(item);
    });
    vols.forEach((v) => { if (v.alias.length) v.name += v.alias.join(''); });
    const volNo = (v) => CN_NUM.indexOf(String(v.vol || '').replace('卷', ''));
    vols.sort((a, b) => volNo(a) - volNo(b));

    panel.innerHTML = '<div class="vol-menu-head">玉牒序 · 共 ' + vols.length + ' 卷</div>'
      + '<div class="vol-menu-grid">'
      + vols.map((v) =>
        '<a class="vol-menu-item" role="menuitem" href="' + v.href + '">'
        + '<span class="vol-menu-no">' + esc(v.vol) + '</span>'
        + '<span class="vol-menu-name">' + esc(v.name) + '</span>'
        + (v.lead ? '<span class="vol-menu-lead">卷首</span>' : '')
        + '</a>').join('')
      + '</div>';

    const close = () => {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.classList.remove('is-open');
    };
    const open = () => {
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      toggle.classList.add('is-open');
    };
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (panel.hidden) open(); else close();
    });
    document.addEventListener('click', (e) => {
      if (!panel.hidden && !e.target.closest('#vol-menu')) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) { close(); toggle.focus(); }
    });
  }

  renderIntro();
  renderBand();
  renderLineage();
  renderCards();
  bind();
  buildVolMenu();
  const fromHash = (location.hash || '').replace('#', '');
  if (fromHash && byId[fromHash]) select(fromHash);
  else selectOverview();
})();
