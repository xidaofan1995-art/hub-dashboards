#!/usr/bin/env node
/**
 * Line 2: overseas-competitors (出海与供应链 · 独立竞争对手研究)
 * Multi-brand directory architecture: data/brands.json + brands/<slug>/...
 * Strictly read-only on D:\AI_Projects\SellerSprite\Sooez\
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_SOURCE_DIR = 'D:/AI_Projects/SellerSprite/Sooez';
const BASE_DIR = path.resolve(__dirname, '..');
const MAX_CHUNK_BYTES = 240000;

function parseCSV(text) {
  const clean = String(text || '').replace(/^\uFEFF/, '');
  if (!clean.trim()) return [];
  const rows = [];
  let row = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQ) {
      if (ch === '"') {
        if (clean[i + 1] === '"') { cur += '"'; i++; }
        else inQ = false;
      } else cur += ch;
    } else {
      if (ch === '"') inQ = true;
      else if (ch === ',') { row.push(cur); cur = ''; }
      else if (ch === '\r') {
        if (clean[i + 1] === '\n') i++;
        row.push(cur); rows.push(row); row = []; cur = '';
      } else if (ch === '\n') {
        row.push(cur); rows.push(row); row = []; cur = '';
      } else cur += ch;
    }
  }
  if (cur.length > 0 || row.length > 0) { row.push(cur); rows.push(row); }
  if (rows.length === 0) return [];
  const header = rows[0].map((h) => h.trim());
  const out = [];
  for (let r = 1; r < rows.length; r++) {
    const line = rows[r];
    if (!line.some((cell) => cell !== '')) continue;
    const obj = {};
    for (let c = 0; c < header.length; c++) obj[header[c]] = line[c] !== undefined ? line[c] : '';
    out.push(obj);
  }
  return out;
}

function readCSV(sourceDir, relPath) {
  return parseCSV(fs.readFileSync(path.join(sourceDir, relPath), 'utf8'));
}

function numOrNull(val, { allowNegative = false } = {}) {
  if (val === null || val === undefined) return null;
  const s = String(val).trim().replace(/,/g, '').replace(/^\$/, '').replace(/%$/, '');
  if (!s || s === '—' || s === '-' || s.toLowerCase() === 'null' || s.toLowerCase() === 'nan') return null;
  const n = Number(s);
  if (!Number.isFinite(n)) return null;
  if (!allowNegative && n < 0) return null;
  return n;
}

function intOrNull(val, opts) {
  const n = numOrNull(val, opts);
  return n === null ? null : Math.round(n);
}

function roundTo(val, d = 2) {
  if (val === null || val === undefined || !Number.isFinite(val)) return null;
  const p = 10 ** d;
  return Math.round(val * p) / p;
}

function normalizeImageUrl(url) {
  const s = String(url || '').trim();
  if (!s || s.startsWith('data:')) return '';
  if (/amazon\.[a-z.]+\/images\//i.test(s) || /ssl-images-amazon\.com\/images\//i.test(s)) {
    const replaced = s.replace(/(\._[^/]+_\.)(jpg|jpeg|png|webp)(\?.*)?$/i, '._AC_US200_.jpg');
    if (replaced !== s) return replaced;
    if (/\/images\/I\/[^./]+\.(jpg|jpeg|png|webp)$/i.test(s)) {
      return s.replace(/\.(jpg|jpeg|png|webp)$/i, '._AC_US200_.jpg');
    }
  }
  return s;
}

function chunkArray(items, prefix, initialTake = 300) {
  const chunks = [];
  let idx = 0;
  let ci = 0;
  while (idx < items.length) {
    let take = Math.min(initialTake, items.length - idx);
    let slice = items.slice(idx, idx + take);
    let json = JSON.stringify(slice);
    while (Buffer.byteLength(json, 'utf8') > MAX_CHUNK_BYTES && take > 20) {
      take = Math.floor(take * 0.8);
      slice = items.slice(idx, idx + take);
      json = JSON.stringify(slice);
    }
    if (Buffer.byteLength(json, 'utf8') > MAX_CHUNK_BYTES) {
      throw new Error(`Chunk ${prefix}-${ci} exceeds ${MAX_CHUNK_BYTES} bytes`);
    }
    const filename = `${prefix}-${String(ci).padStart(2, '0')}.json`;
    chunks.push({ index: ci, filename, count: slice.length, bytes: Buffer.byteLength(json, 'utf8'), json });
    idx += take;
    ci++;
  }
  return chunks;
}

export function buildCompetitors({ sourceDir = DEFAULT_SOURCE_DIR, baseDir = BASE_DIR } = {}) {
  const sooezDir = path.join(baseDir, 'brands/sooez');
  const reportsDir = path.join(baseDir, 'reports/sooez');
  fs.mkdirSync(path.join(baseDir, 'data'), { recursive: true });
  fs.mkdirSync(sooezDir, { recursive: true });
  fs.mkdirSync(reportsDir, { recursive: true });

  // 1. Copy HTML reports safely (never touching source)
  const latestHtml = fs.readFileSync(path.join(sourceDir, 'Sooez-US-20261223.html'), 'utf8');
  fs.writeFileSync(path.join(reportsDir, 'Sooez-US-20261223.html'), latestHtml);

  let legacyHtml = fs.readFileSync(path.join(sourceDir, 'sooez.html'), 'utf8');
  legacyHtml = legacyHtml
    .replace('href="../archive/V4/index.html">返回五站点工作台</a>', 'href="../../">返回竞争对手研究看板</a>')
    .replace('href="../archive/V4/sooez-data.zip"', 'href="../../brands/sooez/overview.json" target="_blank"')
    .replace('下载完整数据包', '查看 Sooez JSON 摘要');
  fs.writeFileSync(path.join(reportsDir, 'sooez.html'), legacyHtml);

  // 2. Parse CSV datasets
  const rows500 = readCSV(sourceDir, '500.csv');
  const scenarioRows = readCSV(sourceDir, 'scenario.csv');
  const amazonRows = readCSV(sourceDir, 'public/amazon.csv');
  const catalogRows = readCSV(sourceDir, 'public/catalog.csv');
  const channelsRows = readCSV(sourceDir, 'public/channels.csv');
  const sourcesRows = readCSV(sourceDir, 'public/sources.csv');
  const a4Rows = readCSV(sourceDir, 'public/Sooez-A4-US-20261218.csv');

  // 3. Period summaries from 500.csv (strictly by period, NOT merged as 500 unique products)
  const periodOrder = ['202508', '202511', '202608', '202611', 'recent'];
  const periodLabels = {
    '202508': '2025 年 8 月（返校季）',
    '202511': '2025 年 11 月（黑五网一）',
    '202608': '2026 年 8 月（返校季）',
    '202611': '2026 年 11 月（黑五网一）',
    'recent': '近 30 天（与 202611 重叠）',
  };
  const periodSummary = periodOrder.map((p) => {
    const sub = rows500.filter((r) => r.period === p);
    const totalRev = sub.reduce((s, r) => s + (numOrNull(r.monthlyRevenue) || 0), 0);
    const totalSales = sub.reduce((s, r) => s + (intOrNull(r.monthlySales) || 0), 0);
    const uniqueAsins = new Set(sub.map((r) => r.asin).filter(Boolean)).size;
    // Parent dedup keeping highest revenue per parent
    const byParent = new Map();
    for (const r of sub) {
      const pk = r.parent || r.asin;
      const rev = numOrNull(r.monthlyRevenue) || 0;
      if (!byParent.has(pk) || rev > byParent.get(pk)) byParent.set(pk, rev);
    }
    const dedupRev = [...byParent.values()].reduce((a, b) => a + b, 0);
    const prices = sub.map((r) => numOrNull(r.price)).filter((x) => x !== null).sort((a, b) => a - b);
    const medianPrice = prices.length ? prices[Math.floor(prices.length / 2)] : null;
    return {
      period: p,
      label: periodLabels[p] || p,
      rows: sub.length,
      uniqueAsins,
      uniqueParents: byParent.size,
      totalRevUSD: roundTo(totalRev, 2),
      totalRev10kUSD: roundTo(totalRev / 10000, 2),
      dedupParentRev10kUSD: roundTo(dedupRev / 10000, 2),
      totalSales,
      medianPriceUSD: medianPrice,
    };
  });

  // 4. Compact 500.csv records & chunk < 240 KB
  const items500 = rows500.map((r) => {
    const nlp = String(r.nodeLabelPath || '');
    const cat = nlp.split(':').pop()?.trim() || nlp.split(':')[0]?.trim() || '未分类';
    return {
      pd: r.period,
      pos: intOrNull(r.position),
      a: r.asin,
      par: r.parent,
      t: r.title,
      sku: r.sku,
      p: roundTo(numOrNull(r.price), 2),
      s: intOrNull(r.monthlySales),
      rv: roundTo(numOrNull(r.monthlyRevenue), 2),
      u: intOrNull(r.amzUnit),
      rt: roundTo(numOrNull(r.rating), 1),
      rc: intOrNull(r.reviewCount),
      bsr: intOrNull(r.bsr),
      fba: roundTo(numOrNull(r.fba), 2),
      slr: r.sellerName,
      sn: r.sellerNation,
      cat,
      np: nlp,
      sg: roundTo(numOrNull(r.salesGrowth, { allowNegative: true }), 1),
      var: intOrNull(r.variations),
      dt: r.availableDate,
      pw: r.pkgWeight,
      img: normalizeImageUrl(r.imageUrl),
      url: `https://www.amazon.com/dp/${r.asin}`,
    };
  });
  const periodChunks = chunkArray(items500, 'p500-chunk', 220);

  // 5. Compact catalog.csv (1,710 site records) & chunk < 240 KB
  const catSummaryMap = new Map();
  const catalogItems = catalogRows.map((r) => {
    const cnCat = r['中文栏目'] || r.category || '未分类';
    catSummaryMap.set(cnCat, (catSummaryMap.get(cnCat) || 0) + 1);
    return {
      cat: r.category,
      cn: cnCat,
      t: r.title,
      p: r.price,
      pn: roundTo(numOrNull(r.price), 2),
      a: r.ASIN || '',
      amz: r.Amazon || '',
      url: r.url,
      img: normalizeImageUrl(r.image),
    };
  });
  const catalogChunks = chunkArray(catalogItems, 'cat-chunk', 420);
  const catalogCategories = [...catSummaryMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));

  // 6. Amazon 14-market search index (98 records)
  const amazonItems = amazonRows.map((r) => ({
    mkt: r['市场'],
    a: r.ASIN,
    t: r['标题'],
    url: r['链接'],
    ev: r['证据'],
  }));
  const marketCounts = {};
  for (const x of amazonItems) marketCounts[x.mkt] = (marketCounts[x.mkt] || 0) + 1;

  // 7. Scenario, A4 mesh pouch benchmark, channels, sources, and Pain-point checklist
  const scenario = scenarioRows.map((r) => ({
    month: intOrNull(r.month),
    orig10k: roundTo(numOrNull(r.original_10k_USD), 2),
    rev10k: roundTo(numOrNull(r.revised_10k_USD), 2),
    source: r.revised_source,
  }));

  const a4Benchmark = a4Rows.map((r) => ({
    asin: r.asin,
    brand: r.brand,
    title: r.title,
    pcs: intOrNull(r['件数']),
    perBagUSD: roundTo(numOrNull(r['单袋售价USD']), 3),
    price: roundTo(numOrNull(r.price), 2),
    fba: roundTo(numOrNull(r.fba), 2),
    fbaRatio: roundTo((numOrNull(r['配送费率']) ?? 0) * 100, 1),
    baseUSD: roundTo(numOrNull(r['基准其他成本上限USD']), 2),
    stressUSD: roundTo(numOrNull(r['压力其他成本上限USD']), 2),
    monthlySales: intOrNull(r.monthlySales),
    rating: roundTo(numOrNull(r.rating), 1),
    reviewCount: intOrNull(r.reviewCount),
    sellerNation: r.sellerNation,
    imageUrl: normalizeImageUrl(r.imageUrl),
    url: r.url,
  }));

  const channels = channelsRows.map((r) => ({
    channel: r['渠道'],
    clue: r['线索'],
    boundary: r['边界'],
    url: r['链接'],
  }));

  const sources = sourcesRows.map((r) => ({
    evidence: r['证据'],
    url: r['链接'],
  }));

  // Count keyword matches in catalog & 500 for pain-point verification context
  const countMatches = (re) => ({
    catalogHits: catalogItems.filter((x) => re.test(`${x.t} ${x.cat} ${x.cn}`)).length,
    top100RecentHits: items500.filter((x) => x.pd === 'recent' && re.test(`${x.t} ${x.np}`)).length,
  });

  const painPointsChecklist = [
    {
      id: 'pp-index',
      focus: '索引（Index Dividers / Tabs）',
      stats: countMatches(/divider|index|tab/i),
      hypothesis: '标准活页/文件夹索引页常出现标签纸折损、透明插袋撕裂、孔位与美标 3-Ring/A4 错位问题；在 A4/Letter 混用场景易产生退货差评。',
      verifyTasks: [
        '抽检 Amazon 美站 Top 竞品（Binder Dividers / Tabs）近 90 天 1–3 星评论，统计撕裂/孔位/尺寸投诉占比',
        '比对 Sooez 官网 Index 栏目材质克重（PP 厚度 mm）与美标 Letter (8.5×11") 适配度',
        '验证双面可书写/可擦除 Tab 与彩色索引加厚边条是否可形成差异化卖点',
      ],
    },
    {
      id: 'pp-refill',
      focus: '活页补充件（Binder Pouches / Loose-leaf Refills）',
      stats: countMatches(/binder|pouch|loose|refill|zipper|sheet protector/i),
      hypothesis: 'Sooez 在 Binder Pouches（活页收纳袋）与 A4 网格拉链袋体量极大，但高频低星痛点集中在拉链头卡顿/脱齿、PVC 粘连打印油墨、打孔环撕裂。',
      verifyTasks: [
        '对照 Sooez-A4-US-20261218.csv（JARLINK 24件装单袋 $0.666，压力上限仅 $0.91），评估单件成本极限与高客单组合策略',
        '核验无酸/防粘墨（Archival-safe / Acid-free PP）与加厚金属拉链头的真实采购差价',
        '统计活页补充袋与活页本捆绑售卖的退换货边界（孔距 3-ring vs 6-ring A5/A4）',
      ],
    },
    {
      id: 'pp-clipboard',
      focus: '夹板配件（Clipboard / Clamp Accessories）',
      stats: countMatches(/clipboard|clamp|clip|storage clipboard/i),
      hypothesis: '带收纳仓写字板（Storage Clipboard）与重型夹板夹具是医护/仓库/教学刚需，但塑料卡扣断裂、板夹弹簧回弹乏力、A4/Letter 纸张夹持滑脱是主要差评源。',
      verifyTasks: [
        '拆解 Sooez 500.csv 中 Clipboard 类目代表变体的定价带、FBA 体积重占比与评论痛点',
        '测试高弹性不锈钢低轮廓夹（Low-profile Clip）与防摔 TPE 包边对大件退货率的改善幅度',
        '核查是否有外观专利限制，评估「夹板 + 索引隔板 + 笔槽」一体化模块化套件可行性',
      ],
    },
  ];

  // 8. Write Sooez data files
  const overviewPayload = {
    slug: 'sooez',
    name: 'Sooez（小橘子电子商务）',
    englishName: 'SOOEZ',
    company: '深圳市小橘子电子商务有限公司',
    legalRepPublic: '郑海桥（公开索引所列，未核验全部店铺主体）',
    snapshot: '2026-12-23',
    boundaries: [
      '500.csv 为 5 个期次（202508 / 202511 / 202608 / 202611 / recent）各前 100 条汇总，必须按期统计，严禁将 500 行当作 500 个独立商品累加。',
      'recent 为采集日前近 30 天快照，与 202611 存在时段重叠；月销为代表性变体第三方估算（representative_variant），同父体多子体勿相加。',
      '年度情景（scenario.csv）中仅 8 月（$796.43 万）与 11 月（$292.76 万）来自 SellerSprite 实采，其余月份（含 10 月、12 月）为假设演算，约 4.09 亿元 GMV 不可作为已验证财报区间，亦未估实际利润。',
      'catalog.csv（1,710 条）为官网站点记录非独立 SKU 数；amazon.csv（98 条）为 14 个境外站点搜索索引线索，非实时库存与销量证明。',
    ],
    reports: [
      { title: 'Sooez 美国站深度研究报告（2026-12-23 最新版）', path: 'reports/sooez/Sooez-US-20261223.html', badge: '推荐阅读' },
      { title: 'Sooez 多渠道与官网目录早期分析版（2026-12-23）', path: 'reports/sooez/sooez.html', badge: '渠道对照' },
    ],
    periodSummary,
    yoySummary: {
      augRaw: { from2025: 769.06, to2026: 796.43, pct: '+3.6%' },
      novRaw: { from2025: 280.64, to2026: 292.76, pct: '+4.3%' },
      augDedupPct: '+4.5%',
      novDedupPct: '+7.4%',
      annualRevisedUS100_10kUSD: roundTo(scenario.reduce((s, x) => s + (x.rev10k || 0), 0), 2),
      annualOrigUS100_10kUSD: roundTo(scenario.reduce((s, x) => s + (x.orig10k || 0), 0), 2),
    },
    scenario,
    a4Benchmark,
    channels,
    sources,
    catalogCategories,
    amazonMarketsSummary: Object.entries(marketCounts).sort((a, b) => b[1] - a[1]).map(([market, count]) => ({ market, count })),
    painPointsChecklist,
    counts: {
      rows500: items500.length,
      catalogTotal: catalogItems.length,
      amazonGlobal: amazonItems.length,
      a4Benchmark: a4Benchmark.length,
      channels: channels.length,
      sources: sources.length,
    },
  };

  const periodsDir = path.join(sooezDir, 'periods');
  fs.mkdirSync(periodsDir, { recursive: true });
  for (const f of fs.readdirSync(periodsDir)) if (f.endsWith('.json')) fs.unlinkSync(path.join(periodsDir, f));
  for (const c of periodChunks) fs.writeFileSync(path.join(periodsDir, c.filename), c.json);

  const catDir = path.join(sooezDir, 'catalog');
  fs.mkdirSync(catDir, { recursive: true });
  for (const f of fs.readdirSync(catDir)) if (f.endsWith('.json')) fs.unlinkSync(path.join(catDir, f));
  for (const c of catalogChunks) fs.writeFileSync(path.join(catDir, c.filename), c.json);

  fs.writeFileSync(path.join(sooezDir, 'overview.json'), JSON.stringify(overviewPayload));
  fs.writeFileSync(path.join(sooezDir, 'periods-meta.json'), JSON.stringify({
    total: items500.length,
    periods: periodSummary,
    chunks: periodChunks.map(({ index, filename, count, bytes }) => ({ index, file: `brands/sooez/periods/${filename}`, count, bytes })),
  }, null, 2));
  fs.writeFileSync(path.join(sooezDir, 'catalog-meta.json'), JSON.stringify({
    total: catalogItems.length,
    categories: catalogCategories,
    chunks: catalogChunks.map(({ index, filename, count, bytes }) => ({ index, file: `brands/sooez/catalog/${filename}`, count, bytes })),
  }, null, 2));
  fs.writeFileSync(path.join(sooezDir, 'amazon-global.json'), JSON.stringify({
    total: amazonItems.length,
    markets: overviewPayload.amazonMarketsSummary,
    items: amazonItems,
  }));

  // 9. Multi-brand registry data/brands.json
  const brandsRegistry = {
    version: '1.0.0',
    businessDomain: '出海与供应链 · 独立竞争对手研究',
    updatedAt: new Date().toISOString(),
    isolationPolicy: '独立竞争对手品牌目录，与个人选品候选池（sellersprite-us）及智能家居对标（hw-amazon-smarthome）严格隔离',
    brands: [
      {
        slug: 'sooez',
        name: 'Sooez（小橘子电子商务）',
        sector: '办公收纳 · 文件夹 · 网格袋 · 文具出海',
        status: '已入库（首期标杆）',
        snapshot: '2026-12-23',
        headlineMetric: 'US Top100 年化情景 ~$4,559万 · 8月同比 +3.6%',
        overviewFile: 'brands/sooez/overview.json',
        periodsMetaFile: 'brands/sooez/periods-meta.json',
        catalogMetaFile: 'brands/sooez/catalog-meta.json',
        amazonGlobalFile: 'brands/sooez/amazon-global.json',
      },
    ],
  };
  fs.writeFileSync(path.join(baseDir, 'data/brands.json'), JSON.stringify(brandsRegistry, null, 2));

  return {
    line: 'overseas-competitors',
    brand: 'sooez',
    counts: overviewPayload.counts,
    sizes: {
      brandsBytes: fs.statSync(path.join(baseDir, 'data/brands.json')).size,
      overviewBytes: fs.statSync(path.join(sooezDir, 'overview.json')).size,
      firstScreenBytes: fs.statSync(path.join(baseDir, 'data/brands.json')).size + fs.statSync(path.join(sooezDir, 'overview.json')).size,
      amazonGlobalBytes: fs.statSync(path.join(sooezDir, 'amazon-global.json')).size,
      maxPeriodChunkBytes: Math.max(...periodChunks.map((c) => c.bytes)),
      maxCatalogChunkBytes: Math.max(...catalogChunks.map((c) => c.bytes)),
    },
  };
}

if (path.resolve(process.argv[1] || '') === __filename) {
  console.log(JSON.stringify(buildCompetitors(), null, 2));
}
