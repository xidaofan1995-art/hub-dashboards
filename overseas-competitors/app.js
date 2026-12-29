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

  const LS_THEME_KEY = 'overseas-competitors-theme';
  const LS_PP_KEY = 'overseas-competitors-painpoints-v1';

  const state = {
    registry: null,
    activeBrand: null,
    overview: null,
    painChecked: {},
    tab: 'overview',
    // Periods (500.csv)
    periodsMeta: null,
    p500Items: [],
    p500Loaded: false,
    p500Period: 'recent',
    p500Search: '',
    p500Cat: '',
    p500Price: '',
    p500Sort: 'pos-asc',
    p500Page: 1,
    p500PageSize: 24,
    p500ShowThumbs: false,
    // Catalog + Amazon Global
    catalogMeta: null,
    catItems: [],
    catLoaded: false,
    catSearch: '',
    catFilter: '',
    catAmzFilter: '',
    catPage: 1,
    catShowThumbs: false,
    amzData: null,
    amzMkt: '',
    amzPage: 1,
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

  function fmtUsd(n, digits = 2) {
    if (n === null || n === undefined || !Number.isFinite(Number(n))) return '—';
    return '$' + Number(n).toFixed(digits);
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2500);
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

  function loadPainChecked() {
    try { state.painChecked = JSON.parse(localStorage.getItem(LS_PP_KEY) || '{}'); }
    catch { state.painChecked = {}; }
  }

  function savePainChecked() {
    try { localStorage.setItem(LS_PP_KEY, JSON.stringify(state.painChecked)); } catch { /* ignore */ }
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

  function renderPagination(container, page, totalPages, onPageChange) {
    if (totalPages <= 1) {
      container.innerHTML = `<span class="page-info">第 ${page} / ${Math.max(1, totalPages)} 页</span>`;
      return;
    }
    container.innerHTML = '';
    const mkBtn = (label, target, disabled) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.textContent = label;
      b.disabled = disabled;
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

  function renderBrandBar() {
    const brands = state.registry?.brands || [];
    $('brandBar').innerHTML = `
      <span style="font-size:12px;color:var(--on-navy-muted);font-weight:600">已建档品牌：</span>
      ${brands.map((b) => `<button type="button" class="brand-pill" data-brand="${esc(b.slug)}" aria-pressed="${state.activeBrand?.slug === b.slug}">${esc(b.name)}</button>`).join('')}
      <span class="brand-slot">＋ 多品牌扩展槽位（新增品牌仅需加入 <code>brands/&lt;slug&gt;/</code> 并注册至 <code>data/brands.json</code>）</span>
    `;
  }

  function renderHeaderKpis() {
    const ov = state.overview;
    $('heroVersion').textContent = `v${state.registry?.version || '1.0.0'}`;
    $('kpiCompany').textContent = ov.englishName;
    $('kpiCompanySub').textContent = `${ov.company} · 法代 ${ov.legalRepPublic.split('（')[0]}`;
    $('kpiYoY').textContent = `${ov.yoySummary.augRaw.pct} / ${ov.yoySummary.novRaw.pct}`;
    $('kpiYoYSub').textContent = `同父体去重同比 ${ov.yoySummary.augDedupPct} / ${ov.yoySummary.novDedupPct}`;
    $('kpiAnnual').textContent = `$${fmtNum(ov.yoySummary.annualRevisedUS100_10kUSD, 0)}万`;
    $('kpiAnnualSub').textContent = '10–12月含假设（约4.09亿元GMV未估利润）';
    $('kpiSamples').textContent = `${ov.periodSummary.length}期 / ${fmtNum(ov.counts.catalogTotal)}`;
    $('kpiSamplesSub').textContent = '5期×100(非500独品) · 官网站点记录';
    $('kpiGlobal').textContent = `${ov.counts.amazonGlobal} / ${ov.counts.a4Benchmark}`;
    $('kpiGlobalSub').textContent = `${ov.amazonMarketsSummary.length} 境外站索引 · ${ov.counts.channels} 渠道`;
    $('pillPeriods').textContent = `${ov.counts.rows500}`;
    $('pillCatalog').textContent = `${fmtNum(ov.counts.catalogTotal)}+${ov.counts.amazonGlobal}`;
  }

  // -------------------------------------------------------------------------
  // TAB 1: OVERVIEW, BOUNDARIES, SCENARIO, A4 BENCHMARK, PAIN POINTS
  // -------------------------------------------------------------------------
  function renderPeriodSvg(periods) {
    const w = 600, h = 210, pL = 52, pR = 16, pT = 18, pB = 34;
    const maxV = Math.max(900, ...periods.map((p) => p.totalRev10kUSD || 0));
    const iw = w - pL - pR, ih = h - pT - pB;
    const barW = 46;
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="美国站五期 Top100 月销售额对比（万美元）">
      <line x1="${pL}" y1="${pT + ih}" x2="${w - pR}" y2="${pT + ih}" stroke="var(--line)"/>
      <line x1="${pL}" y1="${pT}" x2="${w - pR}" y2="${pT}" stroke="var(--line)" stroke-dasharray="4 4"/>
      <text x="${pL - 6}" y="${pT + 4}" text-anchor="end" font-size="11" fill="var(--muted)">$${fmtNum(maxV)}万</text>
      <text x="${pL - 6}" y="${pT + ih + 4}" text-anchor="end" font-size="11" fill="var(--muted)">0</text>
      ${periods.map((p, i) => {
        const cx = pL + (i + 0.5) * (iw / periods.length);
        const bh = ((p.totalRev10kUSD || 0) / maxV) * ih;
        const y = pT + ih - bh;
        const fill = p.period === 'recent' ? 'var(--amber)' : p.period.startsWith('2026') ? 'var(--teal)' : 'var(--accent)';
        return `
          <rect x="${(cx - barW / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="4" fill="${fill}" opacity="0.88">
            <title>${esc(p.label)}: $${p.totalRev10kUSD}万美元 (${p.uniqueAsins} ASIN)</title>
          </rect>
          <text x="${cx.toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">$${p.totalRev10kUSD}万</text>
          <text x="${cx.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="10.5" fill="var(--muted)">${esc(p.period)}</text>`;
      }).join('')}
    </svg>`;
  }

  function renderScenarioSvg(scenario) {
    const w = 600, h = 210, pL = 52, pR = 16, pT = 18, pB = 34;
    const maxV = Math.max(850, ...scenario.map((s) => s.rev10k || 0));
    const iw = w - pL - pR, ih = h - pT - pB;
    const barW = 24;
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="年度情景月度分布（万美元）">
      <line x1="${pL}" y1="${pT + ih}" x2="${w - pR}" y2="${pT + ih}" stroke="var(--line)"/>
      <line x1="${pL}" y1="${pT}" x2="${w - pR}" y2="${pT}" stroke="var(--line)" stroke-dasharray="4 4"/>
      <text x="${pL - 6}" y="${pT + 4}" text-anchor="end" font-size="11" fill="var(--muted)">$${fmtNum(maxV)}万</text>
      <text x="${pL - 6}" y="${pT + ih + 4}" text-anchor="end" font-size="11" fill="var(--muted)">0</text>
      ${scenario.map((s, i) => {
        const cx = pL + (i + 0.5) * (iw / scenario.length);
        const bh = ((s.rev10k || 0) / maxV) * ih;
        const y = pT + ih - bh;
        const isActual = s.source === 'SellerSprite';
        const fill = isActual ? 'var(--teal)' : 'var(--accent)';
        const op = isActual ? '0.92' : '0.32';
        return `
          <rect x="${(cx - barW / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="3" fill="${fill}" opacity="${op}">
            <title>${s.month}月: $${s.rev10k}万美元 (${isActual ? 'SellerSprite 实采' : '模型假设'})</title>
          </rect>
          <text x="${cx.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="10.5" fill="var(--muted)">${s.month}月</text>`;
      }).join('')}
    </svg>`;
  }

  function renderOverview() {
    const ov = state.overview;
    const maxCat = Math.max(1, ...(ov.catalogCategories || []).map((c) => c.count));

    $('overviewContent').innerHTML = `
      <div class="banner-warn">
        <strong>竞品判断红线与数据边界（必读）：</strong>
        <ul style="margin:6px 0 0;padding-left:18px">
          ${ov.boundaries.map((b) => `<li>${esc(b)}</li>`).join('')}
        </ul>
      </div>

      <!-- 原版完整报告直达 -->
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2>原版完整研究报告（只读归档一键直达）</h2>
            <p class="panel-sub">保留完整原始叙事、图表与 HTML 排版，点击在新标签页全文浏览。</p>
          </div>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          ${ov.reports.map((r) => `
            <a class="btn pri" href="${esc(r.path)}" target="_blank" rel="noopener noreferrer">
              ${esc(r.title)} · ${esc(r.badge)} ↗
            </a>
          `).join('')}
        </div>
      </div>

      <!-- 五期对比 + 年度情景 -->
      <div class="split-2">
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>美国站五期 Top100 按期统计（500.csv）</h2>
              <p class="panel-sub">8 月同比 ${ov.yoySummary.augRaw.pct}（同父体去重 ${ov.yoySummary.augDedupPct}）；11 月同比 ${ov.yoySummary.novRaw.pct}（同父体去重 ${ov.yoySummary.novDedupPct}）。</p>
            </div>
          </div>
          <div class="chart-box" style="height:215px">${renderPeriodSvg(ov.periodSummary)}</div>
          <div class="table-wrap" style="margin-top:12px">
            <table class="dt">
              <thead><tr><th>期次</th><th class="num">条数 / 独ASIN / 父体</th><th class="num">Top100 营收</th><th class="num">同父体去重</th><th class="num">中位价</th></tr></thead>
              <tbody>
                ${ov.periodSummary.map((p) => `<tr>
                  <td><b>${esc(p.period)}</b><div style="font-size:11px;color:var(--muted)">${esc(p.label)}</div></td>
                  <td class="num">${p.rows} / ${p.uniqueAsins} / ${p.uniqueParents}</td>
                  <td class="num">$${fmtNum(p.totalRev10kUSD, 2)}万</td>
                  <td class="num">$${fmtNum(p.dedupParentRev10kUSD, 2)}万</td>
                  <td class="num">${fmtUsd(p.medianPriceUSD)}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>年度情景与 10–12 月缺口边界（scenario.csv）</h2>
              <p class="panel-sub">绿色为 SellerSprite 实采（8月 $796.43万、11月 $292.76万），蓝色为假设演算（含 10/12 月）。</p>
            </div>
          </div>
          <div class="chart-box" style="height:215px">${renderScenarioSvg(ov.scenario)}</div>
          <div class="table-wrap" style="margin-top:12px;max-height:240px;overflow:auto">
            <table class="dt">
              <thead><tr><th>月份</th><th class="num">原模型 (万USD)</th><th class="num">修正后 (万USD)</th><th>数据来源 / 边界</th></tr></thead>
              <tbody>
                ${ov.scenario.map((s) => `<tr>
                  <td>${s.month} 月</td>
                  <td class="num">$${fmtNum(s.orig10k, 2)}万</td>
                  <td class="num"><b>$${fmtNum(s.rev10k, 2)}万</b></td>
                  <td><span class="tag ${s.source === 'SellerSprite' ? 'tag-a' : 'tag-muted'}">${s.source === 'SellerSprite' ? 'SellerSprite 实采' : '假设演算 (assumption)'}</span></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 痛点核验清单 -->
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2>优先痛点核验清单（索引 · 活页补充件 · 夹板配件）</h2>
            <p class="panel-sub">依据项目交接建议提炼可核验项，勾选进度自动保存在本地浏览器。</p>
          </div>
        </div>
        <div class="cards-grid" id="painPointsGrid">
          ${ov.painPointsChecklist.map((pp) => `
            <div class="pp-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <strong style="font-size:14.5px">${esc(pp.focus)}</strong>
                <span class="tag tag-b">官网命中 ${pp.stats.catalogHits} · 近30天榜 ${pp.stats.top100RecentHits}</span>
              </div>
              <p style="margin:0;font-size:12.5px;color:var(--muted)">${esc(pp.hypothesis)}</p>
              <div style="display:flex;flex-direction:column;gap:6px">
                ${pp.verifyTasks.map((t, idx) => {
                  const key = `${pp.id}-${idx}`;
                  const checked = Boolean(state.painChecked[key]);
                  return `<label class="pp-check ${checked ? 'done' : ''}">
                    <input type="checkbox" data-pp-key="${esc(key)}" ${checked ? 'checked' : ''}>
                    <span>${esc(t)}</span>
                  </label>`;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- A4 网格袋竞品成本上限对标 -->
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2>A4 网格袋竞品对标（Sooez-A4-US-20261218.csv · ${ov.a4Benchmark.length} 款）</h2>
            <p class="panel-sub">基准上限（15%佣金+15%广告+15%利润） vs 压力上限（9折+22%广告），均已扣除原 FBA。</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="dt">
            <thead><tr><th>图</th><th>品牌 / ASIN</th><th class="num">件数 / 单袋价</th><th class="num">整包售价</th><th class="num">FBA / 费率</th><th class="num">基准上限</th><th class="num">压力上限</th><th class="num">月销 / 评分</th></tr></thead>
            <tbody>
              ${ov.a4Benchmark.map((a) => `<tr>
                <td>${renderThumb(a.imageUrl, a.brand, 'sm')}</td>
                <td class="cell-title"><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" class="t-main">${esc(a.brand)} · ${esc(a.asin)} ↗</a><div class="t-sub">${esc(a.title)}</div></td>
                <td class="num">${a.pcs} 件 · $${a.perBagUSD}</td>
                <td class="num">${fmtUsd(a.price)}</td>
                <td class="num">${fmtUsd(a.fba)} (${a.fbaRatio}%)</td>
                <td class="num">${fmtUsd(a.baseUSD)}</td>
                <td class="num"><b style="color:var(--coral)">${fmtUsd(a.stressUSD)}</b></td>
                <td class="num">${fmtNum(a.monthlySales)} · ${a.rating ?? '—'}★(${fmtNum(a.reviewCount)})</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 官网栏目分布 + 多渠道与证据源 -->
      <div class="split-2">
        <div class="panel">
          <div class="panel-head"><div><h2>官网目录栏目分布（catalog.csv · 1,710 条站点记录）</h2><p class="panel-sub">非独立 SKU 数，仅作产品线结构参考</p></div></div>
          <div class="bars-list">
            ${(ov.catalogCategories || []).slice(0, 14).map((c) => `
              <div class="bar-row">
                <span title="${esc(c.name)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(c.name)}</span>
                <div class="bar-track"><div class="bar-fill" style="width:${((c.count / maxCat) * 100).toFixed(1)}%"></div></div>
                <span style="font-family:var(--f-mono);font-size:12px">${fmtNum(c.count)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="panel">
          <div class="panel-head"><div><h2>多渠道线索（11）与公开证据来源（10）</h2><p class="panel-sub">区分搜索索引线索与实证成交边界</p></div></div>
          <div class="table-wrap" style="max-height:240px;overflow:auto;margin-bottom:14px">
            <table class="dt">
              <thead><tr><th>渠道</th><th>线索</th><th>边界说明</th></tr></thead>
              <tbody>${ov.channels.map((ch) => `<tr><td><b>${esc(ch.channel)}</b></td><td><a href="${esc(ch.url)}" target="_blank" rel="noopener noreferrer">${esc(ch.clue)} ↗</a></td><td style="font-size:12px;color:var(--muted)">${esc(ch.boundary)}</td></tr>`).join('')}</tbody>
            </table>
          </div>
          <div class="chips">
            ${ov.sources.map((s) => `<a class="chip" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.evidence)} ↗</a>`).join('')}
          </div>
        </div>
      </div>
    `;

    $('painPointsGrid').querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.painChecked[cb.dataset.ppKey] = cb.checked;
        cb.closest('.pp-check').classList.toggle('done', cb.checked);
        savePainChecked();
        showToast(cb.checked ? '已标记核验完成' : '已取消完成标记');
      });
    });
  }

  // -------------------------------------------------------------------------
  // TAB 2: FIVE PERIODS TOP 100 (500.csv)
  // -------------------------------------------------------------------------
  async function ensurePeriodsInit() {
    if (!state.p500Loaded) {
      $('p500StatusText').textContent = '正在加载五期 Top100 分片…';
      state.periodsMeta = await fetchJson(state.activeBrand.periodsMetaFile);
      const chunks = await Promise.all(state.periodsMeta.chunks.map((c) => fetchJson(c.file)));
      state.p500Items = chunks.flat();
      state.p500Loaded = true;

      const cats = [...new Set(state.p500Items.map((x) => x.cat).filter(Boolean))].sort();
      $('p500Cat').innerHTML = '<option value="">全部叶子类目</option>' + cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
      renderPeriodChips();
    }
    renderPeriods();
  }

  function renderPeriodChips() {
    const periods = state.periodsMeta?.periods || [];
    const root = $('periodChips');
    root.innerHTML = periods.map((p) =>
      `<button type="button" class="chip" data-pd="${esc(p.period)}" aria-pressed="${state.p500Period === p.period}">${esc(p.period)} (${p.rows} · $${p.totalRev10kUSD}万)</button>`
    ).join('') + `<button type="button" class="chip" data-pd="all" aria-pressed="${state.p500Period === 'all'}">全部 5 期明细 (500行 · 勿合并汇总)</button>`;

    root.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        state.p500Period = b.dataset.pd;
        state.p500Page = 1;
        renderPeriodChips();
        renderPeriods();
      });
    });
  }

  function getFilteredPeriods() {
    const q = state.p500Search.trim().toLowerCase();
    const [pMin, pMax] = state.p500Price ? state.p500Price.split('-').map(Number) : [null, null];
    const list = state.p500Items.filter((it) => {
      if (state.p500Period !== 'all' && it.pd !== state.p500Period) return false;
      if (state.p500Cat && it.cat !== state.p500Cat) return false;
      if (pMin !== null && (it.p === null || it.p < pMin || it.p > pMax)) return false;
      if (q && !`${it.a} ${it.par} ${it.t} ${it.slr} ${it.cat}`.toLowerCase().includes(q)) return false;
      return true;
    });
    list.sort((a, b) => {
      switch (state.p500Sort) {
        case 'rev-desc': return (b.rv ?? -1) - (a.rv ?? -1);
        case 'sales-desc': return (b.s ?? -1) - (a.s ?? -1);
        case 'price-asc': return (a.p ?? 9999) - (b.p ?? 9999);
        case 'reviews-desc': return (b.rc ?? -1) - (a.rc ?? -1);
        default: return a.pd.localeCompare(b.pd) || (a.pos ?? 999) - (b.pos ?? 999);
      }
    });
    return list;
  }

  function renderPeriods() {
    const filtered = getFilteredPeriods();
    const pageSize = Math.min(24, Math.max(1, Number(state.p500PageSize) || 24));
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (state.p500Page > totalPages) state.p500Page = totalPages;
    const start = (state.p500Page - 1) * pageSize;
    const pageItems = filtered.slice(start, start + pageSize);

    $('p500StatusText').textContent = `期次 [${state.p500Period}] 命中 ${filtered.length} 条 · 第 ${filtered.length ? start + 1 : 0}–${start + pageItems.length} 条（每页上限 ≤24）`;
    renderPagination($('p500Pagination'), state.p500Page, totalPages, (p) => { state.p500Page = p; renderPeriods(); });

    const showThumbs = state.p500ShowThumbs;
    $('p500Content').innerHTML = `<div class="table-wrap"><table class="dt">
      <thead><tr>
        ${showThumbs ? '<th>商品图</th>' : ''}
        <th>期次 · 排名</th>
        <th>ASIN / 标题 / 规格</th>
        <th class="num">售价</th>
        <th class="num">估算月销</th>
        <th class="num">月营收</th>
        <th class="num">评分 / 评论</th>
        <th class="num">FBA / 增速</th>
      </tr></thead>
      <tbody>${pageItems.map((it) => `<tr data-p500-key="${esc(it.pd)}:${esc(it.pos)}:${esc(it.a)}">
        ${showThumbs ? `<td>${renderThumb(it.img, it.t, 'sm')}</td>` : ''}
        <td><span class="tag tag-muted">${esc(it.pd)}</span> <b>#${it.pos}</b></td>
        <td class="cell-title"><div class="t-main">${esc(it.t)}</div><div class="t-sub">${esc(it.a)} · 父体 ${esc(it.par)} · ${esc(it.cat)}</div></td>
        <td class="num">${fmtUsd(it.p)}</td>
        <td class="num">${fmtNum(it.s)}</td>
        <td class="num">${fmtUsd(it.rv, 0)}</td>
        <td class="num">${it.rt ?? '—'} ★ / ${fmtNum(it.rc)}</td>
        <td class="num">${fmtUsd(it.fba)} · ${it.sg !== null ? `${it.sg > 0 ? '+' : ''}${it.sg}%` : '—'}</td>
      </tr>`).join('')}</tbody>
    </table></div>`;

    $('p500Content').querySelectorAll('[data-p500-key]').forEach((row) => {
      row.addEventListener('click', () => {
        const [pd, pos, a] = row.dataset.p500Key.split(':');
        const it = pageItems.find((x) => x.pd === pd && String(x.pos) === pos && x.a === a);
        if (it) openPeriodDrawer(it);
      });
    });
  }

  function openPeriodDrawer(it) {
    $('drawerTitle').textContent = `${it.pd} #${it.pos} · ${it.a}`;
    $('drawerBody').innerHTML = `
      <div class="drawer-hero">
        ${renderThumb(it.img, it.t, 'lg')}
        <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px">
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <span class="tag tag-b">${esc(it.pd)} · 排名 #${it.pos}</span>
            <span class="tag tag-muted">${esc(it.cat)}</span>
          </div>
          <div style="font-weight:700;font-size:14.5px;line-height:1.4">${esc(it.t)}</div>
          <div style="font-size:12px;color:var(--muted)">类目：${esc(it.np)}</div>
          <div><a class="btn pri" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">打开亚马逊商品页 ↗</a></div>
        </div>
      </div>
      <div class="kv-grid">
        <div class="kv-item"><span>ASIN / 父体</span><b>${esc(it.a)} / ${esc(it.par)}</b></div>
        <div class="kv-item"><span>SKU / 变体数</span><b>${esc(it.sku || '—')} · ${it.var ?? '—'} 个</b></div>
        <div class="kv-item"><span>售价 / FBA</span><b>${fmtUsd(it.p)} / ${fmtUsd(it.fba)}</b></div>
        <div class="kv-item"><span>估算月销 / 月营收</span><b>${fmtNum(it.s)} / ${fmtUsd(it.rv, 0)}</b></div>
        <div class="kv-item"><span>子体角标 / 评分</span><b>${fmtNum(it.u)} · ${it.rt ?? '—'} ★ (${fmtNum(it.rc)})</b></div>
        <div class="kv-item"><span>BSR / 增速</span><b>#${fmtNum(it.bsr)} · ${it.sg !== null ? `${it.sg}%` : '—'}</b></div>
        <div class="kv-item"><span>卖家 / 归属地</span><b>${esc(it.slr)} (${esc(it.sn)})</b></div>
        <div class="kv-item"><span>包装重 / 上架日</span><b>${esc(it.pw || '—')} · ${esc(it.dt || '—')}</b></div>
      </div>
      <div class="scope-note">口径提示：代表性变体估算值（representative_variant），同父体多子体销量不可累加。</div>
    `;
    $('drawerBackdrop').hidden = false;
  }

  // -------------------------------------------------------------------------
  // TAB 3: CATALOG (1,710) & AMAZON GLOBAL INDEX (98)
  // -------------------------------------------------------------------------
  async function ensureCatalogInit() {
    if (!state.catLoaded) {
      $('catStatusText').textContent = '正在加载官网目录分片与全球站索引…';
      const [meta, amz] = await Promise.all([
        fetchJson(state.activeBrand.catalogMetaFile),
        fetchJson(state.activeBrand.amazonGlobalFile),
      ]);
      state.catalogMeta = meta;
      state.amzData = amz;
      const chunks = await Promise.all(meta.chunks.map((c) => fetchJson(c.file)));
      state.catItems = chunks.flat();
      state.catLoaded = true;

      $('catFilter').innerHTML = '<option value="">全部中文栏目 (1,710)</option>' +
        (meta.categories || []).map((c) => `<option value="${esc(c.name)}">${esc(c.name)} (${c.count})</option>`).join('');
      $('amzMktFilter').innerHTML = '<option value="">全部境外市场 (98)</option>' +
        (amz.markets || []).map((m) => `<option value="${esc(m.market)}">${esc(m.market)} (${m.count})</option>`).join('');
    }
    renderCatalog();
    renderAmazonGlobal();
  }

  function renderCatalog() {
    if (!state.catLoaded) return;
    const q = state.catSearch.trim().toLowerCase();
    const list = state.catItems.filter((it) => {
      if (state.catFilter && it.cn !== state.catFilter) return false;
      if (state.catAmzFilter === 'has-asin' && !it.a) return false;
      if (state.catAmzFilter === 'no-asin' && it.a) return false;
      if (q && !`${it.t} ${it.a} ${it.cat} ${it.cn}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const pageSize = 24;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (state.catPage > totalPages) state.catPage = totalPages;
    const start = (state.catPage - 1) * pageSize;
    const pageItems = list.slice(start, start + pageSize);

    $('catStatusText').textContent = `官网记录命中 ${fmtNum(list.length)} / ${fmtNum(state.catItems.length)} 条 · 第 ${list.length ? start + 1 : 0}–${start + pageItems.length} 条`;
    renderPagination($('catPagination'), state.catPage, totalPages, (p) => { state.catPage = p; renderCatalog(); });

    const showThumbs = state.catShowThumbs;
    $('catContent').innerHTML = `<div class="table-wrap"><table class="dt">
      <thead><tr>${showThumbs ? '<th>产品图</th>' : ''}<th>中文栏目 / 英文类目</th><th>产品标题</th><th class="num">网页标价</th><th>ASIN / 官网</th></tr></thead>
      <tbody>${pageItems.map((it) => `<tr>
        ${showThumbs ? `<td>${renderThumb(it.img, it.t, 'sm')}</td>` : ''}
        <td><span class="tag tag-muted">${esc(it.cn)}</span><div style="font-size:11px;color:var(--muted)">${esc(it.cat)}</div></td>
        <td class="cell-title"><div class="t-main">${esc(it.t)}</div></td>
        <td class="num">${esc(it.p || '—')}</td>
        <td>
          ${it.a ? `<a class="tag tag-a" href="https://www.amazon.com/dp/${esc(it.a)}" target="_blank" rel="noopener noreferrer">${esc(it.a)} ↗</a>` : '<span class="tag tag-muted">未确认 ASIN</span>'}
          <a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer" style="margin-left:6px;font-size:12px">官网 ↗</a>
        </td>
      </tr>`).join('')}</tbody>
    </table></div>`;
  }

  function renderAmazonGlobal() {
    if (!state.amzData) return;
    const list = (state.amzData.items || []).filter((x) => !state.amzMkt || x.mkt === state.amzMkt);
    const pageSize = 24;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (state.amzPage > totalPages) state.amzPage = totalPages;
    const start = (state.amzPage - 1) * pageSize;
    const pageItems = list.slice(start, start + pageSize);

    $('amzStatusText').textContent = `境外索引命中 ${list.length} 条 · 第 ${list.length ? start + 1 : 0}–${start + pageItems.length} 条`;
    renderPagination($('amzPagination'), state.amzPage, totalPages, (p) => { state.amzPage = p; renderAmazonGlobal(); });

    $('amzContent').innerHTML = `<div class="table-wrap"><table class="dt">
      <thead><tr><th>市场</th><th>ASIN</th><th>商品标题</th><th>证据边界</th></tr></thead>
      <tbody>${pageItems.map((x) => `<tr>
        <td><span class="tag tag-b">${esc(x.mkt)}</span></td>
        <td><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.a)} ↗</a></td>
        <td class="cell-title"><div class="t-main">${esc(x.t)}</div></td>
        <td style="font-size:12px;color:var(--muted)">${esc(x.ev)}</td>
      </tr>`).join('')}</tbody>
    </table></div>`;
  }

  function switchTab(nextTab) {
    state.tab = nextTab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === nextTab ? 'true' : 'false'));
    ['overview', 'periods', 'catalog'].forEach((t) => { $(`panel-${t}`).hidden = t !== nextTab; });
    if (nextTab === 'periods') ensurePeriodsInit();
    if (nextTab === 'catalog') ensureCatalogInit();
  }

  function wireControls() {
    document.querySelectorAll('.tab-btn').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));

    $('p500ShowThumbs').addEventListener('change', (e) => { state.p500ShowThumbs = e.target.checked; renderPeriods(); });
    $('p500PageSize').addEventListener('change', (e) => { state.p500PageSize = Number(e.target.value); state.p500Page = 1; renderPeriods(); });
    $('p500Search').addEventListener('input', (e) => { state.p500Search = e.target.value; state.p500Page = 1; renderPeriods(); });
    $('p500Cat').addEventListener('change', (e) => { state.p500Cat = e.target.value; state.p500Page = 1; renderPeriods(); });
    $('p500Price').addEventListener('change', (e) => { state.p500Price = e.target.value; state.p500Page = 1; renderPeriods(); });
    $('p500Sort').addEventListener('change', (e) => { state.p500Sort = e.target.value; state.p500Page = 1; renderPeriods(); });

    $('catShowThumbs').addEventListener('change', (e) => { state.catShowThumbs = e.target.checked; renderCatalog(); });
    $('catSearch').addEventListener('input', (e) => { state.catSearch = e.target.value; state.catPage = 1; renderCatalog(); });
    $('catFilter').addEventListener('change', (e) => { state.catFilter = e.target.value; state.catPage = 1; renderCatalog(); });
    $('catAmzFilter').addEventListener('change', (e) => { state.catAmzFilter = e.target.value; state.catPage = 1; renderCatalog(); });
    $('amzMktFilter').addEventListener('change', (e) => { state.amzMkt = e.target.value; state.amzPage = 1; renderAmazonGlobal(); });

    $('drawerCloseBtn').addEventListener('click', () => { $('drawerBackdrop').hidden = true; });
    $('drawerBackdrop').addEventListener('click', (e) => { if (e.target === $('drawerBackdrop')) $('drawerBackdrop').hidden = true; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('drawerBackdrop').hidden) $('drawerBackdrop').hidden = true; });
  }

  async function init() {
    initTheme();
    loadPainChecked();
    wireControls();
    try {
      state.registry = await fetchJson('data/brands.json');
      state.activeBrand = state.registry.brands[0];
      renderBrandBar();
      state.overview = await fetchJson(state.activeBrand.overviewFile);
      renderHeaderKpis();
      renderOverview();
    } catch (err) {
      $('overviewContent').innerHTML = `<div class="empty-state">数据加载失败：${esc(err.message)}</div>`;
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
