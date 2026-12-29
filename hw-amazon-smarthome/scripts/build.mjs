#!/usr/bin/env node
/**
 * Line 3: hw-amazon-smarthome (智能硬件 · 智能家居亚马逊出海对标 / 麦乐克方向)
 * Strictly read-only on D:\AI_Projects\SellerSprite\
 * Isolates ONLY Smart Home data; excludes all personal hardware & Sooez.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_SOURCE_DIR = 'D:/AI_Projects/SellerSprite';
const DEFAULT_DATA_DIR = path.resolve(__dirname, '../data');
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
  const s = String(val).trim().replace(/,/g, '').replace(/%$/, '');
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

function boolVal(v) {
  if (typeof v === 'boolean') return v;
  const s = String(v ?? '').trim().toLowerCase();
  return s === 'true' || s === '1' || s === 'yes';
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

function topCategoryOf(nodeLabelPath) {
  if (!nodeLabelPath) return '未分类';
  return String(nodeLabelPath).split(':')[0].trim() || '未分类';
}

function parseJsonArraySafe(s) {
  try {
    const arr = JSON.parse(String(s || '[]'));
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function chunkArray(items, prefix, initialTake = 320) {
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

const SMART_SEEDS = new Set([
  'smart home hub', 'temperature sensor', 'freezer alarm', 'smart plug energy monitoring',
  'co2 monitor', 'smart smoke detector', 'garage door sensor', 'soil moisture meter',
  'wifi thermometer', 'matter smart plug', 'natural gas detector', 'presence sensor',
  'door sensor', 'occupancy sensor', 'smart button', 'humidity sensor',
  'smart water shut off valve', 'water leak sensor', 'smart relay', 'zigbee motion sensor',
  'camera mount', 'mailbox alert', 'smart irrigation controller', 'driveway alarm',
  'indoor air quality monitor', 'motion sensor switch', 'sump pump alarm',
  'smart blinds', 'matter motion sensor',
]);

const SMART_TREND_WORDS = new Set([
  'presence sensor', 'occupancy sensor', 'zigbee motion sensor', 'matter motion sensor',
  'motion sensor switch', 'door sensor', 'garage door sensor', 'mailbox alert',
  'water leak sensor', 'smart water shut off valve', 'water leak detector wifi', 'sump pump alarm',
  'freezer alarm', 'wifi thermometer', 'temperature sensor', 'humidity sensor',
  'co2 monitor', 'indoor air quality monitor', 'smart smoke detector', 'natural gas detector',
  'driveway alarm', 'soil moisture meter', 'smart irrigation controller', 'smart button',
  'smart relay', 'smart plug with energy monitoring', 'matter smart plug', 'smart home hub',
  'smart blinds', 'camera mount',
]);

function classifySmartTrack(item) {
  const hay = `${item.query || ''} ${item.title || ''}`.toLowerCase();
  if (/presence|mmwave|radar|fp2|fp300|fp400/.test(hay)) return '存在感知/雷达';
  if (/motion|pir|occupancy|vacancy|driveway|door|window|garage/.test(hay)) return '安防/门窗/PIR';
  if (/leak|water|shut off|sump/.test(hay)) return '漏水与水阀安防';
  if (/air|pm2\.5|co2|voc|smoke|gas|weather|temp|humid|thermometer|freezer|soil/.test(hay)) return '环境/气体/温湿度传感';
  return '中枢/开关/生态配件';
}

function buildSmartTop5(oppItems) {
  const byAsin = new Map(oppItems.map((x) => [x.asin, x]));
  const specs = [
    {
      asin: 'B0BXWZMQJ3',
      rank: 1,
      track: '存在感知 / 60GHz mmWave',
      headline: 'Aqara FP2 毫米波存在传感器（静坐漏检与分区干扰标杆）',
      definitionClue: '60GHz 多区存在感知 + HomeKit/HA/Alexa 生态直连；2,570 条评论中低星高度聚焦「静坐阅读误关灯」「风扇/空调干扰」「多区校准复杂」，是麦乐克 60GHz 雷达算法与固件校准最直接的工程对标样本。',
      evidence: 'smart7(mmwave radar sensor) · $57.99 · 6月销量 [356–543] · 最新 588 · 3.6★(2,570评) · base $27.26 / stress $20.42',
      ceiling: '基准上限 $27.26 ｜ 压力上限 $20.42',
      risks: '3.6★ 低评分体现高退货风险；Matter/Wi-Fi 连接与安装引导若不做傻瓜化向导，客服与退货成本将吞噬硬件毛利。',
      eliminateIf: '无法解决静坐微动识别（呼吸心跳微多普勒阈值）或整机 BOM+FCC/UL 认证摊销 > $20.42。',
    },
    {
      asin: 'B0GTLBBTQF',
      rank: 2,
      track: '存在感知 / Zigbee 新代际',
      headline: 'Aqara FP400 多区空间存在传感器（新品放量与早鸟痛点）',
      definitionClue: '新品上市即冲至月销 1,166（6月区间 640–989），客单价 $67.99，压力成本上限 $24.74，但评分仅 3.6★（29 评）。验证消费者愿意为「免繁琐布线+多区空间识别」支付高溢价，但稳定性仍是第一死穴。',
      evidence: 'smart0/zigbee presence sensor · $67.99 · 月销 1,166 · 3.6★(29评) · base $32.76 / stress $24.74',
      ceiling: '基准上限 $32.76 ｜ 压力上限 $24.74',
      risks: '样本上架周期短（样本不足提示），需观察 3–6 个月固件迭代后的评分走势与生态绑定锁死风险。',
      eliminateIf: '目标合作方案缺乏 Matter over Thread / Zigbee 3.0 稳定栈或核心感知模组功耗/发热超标。',
    },
    {
      asin: 'B0BZV1XG6Y',
      rank: 3,
      track: '环境传感 / PM2.5',
      headline: 'GoveeLife 智能 PM2.5 空气质量监测仪（低波动稳态标杆）',
      definitionClue: '麦乐克在光学粉尘/气体传感器的核心能力直接匹配方向：6 个月销量 885–1,469（中位 1,248，最新 1,710），「波动较小」且 4.4★(1,076评)，证明可视化空气质量监测+智能联动具备极稳需求底盘。',
      evidence: 'smart(pm2.5 monitor) · $45.99 · 6月销量 [885–1,469] · 最新 1,710 · 4.4★(1,076评) · base $20.65 / stress $15.23',
      ceiling: '基准上限 $20.65 ｜ 压力上限 $15.23',
      risks: '激光 PM2.5 模组积灰漂移、风扇噪音投诉；需核实是否需叠加 VOC/CO₂ 复合传感以避开 $45 价格红海。',
      eliminateIf: '光学传感模组+屏幕+Wi-Fi MCU BOM 超过 $15.23，或传感器寿命衰减引发 6 个月后差评集中爆发。',
    },
    {
      asin: 'B0CF26PLJR',
      rank: 4,
      track: '气体传感 / NDIR CO₂',
      headline: 'NDIR CO₂ 监测仪（高单价低评分技术破局点）',
      definitionClue: 'NDIR 真红外二氧化碳检测月销达 931（$45.99，压力上限 $15.40），但头部竞品评分仅 3.7★(242评)，典型痛点为读数漂移、自动校准逻辑反直觉及无本地阈值告警。麦乐克 NDIR 模组若能提供出厂多点校准与低功耗 e-ink 方案，存在体验代差。',
      evidence: 'smart(ndir co2 monitor) · $45.99 · 月销 931 · 3.7★(242评) · base $20.82 / stress $15.40',
      ceiling: '基准上限 $20.82 ｜ 压力上限 $15.40',
      risks: 'ABC 自动基线校准在密闭卧室反而导致基线漂移；若采用假 CO₂（TVOC 推算 eCO₂）会遭专业用户 1 星反噬。',
      eliminateIf: 'NDIR 传感器采购成本占 BOM 过高导致整机突破 $15.40，或无法支持手动+ABC 双校准模式。',
    },
    {
      asin: 'B09WQPJBTQ',
      rank: 5,
      track: '安防传感 / 漏水多装包',
      headline: 'Aqara Zigbee 漏水传感器 3 件套（高频多装与低功耗模板）',
      definitionClue: '3-Pack 组合策略将客单拉升至 $39.59（月销 2,531，3,704 评），压力上限 $12.63。漏水+温湿度+门窗构成全屋低功耗传感基座；同时参考 B0GGMNQXDB（5 年电池寿命独立漏水报警器，4.6★，月销 1,137），「免网关+超长续航+高分贝本地声光+App 推送」是极具确定性的硬件定义。',
      evidence: 'smart(zigbee water leak sensor) · $39.59 · 月销 2,531 · 4.2★(3,704评) · base $17.30 / stress $12.63',
      ceiling: '基准上限 $17.30 ｜ 压力上限 $12.63',
      risks: 'IP67 密封壳体胶封良率、电极氧化误报、纽扣/AAA 电池待机漏电流控制；多装包退货常因网关不兼容引起。',
      eliminateIf: '3 件装含 IP67 注塑+Zigbee/Matter 模组超 $12.63，或低功耗休眠电流 > 15µA 导致续航不足 2 年。',
    },
  ];

  return specs.map((s) => {
    const item = byAsin.get(s.asin);
    return {
      ...s,
      title: item?.title || '',
      brand: item?.brand || '',
      price: item?.price ?? null,
      monthlySales: item?.monthlySales ?? null,
      rating: item?.rating ?? null,
      reviewCount: item?.reviewCount ?? null,
      baseUSD: item?.baseUSD ?? null,
      stressUSD: item?.stressUSD ?? null,
      imageUrl: item?.imageUrl || '',
      url: item?.url || `https://www.amazon.com/dp/${s.asin}`,
    };
  });
}

export function buildSmartHomeLine({ sourceDir = DEFAULT_SOURCE_DIR, dataDir = DEFAULT_DATA_DIR } = {}) {
  const oppRows = readCSV(sourceDir, 'analysis/opportunities.csv');
  const histRows = readCSV(sourceDir, 'analysis/history.csv');
  const stressRows = readCSV(sourceDir, 'analysis/cost_stress.csv');
  const dlogRows = readCSV(sourceDir, 'analysis/decision_log.csv');
  const quoteRows = readCSV(sourceDir, 'analysis/quote_template.csv');

  const groupsRows = readCSV(sourceDir, 'analysis/groups.csv');
  const kwSigRows = readCSV(sourceDir, 'analysis/keyword_signals.csv');
  const kwTrendRows = readCSV(sourceDir, 'analysis/keyword_trends.csv');
  const sameAsinRows = readCSV(sourceDir, 'analysis/same_asin.csv');
  const crossMarketRows = readCSV(sourceDir, 'analysis/cross_market.csv');
  const vocRows = readCSV(sourceDir, 'analysis/VOC.csv');
  const reviewLinksRows = readCSV(sourceDir, 'analysis/review_links.csv');

  const allUSRows = readCSV(sourceDir, 'products/all_US.csv');
  const allWorldRows = readCSV(sourceDir, 'products/all_world.csv');
  const rankUSRows = readCSV(sourceDir, 'products/rank_US.csv');
  const rankWorldRows = readCSV(sourceDir, 'products/rank_world.csv');

  const mmMarketRows = readCSV(sourceDir, 'mmWave/market-sample.csv');
  const mmTrendRows = readCSV(sourceDir, 'mmWave/search-trends.csv');
  const mmFpTrendRows = readCSV(sourceDir, 'mmWave/archive/trend_mmwave_presence_sensor_and_FP300.csv');
  const mmKwRows = readCSV(sourceDir, 'mmWave/archive/keywords.csv');
  const mmProdRows = readCSV(sourceDir, 'mmWave/archive/products.csv');
  const mmReviewRows = readCSV(sourceDir, 'mmWave/archive/reviews.csv');

  // 1. Identify Smart Home ASINs strictly
  const groupRoute = new Map(groupsRows.map((g) => [g.group, g.route]));
  const smartUsAsins = new Set();
  const asinGroupsUS = new Map();
  for (const r of rankUSRows) {
    const rt = groupRoute.get(r.group);
    if (rt === '智能' || rt === '品牌') {
      smartUsAsins.add(r.asin);
      if (!asinGroupsUS.has(r.asin)) asinGroupsUS.set(r.asin, []);
      asinGroupsUS.get(r.asin).push(r.group);
    }
  }
  for (const r of allUSRows) {
    if (r.route === '智能' || r.route === '品牌') smartUsAsins.add(r.asin);
  }
  const smartOpps = oppRows.filter((r) => r.line === '智能家居');
  if (smartOpps.length !== 45) {
    throw new Error(`Expected 45 smart home opportunities, got ${smartOpps.length}`);
  }
  const smartOppSet = new Set(smartOpps.map((r) => r.asin));
  for (const a of smartOppSet) smartUsAsins.add(a);

  const isSmartWorldGroup = (g) => {
    const m = String(g || '').match(/^(?:DE|FR|JP|UK)(\d+)$/);
    return m ? Number(m[1]) <= 11 : false;
  };
  const smartWorldKeys = new Set();
  const smartWorldAsins = new Set();
  for (const r of rankWorldRows) {
    if (isSmartWorldGroup(r.group)) {
      smartWorldKeys.add(`${r.market}:${r.asin}`);
      smartWorldAsins.add(r.asin);
    }
  }
  for (const r of allWorldRows) {
    if (isSmartWorldGroup(r.group)) {
      smartWorldKeys.add(`${r.market}:${r.asin}`);
      smartWorldAsins.add(r.asin);
    }
  }

  // 2. Build 45 Smart Home opportunities
  const histByAsin = new Map();
  for (const h of histRows) {
    if (!smartOppSet.has(h.id)) continue;
    if (!histByAsin.has(h.id)) histByAsin.set(h.id, []);
    histByAsin.get(h.id).push({
      m: h.month,
      ps: intOrNull(h.parentSales),
      cs: intOrNull(h.childSales),
      p: roundTo(numOrNull(h.price), 2),
      r: roundTo(numOrNull(h.rating), 1),
      rv: intOrNull(h.reviews),
    });
  }
  for (const arr of histByAsin.values()) arr.sort((a, b) => a.m.localeCompare(b.m));

  const stressByAsin = new Map();
  for (const s of stressRows) {
    if (s.line !== '智能家居' || !smartOppSet.has(s.asin)) continue;
    if (!stressByAsin.has(s.asin)) stressByAsin.set(s.asin, []);
    stressByAsin.get(s.asin).push([
      numOrNull(s.priceMultiplier),
      numOrNull(s.TACoS),
      roundTo(numOrNull(s.otherCostCeilingUSD), 2),
    ]);
  }

  const dlogByAsin = new Map();
  for (const d of dlogRows) {
    if (d.line === '智能家居' && smartOppSet.has(d.asin)) dlogByAsin.set(d.asin, d);
  }
  const quoteByAsin = new Map();
  for (const q of quoteRows) {
    if (q.line === '智能家居' && smartOppSet.has(q.asin)) quoteByAsin.set(q.asin, q);
  }
  const rlinksByAsin = new Map();
  for (const rl of reviewLinksRows) {
    if (rl.line !== '智能家居') continue;
    if (!rlinksByAsin.has(rl.asin)) rlinksByAsin.set(rl.asin, []);
    rlinksByAsin.get(rl.asin).push({
      topic: rl.topic,
      star: intOrNull(rl.star),
      title: rl.title,
      test: rl.test,
    });
  }

  const oppItems = smartOpps.map((r) => {
    const dl = dlogByAsin.get(r.asin);
    const qt = quoteByAsin.get(r.asin);
    return {
      asin: r.asin,
      parent: r.parent,
      market: r.market,
      route: r.route,
      group: r.group,
      query: r.query,
      track: classifySmartTrack(r),
      title: r.title,
      brand: r.brand,
      sku: r.sku,
      price: roundTo(numOrNull(r.price), 2),
      currency: r.currency || 'USD',
      fba: roundTo(numOrNull(r.fba), 2),
      monthlySales: intOrNull(r.monthlySales),
      monthlyRevenue: roundTo(numOrNull(r.monthlyRevenue), 0),
      monthlySalesScope: r.monthlySalesScope || 'representative_variant',
      amzUnit: intOrNull(r.amzUnit),
      amzUnitDate: r.amzUnitDate,
      rating: roundTo(numOrNull(r.rating), 1),
      reviewCount: intOrNull(r.reviewCount),
      childReviewCount: intOrNull(r.childReviewCount),
      availableDate: r.availableDate,
      variations: intOrNull(r.variations),
      bsr: intOrNull(r.bsr),
      topCategory: topCategoryOf(r.nodeLabelPath),
      nodeLabelPath: r.nodeLabelPath,
      sellerName: r.sellerName,
      sellerNation: r.sellerNation,
      sellers: intOrNull(r.sellers),
      fulfillment: r.fulfillment,
      weight: r.weight,
      pkgWeight: r.pkgWeight,
      pkgDimensions: r.pkgDimensions,
      salesGrowth: roundTo(numOrNull(r.salesGrowth, { allowNegative: true }), 1),
      netG: roundTo(numOrNull(r.netG), 1),
      grossG: roundTo(numOrNull(r.grossG), 1),
      status: r.status,
      valid: boolVal(r.valid),
      risk: r.risk,
      baseUSD: roundTo(numOrNull(r.baseUSD), 2),
      stressUSD: roundTo(numOrNull(r.stressUSD), 2),
      signal: r.signal,
      decision: r.decision,
      median6: roundTo(numOrNull(r.median6), 1),
      floor6: intOrNull(r.floor6),
      peak6: intOrNull(r.peak6),
      sales6: parseJsonArraySafe(r.sales6),
      prices6: parseJsonArraySafe(r.prices6),
      units6: parseJsonArraySafe(r.units6),
      vocHits: (rlinksByAsin.get(r.asin) || []).length,
      imageUrl: normalizeImageUrl(r.imageUrl),
      url: r.url || `https://www.amazon.com/dp/${r.asin}`,
      hist: histByAsin.get(r.asin) || [],
      stress: stressByAsin.get(r.asin) || [],
      rlinks: rlinksByAsin.get(r.asin) || [],
      dlog: dl ? {
        status: dl.status,
        lowStar: dl.lowStarSample,
        needs: dl.needs,
        nextReview: dl.nextReview,
        conclusion: dl.conclusion,
      } : null,
      qt: qt ? {
        ipCheck: qt.ipCheck,
        compliance: qt.compliance,
        evidence: qt.evidence,
        decision: qt.decision,
      } : null,
    };
  });

  const oppSummary = oppItems.map((it) => ({
    asin: it.asin,
    parent: it.parent,
    market: it.market,
    route: it.route,
    group: it.group,
    query: it.query,
    track: it.track,
    title: it.title,
    brand: it.brand,
    price: it.price,
    fba: it.fba,
    monthlySales: it.monthlySales,
    amzUnit: it.amzUnit,
    rating: it.rating,
    reviewCount: it.reviewCount,
    bsr: it.bsr,
    topCategory: it.topCategory,
    sellerName: it.sellerName,
    sellerNation: it.sellerNation,
    netG: it.netG,
    grossG: it.grossG,
    risk: it.risk,
    baseUSD: it.baseUSD,
    stressUSD: it.stressUSD,
    signal: it.signal,
    decision: it.decision,
    median6: it.median6,
    floor6: it.floor6,
    peak6: it.peak6,
    sales6: it.sales6,
    vocHits: it.vocHits,
    imageUrl: it.imageUrl,
    url: it.url,
  }));

  const oppDetailsByAsin = {};
  for (const it of oppItems) {
    oppDetailsByAsin[it.asin] = {
      sku: it.sku,
      currency: it.currency,
      monthlyRevenue: it.monthlyRevenue,
      monthlySalesScope: it.monthlySalesScope,
      amzUnitDate: it.amzUnitDate,
      childReviewCount: it.childReviewCount,
      availableDate: it.availableDate,
      variations: it.variations,
      nodeLabelPath: it.nodeLabelPath,
      sellers: it.sellers,
      fulfillment: it.fulfillment,
      weight: it.weight,
      pkgWeight: it.pkgWeight,
      pkgDimensions: it.pkgDimensions,
      salesGrowth: it.salesGrowth,
      status: it.status,
      prices6: it.prices6,
      units6: it.units6,
      hist: it.hist,
      stress: it.stress,
      rlinks: it.rlinks,
      dlog: it.dlog,
      qt: it.qt,
    };
  }

  const top5 = buildSmartTop5(oppItems);
  const opportunitiesPayload = {
    snapshot: '2026-12-23',
    line: '智能家居',
    partnerFocus: '麦乐克（传感器/安防/存在感知产品定义对标）',
    count: oppSummary.length,
    top5,
    items: oppSummary,
  };
  const opportunitiesDetailPayload = {
    snapshot: '2026-12-23',
    line: '智能家居',
    details: oppDetailsByAsin,
  };

  // Preserve decisions.json
  const decPath = path.join(dataDir, 'decisions.json');
  const existingDec = fs.existsSync(decPath) ? JSON.parse(fs.readFileSync(decPath, 'utf8')) : {};
  const decisions = { ...existingDec };
  for (const it of oppItems) {
    if (!decisions[it.asin]) {
      decisions[it.asin] = {
        priority: it.signal === '波动较小' ? 'A 重点拆解' : 'B 深度对标',
        verifyStatus: '待拆解对标',
        hwNotes: '',
        partnerNotes: '',
        updatedAt: '2026-12-23',
      };
    }
  }

  // 3. Multi-market Smart Home full catalog (US + DE/FR/JP/UK)
  const smartCatalogMap = new Map();
  const compactCatalog = (r, market) => {
    const price = roundTo(numOrNull(r.price), 2);
    const fba = roundTo(numOrNull(r.fba), 2);
    const fr = price && fba ? roundTo((fba / price) * 100, 1) : null;
    const nlp = String(r.nodeLabelPath || '').trim();
    return {
      a: r.asin,
      m: market,
      rt: r.route,
      g: r.group,
      q: r.query,
      t: r.title,
      b: r.brand,
      p: price,
      cur: r.currency || (market === 'US' ? 'USD' : ''),
      s: intOrNull(r.monthlySales),
      rv: roundTo(numOrNull(r.monthlyRevenue), 0),
      rtg: roundTo(numOrNull(r.rating), 1),
      rc: intOrNull(r.reviewCount),
      bsr: intOrNull(r.bsr),
      fba,
      fr,
      cat: topCategoryOf(nlp),
      np: nlp,
      sn: r.sellerNation,
      slr: r.sellerName,
      fl: r.fulfillment,
      par: r.parent,
      st: r.status,
      vl: boolVal(r.valid) ? 1 : 0,
      sc: boolVal(r.screened) ? 1 : 0,
      o45: smartOppSet.has(r.asin) ? 1 : 0,
      u: intOrNull(r.amzUnit),
      ng: roundTo(numOrNull(r.netG), 1),
      gg: roundTo(numOrNull(r.grossG), 1),
      sg: roundTo(numOrNull(r.salesGrowth, { allowNegative: true }), 1),
      var: intOrNull(r.variations),
      dt: r.availableDate,
      pw: r.pkgWeight,
      pd: r.pkgDimensions,
      bu: roundTo(numOrNull(r.baseUSD), 2),
      su: roundTo(numOrNull(r.stressUSD), 2),
      img: normalizeImageUrl(r.imageUrl),
      url: r.url,
    };
  };

  for (const r of allUSRows) {
    if (!r.asin || !smartUsAsins.has(r.asin)) continue;
    const key = `US:${r.asin}`;
    if (!smartCatalogMap.has(key)) smartCatalogMap.set(key, compactCatalog(r, 'US'));
  }
  for (const r of allWorldRows) {
    if (!r.asin || (!isSmartWorldGroup(r.group) && !smartWorldKeys.has(`${r.market}:${r.asin}`))) continue;
    const key = `${r.market}:${r.asin}`;
    if (!smartCatalogMap.has(key)) smartCatalogMap.set(key, compactCatalog(r, r.market));
  }

  const catalogItems = [...smartCatalogMap.values()].sort((x, y) => {
    const sx = x.s ?? -1;
    const sy = y.s ?? -1;
    if (sy !== sx) return sy - sx;
    return x.a.localeCompare(y.a);
  });

  const uniqueAsinCount = new Set(catalogItems.map((x) => x.a)).size;
  const marketCounts = {};
  const brandCounts = {};
  const routeCounts = {};
  for (const it of catalogItems) {
    marketCounts[it.m] = (marketCounts[it.m] || 0) + 1;
    if (it.b) brandCounts[it.b] = (brandCounts[it.b] || 0) + 1;
    routeCounts[it.rt] = (routeCounts[it.rt] || 0) + 1;
  }

  const catalogChunks = chunkArray(catalogItems, 'chunk', 310);
  const catalogMeta = {
    totalRecords: catalogItems.length,
    uniqueAsins: uniqueAsinCount,
    markets: Object.entries(marketCounts).sort((a, b) => b[1] - a[1]).map(([code, count]) => ({ code, count })),
    routes: Object.entries(routeCounts).sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count })),
    brands: Object.entries(brandCounts).sort((a, b) => b[1] - a[1]).slice(0, 35).map(([name, count]) => ({ name, count })),
    chunks: catalogChunks.map(({ index, filename, count, bytes }) => ({ index, file: `catalog/${filename}`, count, bytes })),
  };

  // 4. mmWave Complete Module (20 hosts, 36m search trend, FP300 trend, keywords, 100 reviews)
  const mmProdMap = new Map(mmProdRows.map((p) => [p.asin, p]));
  const mmProducts = mmMarketRows.map((r) => {
    const asin = r['ASIN'];
    const mp = mmProdMap.get(asin);
    return {
      brand: r['品牌'],
      label: r['型号或规格'],
      asin,
      price: roundTo(numOrNull(r['价格 USD']), 2),
      monthlySales: intOrNull(r['近30天估算销量（同父体勿加总）']),
      rating: roundTo(numOrNull(r['评分']), 1),
      reviewCount: intOrNull(r['评分数']),
      parent: r['父 ASIN'],
      primary: boolVal(r['合并视图选用']),
      availableDate: mp?.availableDate || '',
      imageUrl: normalizeImageUrl(mp?.imageUrl || ''),
      url: `https://www.amazon.com/dp/${asin}`,
    };
  });

  const mmTrend36 = mmTrendRows.map((r) => ({
    month: r['美国站 mmwave presence sensor 月份'],
    searchVolume: intOrNull(r['搜索量']),
    purchaseVolume: intOrNull(r['购买量']),
    purchaseRate: roundTo((numOrNull(r['购买率（小数）']) ?? 0) * 100, 2),
    yearlyGrowth: roundTo((numOrNull(r['搜索量同比（小数）'], { allowNegative: true }) ?? 0) * 100, 1),
  }));

  const mmFp300Trend = mmFpTrendRows.map((r) => ({
    month: r.month,
    searchVolume: intOrNull(r.searchVolume),
    purchaseVolume: intOrNull(r.purchaseVolume),
    parentSales: intOrNull(r.parentSales),
    childSales: intOrNull(r.childSales),
    price: roundTo(numOrNull(r.price), 2),
    rating: roundTo(numOrNull(r.rating), 1),
    reviews: intOrNull(r.reviews),
  }));

  const mmKeywords = mmKwRows.map((r) => ({
    keyword: r.keyword,
    searchVolume: intOrNull(r.searchVolume),
    purchaseVolume: intOrNull(r.purchaseVolume),
    purchaseRate: roundTo((numOrNull(r.purchaseRate) ?? 0) * 100, 2),
    avgPrice: roundTo(numOrNull(r.avgPrice), 2),
    supplyDemandRatio: roundTo(numOrNull(r.supplyDemandRatio), 2),
    status: r.resultStatus,
  }));

  const mmReviews = mmReviewRows.map((r) => {
    const mp = mmProducts.find((p) => p.asin === r.asin || p.parent === r.parent);
    return {
      id: r.reviewId,
      asin: r.asin,
      parent: r.parent,
      model: mp ? `${mp.brand} ${mp.label}` : r.asin,
      date: String(r.date || '').slice(0, 10),
      star: intOrNull(r.star),
      verified: boolVal(r.verified),
      vine: boolVal(r.vine),
      likes: intOrNull(r.likes),
      title: r.title,
      content: r.content,
    };
  });

  const mmwavePayload = {
    title: '毫米波人体存在传感器 · 美国站专题研究（全套 20 主机 + 36 月趋势 + FP300 + 100 评论）',
    snapshot: '2026-12-17',
    kpis: {
      coreKeyword: 'mmwave presence sensor',
      monthlySearchVolume: 3069,
      searchYoY: 88.2,
      parentAsins: 15,
      totalRecords: mmProducts.length,
      brandsCount: new Set(mmProducts.map((p) => p.brand)).size,
      reviewsSampled: mmReviews.length,
      lowStarCount: mmReviews.filter((r) => (r.star ?? 5) <= 2).length,
    },
    trend36: mmTrend36,
    fp300Trend: mmFp300Trend,
    keywords: mmKeywords,
    products: mmProducts,
    reviews: mmReviews,
  };

  // 5. VOC (46) + review_links (29) + Cross-market (48) + Same ASIN (smart) + Groups (201) + Keywords (smart)
  const vocPayload = {
    warning: '重要边界：以下 46 条 VOC 为早期低星样本抽样，测试建议与用户反馈分列，严禁由样本比例推算整机或品类故障率。',
    vocCount: vocRows.length,
    reviewLinksCount: reviewLinksRows.filter((r) => r.line === '智能家居').length,
    voc: vocRows.map((v) => ({
      topic: v.topic,
      test: v.test,
      id: v.reviewId,
      m: v.market,
      asin: v.asin,
      parent: v.parent,
      date: String(v.date || '').slice(0, 10),
      star: intOrNull(v.star),
      verified: boolVal(v.verified),
      vine: boolVal(v.vine),
      title: v.title,
      content: v.content,
    })),
    reviewLinks: reviewLinksRows
      .filter((r) => r.line === '智能家居')
      .map((r) => ({
        asin: r.asin,
        group: r.group,
        topic: r.topic,
        star: intOrNull(r.star),
        id: r.reviewId,
        title: r.title,
        test: r.test,
        signal: r.signal,
        sales6: parseJsonArraySafe(r.sales6),
        prices6: parseJsonArraySafe(r.prices6),
      })),
  };

  const smartGroups = groupsRows
    .filter((g) => g.route === '智能' || g.route === '品牌' || (g.route === '跨站' && isSmartWorldGroup(g.group)))
    .map((g) => ({
      g: g.group,
      m: g.market,
      rt: g.route,
      q: g.query,
      n: intOrNull(g.n),
      v: intOrNull(g.valid),
      mp: roundTo(numOrNull(g.medianPrice), 2),
      ms: intOrNull(g.medianSales),
      mr: intOrNull(g.medianRatings),
      t3b: roundTo(numOrNull(g.top3BrandPct), 1),
      amz: roundTo(numOrNull(g.amazonPct), 1),
      ns: roundTo(numOrNull(g.newSalesPct), 1),
    }));

  const smartCrossMarket = crossMarketRows
    .filter((c) => isSmartWorldGroup(c.group))
    .map((c) => ({
      th: c.theme,
      g: c.group,
      m: c.market,
      q: c.query,
      n: intOrNull(c.n),
      v: intOrNull(c.valid),
      mp: roundTo(numOrNull(c.medianPrice), 2),
      ms: intOrNull(c.medianSales),
      t3b: roundTo(numOrNull(c.top3BrandPct), 1),
      ns: roundTo(numOrNull(c.newSalesPct), 1),
    }));

  const smartSameAsin = sameAsinRows
    .filter((s) => smartUsAsins.has(s.asin) || smartWorldAsins.has(s.asin))
    .map((s) => ({
      a: s.asin,
      m: s.market,
      b: s.brand,
      t: s.title,
      cur: s.currency,
      p: roundTo(numOrNull(s.price), 2),
      s: intOrNull(s.monthlySales),
      u: intOrNull(s.amzUnit),
      slr: s.sellerName,
      st: s.status,
      img: normalizeImageUrl(s.imageUrl),
      url: s.url,
    }));

  const smartKwSignals = kwSigRows
    .filter((k) => SMART_SEEDS.has(k.seed))
    .map((k) => ({
      kw: k.keyword,
      cn: k.keywordCn,
      sd: k.seed,
      sv: intOrNull(k.searchVolume),
      pv: intOrNull(k.purchaseVolume),
      comp: intOrNull(k.competition),
      mcr: roundTo((numOrNull(k.monopolyClickRate) ?? 0) * 100, 1),
      ppc: roundTo(numOrNull(k.exactPpc), 2),
      sg: roundTo((numOrNull(k.searchesGrowth, { allowNegative: true }) ?? 0) * 100, 1),
      td: intOrNull(k.titleDensity),
    }));

  const smartKwTrends = kwTrendRows
    .filter((k) => SMART_TREND_WORDS.has(k.word))
    .map((k) => ({
      word: k.word,
      juneNov: intOrNull(k.juneNov),
      nov: intOrNull(k.nov),
      prior: intOrNull(k.prior),
      pct: roundTo(numOrNull(k.pct, { allowNegative: true }), 2),
    }));

  const crossGroupsPayload = {
    groups: smartGroups,
    crossMarket: smartCrossMarket,
    keywordSignals: smartKwSignals,
    keywordTrends: smartKwTrends,
  };
  const sameAsinChunks = chunkArray(smartSameAsin, 'same-chunk', 400);

  // 6. Manifest
  const manifest = {
    version: '1.0.0',
    line: 'hw-amazon-smarthome',
    businessDomain: '智能硬件 · 智能家居亚马逊出海对标（麦乐克方向）',
    marketplace: 'US + DE/FR/JP/UK',
    latestSnapshot: '2026-12-23',
    updatedAt: new Date().toISOString(),
    isolationPolicy: '仅承载智能家居 45 款对标、毫米波专题及 US/DE/FR/JP/UK 智能家居样本；严格隔离个人选品 55 款及 Sooez 数据',
    counts: {
      opportunities: oppItems.length,
      top5: top5.length,
      decisions: Object.keys(decisions).length,
      catalogRecords: catalogItems.length,
      catalogUniqueAsins: uniqueAsinCount,
      catalogChunks: catalogChunks.length,
      mmwaveProducts: mmProducts.length,
      mmwaveReviews: mmReviews.length,
      vocSamples: vocRows.length,
      reviewLinks: vocPayload.reviewLinksCount,
      groups: smartGroups.length,
      crossMarketRows: smartCrossMarket.length,
      sameAsinRows: smartSameAsin.length,
      sameAsinUnique: new Set(smartSameAsin.map((x) => x.a)).size,
      sameAsinChunks: sameAsinChunks.length,
      keywordSignals: smartKwSignals.length,
      keywordTrends: smartKwTrends.length,
    },
  };

  fs.mkdirSync(dataDir, { recursive: true });
  const staleCross = path.join(dataDir, 'cross-market.json');
  if (fs.existsSync(staleCross)) fs.unlinkSync(staleCross);

  fs.writeFileSync(path.join(dataDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  fs.writeFileSync(path.join(dataDir, 'opportunities.json'), JSON.stringify(opportunitiesPayload));
  fs.writeFileSync(path.join(dataDir, 'opportunities-detail.json'), JSON.stringify(opportunitiesDetailPayload));
  fs.writeFileSync(path.join(dataDir, 'decisions.json'), JSON.stringify(decisions, null, 2));
  fs.writeFileSync(path.join(dataDir, 'mmwave.json'), JSON.stringify(mmwavePayload));
  fs.writeFileSync(path.join(dataDir, 'voc.json'), JSON.stringify(vocPayload));
  fs.writeFileSync(path.join(dataDir, 'cross-groups-kw.json'), JSON.stringify(crossGroupsPayload));
  fs.writeFileSync(path.join(dataDir, 'same-asin-meta.json'), JSON.stringify({
    total: smartSameAsin.length,
    uniqueAsins: manifest.counts.sameAsinUnique,
    chunks: sameAsinChunks.map(({ index, filename, count, bytes }) => ({ index, file: `same/${filename}`, count, bytes })),
  }, null, 2));
  fs.writeFileSync(path.join(dataDir, 'catalog-meta.json'), JSON.stringify(catalogMeta, null, 2));

  const sameDir = path.join(dataDir, 'same');
  fs.mkdirSync(sameDir, { recursive: true });
  for (const f of fs.readdirSync(sameDir)) if (f.endsWith('.json')) fs.unlinkSync(path.join(sameDir, f));
  for (const c of sameAsinChunks) fs.writeFileSync(path.join(sameDir, c.filename), c.json);

  const catDir = path.join(dataDir, 'catalog');
  fs.mkdirSync(catDir, { recursive: true });
  for (const f of fs.readdirSync(catDir)) if (f.endsWith('.json')) fs.unlinkSync(path.join(catDir, f));
  for (const c of catalogChunks) fs.writeFileSync(path.join(catDir, c.filename), c.json);

  const manifestBytes = fs.statSync(path.join(dataDir, 'manifest.json')).size;
  const oppBytes = fs.statSync(path.join(dataDir, 'opportunities.json')).size;
  const decBytes = fs.statSync(path.join(dataDir, 'decisions.json')).size;

  return {
    line: 'hw-amazon-smarthome',
    counts: manifest.counts,
    sizes: {
      manifestBytes,
      opportunitiesBytes: oppBytes,
      decisionsBytes: decBytes,
      firstScreenBytes: manifestBytes + oppBytes + decBytes,
      opportunitiesDetailBytes: fs.statSync(path.join(dataDir, 'opportunities-detail.json')).size,
      mmwaveBytes: fs.statSync(path.join(dataDir, 'mmwave.json')).size,
      vocBytes: fs.statSync(path.join(dataDir, 'voc.json')).size,
      crossGroupsKwBytes: fs.statSync(path.join(dataDir, 'cross-groups-kw.json')).size,
      maxSameAsinChunkBytes: Math.max(...sameAsinChunks.map((c) => c.bytes)),
      maxCatalogChunkBytes: Math.max(...catalogChunks.map((c) => c.bytes)),
    },
  };
}

if (path.resolve(process.argv[1] || '') === __filename) {
  console.log(JSON.stringify(buildSmartHomeLine(), null, 2));
}
