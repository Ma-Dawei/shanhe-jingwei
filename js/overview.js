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

  let current = 'tang';

  /* ---------- 卷首 ---------- */
  function renderIntro() {
    $('#ov-intro').textContent = META.intro;
    const ready = LIST.filter((d) => d.status === 'ready').length;
    $('#ov-stats').innerHTML = [
      { n: LIST.length, u: '朝', label: '王朝与并立政权' },
      { n: '四千', u: '余年', label: '自夏至清' },
      { n: ready, u: '卷', label: '已开卷 · 大唐玉牒序' }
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
      const title = d.name + '　' + d.span + '　' + d.years;
      return (
        '<button class="band-par tone-' + d.period + '" data-id="' + d.id + '"' +
        ' style="left:' + left.toFixed(3) + '%;width:' + w.toFixed(3) + '%"' +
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
        '<p class="ov-enter-note">二十一帝 · 国祚带 · 玉牒序 · 世系谱</p>'
      : '<div class="ov-soon">此卷待续<em>人物玉牒与疆域舆图，将依次开卷</em></div>';

    $('#ov-detail').innerHTML = (
      '<div class="detail-inner">' +
      '<div class="detail-kicker">' + kicker + '</div>' +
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

  /* ---------- 选中联动 ---------- */
  function select(id, opts) {
    if (!byId[id]) return;
    current = id;
    document.querySelectorAll('.band-seg, .band-par, .ov-card').forEach((el) => {
      el.classList.toggle('is-selected', el.getAttribute('data-id') === id);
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

  function bind() {
    const onClick = (e) => {
      const el = e.target.closest('[data-id]');
      if (!el) return;
      const id = el.getAttribute('data-id');
      // 卡片点选后在窄屏上让要略滑入视野
      select(id, { scrollCard: true });
      if (window.innerWidth <= 980) {
        const det = $('#ov-detail');
        if (det && det.scrollIntoView) det.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    };
    $('#ov-track').addEventListener('click', onClick);
    $('#ov-parallel-track').addEventListener('click', onClick);
    $('#ov-cards').addEventListener('click', onClick);

    document.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const seq = LIST.slice().sort((a, b) => a.from - b.from);
      let i = seq.findIndex((d) => d.id === current);
      if (i < 0) return;
      i = Math.max(0, Math.min(seq.length - 1, i + (e.key === 'ArrowRight' ? 1 : -1)));
      e.preventDefault();
      select(seq[i].id, { scrollCard: true });
    });
  }

  renderIntro();
  renderBand();
  renderCards();
  bind();
  const fromHash = (location.hash || '').replace('#', '');
  select(byId[fromHash] ? fromHash : 'tang');
})();
