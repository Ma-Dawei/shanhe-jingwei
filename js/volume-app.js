/* ============================================================
   山河经纬 · 历史时空图谱 · 历代玉牒序（通用卷页引擎）
   用法：volume.html?id=xia   （数据见 js/volumes.js 的 window.VOLUMES）
   交互：序图联动 / 本纪详览 / 世系谱（可选）/ 编年演进
   ============================================================ */
(function () {
  'use strict';

  const Q = new URLSearchParams(location.search);
  const VID = Q.get('id') || 'xia';
  const D = (window.VOLUMES || {})[VID];

  const $ = (sel) => document.querySelector(sel);
  if (!D) {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.innerHTML = '<div style="padding:60px;text-align:center;font-family:serif">未找到该卷：' + VID +
        '<br><br><a href="index.html">← 返回总览</a></div>';
    });
    return;
  }

  /* 规范化：补默认字段 */
  const RW = D.rulerWord || '帝';
  const SEAL = D.sealChar || '帝';
  const START = D.span[0];
  const END = D.span[1];
  const TOTAL = END - START;
  const EMPERORS = D.emperors;
  const RUNS = D.runs || EMPERORS.map((e, i) => ({ idx: i, from: e.from, to: e.to }));
  const PERIODS = D.periods || [];
  const MILESTONES = D.milestones || [];
  const HAS_GEN = D.genealogy !== false && EMPERORS.some((e) => e.parent !== null && e.parent !== undefined);

  const CN_NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十',
    '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
    '二十一', '二十二', '二十三', '二十四', '二十五', '二十六', '二十七', '二十八', '二十九', '三十', '三十一'];

  const pct = (year) => ((year - START) / TOTAL) * 100;
  const fmtY = (y) => (y < 0 ? '前' + Math.abs(y) : (y === 0 ? '元年' : String(y)));
  const safe = (s) => String(s == null ? '' : s);

  let selected = 0;
  let playTimer = null;

  /* ---------- 世系谱布局（通用：按父子关系自动分层） ---------- */
  let GEN_COLS = [];
  function buildGenCols() {
    if (!HAS_GEN) return;
    const gen = {};
    EMPERORS.forEach((e, i) => {
      if (e.parent === null || e.parent === undefined) { gen[i] = 0; return; }
      gen[i] = (gen[e.parent] != null ? gen[e.parent] : 0) + 1;
    });
    const maxG = Math.max.apply(null, Object.keys(gen).map((k) => gen[k]));
    GEN_COLS = [];
    for (let g = 0; g <= maxG; g++) GEN_COLS.push([]);
    Object.keys(gen).forEach((k) => GEN_COLS[gen[k]].push(+k));
  }

  /* ---------- 卷首文案 ---------- */
  function applyTexts() {
    const full = D.fullName || D.name;
    document.title = '山河经纬 · ' + D.volume + ' ' + full + ' · 玉牒序 — 历史时空图谱';
    const bt = $('#brand-title'); if (bt) bt.textContent = D.brandTitle || (D.volume + ' · ' + full + ' · 玉牒序');
    const bs = $('#brand-sub'); if (bs) bs.textContent = D.subtitle || '';
    const ct = $('#colophon-title'); if (ct) ct.textContent = D.verticalTitle || (full + '玉牒');
    const sa = $('#seal-a'); if (sa) sa.textContent = (D.seal && D.seal[0]) || D.name;
    const sb = $('#seal-b'); if (sb) sb.textContent = (D.seal && D.seal[1]) || '玉牒';
    const gt = $('#gen-title'); if (gt) gt.textContent = D.genTitle || (D.name + '世系譜');
    const fs = $('#foot-seal'); if (fs) fs.textContent = D.footSeal || D.name.slice(0, 1);
    const ft = $('#foot-text'); if (ft) ft.textContent = '山河经纬 · 历史时空图谱 · ' + D.volume + ' ' + full + ' · 玉牒序';
    const fo = $('#foot-source'); if (fo) fo.textContent = D.source || '纪年与史实参酌历代正史';
    const strap = $('#dynasty-intro'); if (strap) strap.textContent = D.intro || '';
  }

  /* ---------- 卷首统计 ---------- */
  function renderColophon() {
    const maxYears = Math.max.apply(null, EMPERORS.map((e) => e.reignYears));
    const longest = EMPERORS.find((e) => e.reignYears === maxYears);
    const mid = MILESTONES.length
      ? stat(MILESTONES.length, '处纪年大事', false)
      : stat(PERIODS.length ? PERIODS.length : 1, PERIODS.length ? '个历史分期' : '卷', false);
    $('#colophon-stats').innerHTML = [
      stat(EMPERORS.length, RW, false),
      stat(Math.abs(TOTAL), '年国祚', false),
      mid,
      stat(longest.name + ' ' + longest.reignYears + ' 年', '在位最久', true)
    ].join('');
  }
  function stat(num, label, accent) {
    return '<div class="stat-item"><span class="stat-num' + (accent ? ' accent' : '') + '">' +
      num + '</span><span class="stat-label">' + label + '</span></div>';
  }

  /* ---------- 分期带 ---------- */
  function renderEras() {
    const el = $('#era-strip');
    if (!el) return;
    if (!PERIODS.length) { el.style.display = 'none'; return; }
    el.innerHTML = PERIODS.map((p) => {
      const left = pct(p.from);
      const width = pct(p.to) - left;
      return '<div class="era-seg ' + p.tone + '" data-tone="' + p.tone + '" style="left:' + left + '%;width:' + width + '%" title="' + p.note + '">' +
        '<span class="era-name">' + p.name + '</span><span class="era-years">' + fmtY(p.from) + '—' + fmtY(p.to) + '</span></div>';
    }).join('');
  }

  /* ---------- 国祚带 / 事件针 / 年份轴 ---------- */
  function renderReignTrack() {
    const track = $('#reign-track');
    const maxLane = Math.max.apply(null, EMPERORS.map((e) => e.lane || 0));
    const laneCount = maxLane + 1;
    const trackH = laneCount > 1 ? laneCount * 32 : 64;
    const laneH = trackH / laneCount;
    track.classList.toggle('has-lanes', laneCount > 1);
    track.style.height = trackH + 'px';
    const laneLabels = D.laneNames || [];
    if (laneCount > 1 && laneLabels.length) {
      const note = document.querySelector('.reign-section .label-note');
      if (note) note.textContent = '并立诸国分道并列 · 自上而下：' + laneLabels.join(' / ') + ' · 宽窄依在位年数';
    }
    track.innerHTML = RUNS.map((r, i) => {
      const emp = EMPERORS[r.idx];
      const lane = emp.lane || 0;
      const left = pct(r.from);
      const rawWidth = pct(r.to) - pct(r.from);
      const thin = rawWidth < 1.25;
      const width = thin ? Math.max(rawWidth, 0.55) : rawWidth;
      const label = r.brief || (emp.era && emp.era !== '—' ? emp.era : emp.name);
      const title = emp.temple + ' ' + emp.name + ' · ' + emp.eraSpan + '（' + fmtY(r.from) + '—' + fmtY(r.to) + '）';
      const topCss = laneCount > 1 ? 'top:' + (lane * laneH) + 'px;height:' + (laneH - 1) + 'px;bottom:auto;' : '';
      return '<div class="reign-seg tone-' + emp.tone + (thin ? ' is-thin' : '') + '"' +
        ' data-idx="' + r.idx + '" data-run="' + i + '"' +
        ' style="left:' + left + '%;width:' + width + '%;' + topCss + '" title="' + title + '">' +
        '<span class="reign-seg-label">' + label + '</span></div>';
    }).join('');

    $('#milestone-needles').innerHTML = MILESTONES.map((m) =>
      '<div class="needle" style="left:' + pct(m.year) + '%">' +
      '<span class="needle-tip">' + fmtY(m.year) + ' · ' + m.title + '：' + m.desc + '</span></div>'
    ).join('');

    // 年份刻度：按时长自动选步长
    const steps = [10, 20, 25, 50, 100, 200, 250, 500];
    let step = 50;
    for (const s of steps) {
      const n = Math.abs(TOTAL) / s;
      if (n <= 8) { step = s; break; }
    }
    const ticks = [];
    const first = Math.ceil(START / step) * step;
    for (let y = first; y <= END; y += step) {
      if (y === START) continue;
      ticks.push(y);
    }
    const list = [START].concat(ticks);
    if (list[list.length - 1] !== END) list.push(END);
    $('#year-axis').innerHTML = list.map((y, i) => {
      const cls = i === 0 ? ' first' : (i === list.length - 1 ? ' last' : '');
      return '<span class="year-tick' + cls + '" style="left:' + pct(y) + '%">' + fmtY(y) + '</span>';
    }).join('');

    const legend = $('#milestone-legend');
    legend.innerHTML = MILESTONES.map((m, i) =>
      '<span class="milestone-chip" data-milestone="' + i + '" data-idx="' + m.idx + '" title="' + m.desc + '">' +
      '<span class="m-year">' + fmtY(m.year) + '</span><span>' + m.title + '</span></span>'
    ).join('');
    if (!MILESTONES.length) legend.style.display = 'none';

    track.addEventListener('click', (ev) => {
      const seg = ev.target.closest('.reign-seg');
      if (seg) selectEmperor(+seg.dataset.idx, { scrollTablet: true });
    });
    legend.addEventListener('click', (ev) => {
      const chip = ev.target.closest('.milestone-chip');
      if (chip) {
        selectEmperor(+chip.dataset.idx, { scrollTablet: true });
        flashRibbon(MILESTONES[+chip.dataset.milestone]);
      }
    });
  }

  /* ---------- 玉牒序 ---------- */
  function renderTablets() {
    const row = $('#tablet-row');
    row.innerHTML = EMPERORS.map((e, i) =>
      '<div class="tablet tone-' + e.tone + '" data-idx="' + i + '" role="button" tabindex="0" aria-label="' + e.temple + ' ' + e.name + '">' +
      '<span class="tablet-seal">' + SEAL + '</span>' +
      '<span class="tablet-idx">第 ' + CN_NUM[i + 1] + ' ' + RW + '</span>' +
      '<span class="tablet-temple">' + e.temple + '</span>' +
      '<span class="tablet-name">' + e.name + '</span>' +
      '<span class="tablet-era">' + (e.era && e.era !== '—' ? e.era : '') + '</span>' +
      '<span class="tablet-years">' + fmtY(e.from) + '—' + fmtY(e.to) + '·' + e.reignYears + '年</span>' +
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
    scroller.addEventListener('wheel', (ev) => {
      if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
        ev.preventDefault();
        scroller.scrollLeft += ev.deltaY;
      }
    }, { passive: false });
  }

  /* ---------- 本纪详览 ---------- */
  function renderAnnals(idx) {
    const e = EMPERORS[idx];
    const prev = idx > 0 ? EMPERORS[idx - 1] : null;
    const next = idx < EMPERORS.length - 1 ? EMPERORS[idx + 1] : null;

    const titleLabel = D.titleLabel || '庙号 / 姓名';
    const nameLine = e.temple + ' · ' + e.name + (e.courtesy && e.courtesy !== '—' ? '（字' + e.courtesy + '）' : '');
    const raw = [
      [titleLabel, false, true, nameLine],
      ['在位年数', true, false, e.reignYears + ' 年'],
      [D.eraLabel || '年号', false, false, e.era],
      ['在位起讫', false, false, e.eraSpan],
      ['世系', false, true, e.parentLabel || '—'],
      ['承继', false, true, e.relation || '—'],
      ['谥号', false, true, e.posthumous],
      ['陵寝', false, true, e.mausoleum]
    ];
    const cells = raw.filter((c) => c[3] && c[3] !== '—').map((c) =>
      '<div class="dossier-cell' + (c[2] ? ' wide' : '') + '">' +
      '<div class="dossier-key">' + c[0] + '</div><div class="dossier-val' + (c[1] ? ' num' : '') + '">' + c[3] + '</div></div>').join('');

    const events = (e.events || []).map((ev) =>
      '<li><span class="event-year">' + ev.year + '</span><span>' + ev.text + '</span></li>'
    ).join('');

    const full = D.shortName || D.fullName || D.name;
    $('#annals-inner').innerHTML =
      '<div class="annals-head">' +
        '<div><div class="annals-ordinal">' + full + ' · 第 ' + CN_NUM[idx + 1] + ' ' + RW + '</div>' +
        '<h2 class="annals-temple">' + e.temple + '</h2>' +
        '<div class="annals-name"><strong>' + e.name + '</strong>　' + e.eraSpan + '</div></div>' +
        '<div class="annals-stamp" aria-hidden="true"><span>' + (D.stamp || D.name.slice(0, 1)) + '</span><span>' + RW + '</span><span>之</span><span>印</span></div>' +
      '</div>' +
      '<div class="annals-epithet">' + (e.epithet || '') + '</div>' +
      '<div class="dossier-grid">' + cells + '</div>' +
      '<div class="annals-block"><div class="block-title"><span class="b-glyph">傳</span>本纪小传</div><p class="annals-bio">' + e.bio + '</p></div>' +
      '<div class="annals-block"><div class="block-title"><span class="b-glyph">事</span>纪年要事</div><ul class="event-list">' + events + '</ul></div>' +
      '<div class="annals-block"><div class="block-title"><span class="b-glyph">論</span>史论</div><div class="verdict-box">' + (e.verdict || '') + '</div></div>' +
      '<div class="annals-pager">' +
        (prev ? '<button class="pager-btn prev" data-idx="' + (idx - 1) + '"><span class="pager-dir">‹ 上一' + RW + '</span><span class="pager-name">' + prev.temple + ' · ' + prev.name + '</span></button>'
              : '<button class="pager-btn prev" disabled><span class="pager-dir">‹ 上一' + RW + '</span><span class="pager-name">已至卷首</span></button>') +
        (next ? '<button class="pager-btn next" data-idx="' + (idx + 1) + '"><span class="pager-dir">下一' + RW + ' ›</span><span class="pager-name">' + next.temple + ' · ' + next.name + '</span></button>'
              : '<button class="pager-btn next" disabled><span class="pager-dir">下一' + RW + ' ›</span><span class="pager-name">已至卷尾</span></button>') +
      '</div>';

    $('#annals-inner').querySelectorAll('.pager-btn[data-idx]').forEach((btn) => {
      btn.addEventListener('click', () => selectEmperor(+btn.dataset.idx, { scrollTablet: true }));
    });
    $('#annals').scrollTop = 0;
  }

  /* ---------- 世系谱（可选） ---------- */
  function renderGenealogy() {
    if (!HAS_GEN) return;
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
    EMPERORS.forEach((e, i) => { if (e.parent !== null && e.parent !== undefined) addEdge(e.parent, i, 'normal'); });
    (D.extraEdges || []).forEach((ed) => addEdge(ed.from, ed.to, ed.kind));

    let nodes = '';
    EMPERORS.forEach((e, i) => {
      const p = pos[i];
      if (!p) return;
      nodes += '<g class="gen-node tone-' + e.tone + '" data-idx="' + i + '" transform="translate(' + p.x + ',' + p.y + ')">' +
        '<rect width="' + NODE_W + '" height="' + NODE_H + '" rx="2" fill="#fbf7ee" stroke="rgba(74,54,34,0.34)" stroke-width="1.2"/>' +
        '<rect width="4" height="' + NODE_H + '" fill="' + toneColor(e.tone) + '"/>' +
        '<text x="14" y="25" font-size="11" fill="#8b8073" font-family="Noto Serif SC, serif">第 ' + CN_NUM[i + 1] + ' ' + RW + '</text>' +
        '<text x="14" y="46" font-size="14" font-weight="700" fill="#2a2520" font-family="Noto Serif SC, serif">' + e.temple + ' · ' + e.name + '</text>' +
        '<text x="14" y="60" font-size="10" fill="#8b8073" font-family="Noto Serif SC, serif">' + fmtY(e.from) + '—' + fmtY(e.to) + '</text>' +
        '</g>';
    });

    $('#genealogy-canvas').innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '">' +
      '<text x="' + PAD_X + '" y="24" font-size="12" fill="#8b8073" letter-spacing="3" font-family="Noto Serif SC, serif">' +
      (D.genTitle || (D.name + '世系')) + ' · 凡 ' + CN_NUM[GEN_COLS.length] + ' 世</text>' +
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
    const e = EMPERORS[idx];

    document.querySelectorAll('.reign-seg').forEach((seg) => {
      seg.classList.toggle('is-selected', +seg.dataset.idx === idx);
    });
    document.querySelectorAll('.tablet').forEach((t) => {
      t.classList.toggle('is-selected', +t.dataset.idx === idx);
    });
    if (opts.scrollTablet !== false) scrollTabletTo(idx);

    const empRun = RUNS.find((r) => r.idx === idx);
    const midYear = empRun ? (empRun.from + empRun.to) / 2 : e.from;
    document.querySelectorAll('.era-seg').forEach((seg) => {
      const p = PERIODS.find((x) => x.tone === seg.dataset.tone);
      seg.classList.toggle('is-lit', p && midYear >= p.from && midYear <= p.to);
    });
    document.querySelectorAll('.milestone-chip').forEach((chip) => {
      chip.classList.toggle('is-lit', +chip.dataset.idx === idx);
    });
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

  /* ---------- 编年演进 ---------- */
  function flashRibbon(m) {
    stopPlay();
    const rb = $('#play-ribbon');
    rb.classList.remove('is-hidden');
    $('#play-ribbon-year').textContent = fmtY(m.year) + ' 年';
    $('#play-ribbon-text').textContent = m.title + ' · ' + m.desc;
  }

  function playStep(idx) {
    selectEmperor(idx, { scrollTablet: true });
    const e = EMPERORS[idx];
    const m = MILESTONES.find((x) => x.idx === idx);
    const rb = $('#play-ribbon');
    rb.classList.remove('is-hidden');
    $('#play-ribbon-year').textContent = fmtY(e.from) + ' 年';
    $('#play-ribbon-text').textContent = m
      ? e.temple + ' ' + e.name + ' · ' + m.title + '：' + m.desc
      : e.temple + ' ' + e.name + (e.era && e.era !== '—' ? '（' + e.era + '）' : '') + ' · ' + (e.epithet || '');
  }

  function startPlay() {
    if (playTimer) return;
    let idx = selected >= EMPERORS.length - 1 ? 0 : selected + 1;
    $('#play-glyph').textContent = '❚❚';
    $('#play-label').textContent = '暂停演进';
    $('#btn-play').classList.add('is-active');
    playStep(idx);
    playTimer = setInterval(() => {
      idx += 1;
      if (idx >= EMPERORS.length) { stopPlay(); return; }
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
    const seq = view === 'sequence' || !HAS_GEN;
    $('#sequence-view').classList.toggle('is-hidden', !seq);
    $('#genealogy-view').classList.toggle('is-hidden', seq);
    $('#view-sequence').classList.toggle('is-active', seq);
    $('#view-sequence').setAttribute('aria-selected', String(seq));
    const vg = $('#view-genealogy');
    if (vg) {
      vg.classList.toggle('is-active', !seq);
      vg.setAttribute('aria-selected', String(!seq));
    }
  }

  /* ---------- 事件绑定 ---------- */
  function bindEvents() {
    $('#view-sequence').addEventListener('click', () => setView('sequence'));
    const vg = $('#view-genealogy');
    if (vg) {
      if (HAS_GEN) vg.addEventListener('click', () => setView('genealogy'));
      else vg.style.display = 'none';
    }
    $('#btn-play').addEventListener('click', togglePlay);
    $('#btn-play-stop').addEventListener('click', () => {
      stopPlay();
      $('#play-ribbon').classList.add('is-hidden');
    });
    $('#btn-prev').addEventListener('click', () => { stopPlay(); selectEmperor(Math.max(0, selected - 1), { scrollTablet: true }); });
    $('#btn-next').addEventListener('click', () => { stopPlay(); selectEmperor(Math.min(EMPERORS.length - 1, selected + 1), { scrollTablet: true }); });

    document.addEventListener('keydown', (ev) => {
      if (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA') return;
      if (ev.key === 'ArrowLeft') { stopPlay(); selectEmperor(Math.max(0, selected - 1), { scrollTablet: true }); }
      else if (ev.key === 'ArrowRight') { stopPlay(); selectEmperor(Math.min(EMPERORS.length - 1, selected + 1), { scrollTablet: true }); }
      else if (ev.key === ' ') { ev.preventDefault(); togglePlay(); }
      else if (ev.key === 'Escape') { stopPlay(); $('#play-ribbon').classList.add('is-hidden'); }
    });
  }

  /* ---------- 启动 ---------- */
  function init() {
    applyTexts();
    buildGenCols();
    renderColophon();
    renderEras();
    renderReignTrack();
    renderTablets();
    renderGenealogy();
    bindEvents();
    selectEmperor(0, { scrollTablet: false });
    if (location.hash === '#genealogy' && HAS_GEN) setView('genealogy');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
