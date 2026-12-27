/* ============================================================
   山河经纬 · 历史时空图谱 · 卷十四 大唐 · 玉牒序
   交互逻辑：序图联动 / 本纪详览 / 世系谱 / 编年演进
   ============================================================ */
(function () {
  'use strict';

  const D = window.CHRONICLE.DYNASTY;
  const START = D.span[0];
  const END = D.span[1];
  const TOTAL = END - START;
  const CN_NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十',
    '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十', '二十一'];

  const $ = (sel) => document.querySelector(sel);
  const pct = (year) => ((year - START) / TOTAL) * 100;

  let selected = 0;
  let currentView = 'sequence';
  let playTimer = null;

  /* ---------- 世系谱布局（横向世代，依 data.js 父子关系排十四世） ---------- */
  const GEN_COLS = [
    [0],               // 一世：高祖
    [1],               // 二世：太宗
    [2],               // 三世：高宗
    [3, 4, 5],         // 四世：中宗、睿宗、武周武曌（高宗后）
    [6],               // 五世：玄宗（睿宗子）
    [7],               // 六世：肃宗
    [8],               // 七世：代宗
    [9],               // 八世：德宗
    [10],              // 九世：顺宗
    [11],              // 十世：宪宗
    [12, 16],          // 十一世：穆宗、宣宗（皆宪宗子）
    [13, 14, 15, 17],  // 十二世：敬宗、文宗、武宗（穆宗子）、懿宗（宣宗子）
    [18, 19],          // 十三世：僖宗、昭宗（皆懿宗子）
    [20]               // 十四世：哀帝（昭宗子）
  ];
  const EXTRA_EDGES = [
    { from: 2, to: 5, kind: 'wuzhou' }  // 高宗 — 武曌（以皇后改唐为周）
  ];

  /* ---------- 渲染：卷首统计与简介 ---------- */
  function renderColophon() {
    $('#dynasty-intro').textContent = D.intro;
    $('#brand-sub').textContent = D.subtitle;
    const maxYears = Math.max.apply(null, D.emperors.map((e) => e.reignYears));
    const longest = D.emperors.find((e) => e.reignYears === maxYears);
    $('#colophon-stats').innerHTML = [
      stat(D.emperors.length, '帝', false),
      stat(TOTAL, '年国祚', false),
      stat(D.milestones.length, '处纪年大事', false),
      stat(longest.name + ' ' + longest.reignYears + ' 年', '在位最久', true)
    ].join('');
  }
  function stat(num, label, accent) {
    return '<div class="stat-item"><span class="stat-num' + (accent ? ' accent' : '') + '">' +
      num + '</span><span class="stat-label">' + label + '</span></div>';
  }

  /* ---------- 渲染：分期带 ---------- */
  function renderEras() {
    const el = $('#era-strip');
    el.innerHTML = D.periods.map((p) => {
      const left = pct(p.from);
      const width = pct(p.to) - left;
      return '<div class="era-seg ' + p.tone + '" data-tone="' + p.tone + '" style="left:' + left + '%;width:' + width + '%" title="' + p.note + '">' +
        '<span class="era-name">' + p.name + '</span><span class="era-years">' + p.from + '—' + p.to + '</span></div>';
    }).join('');
  }

  /* ---------- 渲染：国祚带 / 事件针 / 年份轴 ---------- */
  function renderReignTrack() {
    const track = $('#reign-track');
    track.innerHTML = D.runs.map((r, i) => {
      const emp = D.emperors[r.idx];
      const left = pct(r.from);
      const rawWidth = pct(r.to) - pct(r.from);
      const span = r.to - r.from;
      const thin = rawWidth < 1.25;
      const width = thin ? Math.max(rawWidth, 0.55) : rawWidth;
      const label = r.brief || emp.era;
      const title = emp.temple + ' ' + emp.name + ' · ' + emp.eraSpan + '（' + r.from + '—' + r.to + '）';
      return '<div class="reign-seg tone-' + emp.tone + (thin ? ' is-thin' : '') + '"' +
        ' data-idx="' + r.idx + '" data-run="' + i + '"' +
        ' style="left:' + left + '%;width:' + width + '%" title="' + title + '">' +
        '<span class="reign-seg-label">' + label + '</span></div>';
    }).join('');

    $('#milestone-needles').innerHTML = D.milestones.map((m) => {
      const left = pct(m.year);
      return '<div class="needle" style="left:' + left + '%">' +
        '<span class="needle-tip">' + m.year + ' · ' + m.title + '：' + m.desc + '</span></div>';
    }).join('');

    const ticks = [START, 650, 700, 750, 800, 850, END];
    $('#year-axis').innerHTML = ticks.map((y, i) => {
      const cls = i === 0 ? ' first' : (i === ticks.length - 1 ? ' last' : '');
      return '<span class="year-tick' + cls + '" style="left:' + pct(y) + '%">' + y + '</span>';
    }).join('');

    $('#milestone-legend').innerHTML = D.milestones.map((m, i) =>
      '<span class="milestone-chip" data-milestone="' + i + '" data-idx="' + m.idx + '" title="' + m.desc + '">' +
      '<span class="m-year">' + m.year + '</span><span>' + m.title + '</span></span>'
    ).join('');

    track.addEventListener('click', (ev) => {
      const seg = ev.target.closest('.reign-seg');
      if (seg) selectEmperor(+seg.dataset.idx, { scrollTablet: true });
    });
    $('#milestone-legend').addEventListener('click', (ev) => {
      const chip = ev.target.closest('.milestone-chip');
      if (chip) {
        selectEmperor(+chip.dataset.idx, { scrollTablet: true });
        flashRibbon(D.milestones[+chip.dataset.milestone]);
      }
    });
  }

  /* ---------- 渲染：玉牒序 ---------- */
  function renderTablets() {
    const row = $('#tablet-row');
    row.innerHTML = D.emperors.map((e, i) =>
      '<div class="tablet tone-' + e.tone + '" data-idx="' + i + '" role="button" tabindex="0" aria-label="' + e.temple + ' ' + e.name + '">' +
      '<span class="tablet-seal">帝</span>' +
      '<span class="tablet-idx">第 ' + CN_NUM[i + 1] + ' 帝</span>' +
      '<span class="tablet-temple">' + e.temple + '</span>' +
      '<span class="tablet-name">' + e.name + '</span>' +
      '<span class="tablet-era">' + e.era + '</span>' +
      '<span class="tablet-years">' + e.from + '—' + e.to + ' · ' + e.reignYears + ' 年' + (e.reignYears !== e.to - e.from ? '·两度' : '') + '</span>' +
      '</div>'
    ).join('');

    row.addEventListener('click', (ev) => {
      const t = ev.target.closest('.tablet');
      if (t) selectEmperor(+t.dataset.idx);
    });
    row.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        const t = ev.target.closest('.tablet');
        if (t) { ev.preventDefault(); selectEmperor(+t.dataset.idx); }
      }
    });

    const scroller = $('#tablet-scroller');
    $('#scroll-left').addEventListener('click', () => scroller.scrollBy({ left: -360, behavior: 'smooth' }));
    $('#scroll-right').addEventListener('click', () => scroller.scrollBy({ left: 360, behavior: 'smooth' }));
    // 滚轮横向滚动
    scroller.addEventListener('wheel', (ev) => {
      if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
        ev.preventDefault();
        scroller.scrollLeft += ev.deltaY;
      }
    }, { passive: false });
  }

  /* ---------- 渲染：本纪详览 ---------- */
  function renderAnnals(idx) {
    const e = D.emperors[idx];
    const prev = idx > 0 ? D.emperors[idx - 1] : null;
    const next = idx < D.emperors.length - 1 ? D.emperors[idx + 1] : null;
    const spanYears = e.reignYears;

    // [字段, 是否强调数字, 是否通栏, 值]
    const cells = [
      ['庙号 / 姓名', false, true, e.temple + ' · ' + e.name + '（字' + e.courtesy + '）'],
      ['在位年数', true, false, spanYears + ' 年'],
      ['年号', false, false, e.era],
      ['在位起讫', false, false, e.eraSpan],
      ['世系', false, true, e.parentLabel],
      ['谥号', false, true, e.posthumous],
      ['陵寝', false, true, e.mausoleum],
      ['承继关系', false, true, e.relation]
    ].map((c) => '<div class="dossier-cell' + (c[2] ? ' wide' : '') + '">' +
      '<div class="dossier-key">' + c[0] + '</div><div class="dossier-val' + (c[1] ? ' num' : '') + '">' + c[3] + '</div></div>').join('');

    const events = e.events.map((ev) =>
      '<li><span class="event-year">' + ev.year + '</span><span>' + ev.text + '</span></li>'
    ).join('');

    $('#annals-inner').innerHTML =
      '<div class="annals-head">' +
        '<div><div class="annals-ordinal">大唐 · 第 ' + CN_NUM[idx + 1] + ' 帝</div>' +
        '<h2 class="annals-temple">' + e.temple + '</h2>' +
        '<div class="annals-name"><strong>' + e.name + '</strong>　' + e.eraSpan + '</div></div>' +
        '<div class="annals-stamp" aria-hidden="true"><span>' + e.temple.slice(-1) + '</span><span>帝</span><span>之</span><span>印</span></div>' +
      '</div>' +
      '<div class="annals-epithet">' + e.epithet + '</div>' +
      '<div class="dossier-grid">' + cells + '</div>' +
      '<div class="annals-block"><div class="block-title"><span class="b-glyph">傳</span>本纪小传</div><p class="annals-bio">' + e.bio + '</p></div>' +
      '<div class="annals-block"><div class="block-title"><span class="b-glyph">事</span>纪年要事</div><ul class="event-list">' + events + '</ul></div>' +
      '<div class="annals-block"><div class="block-title"><span class="b-glyph">論</span>史论</div><div class="verdict-box">' + e.verdict + '</div></div>' +
      '<div class="annals-pager">' +
        (prev ? '<button class="pager-btn prev" data-idx="' + (idx - 1) + '"><span class="pager-dir">‹ 上一帝</span><span class="pager-name">' + prev.temple + ' · ' + prev.name + '</span></button>' : '<button class="pager-btn prev" disabled><span class="pager-dir">‹ 上一帝</span><span class="pager-name">已至卷首</span></button>') +
        (next ? '<button class="pager-btn next" data-idx="' + (idx + 1) + '"><span class="pager-dir">下一帝 ›</span><span class="pager-name">' + next.temple + ' · ' + next.name + '</span></button>' : '<button class="pager-btn next" disabled><span class="pager-dir">下一帝 ›</span><span class="pager-name">已至卷尾</span></button>') +
      '</div>';

    $('#annals-inner').querySelectorAll('.pager-btn[data-idx]').forEach((btn) => {
      btn.addEventListener('click', () => selectEmperor(+btn.dataset.idx, { scrollTablet: true }));
    });
    $('#annals').scrollTop = 0;
  }

  /* ---------- 渲染：世系谱 SVG ---------- */
  function renderGenealogy() {
    const COL_W = 172, ROW_H = 108, PAD_X = 48, PAD_Y = 46;
    const NODE_W = 122, NODE_H = 66;
    const maxRows = Math.max.apply(null, GEN_COLS.map((c) => c.length));
    const width = PAD_X * 2 + (GEN_COLS.length - 1) * COL_W + NODE_W;
    const height = PAD_Y * 2 + (maxRows - 1) * ROW_H + NODE_H;
    const pos = {};

    GEN_COLS.forEach((col, g) => {
      const offset = ((maxRows - col.length) * ROW_H) / 2;
      col.forEach((idx, r) => {
        pos[idx] = { x: PAD_X + g * COL_W, y: PAD_Y + offset + r * ROW_H };
      });
    });

    let edges = '';
    function addEdge(from, to, kind) {
      const a = pos[from], b = pos[to];
      if (!a || !b) return;
      const x1 = a.x + NODE_W, y1 = a.y + NODE_H / 2;
      const x2 = b.x, y2 = b.y + NODE_H / 2;
      const mx = (x1 + x2) / 2;
      const cls = 'gen-edge' + (kind === 'wuzhou' ? ' is-wuzhou' : (kind === 'side' ? ' is-side' : ''));
      edges += '<path class="' + cls + '" data-from="' + from + '" data-to="' + to + '" d="M' + x1 + ',' + y1 +
        ' C' + mx + ',' + y1 + ' ' + mx + ',' + y2 + ' ' + x2 + ',' + y2 + '"/>';
    }
    D.emperors.forEach((e) => { if (e.parent !== null) addEdge(e.parent, e.idx, 'normal'); });
    EXTRA_EDGES.forEach((ed) => addEdge(ed.from, ed.to, ed.kind));

    let nodes = '';
    D.emperors.forEach((e) => {
      const p = pos[e.idx];
      if (!p) return;
      nodes += '<g class="gen-node tone-' + e.tone + '" data-idx="' + e.idx + '" transform="translate(' + p.x + ',' + p.y + ')">' +
        '<rect width="' + NODE_W + '" height="' + NODE_H + '" rx="2" fill="#fbf7ee" stroke="rgba(74,54,34,0.34)" stroke-width="1.2"/>' +
        '<rect width="4" height="' + NODE_H + '" fill="' + toneColor(e.tone) + '"/>' +
        '<text x="14" y="25" font-size="11" fill="#8b8073" font-family="Noto Serif SC, serif">第 ' + CN_NUM[e.idx + 1] + ' 帝</text>' +
        '<text x="14" y="46" font-size="15" font-weight="700" fill="#2a2520" font-family="Noto Serif SC, serif">' + e.temple + ' · ' + e.name + '</text>' +
        '<text x="14" y="60" font-size="10" fill="#8b8073" font-family="Noto Serif SC, serif">' + e.from + '—' + e.to + ' · ' + e.era + '</text>' +
        '</g>';
    });

    $('#genealogy-canvas').innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '">' +
      '<text x="' + PAD_X + '" y="24" font-size="12" fill="#8b8073" letter-spacing="3" font-family="Noto Serif SC, serif">李氏世系 · 由高祖至哀帝凡十四世</text>' +
      edges + nodes + '</svg>';

    $('#genealogy-canvas').addEventListener('click', (ev) => {
      const n = ev.target.closest('.gen-node');
      if (n) selectEmperor(+n.dataset.idx, { scrollTablet: false });
    });
  }
  function toneColor(tone) {
    return { early: '#8d6a48', high: '#c19233', mid: '#6c7872', late: '#8f594a', wuzhou: '#b5452f' }[tone] || '#8d6a48';
  }

  /* ---------- 选中联动 ---------- */
  function selectEmperor(idx, opts) {
    opts = opts || {};
    selected = idx;
    const e = D.emperors[idx];

    // 国祚带
    document.querySelectorAll('.reign-seg').forEach((seg) => {
      seg.classList.toggle('is-selected', +seg.dataset.idx === idx);
    });
    // 玉牒
    document.querySelectorAll('.tablet').forEach((t) => {
      t.classList.toggle('is-selected', +t.dataset.idx === idx);
    });
    if (opts.scrollTablet !== false) scrollTabletTo(idx);

    // 分期高亮
    const empRun = D.runs.find((r) => r.idx === idx);
    const midYear = empRun ? (empRun.from + empRun.to) / 2 : e.from;
    document.querySelectorAll('.era-seg').forEach((seg) => {
      const p = D.periods.find((x) => x.tone === seg.dataset.tone);
      seg.classList.toggle('is-lit', p && midYear >= p.from && midYear <= p.to);
    });
    // 大事 chip 高亮
    document.querySelectorAll('.milestone-chip').forEach((chip) => {
      chip.classList.toggle('is-lit', +chip.dataset.idx === idx);
    });
    // 世系节点与连线
    document.querySelectorAll('.gen-node').forEach((n) => {
      n.classList.toggle('is-selected', +n.dataset.idx === idx);
    });
    document.querySelectorAll('.gen-edge').forEach((edge) => {
      edge.classList.toggle('is-active', +edge.dataset.from === idx || +edge.dataset.to === idx);
    });

    renderAnnals(idx);
  }

  function scrollTabletTo(idx) {
    const scroller = $('#tablet-scroller');
    const el = scroller.querySelector('.tablet[data-idx="' + idx + '"]');
    if (!el) return;
    const target = el.offsetLeft - (scroller.clientWidth - el.offsetWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }

  /* ---------- 编年演进浮条 ---------- */
  function flashRibbon(m) {
    stopPlay();
    const rb = $('#play-ribbon');
    rb.classList.remove('is-hidden');
    $('#play-ribbon-year').textContent = m.year + ' 年';
    $('#play-ribbon-text').textContent = m.title + ' · ' + m.desc;
  }

  function playStep(idx) {
    selectEmperor(idx, { scrollTablet: true });
    const e = D.emperors[idx];
    const m = D.milestones.find((x) => x.idx === idx);
    const rb = $('#play-ribbon');
    rb.classList.remove('is-hidden');
    $('#play-ribbon-year').textContent = e.from + ' 年';
    $('#play-ribbon-text').textContent = m
      ? e.temple + ' ' + e.name + ' · ' + m.title + '：' + m.desc
      : e.temple + ' ' + e.name + '（' + e.era + '）· ' + e.epithet;
  }

  function startPlay() {
    if (playTimer) return;
    let idx = selected >= D.emperors.length - 1 ? 0 : selected + 1;
    $('#play-glyph').textContent = '❚❚';
    $('#play-label').textContent = '暂停演进';
    $('#btn-play').classList.add('is-active');
    playStep(idx);
    playTimer = setInterval(() => {
      idx += 1;
      if (idx >= D.emperors.length) { stopPlay(); return; }
      playStep(idx);
    }, 2200);
  }
  function stopPlay() {
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    $('#play-glyph').textContent = '▶';
    $('#play-label').textContent = '编年演进';
    $('#btn-play').classList.remove('is-active');
  }
  function togglePlay() { playTimer ? stopPlay() : startPlay(); }

  /* ---------- 视图切换 ---------- */
  function setView(view) {
    currentView = view;
    const seq = view === 'sequence';
    $('#sequence-view').classList.toggle('is-hidden', !seq);
    $('#genealogy-view').classList.toggle('is-hidden', seq);
    $('#view-sequence').classList.toggle('is-active', seq);
    $('#view-sequence').setAttribute('aria-selected', String(seq));
    $('#view-genealogy').classList.toggle('is-active', !seq);
    $('#view-genealogy').setAttribute('aria-selected', String(!seq));
  }

  /* ---------- 事件绑定 ---------- */
  function bindEvents() {
    $('#view-sequence').addEventListener('click', () => setView('sequence'));
    $('#view-genealogy').addEventListener('click', () => setView('genealogy'));
    $('#btn-play').addEventListener('click', togglePlay);
    $('#btn-play-stop').addEventListener('click', () => {
      stopPlay();
      $('#play-ribbon').classList.add('is-hidden');
    });
    $('#btn-prev').addEventListener('click', () => { stopPlay(); selectEmperor(Math.max(0, selected - 1), { scrollTablet: true }); });
    $('#btn-next').addEventListener('click', () => { stopPlay(); selectEmperor(Math.min(D.emperors.length - 1, selected + 1), { scrollTablet: true }); });

    document.addEventListener('keydown', (ev) => {
      if (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA') return;
      if (ev.key === 'ArrowLeft') { stopPlay(); selectEmperor(Math.max(0, selected - 1), { scrollTablet: true }); }
      else if (ev.key === 'ArrowRight') { stopPlay(); selectEmperor(Math.min(D.emperors.length - 1, selected + 1), { scrollTablet: true }); }
      else if (ev.key === ' ') { ev.preventDefault(); togglePlay(); }
      else if (ev.key === 'Escape') { stopPlay(); $('#play-ribbon').classList.add('is-hidden'); }
    });
  }

  /* ---------- 启动 ---------- */
  function init() {
    renderColophon();
    renderEras();
    renderReignTrack();
    renderTablets();
    renderGenealogy();
    bindEvents();
    selectEmperor(0, { scrollTablet: false });
    if (location.hash === '#genealogy') setView('genealogy');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
