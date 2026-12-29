(() => {
  'use strict';

  const SVG_PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">' +
    '<rect width="120" height="120" rx="8" fill="#eef2f6"/>' +
    '<rect x="30" y="32" width="60" height="44" rx="5" stroke="#94a3b8" stroke-width="2.5"/>' +
    '<circle cx="47" cy="47" r="5" fill="#94a3b8"/>' +
    '<path d="M34 70l18-16 14 12 10-8 10 12" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<text x="60" y="96" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#64748b">NO IMAGE</text>' +
    '</svg>'
  );
  window.__SS_PLACEHOLDER__ = SVG_PLACEHOLDER;

  const LS_DECISIONS_KEY = 'hw-amazon-smarthome-decisions-v1';
  const LS_THEME_KEY = 'hw-amazon-smarthome-theme';

  const state = {
    tab: 'opportunities',
    manifest: null,
    oppItems: [],
    oppMap: new Map(),
    top5: [],
    oppDetails: null,
    baseDecisions: {},
    decisionsOverlay: {},
    // Tab 1
    oppTrack: 'all',
    oppView: 'cards',
    oppSearch: '',
    oppRoute: '',
    oppPrice: '',
    oppSignal: '',
    oppSort: 'sales-desc',
    oppPage: 1,
    oppPageSize: 12,
    // Tab 2: mmWave
    mmwave: null,
    mmRange: 36,
    mmRevStar: 'all',
    mmRevModel: '',
    mmRevSearch: '',
    mmRevPage: 1,
    // Tab 3: Catalog
    catalogMeta: null,
    loadedChunks: new Map(),
    allCatalogItems: [],
    catalogLoadingAll: false,
    catSlice: 'all',
    catSearch: '',
    catMarket: '',
    catRoute: '',
    catBrand: '',
    catSort: 'sales-desc',
    catPage: 1,
    catPageSize: 24,
    catShowThumbs: false,
    // Tab 4: VOC & Cross
    vocData: null,
    crossKwData: null,
    sameMeta: null,
    sameItems: [],
    vocSubTab: 'voc',
    vocTopic: '',
    vocStar: 'all',
    vocSearch: '',
    vocPage: 1,
  };

  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function fmtNum(n, digits = 0) {
    if (n === null || n === undefined || !Number.isFinite(Number(n))) return '—';
    return Number(n).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }

  function fmtMoney(n, cur = 'USD') {
    if (n === null || n === undefined || !Number.isFinite(Number(n))) return '—';
    const sym = cur === 'EUR' ? '€' : cur === 'GBP' ? '£' : cur === 'JPY' ? '¥' : '$';
    return sym + Number(n).toFixed(cur === 'JPY' ? 0 : 2);
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2600);
  }

  async function fetchJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} (${url})`);
    return res.json();
  }

  function renderThumb(url, alt, sizeClass = '') {
    const src = url ? esc(url) : SVG_PLACEHOLDER;
    return `<div class="thumb-box ${sizeClass}">` +
      `<img src="${src}" alt="${esc(alt || '产品图')}" loading="lazy" decoding="async" referrerpolicy="no-referrer" ` +
      `onerror="this.onerror=null;this.src=window.__SS_PLACEHOLDER__">` +
      `</div>`;
  }

  function getDecision(asin) {
    return {
      priority: 'B 深度对标',
      verifyStatus: '待拆解对标',
      hwNotes: '',
      partnerNotes: '',
      ...(state.baseDecisions[asin] || {}),
      ...(state.decisionsOverlay[asin] || {}),
    };
  }

  function saveDecisionOverlay(asin, patch) {
    const current = getDecision(asin);
    state.decisionsOverlay[asin] = {
      ...current,
      ...patch,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    try { localStorage.setItem(LS_DECISIONS_KEY, JSON.stringify(state.decisionsOverlay)); } catch { /* ignore */ }
  }

  function loadDecisionsOverlay() {
    try {
      const raw = localStorage.getItem(LS_DECISIONS_KEY);
      if (raw) state.decisionsOverlay = JSON.parse(raw);
    } catch { state.decisionsOverlay = {}; }
  }

  function signalTag(sig) {
    if (!sig) return '';
    if (sig === '波动较小') return `<span class="tag tag-a">${esc(sig)}</span>`;
    if (sig === '波动较大' || sig === '父体变化') return `<span class="tag tag-c">${esc(sig)}</span>`;
    return `<span class="tag tag-muted">${esc(sig)}</span>`;
  }

  function priorityTag(p) {
    if (!p) return '';
    if (p.startsWith('A')) return `<span class="tag tag-a">${esc(p)}</span>`;
    if (p.startsWith('B')) return `<span class="tag tag-b">${esc(p)}</span>`;
    return `<span class="tag tag-c">${esc(p)}</span>`;
  }

  function initTheme() {
    try {
      const saved = localStorage.getItem(LS_THEME_KEY);
      if (saved === 'light' || saved === 'dark') document.documentElement.setAttribute('data-theme', saved);
    } catch { /* ignore */ }
    $('themeToggleBtn').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = cur === 'dark' || (!cur && prefersDark);
      const next = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(LS_THEME_KEY, next); } catch { /* ignore */ }
      showToast(next === 'dark' ? '已切换深色模式' : '已切换浅色模式');
    });
  }

  function initExportDecisions() {
    $('exportDecisionsBtn').addEventListener('click', () => {
      const merged = {};
      const keys = new Set([...Object.keys(state.baseDecisions), ...Object.keys(state.decisionsOverlay)]);
      for (const k of keys) merged[k] = getDecision(k);
      const blob = new Blob([JSON.stringify(merged, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'decisions.json';
      a.click();
      URL.revokeObjectURL(a.href);
      showToast('已导出智能家居 decisions.json');
    });
  }

  function renderHeaderKpis() {
    const c = state.manifest.counts;
    const stableCnt = state.oppItems.filter((x) => x.signal === '波动较小').length;
    $('heroVersion').textContent = `v${state.manifest.version || '1.0.0'}`;
    $('kpiOppTotal').textContent = `${c.opportunities}`;
    $('kpiOppSub').textContent = `Top 5 定义标杆 · 波动较小 ${stableCnt} 款`;
    $('kpiCatalogTotal').textContent = fmtNum(c.catalogRecords);
    $('kpiCatalogSub').textContent = `${fmtNum(c.catalogUniqueAsins)} ASIN · ${c.catalogChunks} 分片 (5站)`;
    $('kpiMmwave').textContent = `${c.mmwaveProducts} / ${c.mmwaveReviews}`;
    $('kpiMmwaveSub').textContent = '20 主机 · 36 月趋势 · 100 评论';
    $('kpiVoc').textContent = `${c.vocSamples} / ${c.crossMarketRows}`;
    $('kpiVocSub').textContent = `VOC 46(非故障率) · 跨站 48 · 同款 ${c.sameAsinUnique}`;
    $('pillOpp').textContent = c.opportunities;
    $('pillMmwave').textContent = `${c.mmwaveProducts}+${c.mmwaveReviews}`;
    $('pillCatalog').textContent = fmtNum(c.catalogRecords);
    $('pillVoc').textContent = `${c.vocSamples}+${c.crossMarketRows}`;
  }

  function renderPagination(container, page, totalPages, onPageChange) {
    if (totalPages <= 1) {
      container.innerHTML = `<span class="page-info">第 ${page} / ${Math.max(1, totalPages)} 页</span>`;
      return;
    }
    container.innerHTML = '';
    const mkBtn = (label, target, disabled) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn'; b.textContent = label; b.disabled = disabled;
      b.addEventListener('click', () => onPageChange(target));
      return b;
    };
    container.appendChild(mkBtn('首页', 1, page <= 1));
    container.appendChild(mkBtn('上一页', page - 1, page <= 1));
    const info = document.createElement('span');
    info.className = 'page-info';
    info.textContent = `${page} / ${totalPages}`;
    container.appendChild(info);
    container.appendChild(mkBtn('下一页', page + 1, page >= totalPages));
    container.appendChild(mkBtn('末页', totalPages, page >= totalPages));
  }

  // -------------------------------------------------------------------------
  // TAB 1: TOP 5 + 45 SMART HOME BENCHMARKS
  // -------------------------------------------------------------------------
  function renderTop5Spotlight() {
    $('top5Grid').innerHTML = state.top5.map((t) => `
      <article class="top5-card" data-opp-asin="${esc(t.asin)}" tabindex="0">
        <div class="p-card-head">
          ${renderThumb(t.imageUrl, t.headline)}
          <div class="p-card-meta">
            <div class="p-card-badges">
              <span class="top5-rank">TOP ${t.rank}</span>
              <span class="tag tag-b">${esc(t.track)}</span>
              <span class="tag tag-muted">${esc(t.asin)}</span>
            </div>
            <div class="p-dir">${esc(t.headline)}</div>
            <div class="p-title" title="${esc(t.title)}">${esc(t.title)}</div>
          </div>
        </div>
        <div class="metrics-4">
          <div class="m-cell"><span>售价</span><b>${fmtMoney(t.price)}</b></div>
          <div class="m-cell"><span>估算月销</span><b>${fmtNum(t.monthlySales)}</b></div>
          <div class="m-cell"><span>评分 / 评论</span><b>${t.rating ?? '—'} / ${fmtNum(t.reviewCount)}</b></div>
          <div class="m-cell"><span>压力上限</span><b style="color:var(--teal)">${fmtMoney(t.stressUSD)}</b></div>
        </div>
        <div class="evidence-box"><b>产品定义线索（麦乐克对标）：</b>${esc(t.definitionClue)}<br><b>证据行：</b>${esc(t.evidence)}</div>
        <div class="p-notes"><div><b>成本上限与风险：</b>${esc(t.ceiling)} ｜ ${esc(t.risks)}</div></div>
        <div class="elim-box"><b>淘汰 / 否决条件：</b>${esc(t.eliminateIf)}</div>
      </article>
    `).join('');

    $('top5Grid').querySelectorAll('[data-opp-asin]').forEach((el) => {
      el.addEventListener('click', () => {
        const it = state.oppMap.get(el.dataset.oppAsin);
        if (it) openDetailDrawer(it, 'smart45');
      });
    });
  }

  function renderTrackChips() {
    const tracks = ['存在感知/雷达', '安防/门窗/PIR', '漏水与水阀安防', '环境/气体/温湿度传感', '中枢/开关/生态配件'];
    const root = $('oppTrackChips');
    const items = [
      ['all', `全部 (${state.oppItems.length})`],
      ...tracks.map((tr) => [tr, `${tr} (${state.oppItems.filter((x) => x.track === tr).length})`]),
    ];
    root.innerHTML = items.map(([k, label]) =>
      `<button type="button" class="chip" data-tr="${esc(k)}" aria-pressed="${state.oppTrack === k}">${esc(label)}</button>`
    ).join('');
    root.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => { state.oppTrack = b.dataset.tr; state.oppPage = 1; renderTrackChips(); renderOpportunities(); });
    });
  }

  function getFilteredOpportunities() {
    const q = state.oppSearch.trim().toLowerCase();
    const [pMin, pMax] = state.oppPrice ? state.oppPrice.split('-').map(Number) : [null, null];
    const list = state.oppItems.filter((it) => {
      if (state.oppTrack !== 'all' && it.track !== state.oppTrack) return false;
      if (state.oppRoute && it.route !== state.oppRoute) return false;
      if (state.oppSignal && it.signal !== state.oppSignal) return false;
      if (pMin !== null && (it.price === null || it.price < pMin || it.price > pMax)) return false;
      if (q) {
        const dec = getDecision(it.asin);
        const hay = `${it.asin} ${it.brand} ${it.query} ${it.title} ${it.track} ${dec.hwNotes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    list.sort((a, b) => {
      switch (state.oppSort) {
        case 'stress-desc': return (b.stressUSD ?? -1) - (a.stressUSD ?? -1);
        case 'rating-asc': return (a.rating ?? 9) - (b.rating ?? 9);
        case 'price-asc': return (a.price ?? 9999) - (b.price ?? 9999);
        default: return (b.monthlySales ?? -1) - (a.monthlySales ?? -1);
      }
    });
    return list;
  }

  function renderOpportunities() {
    const filtered = getFilteredOpportunities();
    const pageSize = Math.min(24, Math.max(1, Number(state.oppPageSize) || 12));
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (state.oppPage > totalPages) state.oppPage = totalPages;
    const start = (state.oppPage - 1) * pageSize;
    const pageItems = filtered.slice(start, start + pageSize);

    $('oppStatusText').textContent = `智能家居对标命中 ${filtered.length} / ${state.oppItems.length} 款 · 第 ${filtered.length ? start + 1 : 0}–${start + pageItems.length} 条`;
    renderPagination($('oppPagination'), state.oppPage, totalPages, (p) => { state.oppPage = p; renderOpportunities(); });

    const container = $('oppContent');
    if (!pageItems.length) {
      container.innerHTML = '<div class="empty-state">无匹配对标商品。</div>';
      return;
    }

    if (state.oppView === 'table') {
      container.innerHTML = `<div class="table-wrap"><table class="dt">
        <thead><tr><th>图</th><th>赛道 / 信号 / 研判</th><th>ASIN / 品牌 / 检索词</th><th class="num">售价</th><th class="num">估算月销</th><th class="num">6月中位</th><th class="num">基准 / 压力上限</th><th class="num">评分 / 评论</th></tr></thead>
        <tbody>${pageItems.map((it) => {
          const dec = getDecision(it.asin);
          return `<tr data-opp-asin="${esc(it.asin)}">
            <td>${renderThumb(it.imageUrl, it.query, 'sm')}</td>
            <td><span class="tag tag-b">${esc(it.track)}</span> ${signalTag(it.signal)}<div style="margin-top:4px">${priorityTag(dec.priority)} ${it.vocHits ? `<span class="tag tag-err">VOC ${it.vocHits}</span>` : ''}</div></td>
            <td class="cell-title"><div class="t-main">${esc(it.title)}</div><div class="t-sub">${esc(it.asin)} · ${esc(it.brand)} · ${esc(it.query)}</div></td>
            <td class="num">${fmtMoney(it.price)}</td>
            <td class="num">${fmtNum(it.monthlySales)}</td>
            <td class="num">${fmtNum(it.median6)}</td>
            <td class="num">${fmtMoney(it.baseUSD)} / <b style="color:var(--teal)">${fmtMoney(it.stressUSD)}</b></td>
            <td class="num">${it.rating ?? '—'} ★ / ${fmtNum(it.reviewCount)}</td>
          </tr>`;
        }).join('')}</tbody>
      </table></div>`;
    } else {
      container.innerHTML = `<div class="cards-grid">${pageItems.map((it) => {
        const dec = getDecision(it.asin);
        return `<article class="p-card" data-opp-asin="${esc(it.asin)}" tabindex="0">
          <div class="p-card-head">${renderThumb(it.imageUrl, it.query)}
            <div class="p-card-meta">
              <div class="p-card-badges">
                <span class="tag tag-b">${esc(it.track)}</span>
                ${signalTag(it.signal)}
                ${it.vocHits ? `<span class="tag tag-err">VOC命中 ${it.vocHits}</span>` : ''}
              </div>
              <div class="p-dir">${esc(it.brand)} · ${esc(it.query)}</div>
              <div class="p-asin-row"><span>${esc(it.asin)}</span><span>${esc(it.route)}</span><span>${esc(dec.verifyStatus)}</span></div>
              <div class="p-title">${esc(it.title)}</div>
            </div>
          </div>
          <div class="metrics-4">
            <div class="m-cell"><span>售价 / 压力上限</span><b>${fmtMoney(it.price)} / ${fmtMoney(it.stressUSD)}</b></div>
            <div class="m-cell"><span>月销 / 6月中位</span><b>${fmtNum(it.monthlySales)} / ${fmtNum(it.median6)}</b></div>
            <div class="m-cell"><span>6月区间</span><b>${fmtNum(it.floor6)}–${fmtNum(it.peak6)}</b></div>
            <div class="m-cell"><span>评分 / 评分数</span><b>${it.rating ?? '—'}★ / ${fmtNum(it.reviewCount)}</b></div>
          </div>
          <div class="p-card-foot">
            <span>基准上限 ${fmtMoney(it.baseUSD)} · ${priorityTag(dec.priority)}</span>
            <span style="color:var(--accent);font-weight:600">拆解曲线与15场景 →</span>
          </div>
        </article>`;
      }).join('')}</div>`;
    }

    container.querySelectorAll('[data-opp-asin]').forEach((el) => {
      el.addEventListener('click', () => {
        const it = state.oppMap.get(el.dataset.oppAsin);
        if (it) openDetailDrawer(it, 'smart45');
      });
    });
  }

  // -------------------------------------------------------------------------
  // TAB 2: MMWAVE COMPLETE SPECIAL (36M + FP300 + 20 HOSTS + 100 REVIEWS)
  // -------------------------------------------------------------------------
  async function ensureMmwaveInit() {
    if (!state.mmwave) {
      $('mmwaveContent').innerHTML = '<div class="empty-state">正在加载毫米波存在传感器专题（mmwave.json）…</div>';
      state.mmwave = await fetchJson('data/mmwave.json');
    }
    renderMmwave();
  }

  function renderMmwaveTrendSvg(trend36, range) {
    const slice = trend36.slice(-range);
    const w = 620, h = 210, pL = 48, pR = 18, pT = 18, pB = 32;
    const maxV = Math.max(1000, ...slice.map((d) => d.searchVolume || 0));
    const iw = w - pL - pR, ih = h - pT - pB;
    const pts = slice.map((d, i) => ({
      x: pL + (i / Math.max(1, slice.length - 1)) * iw,
      y: pT + ih - ((d.searchVolume || 0) / maxV) * ih,
      d,
    }));
    const lineD = 'M' + pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L');
    const step = Math.max(1, Math.floor(slice.length / 6));
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="mmwave presence sensor 搜购趋势">
      <line x1="${pL}" y1="${pT + ih}" x2="${w - pR}" y2="${pT + ih}" stroke="var(--line)"/>
      <line x1="${pL}" y1="${pT}" x2="${w - pR}" y2="${pT}" stroke="var(--line)" stroke-dasharray="4 4"/>
      <text x="${pL - 6}" y="${pT + 4}" text-anchor="end" font-size="10.5" fill="var(--muted)">${fmtNum(maxV)}</text>
      <text x="${pL - 6}" y="${pT + ih + 4}" text-anchor="end" font-size="10.5" fill="var(--muted)">0</text>
      <path d="${lineD} L${pts[pts.length - 1].x.toFixed(1)},${pT + ih} L${pts[0].x.toFixed(1)},${pT + ih} Z" fill="var(--teal)" opacity="0.14"/>
      <path d="${lineD}" fill="none" stroke="var(--teal)" stroke-width="2.4"/>
      ${pts.map((p, idx) => (idx % step === 0 || idx === pts.length - 1) ? `<text x="${p.x.toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="10" fill="var(--muted)">${esc(p.d.month)}</text>` : '').join('')}
      ${pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.2" fill="var(--teal)"><title>${esc(p.d.month)}: 搜索 ${fmtNum(p.d.searchVolume)} · 购买 ${fmtNum(p.d.purchaseVolume)} (${p.d.purchaseRate}%)</title></circle>`).join('')}
    </svg>`;
  }

  function renderFp300Svg(fpTrend) {
    const valid = fpTrend.filter((x) => x.parentSales !== null);
    if (!valid.length) return '';
    const w = 620, h = 210, pL = 48, pR = 18, pT = 18, pB = 32;
    const maxS = Math.max(1000, ...valid.map((x) => x.parentSales || 0));
    const iw = w - pL - pR, ih = h - pT - pB;
    const pts = valid.map((d, i) => ({
      x: pL + (i + 0.5) * (iw / valid.length),
      y: pT + ih - ((d.parentSales || 0) / maxS) * ih,
      d,
    }));
    const lineD = 'M' + pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L');
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Aqara FP300 父体月销与评分趋势">
      <line x1="${pL}" y1="${pT + ih}" x2="${w - pR}" y2="${pT + ih}" stroke="var(--line)"/>
      <text x="${pL - 6}" y="${pT + 4}" text-anchor="end" font-size="10.5" fill="var(--muted)">${fmtNum(maxS)}</text>
      ${pts.map((p) => `<rect x="${(p.x - 14).toFixed(1)}" y="${p.y.toFixed(1)}" width="28" height="${Math.max(2, pT + ih - p.y).toFixed(1)}" rx="3" fill="var(--accent)" opacity="0.22"/><text x="${p.x.toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="10" fill="var(--muted)">${esc(p.d.month.slice(2))}</text>`).join('')}
      <path d="${lineD}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
      ${pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.6" fill="var(--accent)"><title>${esc(p.d.month)}: FP300 父体月销 ${fmtNum(p.d.parentSales)} · 价 $${p.d.price} · 评分 ${p.d.rating}</title></circle>`).join('')}
    </svg>`;
  }

  function renderMmwave() {
    const mm = state.mmwave;
    const models = [...new Set(mm.reviews.map((r) => r.model))];
    const q = state.mmRevSearch.trim().toLowerCase();
    const filteredRevs = mm.reviews.filter((r) => {
      if (state.mmRevStar === 'low' && (r.star ?? 5) > 2) return false;
      if (state.mmRevStar === 'mid' && r.star !== 3) return false;
      if (state.mmRevStar === 'high' && (r.star ?? 0) < 4) return false;
      if (state.mmRevModel && r.model !== state.mmRevModel) return false;
      if (q && !`${r.title} ${r.content} ${r.asin} ${r.model}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const revPageSize = 24;
    const revPages = Math.max(1, Math.ceil(filteredRevs.length / revPageSize));
    if (state.mmRevPage > revPages) state.mmRevPage = revPages;
    const rStart = (state.mmRevPage - 1) * revPageSize;
    const pageRevs = filteredRevs.slice(rStart, rStart + revPageSize);

    $('mmwaveContent').innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2>${esc(mm.title)}</h2>
            <p class="panel-sub">快照 ${esc(mm.snapshot)} · 核心词 <code>${esc(mm.kpis.coreKeyword)}</code> 月搜 ${fmtNum(mm.kpis.monthlySearchVolume)} (+${mm.kpis.searchYoY}% YoY)</p>
          </div>
          <div class="seg" id="mmRangeSeg">
            <button type="button" data-r="12" aria-pressed="${state.mmRange === 12}">12 个月</button>
            <button type="button" data-r="24" aria-pressed="${state.mmRange === 24}">24 个月</button>
            <button type="button" data-r="36" aria-pressed="${state.mmRange === 36}">36 个月</button>
          </div>
        </div>
        <div class="split-2">
          <div>
            <strong style="font-size:13px">mmwave presence sensor 36 个月搜索趋势</strong>
            <div class="chart-box" style="height:215px">${renderMmwaveTrendSvg(mm.trend36, state.mmRange)}</div>
          </div>
          <div>
            <strong style="font-size:13px">Aqara FP300（2026 年 11 个月放量与评分走势）</strong>
            <div class="chart-box" style="height:215px">${renderFp300Svg(mm.fp300Trend)}</div>
          </div>
        </div>
      </div>

      <div class="split-2">
        <div class="panel">
          <div class="panel-head"><div><h2>20 款毫米波主机竞品样本（market-sample.csv）</h2><p class="panel-sub">含 15 个父体，标注「合并视图选用」以防止同父体子体重复相加</p></div></div>
          <div class="table-wrap" style="max-height:360px;overflow:auto">
            <table class="dt">
              <thead><tr><th>品牌 / 型号 / ASIN</th><th class="num">价格</th><th class="num">月销</th><th class="num">评分 / 评论</th><th>合并视图</th></tr></thead>
              <tbody>${mm.products.map((p) => `<tr>
                <td><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.brand)} ${esc(p.label)} ↗</a><div style="font:500 11px var(--f-mono);color:var(--muted)">${esc(p.asin)} · 父 ${esc(p.parent)}</div></td>
                <td class="num">${fmtMoney(p.price)}</td>
                <td class="num">${fmtNum(p.monthlySales)}</td>
                <td class="num">${p.rating ?? '—'}★ / ${fmtNum(p.reviewCount)}</td>
                <td>${p.primary ? '<span class="tag tag-a">选用</span>' : '<span class="tag tag-muted">同父体</span>'}</td>
              </tr>`).join('')}</tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head"><div><h2>毫米波相关关键词检索（keywords.csv · ${mm.keywords.length} 词）</h2><p class="panel-sub">包含 presence sensor 主词与 FP2/FP300 专用支架验证词</p></div></div>
          <div class="table-wrap" style="max-height:360px;overflow:auto">
            <table class="dt">
              <thead><tr><th>关键词</th><th class="num">月搜索</th><th class="num">月购买</th><th class="num">购买率</th><th class="num">均价 / 供需比</th></tr></thead>
              <tbody>${mm.keywords.map((k) => `<tr>
                <td style="font-weight:600">${esc(k.keyword)}</td>
                <td class="num">${fmtNum(k.searchVolume)}</td>
                <td class="num">${fmtNum(k.purchaseVolume)}</td>
                <td class="num">${k.purchaseRate !== null ? `${k.purchaseRate}%` : '—'}</td>
                <td class="num">${fmtMoney(k.avgPrice)} / ${k.supplyDemandRatio ?? '—'}</td>
              </tr>`).join('')}</tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 100 条评论样本分页查看 -->
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2>毫米波 100 条评论样本分页浏览（reviews.csv）</h2>
            <p class="panel-sub">支持按星级与主机型号筛选（每页 ≤ 24 条）。提示：抽样样本仅用于定位研发/体验痛点，不可直接推算整机故障率。</p>
          </div>
        </div>
        <div class="toolbar-row" style="margin-bottom:12px">
          <div class="chips" id="mmRevStarChips">
            <button type="button" class="chip" data-star="all" aria-pressed="${state.mmRevStar === 'all'}">全部 (${mm.reviews.length})</button>
            <button type="button" class="chip" data-star="low" aria-pressed="${state.mmRevStar === 'low'}">1–2★ 低星 (${mm.reviews.filter((r) => (r.star ?? 5) <= 2).length})</button>
            <button type="button" class="chip" data-star="mid" aria-pressed="${state.mmRevStar === 'mid'}">3★ 中评 (${mm.reviews.filter((r) => r.star === 3).length})</button>
            <button type="button" class="chip" data-star="high" aria-pressed="${state.mmRevStar === 'high'}">4–5★ 好评 (${mm.reviews.filter((r) => (r.star ?? 0) >= 4).length})</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <select id="mmRevModelSel" class="drawer-select" style="width:auto">
              <option value="">全部型号</option>
              ${models.map((m) => `<option value="${esc(m)}" ${state.mmRevModel === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}
            </select>
            <input id="mmRevSearchInp" type="search" class="drawer-input" style="width:200px" value="${esc(state.mmRevSearch)}" placeholder="搜评论关键词…">
          </div>
        </div>
        <div class="status-bar">
          <div>命中 ${filteredRevs.length} 条评论 · 第 ${filteredRevs.length ? rStart + 1 : 0}–${rStart + pageRevs.length} 条</div>
          <div class="pagination" id="mmRevPagination"></div>
        </div>
        <div class="table-wrap">
          <table class="dt">
            <thead><tr><th>日期 · 型号</th><th>星级 / 标签</th><th>标题与评论全文</th></tr></thead>
            <tbody>${pageRevs.map((r) => `<tr>
              <td style="white-space:nowrap"><b>${esc(r.model)}</b><div style="font:500 11px var(--f-mono);color:var(--muted)">${esc(r.date)} · ${esc(r.asin)}</div></td>
              <td style="white-space:nowrap"><span class="tag ${(r.star ?? 5) <= 2 ? 'tag-err' : (r.star === 3 ? 'tag-c' : 'tag-a')}">${r.star} ★</span> ${r.verified ? '<span class="tag tag-muted">Verified</span>' : ''} ${r.vine ? '<span class="tag tag-b">Vine</span>' : ''}</td>
              <td><div style="font-weight:600">${esc(r.title)}</div><div style="font-size:12.5px;color:var(--muted);margin-top:2px">${esc(r.content)}</div></td>
            </tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
    `;

    renderPagination($('mmRevPagination'), state.mmRevPage, revPages, (p) => { state.mmRevPage = p; renderMmwave(); });
    $('mmRangeSeg')?.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { state.mmRange = Number(b.dataset.r); renderMmwave(); }));
    $('mmRevStarChips')?.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { state.mmRevStar = b.dataset.star; state.mmRevPage = 1; renderMmwave(); }));
    $('mmRevModelSel')?.addEventListener('change', (e) => { state.mmRevModel = e.target.value; state.mmRevPage = 1; renderMmwave(); });
    $('mmRevSearchInp')?.addEventListener('input', (e) => {
      state.mmRevSearch = e.target.value; state.mmRevPage = 1; renderMmwave();
      const inp = $('mmRevSearchInp'); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
  }

  // -------------------------------------------------------------------------
  // TAB 3: MULTI-MARKET SMART HOME CATALOG (11,061, Chunked < 250KB)
  // -------------------------------------------------------------------------
  async function ensureCatalogInit() {
    if (!state.catalogMeta) {
      $('catStatusText').textContent = '正在加载智能家居全量分片元数据…';
      state.catalogMeta = await fetchJson('data/catalog-meta.json');
      $('catMarket').innerHTML = '<option value="">全部站点 (5站)</option>' +
        (state.catalogMeta.markets || []).map((m) => `<option value="${esc(m.code)}">${esc(m.code)} (${fmtNum(m.count)})</option>`).join('');
      $('catRoute').innerHTML = '<option value="">全部路径</option>' +
        (state.catalogMeta.routes || []).map((r) => `<option value="${esc(r.name)}">${esc(r.name)} (${fmtNum(r.count)})</option>`).join('');
      $('catBrand').innerHTML = '<option value="">全部品牌</option>' +
        (state.catalogMeta.brands || []).map((b) => `<option value="${esc(b.name)}">${esc(b.name)} (${fmtNum(b.count)})</option>`).join('');
    }
    if (!state.loadedChunks.has(0) && state.catalogMeta.chunks.length > 0) await loadCatalogChunk(0);
    updateChunkProgress();
    renderCatalog();
  }

  async function loadCatalogChunk(index) {
    if (state.loadedChunks.has(index)) return;
    const cm = state.catalogMeta?.chunks?.[index];
    if (!cm) return;
    const data = await fetchJson(`data/${cm.file}`);
    state.loadedChunks.set(index, data);
    const merged = [];
    for (const k of [...state.loadedChunks.keys()].sort((a, b) => a - b)) merged.push(...state.loadedChunks.get(k));
    state.allCatalogItems = merged;
  }

  async function loadAllRemainingChunks() {
    if (!state.catalogMeta || state.catalogLoadingAll) return;
    const total = state.catalogMeta.chunks.length;
    const missing = [];
    for (let i = 0; i < total; i++) if (!state.loadedChunks.has(i)) missing.push(i);
    if (!missing.length) return;
    state.catalogLoadingAll = true;
    $('loadAllChunksBtn').disabled = true;
    try {
      for (let i = 0; i < missing.length; i += 6) {
        await Promise.all(missing.slice(i, i + 6).map((idx) => loadCatalogChunk(idx)));
        updateChunkProgress();
        renderCatalog();
      }
    } finally {
      state.catalogLoadingAll = false;
      $('loadAllChunksBtn').disabled = false;
      updateChunkProgress();
    }
  }

  function updateChunkProgress() {
    if (!state.catalogMeta) return;
    const totalChunks = state.catalogMeta.chunks.length;
    const loaded = state.loadedChunks.size;
    $('catChunkProgress').textContent = loaded === totalChunks
      ? `已完整加载全部 ${totalChunks} 个分片（${fmtNum(state.allCatalogItems.length)} 条 / ${fmtNum(state.catalogMeta.uniqueAsins)} ASIN）`
      : `已按需加载 ${loaded} / ${totalChunks} 个分片（${fmtNum(state.allCatalogItems.length)} / ${fmtNum(state.catalogMeta.totalRecords)} 条）`;
    $('loadAllChunksBtn').hidden = loaded === totalChunks;
  }

  function isCatalogFiltered() {
    return Boolean(state.catSlice !== 'all' || state.catSearch.trim() || state.catMarket || state.catRoute || state.catBrand || state.catSort !== 'sales-desc');
  }

  function getFilteredCatalog() {
    const q = state.catSearch.trim().toLowerCase();
    const list = state.allCatalogItems.filter((it) => {
      if (state.catSlice === 'o45' && !it.o45) return false;
      if (state.catSlice === 'screened' && !it.sc) return false;
      if (state.catSlice === 'valid' && !it.vl) return false;
      if (state.catMarket && it.m !== state.catMarket) return false;
      if (state.catRoute && it.rt !== state.catRoute) return false;
      if (state.catBrand && it.b !== state.catBrand) return false;
      if (q && !`${it.a} ${it.t} ${it.b} ${it.q} ${it.g}`.toLowerCase().includes(q)) return false;
      return true;
    });
    list.sort((a, b) => {
      switch (state.catSort) {
        case 'price-asc': return (a.p ?? 999999) - (b.p ?? 999999);
        case 'price-desc': return (b.p ?? -1) - (a.p ?? -1);
        case 'rating-asc': return (a.rtg ?? 9) - (b.rtg ?? 9);
        case 'bsr-asc': return (a.bsr ?? 99999999) - (b.bsr ?? 99999999);
        default: return (b.s ?? -1) - (a.s ?? -1);
      }
    });
    return list;
  }

  function renderCatalog() {
    if (!state.catalogMeta) return;
    const filtered = getFilteredCatalog();
    const pageSize = Math.min(24, Math.max(1, Number(state.catPageSize) || 24));
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (state.catPage > totalPages) state.catPage = totalPages;
    const start = (state.catPage - 1) * pageSize;
    const pageItems = filtered.slice(start, start + pageSize);

    $('catStatusText').textContent = `已加载 ${fmtNum(state.allCatalogItems.length)} / ${fmtNum(state.catalogMeta.totalRecords)} 条 · 命中 ${fmtNum(filtered.length)} 条 · 第 ${filtered.length ? start + 1 : 0}–${start + pageItems.length} 条`;
    renderPagination($('catPagination'), state.catPage, totalPages, async (p) => {
      state.catPage = p;
      if (!isCatalogFiltered() && p * pageSize > state.allCatalogItems.length && state.loadedChunks.size < state.catalogMeta.chunks.length) {
        await loadCatalogChunk(state.loadedChunks.size);
        updateChunkProgress();
      }
      renderCatalog();
    });

    const container = $('catContent');
    if (!pageItems.length) {
      container.innerHTML = '<div class="empty-state">当前分片暂无匹配项。</div>';
      return;
    }

    const showThumbs = state.catShowThumbs;
    container.innerHTML = `<div class="table-wrap"><table class="dt">
      <thead><tr>
        ${showThumbs ? '<th>产品图</th>' : ''}
        <th>站点 · 路径 · 检索词</th>
        <th>ASIN / 品牌 / 标题</th>
        <th>标签</th>
        <th class="num">价格</th>
        <th class="num">估算月销</th>
        <th class="num">评分 / 评论</th>
        <th class="num">BSR</th>
      </tr></thead>
      <tbody>${pageItems.map((it) => `<tr data-cat-key="${esc(it.m)}:${esc(it.a)}">
        ${showThumbs ? `<td>${renderThumb(it.img, it.q || it.a, 'sm')}</td>` : ''}
        <td><span class="tag tag-b">${esc(it.m)}</span> <span class="tag tag-muted">${esc(it.rt)}</span><div style="font-size:11.5px;color:var(--muted);margin-top:2px">${esc(it.q)}</div></td>
        <td class="cell-title"><div class="t-main">${esc(it.t || it.a)}</div><div class="t-sub">${esc(it.a)} · ${esc(it.b || '—')} · ${esc(it.slr || '—')}</div></td>
        <td>${it.o45 ? '<span class="tag tag-a">45对标</span> ' : ''}${it.sc ? '<span class="tag tag-b">初筛</span>' : ''}</td>
        <td class="num">${fmtMoney(it.p, it.cur)}</td>
        <td class="num">${fmtNum(it.s)}</td>
        <td class="num">${it.rtg ?? '—'}★ / ${fmtNum(it.rc)}</td>
        <td class="num">${it.bsr ? `#${fmtNum(it.bsr)}` : '—'}</td>
      </tr>`).join('')}</tbody>
    </table></div>`;

    container.querySelectorAll('[data-cat-key]').forEach((row) => {
      row.addEventListener('click', () => {
        const [m, a] = row.dataset.catKey.split(':');
        const it = pageItems.find((x) => x.m === m && x.a === a);
        if (!it) return;
        const oppMatch = state.oppMap.get(it.a);
        if (oppMatch) return openDetailDrawer(oppMatch, 'smart45');
        openDetailDrawer({
          asin: it.a, parent: it.par, market: it.m, route: it.rt, group: it.g, query: it.q,
          title: it.t, brand: it.b, price: it.p, currency: it.cur, fba: it.fba,
          monthlySales: it.s, monthlyRevenue: it.rv, rating: it.rtg, reviewCount: it.rc,
          bsr: it.bsr, topCategory: it.cat, nodeLabelPath: it.np, sellerName: it.slr,
          sellerNation: it.sn, netG: it.ng, grossG: it.gg, pkgDimensions: it.pd,
          availableDate: it.dt, baseUSD: it.bu, stressUSD: it.su, imageUrl: it.img, url: it.url,
          monthlySalesScope: 'representative_variant',
        }, 'catalog');
      });
    });
  }

  // -------------------------------------------------------------------------
  // TAB 4: VOC (46) + REVIEW_LINKS (29) + CROSS-MARKET (48) + SAME_ASIN
  // -------------------------------------------------------------------------
  async function ensureVocInit() {
    if (!state.vocData) {
      $('vocContent').innerHTML = '<div class="empty-state">正在加载 VOC 痛点样本、review_links 与多国跨站数据…</div>';
      const [voc, crossKw, sameMeta] = await Promise.all([
        fetchJson('data/voc.json'),
        fetchJson('data/cross-groups-kw.json'),
        fetchJson('data/same-asin-meta.json'),
      ]);
      state.vocData = voc;
      state.crossKwData = crossKw;
      state.sameMeta = sameMeta;
      const sameChunks = await Promise.all(sameMeta.chunks.map((c) => fetchJson(`data/${c.file}`)));
      state.sameItems = sameChunks.flat();
    }
    renderVocTab();
  }

  function renderVocTab() {
    const v = state.vocData;
    const ck = state.crossKwData;
    const subTabs = [
      ['voc', `VOC 低星样本 (${v.vocCount})`],
      ['rlinks', `历史 ASIN 匹配 (${v.reviewLinksCount})`],
      ['cross', `DE/FR/JP/UK 跨站组 (${ck.crossMarket.length})`],
      ['same', `同 ASIN 跨站对比 (${state.sameItems.length})`],
      ['groups', `智能家居组汇总 (${ck.groups.length}) & 词信号 (${ck.keywordSignals.length})`],
    ];

    const q = state.vocSearch.trim().toLowerCase();
    let rows = [];
    let headers = [];
    let mapper = null;

    if (state.vocSubTab === 'voc') {
      const topics = [...new Set(v.voc.map((x) => x.topic))];
      rows = v.voc.filter((x) => {
        if (state.vocTopic && x.topic !== state.vocTopic) return false;
        if (state.vocStar === 'low' && (x.star ?? 5) > 2) return false;
        if (q && !`${x.topic} ${x.title} ${x.content} ${x.asin} ${x.test}`.toLowerCase().includes(q)) return false;
        return true;
      });
      headers = ['主题 · 测试验证建议', '星级 / ASIN / 日期', '早期用户低星反馈样本'];
      mapper = (x) => `<tr>
        <td style="max-width:260px"><span class="tag tag-b">${esc(x.topic)}</span><div style="font-size:12px;color:var(--muted);margin-top:4px"><b>测试建议：</b>${esc(x.test)}</div></td>
        <td style="white-space:nowrap"><span class="tag ${(x.star ?? 5) <= 2 ? 'tag-err' : 'tag-c'}">${x.star} ★</span><div style="font:500 11.5px var(--f-mono);margin-top:4px">${esc(x.asin)}</div><div style="font-size:11px;color:var(--muted)">${esc(x.date)}</div></td>
        <td><div style="font-weight:600">${esc(x.title)}</div><div style="font-size:12.5px;color:var(--muted);margin-top:2px">${esc(x.content)}</div></td>
      </tr>`;
      state._vocTopics = topics;
    } else if (state.vocSubTab === 'rlinks') {
      rows = v.reviewLinks.filter((x) => !q || `${x.asin} ${x.topic} ${x.title} ${x.group}`.toLowerCase().includes(q));
      headers = ['ASIN / 组别 / 信号', '匹配主题与评论标题', '测试验证建议', '6个月销量走势'];
      mapper = (x) => `<tr>
        <td><b>${esc(x.asin)}</b><div><span class="tag tag-muted">${esc(x.group)}</span> <span class="tag tag-b">${esc(x.signal)}</span></div></td>
        <td><span class="tag tag-err">${x.star} ★</span> <span class="tag tag-muted">${esc(x.topic)}</span><div style="font-weight:600;margin-top:3px">${esc(x.title)}</div></td>
        <td style="font-size:12px;max-width:300px">${esc(x.test)}</td>
        <td style="font:500 11.5px var(--f-mono)">${esc((x.sales6 || []).join(' → '))}</td>
      </tr>`;
    } else if (state.vocSubTab === 'cross') {
      rows = ck.crossMarket.filter((x) => !q || `${x.th} ${x.m} ${x.q} ${x.g}`.toLowerCase().includes(q));
      headers = ['主题', '站点 · 组别', '本地检索词', '样本/有效', '中位价', '中位月销', 'Top3品牌%', '新品销比%'];
      mapper = (x) => `<tr>
        <td style="font-weight:600">${esc(x.th)}</td>
        <td><span class="tag tag-b">${esc(x.m)}</span> ${esc(x.g)}</td>
        <td style="font-size:12.5px">${esc(x.q)}</td>
        <td class="num">${fmtNum(x.n)} / ${fmtNum(x.v)}</td>
        <td class="num">${fmtNum(x.mp, 2)}</td>
        <td class="num">${fmtNum(x.ms)}</td>
        <td class="num">${x.t3b ?? '—'}%</td>
        <td class="num">${x.ns ?? '—'}%</td>
      </tr>`;
    } else if (state.vocSubTab === 'same') {
      rows = state.sameItems.filter((x) => !q || `${x.a} ${x.m} ${x.b} ${x.t}`.toLowerCase().includes(q));
      headers = ['ASIN', '站点', '品牌与标题（跨站需核规格币种）', '售价', '月销', '卖家 / 状态'];
      mapper = (x) => `<tr>
        <td><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.a)} ↗</a></td>
        <td><span class="tag tag-b">${esc(x.m)}</span></td>
        <td class="cell-title"><div class="t-main">${esc(x.t)}</div><div class="t-sub">${esc(x.b || '—')}</div></td>
        <td class="num">${fmtMoney(x.p, x.cur)}</td>
        <td class="num">${fmtNum(x.s)}</td>
        <td>${esc(x.slr || '—')} · ${esc(x.st)}</td>
      </tr>`;
    } else {
      rows = ck.groups.filter((x) => !q || `${x.g} ${x.m} ${x.rt} ${x.q}`.toLowerCase().includes(q));
      headers = ['站点 · 组别', '路径', '检索词 / 品牌', '有效/总', '中位价', '中位月销', 'Top3品牌%', '自营%'];
      mapper = (x) => `<tr>
        <td><span class="tag tag-b">${esc(x.m)}</span> ${esc(x.g)}</td>
        <td>${esc(x.rt)}</td>
        <td style="font-size:12.5px">${esc(x.q)}</td>
        <td class="num">${fmtNum(x.v)} / ${fmtNum(x.n)}</td>
        <td class="num">${fmtNum(x.mp, 2)}</td>
        <td class="num">${fmtNum(x.ms)}</td>
        <td class="num">${x.t3b ?? '—'}%</td>
        <td class="num">${x.amz ?? '—'}%</td>
      </tr>`;
    }

    const pageSize = 24;
    const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
    if (state.vocPage > totalPages) state.vocPage = totalPages;
    const start = (state.vocPage - 1) * pageSize;
    const pageRows = rows.slice(start, start + pageSize);

    $('vocContent').innerHTML = `
      <div class="banner-danger">
        <strong>VOC 边界警示（严禁误读）：</strong>${esc(v.warning)}
      </div>

      <div class="panel">
        <div class="subtabs" id="vocSubTabs">
          ${subTabs.map(([k, label]) => `<button type="button" class="chip" data-vtab="${k}" aria-pressed="${state.vocSubTab === k}">${esc(label)}</button>`).join('')}
        </div>
        <div class="toolbar-row" style="margin-bottom:12px">
          <div style="display:flex;gap:8px;flex-wrap:wrap;flex:1">
            <input id="vocSearchInp" type="search" class="drawer-input" style="max-width:300px" value="${esc(state.vocSearch)}" placeholder="检索当前列表…">
            ${state.vocSubTab === 'voc' ? `
              <select id="vocTopicSel" class="drawer-select" style="width:auto">
                <option value="">全部痛点主题</option>
                ${(state._vocTopics || []).map((t) => `<option value="${esc(t)}" ${state.vocTopic === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
              </select>
              <select id="vocStarSel" class="drawer-select" style="width:auto">
                <option value="all" ${state.vocStar === 'all' ? 'selected' : ''}>全部星级</option>
                <option value="low" ${state.vocStar === 'low' ? 'selected' : ''}>仅 1–2★</option>
              </select>
            ` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span style="font-size:12.5px;color:var(--muted)">共 ${fmtNum(rows.length)} 条 · 第 ${rows.length ? start + 1 : 0}–${start + pageRows.length} 条</span>
            <div class="pagination" id="vocPagination"></div>
          </div>
        </div>
        <div class="table-wrap">
          <table class="dt">
            <thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${pageRows.length ? pageRows.map(mapper).join('') : '<tr><td colspan="8" style="text-align:center;color:var(--muted)">暂无数据</td></tr>'}</tbody>
          </table>
        </div>
      </div>

      ${state.vocSubTab === 'groups' ? `
      <div class="panel">
        <div class="panel-head"><div><h2>智能家居关键词同比（keyword_trends.csv · ${ck.keywordTrends.length} 词 · 前 24 条）</h2><p class="panel-sub">2026 年 11 月对比上年同月变化，已严格剔除个人选品词。</p></div></div>
        <div class="table-wrap"><table class="dt">
          <thead><tr><th>智能家居关键词</th><th class="num">6–11月合计</th><th class="num">2026-11</th><th class="num">上年同月</th><th class="num">同比变化</th></tr></thead>
          <tbody>${ck.keywordTrends.slice(0, 24).map((t) => `<tr>
            <td style="font-weight:600">${esc(t.word)}</td>
            <td class="num">${fmtNum(t.juneNov)}</td>
            <td class="num">${fmtNum(t.nov)}</td>
            <td class="num">${fmtNum(t.prior)}</td>
            <td class="num"><span class="${(t.pct ?? 0) >= 0 ? 'delta-up' : 'delta-dn'}">${t.pct > 0 ? '+' : ''}${t.pct ?? '—'}%</span></td>
          </tr>`).join('')}</tbody>
        </table></div>
      </div>` : ''}
    `;

    renderPagination($('vocPagination'), state.vocPage, totalPages, (p) => { state.vocPage = p; renderVocTab(); });
    $('vocSubTabs').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      state.vocSubTab = b.dataset.vtab; state.vocPage = 1; state.vocSearch = ''; renderVocTab();
    }));
    $('vocTopicSel')?.addEventListener('change', (e) => { state.vocTopic = e.target.value; state.vocPage = 1; renderVocTab(); });
    $('vocStarSel')?.addEventListener('change', (e) => { state.vocStar = e.target.value; state.vocPage = 1; renderVocTab(); });
    $('vocSearchInp')?.addEventListener('input', (e) => {
      state.vocSearch = e.target.value; state.vocPage = 1; renderVocTab();
      const inp = $('vocSearchInp'); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
  }

  // -------------------------------------------------------------------------
  // DETAIL DRAWER
  // -------------------------------------------------------------------------
  function renderHistorySvg(hist) {
    if (!hist || !hist.length) return '';
    const w = 540, h = 175, pL = 44, pR = 14, pT = 14, pB = 28;
    const maxS = Math.max(50, ...hist.map((x) => x.ps || 0));
    const iw = w - pL - pR, ih = h - pT - pB;
    const pts = hist.map((x, i) => ({
      x: pL + (i + 0.5) * (iw / hist.length),
      y: pT + ih - ((x.ps || 0) / maxS) * ih,
      d: x,
    }));
    const dLine = 'M' + pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L');
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="6个月父体销量趋势">
      <line x1="${pL}" y1="${pT + ih}" x2="${w - pR}" y2="${pT + ih}" stroke="var(--line)"/>
      <text x="${pL - 5}" y="${pT + 4}" text-anchor="end" font-size="10.5" fill="var(--muted)">${fmtNum(maxS)}</text>
      ${pts.map((p) => `<rect x="${(p.x - 12).toFixed(1)}" y="${p.y.toFixed(1)}" width="24" height="${Math.max(2, pT + ih - p.y).toFixed(1)}" rx="3" fill="var(--accent)" opacity="0.2"/><text x="${p.x.toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="10" fill="var(--muted)">${esc(p.d.m.slice(2))}</text>`).join('')}
      <path d="${dLine}" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
      ${pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.8" fill="var(--accent)"><title>${esc(p.d.m)}: 父体 ${fmtNum(p.d.ps)}, 价 ${fmtMoney(p.d.p)}, 评论 ${fmtNum(p.d.rv)}</title></circle>`).join('')}
    </svg>`;
  }

  function renderStressTable(stress) {
    if (!stress || !stress.length) return '';
    const mults = [0.9, 1, 1.1];
    const tacos = [0.12, 0.15, 0.18, 0.22, 0.25];
    const map = new Map(stress.map(([m, t, c]) => [`${m}|${t}`, c]));
    return `<div class="table-wrap"><table class="dt">
      <thead><tr><th>售价倍数 \\ TACoS</th>${tacos.map((t) => `<th class="num">${Math.round(t * 100)}%</th>`).join('')}</tr></thead>
      <tbody>${mults.map((m) => `<tr>
        <td><b>${m === 1 ? '1.0x 原价' : m === 0.9 ? '0.9x 压力' : '1.1x 提价'}</b></td>
        ${tacos.map((t) => {
          const v = map.get(`${m}|${t}`);
          const cls = v === undefined || v === null ? '' : v >= 10 ? 'stress-cell-pos' : v <= 4 ? 'stress-cell-low' : '';
          return `<td class="num ${cls}">${v !== undefined && v !== null ? fmtMoney(v) : '—'}</td>`;
        }).join('')}
      </tr>`).join('')}</tbody>
    </table></div>`;
  }

  async function openDetailDrawer(item, sourceType) {
    $('drawerTitle').textContent = `${item.brand || item.track || '对标详情'} · ${item.asin}`;
    $('drawerBackdrop').hidden = false;

    let detail = null;
    if (sourceType === 'smart45' || state.oppMap.has(item.asin)) {
      if (!state.oppDetails) {
        const dPayload = await fetchJson('data/opportunities-detail.json');
        state.oppDetails = dPayload.details || {};
      }
      detail = state.oppDetails[item.asin] || null;
    }

    const dec = getDecision(item.asin);
    const full = { ...item, ...(detail || {}) };

    $('drawerBody').innerHTML = `
      <div class="drawer-hero">
        ${renderThumb(full.imageUrl, full.title || full.asin, 'lg')}
        <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px">
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${full.track ? `<span class="tag tag-b">${esc(full.track)}</span>` : ''}
            ${priorityTag(dec.priority)}
            ${full.signal ? signalTag(full.signal) : ''}
          </div>
          <div style="font-weight:700;font-size:14.5px;line-height:1.4">${esc(full.title || full.asin)}</div>
          <div style="font-size:12px;color:var(--muted)">类目：${esc(full.nodeLabelPath || full.topCategory || '—')}</div>
          <div><a class="btn pri" href="${esc(full.url || `https://www.amazon.com/dp/${full.asin}`)}" target="_blank" rel="noopener noreferrer">打开亚马逊商品页 ↗</a></div>
        </div>
      </div>

      <div class="kv-grid">
        <div class="kv-item"><span>ASIN / 父体</span><b>${esc(full.asin)} / ${esc(full.parent || '—')}</b></div>
        <div class="kv-item"><span>品牌 / 卖家</span><b>${esc(full.brand || '—')} · ${esc(full.sellerName || '—')} (${esc(full.sellerNation || '—')})</b></div>
        <div class="kv-item"><span>售价 / FBA</span><b>${fmtMoney(full.price, full.currency)} / ${fmtMoney(full.fba)}</b></div>
        <div class="kv-item"><span>基准 / 压力成本上限</span><b>${fmtMoney(full.baseUSD)} / ${fmtMoney(full.stressUSD)}</b></div>
        <div class="kv-item"><span>估算月销 / 评分</span><b>${fmtNum(full.monthlySales)} · ${full.rating ?? '—'} ★ (${fmtNum(full.reviewCount)})</b></div>
        <div class="kv-item"><span>包装重 / 尺寸</span><b>${full.grossG ?? '—'}g · ${esc(full.pkgDimensions || '—')}</b></div>
      </div>

      ${full.rlinks && full.rlinks.length ? `
      <div class="banner-danger">
        <b>关联早期低星 VOC（${full.rlinks.length} 条，非故障率）：</b>
        ${full.rlinks.map((r) => `<div style="margin-top:4px">[${r.star}★ · ${esc(r.topic)}] ${esc(r.title)} — <i>测试建议：${esc(r.test)}</i></div>`).join('')}
      </div>` : ''}

      ${full.hist && full.hist.length ? `<div><strong style="font-size:13px">6 个月历史趋势（history.csv）</strong><div class="chart-box" style="height:180px;margin-top:6px">${renderHistorySvg(full.hist)}</div></div>` : ''}
      ${full.stress && full.stress.length ? `<div><strong style="font-size:13px">15 种成本压力上限（USD · 麦乐克 BOM 目标线）</strong><div style="margin-top:6px">${renderStressTable(full.stress)}</div></div>` : ''}

      <form class="decision-box" id="drawerDecisionForm">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong style="font-size:13.5px">硬件产品定义与麦乐克对标笔记</strong>
          <span style="font-size:11.5px;color:var(--muted)">更新：${esc(dec.updatedAt || '—')}</span>
        </div>
        <div class="decision-row">
          <div class="field">
            <label for="decPriority">对标优先级</label>
            <select id="decPriority" class="drawer-select">
              ${['A 重点拆解', 'B 深度对标', 'C 备选观察'].map((p) => `<option value="${p}" ${dec.priority === p ? 'selected' : ''}>${p}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="decStatus">拆解进度</label>
            <select id="decStatus" class="drawer-select">
              ${['待拆解对标', '已购样拆解', '已与麦乐克对齐', '纳入产品定义', '暂缓'].map((s) => `<option value="${s}" ${dec.verifyStatus === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="field">
          <label for="decHw">传感 / 协议 / 痛点定义笔记（hwNotes）</label>
          <textarea id="decHw" class="drawer-textarea" rows="2" placeholder="记录模组选型、Matter/Zigbee 栈、供电与校准体验改进点…">${esc(dec.hwNotes)}</textarea>
        </div>
        <div class="field">
          <label for="decPartner">麦乐克合作沟通 / BOM 边界（partnerNotes）</label>
          <textarea id="decPartner" class="drawer-textarea" rows="2" placeholder="记录潜在合作方能力匹配、FCC/UL 认证与目标 BOM 区间…">${esc(dec.partnerNotes)}</textarea>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px">
          <button type="submit" class="btn pri">保存对标笔记</button>
        </div>
      </form>
    `;

    $('drawerDecisionForm').addEventListener('submit', (e) => {
      e.preventDefault();
      saveDecisionOverlay(full.asin, {
        priority: $('decPriority').value,
        verifyStatus: $('decStatus').value,
        hwNotes: $('decHw').value.trim(),
        partnerNotes: $('decPartner').value.trim(),
      });
      if (state.tab === 'opportunities') renderOpportunities();
      showToast(`已保存 ${full.asin} 的对标研判`);
    });
  }

  function switchTab(nextTab) {
    state.tab = nextTab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === nextTab ? 'true' : 'false'));
    ['opportunities', 'mmwave', 'catalog', 'voc'].forEach((t) => { $(`panel-${t}`).hidden = t !== nextTab; });
    if (nextTab === 'mmwave') ensureMmwaveInit();
    if (nextTab === 'catalog') ensureCatalogInit();
    if (nextTab === 'voc') ensureVocInit();
  }

  function wireControls() {
    document.querySelectorAll('.tab-btn').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));

    $('oppViewSeg').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      state.oppView = b.dataset.view;
      $('oppViewSeg').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      renderOpportunities();
    }));
    $('oppPageSize').addEventListener('change', (e) => { state.oppPageSize = Number(e.target.value); state.oppPage = 1; renderOpportunities(); });
    $('oppSearch').addEventListener('input', (e) => { state.oppSearch = e.target.value; state.oppPage = 1; renderOpportunities(); });
    $('oppRoute').addEventListener('change', (e) => { state.oppRoute = e.target.value; state.oppPage = 1; renderOpportunities(); });
    $('oppPrice').addEventListener('change', (e) => { state.oppPrice = e.target.value; state.oppPage = 1; renderOpportunities(); });
    $('oppSignal').addEventListener('change', (e) => { state.oppSignal = e.target.value; state.oppPage = 1; renderOpportunities(); });
    $('oppSort').addEventListener('change', (e) => { state.oppSort = e.target.value; state.oppPage = 1; renderOpportunities(); });

    const triggerAll = () => {
      if (isCatalogFiltered() && state.catalogMeta && state.loadedChunks.size < state.catalogMeta.chunks.length) loadAllRemainingChunks();
    };
    $('catQuickChips').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      state.catSlice = b.dataset.slice; state.catPage = 1;
      $('catQuickChips').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      triggerAll(); renderCatalog();
    }));
    $('catShowThumbs').addEventListener('change', (e) => { state.catShowThumbs = e.target.checked; renderCatalog(); });
    $('catPageSize').addEventListener('change', (e) => { state.catPageSize = Number(e.target.value); state.catPage = 1; renderCatalog(); });
    $('catSearch').addEventListener('input', (e) => { state.catSearch = e.target.value; state.catPage = 1; triggerAll(); renderCatalog(); });
    $('catMarket').addEventListener('change', (e) => { state.catMarket = e.target.value; state.catPage = 1; triggerAll(); renderCatalog(); });
    $('catRoute').addEventListener('change', (e) => { state.catRoute = e.target.value; state.catPage = 1; triggerAll(); renderCatalog(); });
    $('catBrand').addEventListener('change', (e) => { state.catBrand = e.target.value; state.catPage = 1; triggerAll(); renderCatalog(); });
    $('catSort').addEventListener('change', (e) => { state.catSort = e.target.value; state.catPage = 1; triggerAll(); renderCatalog(); });
    $('loadAllChunksBtn').addEventListener('click', () => loadAllRemainingChunks());

    $('drawerCloseBtn').addEventListener('click', () => { $('drawerBackdrop').hidden = true; });
    $('drawerBackdrop').addEventListener('click', (e) => { if (e.target === $('drawerBackdrop')) $('drawerBackdrop').hidden = true; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('drawerBackdrop').hidden) $('drawerBackdrop').hidden = true; });
  }

  async function init() {
    initTheme();
    initExportDecisions();
    loadDecisionsOverlay();
    wireControls();
    try {
      const [manifest, oppPayload, decisions] = await Promise.all([
        fetchJson('data/manifest.json'),
        fetchJson('data/opportunities.json'),
        fetchJson('data/decisions.json'),
      ]);
      state.manifest = manifest;
      state.top5 = oppPayload.top5 || [];
      state.oppItems = oppPayload.items || [];
      state.oppMap = new Map(state.oppItems.map((x) => [x.asin, x]));
      state.baseDecisions = decisions || {};

      renderHeaderKpis();
      renderTop5Spotlight();
      renderTrackChips();
      renderOpportunities();
    } catch (err) {
      $('oppContent').innerHTML = `<div class="empty-state">数据加载失败：${esc(err.message)}</div>`;
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
