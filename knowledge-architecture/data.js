/* ==========================================================================
   14 域权威知识体系总看板 · 全量数据底座
   保持零信息损耗：覆盖 5 条绑定业务工作流路由、14 个权威领域、
   6 段 AI 工作流下钻、双提示词模板、8 个法规/标准时间节点与反哺台账。
   ========================================================================== */

window.KA_DATA = (function () {
  "use strict";

  const SEMANTIC_META = {
    cobalt: {
      label: "系统与产品主干",
      hex: "#1D4ED8",
      tint: "rgba(29, 78, 216, 0.03)"
    },
    teal: {
      label: "硬件工程与质量",
      hex: "#0F766E",
      tint: "rgba(15, 118, 110, 0.03)"
    },
    amber: {
      label: "商业、供应链与贸易",
      hex: "#9A5B13",
      tint: "rgba(154, 91, 19, 0.035)"
    },
    indigo: {
      label: "AI 架构、自动化与可视化",
      hex: "#4338CA",
      tint: "rgba(67, 56, 202, 0.03)"
    },
    slate: {
      label: "法规合规、调研与 UX",
      hex: "#334155",
      tint: "rgba(51, 65, 85, 0.03)"
    }
  };

  const TIER_META = [
    {
      id: "A",
      name: "A 层 · 核心主干",
      badge: "A 层主干 · 4 域",
      summary: "跨项目高频复用的底层方法论骨架，负责产品立项、项目交付、系统工程架构与供应链底盘。",
      order: [1, 2, 3, 8]
    },
    {
      id: "B",
      name: "B 层 · 权威骨架",
      badge: "B 层骨架 · 5 域",
      summary: "面向硬件 NPI 质量、自动化流程治理、跨境贸易、市场情报与全球准入法规的专项硬核标准。",
      order: [5, 7, 9, 11, 14]
    },
    {
      id: "C",
      name: "C 层 · 按需组合",
      badge: "C 层按需 · 5 域",
      summary: "随核心业务演化动态挂载的前沿能力模块（其中方向 4 已升级为当前 P1 核心主干）。",
      order: [4, 6, 10, 12, 13]
    }
  ];

  const WORKFLOWS = [
    {
      id: "hw-pipeline",
      code: "W1",
      priority: "P0 方法论底座",
      name: "智能硬件交付流水线",
      tagline: "从机会筛选到量产放行的端到端门控与质量防呆骨架",
      primaryIds: [1, 2],
      pluginIds: [7, 14],
      ruleNote: "并发约束：主干固定 方向 1 + 方向 2；单次任务外挂仅二选一（量产/品质选 方向 7，出口准入/认证选 方向 14）。",
      semantic: "cobalt",
      compositePrompt: `你现在作为「智能硬件交付流水线（P0 方法论底座）」的首席架构与交付顾问，请严格按「2 主干 + 1 外挂」规则为我的硬件交付任务生成可执行工作流：

1. 权威主干锚定（必选 2 项）：
   - [方向 1] PDMA BoK 第 3 版 / 手册第 4 版（Stage-Gate 0–5 阶段门评审、组合优先级、商业论证）
   - [方向 2] PMI PMBOK® 第 8 版 + 2026 新版 PMP ECO（人员 33% / 过程 41% / 商业环境 26%，预测+敏捷混合裁剪、WBS/RACI/风险台账）
2. 外挂挂载（按当前阶段二选一，不得同时堆叠）：
   - 选项 A [方向 7] AIAG APQP 第 3 版 & Control Plan 第 1 版（2024.3）+ ASQ CQE 第 5 版 + IPC-A-610J（EVT/DVT/PVT、DFMEA/PFMEA、AQL 抽检与控制计划）
   - 选项 B [方向 14] 欧盟 RED / CRA（2026.9 上报生效、2027.12 全面强制）+ FCC Part 15 + IAPP AIGP/CIPP + WIPO（无线认证、网络弹性与专利 FTO）
3. 轻量化裁剪与输出要求：
   - 面向个人/小团队高密度执行，拒绝官僚式长文档，每个阶段仅保留「准入条件、核心检查清单、红线盲区防呆、最小可执行交付物（MVD）」。
   - 请先询问我当前所处的阶段（如立项/EVT/DVT/试产/合规）及选用的外挂，然后直接输出结构化工作流表、Gate 检查清单与下一步动作。`
    },
    {
      id: "eink-monitor",
      code: "W2",
      priority: "P0 旗舰软硬云端 AI 载体",
      name: "水墨屏环境检测仪",
      tagline: "端-边-云协同、低功耗系统工程与水墨屏交互的标杆样板",
      primaryIds: [3, 4],
      pluginIds: [13, 6],
      ruleNote: "并发约束：主干固定 方向 3 + 方向 4；单次任务外挂二选一（算 BOM/模具/LTV 选 方向 13，做水墨屏刷新/交互体验选 方向 6）。",
      semantic: "indigo",
      compositePrompt: `你现在作为「水墨屏环境检测仪（P0 旗舰软硬云端 AI 载体）」的系统架构与 AI 方案总师，请严格按「2 主干 + 1 外挂」规则为当前迭代输出可执行工作流：

1. 权威主干锚定（必选 2 项）：
   - [方向 3] INCOSE SE Handbook 第 5 版（ISO/IEC/IEEE 15288:2023）+ SEBoK v2.14 + IREB CPRE v3.3.0（系统需求 Mini-SRS、接口控制 Mini-ICD、功耗预算与 V&V 验证矩阵）
   - [方向 4] AWS Well-Architected + SAA-C03 / SAP-C03（2026.11.17 含 GenAI/Agentic AI）+ NIST AI RMF 1.0 / AI 600-1 + ISO/IEC 42001:2023（端云架构、RAG/Agent 评测、Token 成本与 AI 风险治理）
2. 外挂挂载（按当前决策二选一）：
   - 选项 A [方向 13] IMA CMA 成本与决策分析 + Strategyzer + 硬件 BOM/模具摊销/LTV 模型（单台毛利、MOQ 现金流与订阅回本周期）
   - 选项 B [方向 6] ISO 9241-210:2019 + NN/g 研究库（水墨屏局刷/全刷防残影、低频交互信息层级与可用性测试）
3. 轻量化裁剪与输出要求：
   - 必须覆盖传感采样—本地 MCU—墨水屏显示—云端 AI 推理的跨层接口边界，并标出「电池续航/温漂校准/云端延迟」三大盲区红线。
   - 请输出 4 步工作流、最小交付物清单（Mini-SRS/Mini-ICD/AI 评测表或 BOM 单位经济表）与验收门禁。`
    },
    {
      id: "overseas-sc",
      code: "W3",
      priority: "P1 现金流主线",
      name: "海外客户开发与中国供应链服务",
      tagline: "把中国制造能力转化为可交付、可回款、低风险的跨境 B2B 现金流",
      primaryIds: [8, 9],
      pluginIds: [13, 7],
      ruleNote: "并发约束：主干固定 方向 8 + 方向 9；单次任务外挂二选一（报盘/汇损/回款结构选 方向 13，验厂/AQL 出货验货选 方向 7）。",
      semantic: "amber",
      compositePrompt: `你现在作为「海外客户开发与中国供应链服务（P1 现金流主线）」的跨境贸易与供应链总监，请按「2 主干 + 1 外挂」规则为我设计可执行作业流：

1. 权威主干锚定（必选 2 项）：
   - [方向 8] ASCM CSCP / CPIM 9.0（2026.6.1 启用）/ ISM CPSM / CIPS（供应商寻源分级、交期缓冲、产能与成本拆解）
   - [方向 9] ICC Incoterms® 2020 + UCP 600 + NASBITE CGBP（贸易术语权责划分、信用证/T/T 审单防呆、B2B 客户开发与报价谈判）
2. 外挂挂载（按场景二选一）：
   - 选项 A [方向 13] IMA CMA 成本决策 + 报价/成本/现金流模型（FOB/DDP 全成本倒推、汇率安全垫与账期现金流测算）
   - 选项 B [方向 7] AIAG APQP 第 3 版 + IPC-A-610J / AQL 抽检标准（首件封样、出货前 AQL 2.5/4.0 验货与让步接收底线）
3. 轻量化裁剪与输出要求：
   - 必须直击中国外贸实操痛点（工厂口头交期虚报、DDP 目的港滞港/关税突变、客户压账期与样品白嫖），输出「客户资质过滤表 + 报价条款核对单 + 验货/风控红线表」。`
    },
    {
      id: "intel-product",
      code: "W4",
      priority: "P2 二阶段孵化",
      name: "出海市场 / 展会 / 海关情报产品",
      tagline: "证据可溯源、口径严谨、一眼看懂的商业情报数据产品",
      primaryIds: [11, 12],
      pluginIds: [1, 14],
      ruleNote: "并发约束：主干固定 方向 11 + 方向 12；单次任务外挂二选一（品类机会筛选选 方向 1，数据抓取隐私/FTO 选 方向 14）。",
      semantic: "slate",
      compositePrompt: `你现在作为「出海市场 / 展会 / 海关情报产品（P2 二阶段孵化）」的首席研究与信息设计官，请按「2 主干 + 1 外挂」规则输出可执行工作流：

1. 权威主干锚定（必选 2 项）：
   - [方向 11] ICC/ESOMAR 准则第 5 版（2025 修订）+ ISO 20252（研究设计、多源交叉验证、样本偏差披露与证据溯源台账）
   - [方向 12] IBCS v2.0（ISO 24896）+ Munzner / Few / Knaflic（统一语义标注、偏差瀑布图、高信噪比决策看板与管理层叙事）
2. 外挂挂载（按任务二选一）：
   - 选项 A [方向 1] PDMA BoK 第 3 版（机会评分卡、品类优先级与商业化路径）
   - 选项 B [方向 14] IAPP AIGP/CIPP + WIPO（海关/展会/社媒数据合规边界、隐私脱敏与知识产权 FTO 检查）
3. 轻量化裁剪与输出要求：
   - 严禁“拍脑袋市场规模”和“装饰性无效图表”，必须明确 HS 编码口径差异、镜像数据校验步骤，并交付「研究证据台账 + IBCS 规范图表设计单」。`
    },
    {
      id: "ai-ops-solo",
      code: "W5",
      priority: "P2 轻量使能",
      name: "AI 自动化、内容运营与个人业务探索",
      tagline: "人在回路（HITL）的可控 Agent 流水线与高杠杆个人内容增长",
      primaryIds: [5, 4],
      pluginIds: [10, 12],
      ruleNote: "并发约束：主干固定 方向 5 + 方向 4；单次任务外挂二选一（社媒/SEO/GEO 增长选 方向 10，报告/看板视觉表达选 方向 12）。",
      semantic: "indigo",
      compositePrompt: `你现在作为「AI 自动化、内容运营与个人业务探索（P2 轻量使能）」的 Agentic 工作流与增长架构师，请按「2 主干 + 1 外挂」规则为我构建轻量化流水线：

1. 权威主干锚定（必选 2 项）：
   - [方向 5] ABPMP BPM CBOK 4.0 + OMG BPMN 2.0.2（ISO/IEC 19510）+ Agent 状态机（触发→执行→质检→HITL 人工审批→归档、幂等重试与异常回滚）
   - [方向 4] AWS Well-Architected + SAA-C03/SAP-C03（GenAI/Agentic AI）+ NIST AI RMF 1.0 / AI 600-1 + ISO/IEC 42001:2023（Prompt/Skill 评测、幻觉护栏、Token 预算与权限边界）
2. 外挂挂载（按任务二选一）：
   - 选项 A [方向 10] AMA PCM 大纲 + SEO/GEO/红人转化（选题矩阵、B2B 线索漏斗、AI 搜索引擎引用优化）
   - 选项 B [方向 12] IBCS v2.0（ISO 24896）+ Storytelling with Data（数据可视化卡片、一页纸结论与高转发视觉结构）
3. 轻量化裁剪与输出要求：
   - 坚持“能用确定性脚本绝不滥用 Agent，高风险外发必设 HITL 审批门”，输出 BPMN 泳道步骤、状态机异常兜底清单与最小可上线 MVP。`
    }
  ];

  const DOMAINS = [
    {
      id: 1,
      tier: "A",
      semantic: "cobalt",
      shortCode: "D01",
      coverTitle: "PDMA BoK 3e",
      coverSub: "NPDP · STAGE-GATE",
      coverBadge: "HANDBOOK 4E",
      motif: "stagegate",
      name: "产品管理、创新与战略",
      enName: "Product Management, Innovation & Strategy",
      officialVersion: "PDMA BoK 第 3 版 / PDMA 新产品开发手册第 4 版",
      agencies: ["PDMA"],
      urls: [
        { label: "PDMA NPDP BoK 第 3 版官方页", url: "https://www.pdma.org/page/npdp-bok-third-edition" }
      ],
      status: "第一阶段已收官",
      statusDetail: "主干 B 已收官，实战 B1 / B2",
      priorityQueue: false,
      keyDates: [],
      boundProjects: ["智能硬件交付流水线（主干）", "出海市场/展会/海关情报产品（外挂）"],
      certAdvice: "NPDP 为硬件/产品岗位高价值优先认证；建议先以 Stage-Gate 门控与组合评分跑通 B1/B2 实战模板，再结合第 3 版 BoK 系统刷题补齐术语体系。",
      workflowMount: {
        triggers: [
          "新硬件品类立项、创意海选与 Go/Kill/Hold/Recycle 阶段门决策",
          "多产品线资源冲突时的组合优先级排序（Portfolio Management）",
          "商业论证（Business Case）编制与产品生命周期退市/迭代评审"
        ],
        concurrency: "最多 2 主干 + 1 外挂（常与 方向 2 PMBOK 8 组成 P0 硬件交付主干；或在 W4 作为机会筛选外挂）",
        upstream: "市场痛点假设、海关/亚马逊选品线索、竞品拆解与初步 BOM 估算",
        mvd: "机会评分卡（Opportunity Scorecard）、1 页纸 MRD/商业论证、Gate 0–5 评审放行记录"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "判定“做什么值不值得做”，不越界做工程详细设计",
          points: [
            "确认当前问题属于「市场机会筛选 / 战略定位 / 组合排序 / 阶段门决策」，而非底层电路或排期执行。",
            "明确产品类型（全新平台 vs 迭代衍生 vs 降本换代），决定采用完整 5 门还是精简 3 门裁剪路径。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "Stage-Gate 0–5 轻量门控 + 组合评分清单",
          points: [
            "Gate 0/1 创意筛查：目标人群是否清晰、痛点频率是否刚性、是否命中公司/个人核心供应链优势？",
            "Gate 2 商业论证：目标零售价、BOM 占比（硬件通常 <= 25%-30%）、模具分摊盈亏点与渠道毛利是否闭环？",
            "Gate 3 开发放行：核心技术风险是否完成 PoC 验证？是否有明确的 Kill Criteria（止损退出条件）？",
            "Gate 4/5 测试与上市：小批试产良率、合规证书、首单备货与售后退货预案是否全部签字？"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "创新战略、组合管理、Stage-Gate 流程、市场洞察框架、产品生命周期与跨职能团队协同。",
          blindspots: [
            "盲区 1：不替代系统工程（SEBoK）、硬件工程（EVT/DVT/PVT）、质量（APQP）与各国法规认证。",
            "本土红线：欧美大厂 Stage-Gate 过重，在深圳/珠三角硬件创业环境直接照搬会拖死节奏；必须裁剪为“轻门控 + 明确止损线”，且严防“没做模具/合规估算就提前开模”。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁（1 份评审包即可拍板）",
          points: [
            "《机会评分矩阵》：5 个量化维度（市场规模、痛点强度、差异化壁垒、供应链可行性、单位经济），给出 Go / Hold / Kill 结论。",
            "《轻量商业论证与 Gate 检查表》：含目标售价、目标 BOM 上限、关键风险 Top 3 与明确止损阈值。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演资深智能硬件产品战略顾问，严格对齐【方向 1：PDMA BoK 第 3 版 / 手册第 4 版】（https://www.pdma.org/page/npdp-bok-third-edition）方法论。
请针对我的具体产品构想/选题，按「轻量化裁剪原则」生成可执行的工作流与评审交付件：
1. 角色与边界：仅聚焦「值不值得做、优先级怎么排、门控怎么判（Go/Kill/Hold）」，不陷入底层工程实现细节。
2. 必须输出：
   - 裁剪后的 Stage-Gate 检查清单（适配中小硬件团队，拒绝冗长官僚文档）；
   - 5 维机会评分卡（含权重、评分依据、证据来源与待验证假设）；
   - 商业论证关键底线（目标定价、BOM/模具摊销红线、明确的 Kill Criteria 止损条件）。
3. 盲区防呆提醒：标注哪些环节必须外挂 [方向 7 APQP] 或 [方向 14 法规] 补足。
请先基于我接下来提供的产品背景输出第一版方案。`,
        feedback: `请以「研究与方法论园丁」角色，帮我复盘刚刚完成的产品立项/阶段门实战，并按《00_inbox》与《02_已验证实战资产与方法论反哺台账》规范输出反哺条目：
- 来源领域：方向 1（PDMA BoK 第 3 版 / 手册第 4 版）
- 关联资产：B1 / B2 模板
请从本次实战对话中严格抽取：
1. 【方法论偏差】：PDMA 标准流程中哪些步骤在本次执行中显得过重或无效？我们做了什么裁剪？
2. 【本土补丁】：新增了哪些深圳硬件/跨境电商/供应链场景下的硬性检查点或止损红线？
3. 【模板升级项】：应回写到 B1（立项/评分）或 B2（阶段门交付）的 3 条最小增量修改（Diff 形式给出）。
4. 【版本与假设追踪】：标注哪些结论已被真实数据证实，哪些仍属待验证假设。`
      },
      assets: [
        { code: "总纲规划 4 份", name: "14 域知识体系总架构与裁剪宪章", status: "已沉淀" },
        { code: "B1", name: "产品机会评分卡与轻量化立项评审模板", status: "已沉淀" },
        { code: "B2", name: "硬件 Stage-Gate × NPI 阶段门核查清单", status: "已沉淀" }
      ],
      notebookBatch: "第 1 批（A 层主干正文迁移 · 待从「超级学神」Notebook 导入）",
      changelog: [
        { date: "2026-12-27", tag: "初始化上线", note: "完成方向 1 主干 B 第一阶段收官归档，接入 14 域总看板与 B1/B2 实战模板映射。" }
      ]
    },
    {
      id: 2,
      tier: "A",
      semantic: "cobalt",
      shortCode: "D02",
      coverTitle: "PMBOK® 8",
      coverSub: "PMI · 2026 PMP ECO",
      coverBadge: "2026.7.9 NEW",
      motif: "pmbok",
      name: "项目管理与敏捷协作",
      enName: "Project Management & Agile Delivery",
      officialVersion: "PMI PMBOK® 第 8 版 + 2026 新版 PMP ECO（2026.7.9 上线：人员 33% / 过程 41% / 商业环境 26%；2026.12.1 35h 新规）",
      agencies: ["PMI"],
      urls: [
        { label: "PMI 2026 新版 PMP 考试官方说明", url: "https://www.pmi.org/certifications/project-management-pmp/new-exam" }
      ],
      status: "第二阶段推进中",
      statusDetail: "主干 B 收官 + PMP 2026 冲刺 W1 进行中，实战 B3 / B4",
      priorityQueue: true,
      keyDates: [
        { date: "2026.7.9", label: "2026 新版 PMP ECO 正式上线（人员 33% / 过程 41% / 商业环境 26%）" },
        { date: "2026.12.1", label: "PMP 35h 培训新规生效" }
      ],
      boundProjects: ["智能硬件交付流水线（主干）"],
      certAdvice: "跨行业含金量最高的优先认证（5/5）。当前正处 PMP 2026 冲刺 W1 阶段：紧盯 2026.7.9 新版 ECO 权重变化（商业环境大幅提升至 26%，强调价值交付、AI 赋能与混合型治理）及 2026.12.1 的 35h 培训新规。",
      workflowMount: {
        triggers: [
          "软硬件混合交付排期（硬件预测型长周期模具/备料 + 软件/云端敏捷冲刺）",
          "跨部门/供应商 RACI 责权切分、里程碑变更控制与风险升级",
          "PMP 2026 考纲映射学习与真实硬件项目复盘对齐"
        ],
        concurrency: "最多 2 主干 + 1 外挂（常与 方向 1 PDMA 组合为 P0 硬件交付底座）",
        upstream: "已通过 Gate 的立项商业论证、产品范围基线、核心供应商交期约束",
        mvd: "混合型 WBS & 里程碑甘特表、RACI 责任矩阵、RAID 风险与变更台账（B3/B4）"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "管“怎么按时按质按预算交付价值”，明确开发生命周期模型",
          points: [
            "区分硬件长交期任务（开模/认证/打样 → 预测型关键路径）与固件/App/AI 任务（迭代型/敏捷冲刺），强制采用混合型（Hybrid）治理。",
            "识别关键干系人（老板/客户/工厂/模具厂/认证实验室）的真实诉求与权力-利益象限。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "对齐 PMBOK® 8 价值交付原则 + 2026 ECO 三域权重",
          points: [
            "商业环境（26%）：项目交付物是否持续对齐商业价值与合规前提？外部市场或法规变化是否触发基线重估？",
            "过程（41%）：关键路径（CPM）浮动时间是否为零？长交期物料（芯片/墨水屏/模具）是否提前锁死采购前置期？变更是否走轻量 CCB 评估影响？",
            "人员（33%）：跨工厂/研发协作是否明确 RACI 单一责任人（A 只能有 1 人）？冲突升级路径是否透明？"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "价值交付系统、预测/敏捷/混合裁剪、范围/进度/成本/风险/干系人/变更治理与绩效域。",
          blindspots: [
            "盲区 1：不替代产品战略决策（选错产品再准时交付也是浪费），也不替代底层电子/结构/软件技术拍板。",
            "本土红线：中国中小供应链极少使用正式书面变更单，常见“微信群口头改规格导致物料呆滞”；必须建立“一页纸变更确认 + 工厂交期加 20%-30% 缓冲”的防呆机制。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁（B3 / B4 轻量运行包）",
          points: [
            "《混合型里程碑与关键路径表》：标红所有零浮动时间节点与长交期物料锁单日。",
            "《RAID 风险/假设/问题/依赖台账》：每条 Top 风险必须包含触发信号、应急预案与唯一责任人（Owner）。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演资深硬件与 AIoT 混合型项目总监，严格对齐【方向 2：PMI PMBOK® 第 8 版 + 2026 新版 PMP ECO（人员 33% / 过程 41% / 商业环境 26%）】（https://www.pmi.org/certifications/project-management-pmp/new-exam）。
请为我的项目生成轻量化混合型交付工作流：
1. 生命周期裁剪：拆解硬件预测型路径（模具/PCB/认证/备料）与软件/AI 敏捷迭代路径的同步汇合点（Sync Points）。
2. 核心交付件：输出 1 份精简 WBS 与里程碑表、1 份 RACI 矩阵（确保每项仅 1 个 Accountable）、以及 Top 5 RAID 风险台账。
3. 盲区防呆：针对中国工厂口头承诺交期、需求蔓延和长交期物料缺货，加入硬性预警检查点。
4. 考证联动（可选）：标出每个关键实践对应的 2026 PMP ECO 绩效域与考纲映射点。`,
        feedback: `请以「PMP 实战复盘与知识园丁」角色，基于我本次项目排期/风险处理记录，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式沉淀反哺记录：
- 来源领域：方向 2（PMBOK® 第 8 版 / 2026 新版 PMP ECO）
- 关联资产：B3 / B4 模板 & PMP W1 冲刺笔记
请提炼：
1. 【进度/成本偏差根因】：真实延期或返工发生在哪条关键路径？哪个干系人沟通节点失效？
2. 【本土管理补丁】：总结 2–3 条可直接复用于珠三角工厂协作的防呆规则。
3. 【B3/B4 模板更新建议】：给出最小可执行增删项，并关联对应的 2026 PMP ECO 考点（人员/过程/商业环境）供冲刺复习。`
      },
      assets: [
        { code: "B3", name: "硬件混合型项目 WBS、RACI 与同步里程碑模板", status: "已沉淀" },
        { code: "B4", name: "RAID 风险、变更控制与供应商交期预警台账", status: "已沉淀" },
        { code: "PMP W1", name: "2026 新版 PMP ECO（33/41/26）冲刺学习包", status: "进行中" }
      ],
      notebookBatch: "第 1 批（A 层主干正文迁移 · 含 PMP 2026 考纲对照待导入）",
      changelog: [
        { date: "2026-12-27", tag: "推进中", note: "主干 B 已收官，B3/B4 实战模板入库；同步追踪 2026.7.9 新版 ECO 与 2026.12.1 35h 新规，PMP W1 冲刺持续推进。" }
      ]
    },
    {
      id: 3,
      tier: "A",
      semantic: "cobalt",
      shortCode: "D03",
      coverTitle: "INCOSE v5",
      coverSub: "ISO 15288 · SEBoK · IREB",
      coverBadge: "V2.14 / V3.3",
      motif: "vmodel",
      name: "系统工程、需求与架构",
      enName: "Systems Engineering, Requirements & Architecture",
      officialVersion: "INCOSE SE Handbook 第 5 版（对齐 ISO/IEC/IEEE 15288:2023）+ SEBoK v2.14 + IREB CPRE v3.3.0",
      agencies: ["INCOSE", "ISO/IEC/IEEE", "IREB"],
      urls: [
        { label: "INCOSE SE Handbook 第 5 版", url: "https://www.incose.org/resources-publications/technical-publications/se-handbook/" },
        { label: "SEBoK v2.14 在线知识体系", url: "https://sebokwiki.org/" },
        { label: "IREB CPRE v3.3.0 官方大纲", url: "https://cpre.ireb.org/en/downloads-and-resources/downloads" }
      ],
      status: "第一阶段已收官",
      statusDetail: "主干 A 已收官，实战 A1–A4 全部沉淀",
      priorityQueue: false,
      keyDates: [],
      boundProjects: ["水墨屏环境检测仪（主干）"],
      certAdvice: "SEBoK 与 IREB CPRE 大纲完全免费，是构建“复杂软硬一体系统思维”的最高性价比底座；ASEP/CSEP 按职业定位选考，日常实战以 A1–A4 轻量化模板落地优先。",
      workflowMount: {
        triggers: [
          "多学科软硬一体产品（电子+结构+嵌入式+射频+云端）的系统边界切分与架构权衡",
          "把模糊用户诉求转化为无歧义、可测试的系统需求（Mini-SRS）",
          "定义跨子系统电气/通信/协议/结构接口（Mini-ICD）与 V&V 验证追溯矩阵"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在水墨屏检测仪中与 方向 4 AWS/NIST 组成旗舰主干）",
        upstream: "立项 MRD/场景约束、目标成本与续航指标、合规前置红线",
        mvd: "系统上下文与功能分解图（A1）、Mini-SRS（A2）、Mini-ICD（A3）、V&V 追溯矩阵（A4）"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "划清 System-of-Interest（目标系统）与外部环境的接口边界",
          points: [
            "明确目标系统内包含哪些子系统（如传感模组、主控 MCU、水墨屏、电源管理、固件、云端网关），外部环境包含哪些交互对象（用户、App、温湿度环境、充电器）。",
            "识别核心系统级权衡指标（MOE/MOP）：如电池续航 vs 刷新频率 vs 传感精度 vs BOM 成本。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "ISO 15288 轻量 4 件套（A1–A4）核心检验",
          points: [
            "Mini-SRS（对齐 IREB CPRE v3.3.0）：每条需求是否具备唯一 ID、量化指标（禁止“很快/低功耗”等模糊词）和明确验收手段？",
            "架构权衡（Trade-off Study）：关键芯片/传感器/通信协议（Wi-Fi/BLE/Thread/Matter）是否有至少 2 个候选方案的量化对比？",
            "Mini-ICD（接口控制文档）：电源轨电压/峰值电流、I2C/SPI 引脚与时序、云端 JSON 字段及错误码是否全部锁死？",
            "V&V（验证与确认）：验证（Verification：造得对不对，测规格）与确认（Validation：造的对不对，测真实场景）是否分别列出测试用例？"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "生命周期过程（ISO 15288）、需求工程（IREB）、逻辑/物理架构设计、接口控制、配置管理与 V&V 集成验证。",
          blindspots: [
            "盲区 1：不替代具体电子电路设计、天线调优、嵌入式驱动编码或具体传感物理校准工艺。",
            "本土红线：航天/军工版 SE 文档极易过度设计；消费硬件必须裁剪为“1 页系统图 + Mini-SRS + Mini-ICD + 关键 V&V 表”，重点防呆“硬件与固件接口口头对齐、打板回来引脚/电平不匹配”。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁（A1–A4 贯通闭环）",
          points: [
            "《Mini-SRS + 架构权衡表（A1/A2）》：10–25 条带唯一编号与量化阈值的核心系统需求 + 关键方案选型矩阵。",
            "《Mini-ICD + V&V 追溯表（A3/A4）》：跨模块接口清单与每条需求对应的测试方法（测试/分析/演示/检查）。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演资深软硬一体系统架构师，严格对齐【方向 3：INCOSE SE Handbook 第 5 版（ISO/IEC/IEEE 15288:2023）+ SEBoK v2.14 + IREB CPRE v3.3.0】（https://sebokwiki.org/）。
请为我的硬件/IoT 产品执行轻量化系统工程拆解：
1. 边界与架构：绘制文本版系统上下文图（System Boundary）与逻辑/物理子系统划分，列出 Top 3 系统级权衡（如功耗 vs 成本 vs 性能）。
2. Mini-SRS（需求清单）：输出带 ID（SYS-001...）、量化指标与优先级的精简系统需求，杜绝模糊形容词。
3. Mini-ICD（接口矩阵）：列出子系统间的供电、总线、射频/云端协议及异常处理边界。
4. V&V 追溯表：为每条高风险需求绑定验证（Verification）与真实场景确认（Validation）方法。
5. 防呆提醒：标出消费级硬件最易踩坑的接口错配与隐性功耗盲区。`,
        feedback: `请以「系统工程知识园丁」角色，复盘本次软硬协同设计/调试实录，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式输出反哺记录：
- 来源领域：方向 3（INCOSE v5 / ISO 15288:2023 / SEBoK v2.14 / IREB CPRE v3.3.0）
- 关联资产：A1–A4 实战模板
请提取：
1. 【接口与需求漏项】：实际联调中暴露了哪些 Mini-SRS 未量化或 Mini-ICD 未锁死的隐性假设？
2. 【权衡复盘】：实际实测数据（功耗/延迟/精度）与架构估算偏差有多大？
3. 【A1–A4 补丁】：给出 3 条可直接写回 A1–A4 模板的防呆检验项。`
      },
      assets: [
        { code: "A1", name: "系统边界定义与架构权衡矩阵模板", status: "已沉淀" },
        { code: "A2", name: "Mini-SRS 轻量化系统需求规格书模板", status: "已沉淀" },
        { code: "A3", name: "Mini-ICD 跨子系统接口控制文档模板", status: "已沉淀" },
        { code: "A4", name: "V&V 需求追溯与集成验证清单", status: "已沉淀" }
      ],
      notebookBatch: "第 1 批（A 层主干正文迁移 · 待从「超级学神」Notebook 导入）",
      changelog: [
        { date: "2026-12-27", tag: "第一阶段收官", note: "完成主干 A 体系搭建与 A1–A4 四套实战模板沉淀，全面绑定水墨屏环境检测仪项目。" }
      ]
    },
    {
      id: 4,
      tier: "C",
      semantic: "indigo",
      shortCode: "D04",
      coverTitle: "AWS + NIST",
      coverSub: "GENAI · AGENTIC · 42001",
      coverBadge: "2026.11.17 SAP",
      motif: "agentic",
      name: "AI 产品、架构、RAG/Agent 与治理",
      enName: "AI Architecture, RAG/Agent Engineering & Governance",
      officialVersion: "AWS Well-Architected + SAA-C03 / SAP-C03（2026.11.17 上线含 GenAI/Agentic AI）+ NIST AI RMF 1.0 / AI 600-1 + ISO/IEC 42001:2023",
      agencies: ["AWS", "NIST", "ISO/IEC"],
      urls: [
        { label: "AWS Solutions Architect 认证体系", url: "https://aws.amazon.com/certification/certified-solutions-architect-associate/" },
        { label: "NIST AI RMF 1.0 / GenAI 600-1", url: "https://www.nist.gov/itl/ai-risk-management-framework" }
      ],
      status: "第二阶段推进中",
      statusDetail: "当前 P1 升级核心主干 · 实战 C1 进行中",
      priorityQueue: true,
      keyDates: [
        { date: "2026.11.17", label: "AWS SAP-C03 新版上线（正式纳入 GenAI / Agentic AI 架构考纲）" }
      ],
      boundProjects: ["水墨屏环境检测仪（主干）", "AI 自动化、内容运营与个人业务探索（主干 Agentic AI）"],
      certAdvice: "虽归类在 C 层（因技术迭代极快、无单一教材总纲），但已升级为当前 P1 核心主干！重点吸收 AWS Well-Architected（含 GenAI Lens）与 2026.11.17 上线的 SAP-C03 Agentic 架构要点，并用 NIST AI RMF / AI 600-1 与 ISO 42001 兜底风险治理；实操部署 + C1 评测集建设优先于纯刷题。",
      workflowMount: {
        triggers: [
          "设计端云协同 AI 能力、RAG 知识检索溯源与多 Agent 协作架构",
          "搭建 AI 效果评测集（Eval）、幻觉/越权护栏与 Token/延迟成本预算",
          "企业级或出海硬件 AI 功能的合规风险评估（对齐 NIST AI 600-1 & ISO 42001）"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W2 与 方向 3 搭档，在 W5 与 方向 5 BPMN/HITL 搭档）",
        upstream: "业务问题定义、数据源与隐私等级、目标响应延迟与单次调用成本上限",
        mvd: "AI 系统架构与模型路由图、最小黄金评测集（Golden Eval Set）、NIST 风险与护栏清单（C1）"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "先判“该不该用 AI / 用 RAG 还是 Workflow 还是 Agent”",
          points: [
            "遵循最小复杂度原则：确定性规则能解决的用代码，固定步骤用 Workflow，仅在需要动态工具调用与规划时引入 Agent。",
            "明确数据主权、隐私级别（PII/商业机密）、端侧推理 vs 云端 API 切分与可容忍延迟。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "AWS 六大支柱 + NIST AI RMF（Govern/Map/Measure/Manage）检查",
          points: [
            "架构可靠性与成本（AWS Well-Architected）：是否做好大小模型分层路由、语义缓存、超时熔断与单日 Token 预算上限？",
            "RAG / Agent 质量（Measure）：是否建立 >= 20–50 条真实业务黄金测试集？检索召回率、引用溯源准确性、工具调用成功率是否可回归对比？",
            "安全与治理（NIST AI 600-1 / ISO 42001）：是否防范提示词注入、工具越权写操作、数据泄露与静默幻觉？高风险动作是否强制 HITL 人工确认？"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "云原生高可用/安全/成本架构（AWS）、AI 风险治理框架（NIST AI RMF / 600-1）与 AI 管理体系（ISO 42001）。",
          blindspots: [
            "盲区 1：云厂商指南存在生态绑定；NIST 与 ISO 侧重治理框架而非具体 Prompt 工程、向量切分调优或边缘端模型量化代码。",
            "本土红线：切忌“Demo 很惊艳、线上无评测且账单失控”；任何接入外部写权限（发邮件/改库/下单/控硬件）的 Agent 必须具备权限最小化、审计日志与人工急停开关。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁（C1 实战标准件）",
          points: [
            "《AI 架构与成本延迟预算卡》：模型选型、Context/RAG 链路、降级策略、单次请求成本与 P95 延迟基线。",
            "《黄金评测集与 NIST 风险护栏表（C1）》：含正常/边界/对抗用例、通过阈值与人工复核触发条件。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演首席 AI 系统架构与治理专家，严格对齐【方向 4：AWS Well-Architected + SAA-C03 / SAP-C03（2026.11.17 GenAI & Agentic AI）+ NIST AI RMF 1.0 / AI 600-1 + ISO/IEC 42001:2023】（https://www.nist.gov/itl/ai-risk-management-framework）。
请针对我的 AI 产品/Agent 需求，生成可落地的架构与评测工作流：
1. 复杂度裁决：判断应采用「纯代码 / Prompt 流水线 / RAG / Agentic 状态机」中的哪一层，并说明理由。
2. 架构设计（对齐 AWS 六大支柱）：给出端云/工具调用拓扑、模型分层路由、超时降级与 Token 成本估算。
3. 评测与治理（对齐 NIST AI 600-1 & ISO 42001）：设计 10–20 条高价值黄金评测用例框架（含对抗/注入/边界测试）及高风险动作 HITL 护栏。
4. 防呆清单：指出最容易在生产环境翻车的幻觉、越权与成本失控盲区。`,
        feedback: `请以「AI 架构实战园丁」角色，复盘本次 AI/RAG/Agent 实测结果，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式输出反哺记录：
- 来源领域：方向 4（AWS Well-Architected / SAP-C03 Agentic / NIST AI RMF / ISO 42001）
- 关联资产：C1（进行中）实战评测与治理模板
请提炼：
1. 【失败模式归因】：本次出现的幻觉、检索漏召回、工具误调或延迟超标，根因在上下文、提示词、工具契约还是模型能力？
2. 【护栏与成本补丁】：新增了哪些确定性校验、降级规则或 Token 省钱策略？
3. 【C1 模板更新】：列出应加入 C1 黄金评测集的 3 条回归测试用例。`
      },
      assets: [
        { code: "C1", name: "AI 架构选型、黄金评测集与 NIST 风险护栏模板", status: "进行中" }
      ],
      notebookBatch: "第 3 批（C 层前沿与高动态模块 · P1 优先级提速导入）",
      changelog: [
        { date: "2026-12-27", tag: "P1 核心升级", note: "正式升级为当前 P1 核心主干，启动 C1 实战评测与治理模板搭建，对齐 2026.11.17 AWS SAP-C03 GenAI/Agentic 考纲。" }
      ]
    },
    {
      id: 5,
      tier: "B",
      semantic: "indigo",
      shortCode: "D05",
      coverTitle: "BPMN 2.0.2",
      coverSub: "BPM CBOK 4.0 · HITL",
      coverBadge: "ISO 19510",
      motif: "bpmn",
      name: "AI 自动化与工作流编排",
      enName: "AI Automation & Workflow Orchestration",
      officialVersion: "ABPMP BPM CBOK 4.0 + OMG BPMN 2.0.2（ISO/IEC 19510）+ Agent 状态机",
      agencies: ["ABPMP", "OMG", "ISO/IEC"],
      urls: [
        { label: "OMG BPMN 2.0.2（ISO/IEC 19510）规范", url: "https://www.omg.org/spec/BPMN/2.0.2/About-BPMN" }
      ],
      status: "待解锁",
      statusDetail: "B 层骨架 · P2 轻量使能主干",
      priorityQueue: true,
      keyDates: [],
      boundProjects: ["AI 自动化、内容运营与个人业务探索（主干）"],
      certAdvice: "BPMN 2.0.2 官方规范免费且跨平台通用；CBPA/CBPP 仅在专职企业流程架构师岗位考取，日常优先用“泳道图 + 人工审批门 + 状态机兜底”驱动真实自动化脚本与 Agent 编排。",
      workflowMount: {
        triggers: [
          "把重复性人工业务（日报抓取、潜客筛选、多看板更新、内容分发）流程化与自动化",
          "明确人类与 AI Agent 的泳道边界、人工审批门（HITL）及返工回路",
          "解决多步骤自动化任务的中断恢复、幂等重试与审计追溯问题"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W5 与 方向 4 Agentic AI 组成轻量使能主干）",
        upstream: "现有手工 SOP 痛点、输入触发源（定时/Webhook/邮件）、容错与人工复核要求",
        mvd: "BPMN 2.0.2 精简泳道流程表、Agent 状态机迁移图、异常重试与 HITL 审批规则表"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "先理顺流程再自动化，禁止把混乱流程直接交给 AI",
          points: [
            "识别流程触发器（定时 Cron / 事件 Webhook / 手工触发）与清晰终止条件。",
            "划分泳道（系统脚本 / AI 节点 / 人类审批者），明确每个交接点的输入输出契约。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "BPMN 核心图元 + 状态机工程化检查",
          points: [
            "流程路径：是否覆盖「领取 → 执行 → 自动质检 → HITL 人工审批 → 归档/发布」完整闭环？",
            "网关与分支（XOR/AND）：异常分支、超时分支与人工驳回返工回路是否闭合，无死循环？",
            "状态持久化与幂等：任务中途断网/限流重跑时，是否会重复发送邮件、重复扣费或写入脏数据？"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "端到端流程建模、角色职责泳道、KPI 绩效度量、流程治理与标准 BPMN 符号语言。",
          blindspots: [
            "盲区 1：BPM CBOK 与 BPMN 2.0.2 诞生于确定性企业流程时代，不覆盖 LLM 非确定性输出、并发限流、上下文窗口管理与工具重试退避。",
            "本土红线：切忌“无状态黑盒串联 10 个 Prompt”；必须为每一步落盘结构化中间态（JSON/Markdown），对外发客户邮件、公开社媒或生产部署动作强制设置 HITL 人工闸门。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁",
          points: [
            "《轻量 BPMN 泳道与状态机表》：列明状态名、触发条件、执行者（脚本/AI/人）、失败退避与最大重试次数。",
            "《HITL 审批与审计日志规范》：明确人工必须介入的红线条件及每次运行的留痕字段。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演企业流程架构与 Agent 编排专家，严格对齐【方向 5：ABPMP BPM CBOK 4.0 + OMG BPMN 2.0.2（ISO/IEC 19510）+ Agent 状态机】（https://www.omg.org/spec/BPMN/2.0.2/About-BPMN）。
请将我描述的业务手工流程重构为高可控的 AI 自动化工作流：
1. 泳道切分：明确「确定性脚本 / AI 推理节点 / HITL 人工审批」三类泳道，绝不把确定性逻辑交给 LLM。
2. 状态机与异常兜底：定义完整状态流转（待领取→运行中→自动校验→待人工审批→已发布/失败重试/死信），明确幂等键与防死循环上限。
3. 最小可执行交付：输出清晰的状态表、审批闸门清单与第一步可落地的自动化 MVP 范围。`,
        feedback: `请以「自动化流程园丁」角色，复盘本次自动化流水线运行/报错日志，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式输出反哺：
- 来源领域：方向 5（BPM CBOK 4.0 / BPMN 2.0.2 / Agent 状态机）
请提炼：
1. 【瓶颈与故障点】：哪一环频繁触发人工介入或重试失败？是否缺少幂等保护或超时回退？
2. 【确定性下沉】：哪些原本让 AI 做的步骤可以下沉为确定性脚本以提升稳定性？
3. 【标准流程补丁】：给出 2–3 条更新到自动化编排规范的防呆规则。`
      },
      assets: [
        { code: "待沉淀", name: "BPMN + HITL Agent 状态机编排标准模板（随 W5 解锁）", status: "待解锁" }
      ],
      notebookBatch: "第 2 批（B 层专项骨架迁移 · 待从「超级学神」Notebook 导入）",
      changelog: [
        { date: "2026-12-27", tag: "初始化建档", note: "完成方向 5 权威锚点与 BPMN+Agent 状态机工作流骨架入库，绑定 W5 轻量使能主线。" }
      ]
    },
    {
      id: 6,
      tier: "C",
      semantic: "slate",
      shortCode: "D06",
      coverTitle: "ISO 9241-210",
      coverSub: "HUMAN-CENTERED · NN/g",
      coverBadge: "E-INK UX",
      motif: "ux",
      name: "工业设计、UX 与交互",
      enName: "Industrial Design, UX & Interaction",
      officialVersion: "ISO 9241-210:2019（以人为中心的交互系统设计）+ NN/g 研究库",
      agencies: ["ISO", "NN/g"],
      urls: [
        { label: "Nielsen Norman Group (NN/g) 研究库", url: "https://www.nngroup.com/" }
      ],
      status: "待解锁",
      statusDetail: "C 层按需外挂 · 绑定水墨屏 UX",
      priorityQueue: false,
      keyDates: [],
      boundProjects: ["水墨屏环境检测仪（外挂 水墨屏 UX）"],
      certAdvice: "实战作品与可用性测试报告远重于证书；直接用 ISO 9241-210 的 4 步人因闭环（情境→需求→原型→实测）配合 NN/g 启发式评估准则即可快速提升硬件交互质感。",
      workflowMount: {
        triggers: [
          "水墨屏/低功耗嵌入式屏幕的信息层级、刷新策略与实体按键交互设计",
          "硬件配网（BLE/Matter/QR）首次开箱体验（OOBE）防流失优化",
          "5 人小样本可用性测试（Guerrilla Usability Testing）与启发式体验走查"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W2 作为水墨屏交互外挂按需调用）",
        upstream: "目标用户使用情境（桌面/卧室/办公）、屏幕分辨率与物理按键/声光硬件约束",
        mvd: "核心任务旅程图、低保真交互线框与按键状态表、5 人可用性测试问题分级清单"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "锁定“使用情境 + 物理介质约束”，拒绝脱离硬件画 UI",
          points: [
            "明确观看距离（桌面 50cm vs 墙面 2m）、环境光照（暗光无背光水墨屏可读性）与单手盲操需求。",
            "明确硬件交互件上限（屏幕灰阶/局刷残影约束、实体按键数、蜂鸣器/LED 反馈）。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "ISO 9241-210 闭环 + NN/g 10 条启发式 + 水墨屏专项",
          points: [
            "一瞥可读性（Glanceability）：主指标（温湿度/CO2/PM2.5）是否在 1 秒内无歧义读懂？次级指标是否克制降噪？",
            "水墨屏物理适配：局刷与定期全刷清残影节奏是否自然？禁止高帧率动效与过细 1px 灰线。",
            "开箱配网 OOBE：从拆盒到连网看到首屏数据是否 <= 3 步？配网失败是否有清晰恢复指引？",
            "小样本实测：找 5 位非技术人员盲测核心任务，记录所有卡壳点并按严重度 P0–P2 修复。"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "以人为中心的设计流程、使用情境分析、交互原型、信息架构与可用性评估方法。",
          blindspots: [
            "盲区 1：UX 标准不等于完整工业设计（ID）与结构工程，不覆盖 CMF 表面工艺、模具拔模斜度、跌落可靠性与人体工学结构细节。",
            "本土红线：严禁在电脑高亮 IPS 屏幕上验收水墨屏 UI！必须在真实水墨屏实机、自然光与室内暖光下逐屏实拍验收对比度与残影。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁",
          points: [
            "《水墨屏信息层级与按键状态机》：覆盖常态显示、异常告警、配网、低电、固件升级 5 种必经状态。",
            "《NN/g 启发式走查与 5 人盲测修复单》：列出每条体验缺陷、复现步骤与修改前后对照。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演智能硬件体验与人因交互专家，严格对齐【方向 6：ISO 9241-210:2019 + NN/g 研究库】（https://www.nngroup.com/）。
请针对我的硬件/水墨屏交互场景输出轻量化 UX 设计与验证工作流：
1. 情境与物理约束：梳理核心使用距离、光照条件、屏幕特性（如黑白/多灰阶水墨屏低刷新率）与实体交互件边界。
2. 信息架构与状态机：给出主屏/子屏信息层级、字体字号比例建议，以及配网/告警/低电/离线 4 类异常态设计。
3. 可用性测试脚本：设计 1 份 15 分钟 5 人盲测任务单与 NN/g 启发式核查表。
4. 防呆提醒：标出屏幕显示失真、配网流失与 ID/CMF 脱节的典型坑位。`,
        feedback: `请以「UX 研究园丁」角色，复盘本次原型测试/实机体验走查，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式输出反哺：
- 来源领域：方向 6（ISO 9241-210:2019 / NN/g）
请提取：
1. 【实机偏差】：电脑稿与真实硬件/水墨屏显示效果的最大差异是什么？
2. 【用户误解点】：盲测中用户最容易按错或看错的地方有哪些？
3. 【交互规范沉淀】：提炼 3 条可直接复用的硬件交互/水墨屏排版铁律。`
      },
      assets: [
        { code: "待沉淀", name: "水墨屏 UX 排版与 OOBE 配网可用性核查卡（随 W2 外挂解锁）", status: "待解锁" }
      ],
      notebookBatch: "第 3 批（C 层按需外挂迁移 · 待从「超级学神」Notebook 导入）",
      changelog: [
        { date: "2026-12-27", tag: "初始化建档", note: "完成方向 6 标准锚点与水墨屏 UX 专项裁剪骨架建档。" }
      ]
    },
    {
      id: 7,
      tier: "B",
      semantic: "teal",
      shortCode: "D07",
      coverTitle: "APQP 3rd",
      coverSub: "CONTROL PLAN · CQE · IPC",
      coverBadge: "2024.3 NEW",
      motif: "apqp",
      name: "智能硬件 NPI/DFM/质量",
      enName: "Hardware NPI, DFM/DFA & Quality Engineering",
      officialVersion: "AIAG APQP 第 3 版 & Control Plan 第 1 版（2024.3）+ ASQ CQE 第 5 版 + IPC-A-610J",
      agencies: ["AIAG", "ASQ", "IPC"],
      urls: [
        { label: "AIAG APQP 第 3 版官方手册", url: "https://www.aiag.org/training-and-resources/manuals/details/APQP-3" }
      ],
      status: "已实战调用",
      statusDetail: "实战 B2 / 外挂 AQL 已投入使用",
      priorityQueue: true,
      keyDates: [
        { date: "2024.3", label: "AIAG APQP 第 3 版与独立版 Control Plan 第 1 版正式发布" }
      ],
      boundProjects: ["智能硬件交付流水线（外挂）", "海外客户开发与中国供应链服务（外挂 AQL 品控）"],
      certAdvice: "ASQ CQE/CRE 适合专职质量工程师；作为硬件 PM 与供应链操盘手，优先吃透 APQP 第 3 版新增的变更管理/采购风险检查清单、独立 Control Plan、DFMEA/PFMEA 与 IPC-A-610J 焊接/AQL 抽检标准。",
      workflowMount: {
        triggers: [
          "硬件从 EVT → DVT → PVT → MP 量产爬坡的门禁评审与 DFM/DFA 可制造性审查",
          "建立来料（IQC）、制程（IPQC）与出货前 AQL 抽检控制计划（Control Plan）",
          "试产不良归零（8D / CAPA）与 PCBA 焊接外观判定（IPC-A-610J Class 2）"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W1 与 W3 作为硬核质量外挂高频调用）",
        upstream: "冻结的 BOM / Gerber / 3D 结构图、供应商工艺能力基线、目标良率与售后返修容忍度",
        mvd: "精简版 DFMEA Top 10、EVT/DVT/PVT 门禁表（B2）、出货 AQL 控制计划与检验指导书"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "区分“研发设计验证（EVT/DVT）”与“量产过程一致性（PVT/AQL）”",
          points: [
            "判定当前痛点是设计本身脆弱（需做 DFMEA/DFM/DVP&R）还是产线波动/来料混料（需做 PFMEA/Control Plan/AQL）。",
            "明确产品品质分级（消费类电子一般对齐 IPC-A-610J Class 2，工业/医疗再升 Class 3）。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "APQP 3rd × EVT/DVT/PVT × AQL 核心核查点",
          points: [
            "DFM / DFA 检查：PCB 拼板与测试点（TP）是否满足治具测试？外壳卡扣/螺丝防呆是否避免装反？",
            "关键风险（DFMEA 精简版）：聚焦 Top 10 失效模式（电池鼓包、进水腐蚀、跌落脱焊、ESD 死机、传感漂移），逐项绑定探测与预防措施。",
            "独立控制计划（Control Plan 1st）：关键特性（CTQ）是否标明公差、量具、抽检频次与超差反应计划？",
            "出货 AQL 抽检（ISO 2859-1）：常规消费品 Critical=0、Major=1.5/2.5、Minor=4.0；确认封样（Golden Sample）已签字留存双方。"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "质量先期策划（APQP 3rd）、独立控制计划、FMEA、PPAP、MSA、SPC、可靠性抽样与电子组装外观（IPC-A-610J）。",
          blindspots: [
            "盲区 1：APQP 源于汽车行业，直接全套跑 PPAP 18 项会让消费电子小批量项目成本爆炸；且不替代具体 EMC 整改与固件稳定性测试。",
            "本土红线：严防工厂“拿手工精选样充当量产样（Golden Sample 造假）”与“未经告知擅自换料（PCN 静默替代）”；合同与检验单必须写死关键料号（AVL）锁死条款与 100% 关键功能老化测试。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁（B2 / 外挂 AQL）",
          points: [
            "《NPI 阶段转产放行表（EVT/DVT/PVT）》：含直通良率（FPY）门槛、可靠性必测项（高低温/跌落/ESD/老化）与遗留问题关闭清单。",
            "《出货前 AQL 检验单与控制计划》：明确 Defect 分级定义、检验工具清单与不合格批退货/返工判定规则。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演智能硬件 NPI 与质量总监，严格对齐【方向 7：AIAG APQP 第 3 版 & Control Plan 第 1 版（2024.3）+ ASQ CQE 第 5 版 + IPC-A-610J】（https://www.aiag.org/training-and-resources/manuals/details/APQP-3）。
请为我的硬件产品/外贸订单生成轻量化质量与 NPI 控制工作流：
1. 裁剪原则：剔除重型汽车 PPAP 官僚文书，保留消费电子/中小批量真正救命的检查项。
2. 核心交付：
   - EVT / DVT / PVT 阶段准出检查表（含 DFM/DFA 与可靠性必测项）；
   - Top 10 精简 DFMEA 失效预防表；
   - 独立控制计划（Control Plan）与出货前 AQL 抽检判定标准（Critical/Major/Minor）。
3. 本土工厂防呆：加入防止“精选样造假、私自换料（AVL 失控）、漏老化测试”的硬性合同与验货条款。`,
        feedback: `请以「硬件质量知识园丁」角色，复盘本次试产/验货不良或客诉，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式沉淀：
- 来源领域：方向 7（APQP 第 3 版 / Control Plan 第 1 版 / CQE / IPC-A-610J）
- 关联资产：B2 / 外挂 AQL 检验单
请提取：
1. 【8D 根因归类】：问题出在设计（DFM）、来料（AVL/IQC）、工艺（PFMEA）还是检验漏放（AQL）？
2. 【防呆补丁】：应新增哪条不可绕过的检验动作、治具或供应商惩罚/冻结条款？
3. 【模板增量】：给出 B2 或外挂 AQL 清单的最小增补条目。`
      },
      assets: [
        { code: "B2", name: "硬件 Stage-Gate × NPI（EVT/DVT/PVT）放行检查表", status: "已沉淀" },
        { code: "外挂 AQL", name: "跨境出货前 AQL 抽检标准与验货红线清单", status: "已沉淀" }
      ],
      notebookBatch: "第 2 批（B 层专项骨架迁移 · 待从「超级学神」Notebook 导入）",
      changelog: [
        { date: "2026-12-27", tag: "实战已验证", note: "完成 APQP 第 3 版（2024.3）与 IPC-A-610J 骨架整理，实战 B2 与外挂 AQL 已投入项目调用。" }
      ]
    },
    {
      id: 8,
      tier: "A",
      semantic: "amber",
      shortCode: "D08",
      coverTitle: "CPIM 9.0",
      coverSub: "ASCM CSCP · CPSM · CIPS",
      coverBadge: "2026.6.1 NEW",
      motif: "supplychain",
      name: "供应链、采购与制造运营",
      enName: "Supply Chain, Procurement & Manufacturing Ops",
      officialVersion: "ASCM CSCP / CPIM 9.0（2026.6.1 启用）/ ISM CPSM / CIPS",
      agencies: ["ASCM", "ISM", "CIPS"],
      urls: [
        { label: "ASCM 官方网站（CSCP / CPIM 9.0 / SCOR）", url: "https://www.ascm.org/" }
      ],
      status: "已实战调用",
      statusDetail: "A 层主干 · 外挂 8&9 已实战调用",
      priorityQueue: true,
      keyDates: [
        { date: "2026.6.1", label: "ASCM CPIM 9.0 新版考纲正式启用" }
      ],
      boundProjects: ["海外客户开发与中国供应链服务（主干）"],
      certAdvice: "CSCP 覆盖端到端供应链全景，CPIM 9.0（2026.6.1 启用）深挖工厂内部计划与库存，CIPS/CPSM 强于战略采购与谈判；对硬件/外贸操盘手而言，先借 SCOR 模型和供应商分层把「外挂 8&9」跑通现金流，再按需选择 CSCP。",
      workflowMount: {
        triggers: [
          "中国产业带工厂寻源、打样比价、产能评估与 ABC 供应商分级（AVL）",
          "长交期物料备料策略、MOQ 谈判、安全库存与交付波动缓冲设计",
          "代工/OEM/ODM 合作中的成本结构拆解（Should-Cost）与交期履约管控"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W3 与 方向 9 Incoterms/UCP 600 组成 P1 现金流主干）",
        upstream: "海外客户 RFQ/技术规格、目标单价与交期窗口、最小起订量与质量等级要求",
        mvd: "供应商三维评估矩阵（质量/交期/成本）、BOM Should-Cost 拆解表、阶梯报价与交期保障单（外挂 8&9）"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "识别供应链瓶颈：寻源、成本、产能还是库存现金流？",
          points: [
            "按卡拉杰克矩阵（Kraljic Matrix）定位物料/品类象限（战略/瓶颈/杠杆/常规），决定单一绑定还是多源比价。",
            "区分贸易商/二道贩子与源头工厂，核查真实产线设备、外协工序占比与旺季排产拥堵度。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "ASCM SCOR（Plan/Source/Make/Deliver/Return）轻量检验",
          points: [
            "核价透明化（Should-Cost）：要求拆出原材料、加工费、包材、损耗率、模具费与管销利，拒绝“一口黑盒价”。",
            "交期可靠性：拆解长交期子料清单（芯片/定制包材/表面处理），确认工厂承诺交期是否包含节假日与排队时间。",
            "备选与冗余（Dual Sourcing）：核心瓶颈部件是否至少有 1 家经打样验证的 B 供？",
            "库存与 MOQ 约束：首次试单能否通过“小批阶梯价 + 原料锁定协议”压低现金流占用？"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "端到端供应链规划（CSCP）、生产与库存控制（CPIM 9.0）、战略采购与供应商关系管理（CPSM/CIPS）。",
          blindspots: [
            "盲区 1：国际教材不覆盖中国具体细分产业带（如深圳电子、永康五金、义乌小商品、宁波模具）的真实加工工艺单价与现场验厂暗门。",
            "本土红线：切忌仅凭 1688 最低价定厂！必须防范“低价接单后减配偷料、产能外发黑作坊、交期临近才告知缺料”，关键订单必须做视频/现场核产并设置分期里程碑付款。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁（外挂 8&9 供应链侧）",
          points: [
            "《3 家源头厂横评与 Should-Cost 核价表》：同口径对比单价、MOQ、打样/大货交期、付款条件与关键风险点。",
            "《采购合同与交期追踪表》：明确关键物料锁定日、逾期违约/空运补差机制及来料品质验收标准。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演资深中国供应链与战略采购总监，严格对齐【方向 8：ASCM CSCP / CPIM 9.0（2026.6.1 启用）/ ISM CPSM / CIPS】（https://www.ascm.org/）。
请为我的采购/寻源/制造外包任务生成可执行作业流：
1. 寻源与分类：用 Kraljic 矩阵定位品类属性，给出筛选“真源头工厂 vs 贸易商”的 5 个硬核验厂提问。
2. 成本拆解（Should-Cost）：建立透明核价模板（材料/加工/包材/损耗/税点），标出最容易被虚报水分的科目。
3. 交期与风险防呆：拆解长交期子料前置期，设计“小批 MOQ 谈判话术 + 交期缓冲 + 双供备选”方案。
4. 交付物：输出 1 份 3 厂对比打分卡与采购关键防呆条款清单。`,
        feedback: `请以「供应链实战园丁」角色，复盘本次寻源/核价/跟单实战，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式输出反哺：
- 来源领域：方向 8（ASCM CSCP / CPIM 9.0 / ISM CPSM / CIPS）
- 关联资产：外挂 8&9 实战包
请提炼：
1. 【成本/交期偏差】：工厂实际报价或交期与最初承诺的差距在哪里？原因是什么？
2. 【产业带暗门补丁】：总结本次踩坑或避坑的 2–3 条本土验厂/核价铁律。
3. 【模板升级】：补充到外挂 8&9 寻源打分卡与合同条款中的最小修改项。`
      },
      assets: [
        { code: "外挂 8&9", name: "跨境供应链寻源核价 × 国际贸易报价条款联动实战包", status: "已沉淀" }
      ],
      notebookBatch: "第 1 批（A 层主干正文迁移 · 含 CPIM 9.0 变更点待导入）",
      changelog: [
        { date: "2026-12-27", tag: "实战调用", note: "完成方向 8 A 层主干锚定（追踪 2026.6.1 CPIM 9.0），外挂 8&9 已在海外供应链业务中投入实战调用。" }
      ]
    },
    {
      id: 9,
      tier: "B",
      semantic: "amber",
      shortCode: "D09",
      coverTitle: "Incoterms 2020",
      coverSub: "ICC · UCP 600 · CGBP",
      coverBadge: "TRADE RISK",
      motif: "trade",
      name: "国际贸易与海外 B2B 销售",
      enName: "International Trade & Overseas B2B Sales",
      officialVersion: "ICC Incoterms® 2020 + UCP 600 + NASBITE CGBP",
      agencies: ["ICC", "NASBITE"],
      urls: [
        { label: "ICC Incoterms® 2020 官方规则", url: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/" }
      ],
      status: "已实战调用",
      statusDetail: "B 层骨架 · 外挂 8&9 已实战调用",
      priorityQueue: true,
      keyDates: [],
      boundProjects: ["海外客户开发与中国供应链服务（主干）"],
      certAdvice: "Incoterms® 2020 与 UCP 600 是跨境贸易防呆铁律；NASBITE CGBP 系统覆盖全球商业运营、贸易融资与国际营销。实战订单与客户回款闭环优先于单纯考证。",
      workflowMount: {
        triggers: [
          "向海外 B2B 客户出具正式报价单（EXW / FOB / CIF / DAP / DDP 权责与成本边界切分）",
          "跨境收汇风险把控（T/T 定金比例、信用证 UCP 600 审单防软条款、赊账风控）",
          "海外潜客 ICP 筛选、开发信/跟进节奏与 B2B 采购决策链推进"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W3 与 方向 8 供应链管理组成 P1 现金流主干）",
        upstream: "核实后的工厂出厂价与货代运价、目标国关税/清关政策、潜客背景与历史进口记录",
        mvd: "分术语阶梯报价单（EXW/FOB/DDP 对照）、PI/合同风险审核单、B2B 潜客资质评级表（外挂 8&9）"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "先定贸易术语与结算安全底线，再谈价格与折扣",
          points: [
            "核查客户类型（品牌商/分销商/亚马逊大卖/工程承包商）与进口清关能力，避免对无清关能力的客户误报 FOB 或盲目承诺 DDP。",
            "识别目标国反倾销、高关税、制裁名单与外汇管制风险。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "Incoterms® 2020 + UCP 600 + B2B 转化核查",
          points: [
            "术语精准写法：必须写全「术语 + 指定港口/地点 + Incoterms® 2020」（如 FOB Shenzhen Port, Incoterms® 2020），明确风险转移点与费用分界点。",
            "结算风控：新客首选 30% T/T 定金 + 70% 见提单副本或出货前付清；若走 L/C 必须逐条核对 UCP 600，清除“软条款”（如客检证由买方单方签发）。",
            "单证一致：发票、箱单、提单、原产地证（CO/Form E）品名、HS 编码、毛净重与金额零出入。",
            "报价有效期与汇率锚：标明报价有效期（如 15 天）及汇率波动重议条款（超过 ±2% 重核）。"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "贸易术语费用与风险划分（Incoterms® 2020）、跟单信用证国际惯例（UCP 600）与跨境贸易实务（CGBP）。",
          blindspots: [
            "盲区 1：贸易实务标准不等于 B2B 销售打法——不教如何挖海外采购决策链（ICP）、如何破冰跟进、如何应对压价与样品白嫖。",
            "本土红线：严禁在未核实目的港清关资质和税率变化时轻率报 DDP 固定包税价；严禁“无定金先开模/先备专用料”，避免弃货滞港吞噬全年利润。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁（外挂 8&9 贸易侧）",
          points: [
            "《专业阶梯报价单（Quotation / PI）》：同时给出 FOB 与参考海空运/DDP 估算，清晰标注有效期、付款方式、交期与包装箱规。",
            "《接单前风控 6 问核对表》：买家背景、收汇路径、清关/认证责任、退换货边界、汇率缓冲与备货押金全部勾核。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演资深跨境贸易风控与海外 B2B 销售总监，严格对齐【方向 9：ICC Incoterms® 2020 + UCP 600 + NASBITE CGBP】（https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/）。
请针对我的海外客户询盘/开发场景，输出可执行的工作流与商业文件：
1. 客户资质与术语判定：评估客户画像与清关能力，推荐最优 Incoterms® 2020 术语及风险转移边界。
2. 报价与条款防呆：生成专业英文报价结构（含阶梯价、有效期、付款条件、交期与包装规格），并附 UCP 600 软条款/弃货/汇率波动防呆清单。
3. B2B 推进策略：补齐贸易规则之外的销售动作（破冰邮件/WhatsApp 跟进节奏、样品收费策略与价格异议应答）。`,
        feedback: `请以「外贸实战园丁」角色，复盘本次海外询盘/报价/履约对话，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式沉淀：
- 来源领域：方向 9（Incoterms® 2020 / UCP 600 / NASBITE CGBP）
- 关联资产：外挂 8&9 实战包
请提炼：
1. 【成交/流失归因】：客户真正卡在价格、交期、付款条款、信任背书还是认证门槛？
2. 【条款与话术补丁】：沉淀 2–3 条高转化跟进话术或防弃货/防扯皮合同补丁。
3. 【模板增量】：更新外挂 8&9 报价单与风险检查清单的具体字段。`
      },
      assets: [
        { code: "外挂 8&9", name: "跨境供应链寻源核价 × 国际贸易报价条款联动实战包", status: "已沉淀" }
      ],
      notebookBatch: "第 2 批（B 层专项骨架迁移 · 待从「超级学神」Notebook 导入）",
      changelog: [
        { date: "2026-12-27", tag: "实战调用", note: "完成方向 9 规则锚定与外挂 8&9 联动落地，支持海外 B2B 客户开发与风控报价。" }
      ]
    },
    {
      id: 10,
      tier: "C",
      semantic: "indigo",
      shortCode: "D10",
      coverTitle: "AMA + GEO",
      coverSub: "PCM · SEO/GEO · KOL",
      coverBadge: "B2B GROWTH",
      motif: "growth",
      name: "社媒、内容与 B2B 增长",
      enName: "Social Media, Content & B2B Growth",
      officialVersion: "AMA PCM 大纲 + SEO / GEO（生成式引擎优化）/ 红人转化",
      agencies: ["AMA"],
      urls: [
        { label: "AMA PCM 营销认证官方大纲", url: "https://www.ama.org/certifications/" }
      ],
      status: "待解锁",
      statusDetail: "C 层按需外挂 · 绑定 W5 增长模块",
      priorityQueue: false,
      keyDates: [],
      boundProjects: ["AI 自动化、内容运营与个人业务探索（外挂）"],
      certAdvice: "AMA PCM 提供清晰的营销策略与转化漏斗框架，但社媒算法、海外红人（YouTube/TikTok/LinkedIn）与 GEO（让 ChatGPT/Perplexity/Google AI Overview 引用你的品牌）瞬息万变，务必以“小步内容实验 + 真实线索归因”为主。",
      workflowMount: {
        triggers: [
          "面向海外采购商（LinkedIn/独立站/YouTube）或个人 IP 的内容定位与获客漏斗搭建",
          "结合传统 SEO 与新一代 GEO（结构化数据、权威实证、问答摘要）提升搜索与 AI 引用曝光",
          "海外垂类红人（KOL/KOC）筛选、寄样转化脚本与 ROI 归因复盘"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W5 作为内容增长外挂，搭配 方向 5 + 方向 4 放大产出）",
        upstream: "清晰目标受众 ICP、核心卖点/实证案例、转化承接页（独立站/WhatsApp/邮件/看板）",
        mvd: "受众定位与内容支柱矩阵、SEO/GEO 选题与结构模板、周度漏斗转化指标卡（曝光→点击→询盘）"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "先定“转化终点与 ICP”，拒绝为了发内容而发内容",
          points: [
            "区分 B2B 信任建立型（LinkedIn 深度案例/验厂视频/白皮书 → 拿有效询盘）与 B2C 冲动/种草型（短视频/红人实测 → 引导下单）。",
            "明确唯一主转化动作（CTA）：如预约 15 分钟选型通话、领取行业报告或进入商品页。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "AMA 漏斗 + SEO/GEO + 红人转化检查",
          points: [
            "内容支柱（3×3 矩阵）：痛点拆解（引流）+ 实测对比/工厂实景（建信任）+ 客户案例/合作方式（收割转化）。",
            "GEO 友好度：页面/文章是否包含清晰结论前置、具体实测参数、对比表格与可验证来源，方便 AI 搜索引擎抽取引用？",
            "红人筛选底线：不看虚高粉丝数，核查近 10 条视频真实互动率、评论区买家意图与受众国家占比。",
            "线索闭环：每条内容是否附带可追踪 UTM/专属着陆页，确保能归因有效询盘而非只看点赞数？"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "营销定位、客户价值主张、全渠道漏斗管理、内容营销与绩效度量（AMA PCM）。",
          blindspots: [
            "盲区 1：传统营销教材不覆盖最新平台推荐机制、TikTok/YouTube 钩子节奏、AI 批量内容降权风险及 GEO 引用规律。",
            "本土红线：切忌用纯 AI 生成空洞无证据的“正确废话”轰炸海外买家——不仅转化率为零，还会拉黑域名信誉；必须用“真实工厂画面 + 一手数据/拆解 + 清晰 CTA”形成差异化。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁",
          points: [
            "《单月内容与 GEO 选题排期表》：8–12 篇高意图选题，每篇绑定目标搜索词/AI 提问词、证据素材与明确 CTA。",
            "《红人/渠道转化归因表》：追踪寄样/投放成本、有效点击、合格线索（MQL/SQL）与单条线索获取成本（CPL）。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演海外 B2B 增长与 GEO 内容策略总监，严格对齐【方向 10：AMA PCM 大纲 + SEO/GEO/红人转化】（https://www.ama.org/certifications/）。
请针对我的产品/服务受众，生成轻量化增长工作流：
1. ICP 与漏斗设计：明确核心受众痛点、价值主张与主渠道组合（LinkedIn / YouTube / 独立站 / 红人）。
2. SEO + GEO 选题矩阵：输出 8 个高商业意图选题，每个选题附带「AI 引擎易引用结构（结论前置+实测参数+对比表）」要求。
3. 转化与防呆：设计低摩擦 CTA 承接链路与 3 条避免“AI 垃圾内容伤口碑/红人刷量踩坑”的检验底线。`,
        feedback: `请以「增长实验园丁」角色，复盘本轮内容发布/红人合作数据，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式沉淀：
- 来源领域：方向 10（AMA PCM / SEO / GEO / 红人转化）
请提炼：
1. 【数据归因】：哪类选题/钩子带来了真实询盘或高停留？哪些高曝光内容零转化？
2. 【GEO / 渠道补丁】：总结 2 条针对目标平台的实证表达或红人筛选防呆规则。
3. 【下轮实验假设】：提出 1 个可量化验证的 A/B 迭代变量。`
      },
      assets: [
        { code: "待沉淀", name: "B2B 海外内容支柱与 GEO 结构化发布模板（随 W5 外挂解锁）", status: "待解锁" }
      ],
      notebookBatch: "第 3 批（C 层按需外挂迁移 · 待从「超级学神」Notebook 导入）",
      changelog: [
        { date: "2026-12-27", tag: "初始化建档", note: "完成方向 10 标准锚定，纳入 AMA PCM 与 SEO/GEO/红人转化轻量化骨架。" }
      ]
    },
    {
      id: 11,
      tier: "B",
      semantic: "slate",
      shortCode: "D11",
      coverTitle: "ESOMAR 5th",
      coverSub: "ICC/ESOMAR · ISO 20252",
      coverBadge: "2025 REV",
      motif: "research",
      name: "市场/用户研究与情报",
      enName: "Market Research, User Insights & Intelligence",
      officialVersion: "ICC/ESOMAR 准则第 5 版（2025 修订）+ ISO 20252",
      agencies: ["ICC", "ESOMAR", "ISO"],
      urls: [
        { label: "ICC/ESOMAR 准则第 5 版（2025 修订）", url: "https://esomar.org/icc-esomar-code-of-conduct" }
      ],
      status: "待解锁",
      statusDetail: "B 层骨架 · P2 情报产品核心主干",
      priorityQueue: true,
      keyDates: [
        { date: "2025 修订", label: "ICC/ESOMAR 国际市场与社会研究准则第 5 版正式修订（强化 AI 合成数据与隐私透明度）" }
      ],
      boundProjects: ["出海市场/展会/海关情报产品（主干）"],
      certAdvice: "ICC/ESOMAR 2025 修订准则免费开放，重点强化了 AI 辅助调研透明度、合成受访者披露与数据溯源伦理；ISO 20252 是市场研究质量管理金标准。研究质量与可复核证据台账远重于考证。",
      workflowMount: {
        triggers: [
          "出海品类市场规模估算（TAM/SAM/SOM）、海关贸易流向分析与展会竞品情报采集",
          "建立可复核的多源交叉验证研究台账（区分事实、估算与待验证假设）",
          "AI 辅助调研、网页/评论抓取与客户访谈中的研究伦理与样本偏差防控"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W4 与 方向 12 IBCS v2.0 组成情报产品核心主干）",
        upstream: "明确的商业决策问题（Decision Question）、目标国/HS 编码/品类边界、可用数据源列表",
        mvd: "研究设计与口径说明单、多源证据溯源台账（Evidence Ledger）、三角验证结论摘要"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "先写清“本次调研要服务哪个决策”，禁止漫无目的堆资料",
          points: [
            "将宽泛提问收束为可证伪的研究问题（如“美国市场 2025–2026 毫米波存在传感器的均价带与头部差评集中在哪些维度？”）。",
            "明确数据口径边界：时间区间、货币单位、HS 6/8/10 位税则映射及线上/线下统计覆盖范围。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "ISO 20252 过程质控 + ESOMAR 2025 透明披露检查",
          points: [
            "三角验证（Triangulation）：任何关键规模或趋势结论至少由 2 类独立信源交叉印证（如海关进出口数据 + 电商前台销量/评论 + 展会一手访谈）。",
            "口径显性化：区分海关出口 FOB 口径与进口 CIF 镜像差异，标明是否含转口贸易。",
            "AI 与样本透明（ESOMAR 2025）：若使用 AI 清洗、聚类或合成数据，必须显性标注来源与模型干预边界，严禁将 AI 臆测伪装成一手调研事实。",
            "置信度分级：所有输出强制打标「已验证事实 / 推算估算 / 待证实假设」。"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "研究伦理与透明披露（ICC/ESOMAR 2025）、抽样/访谈/质控流程规范（ISO 20252）与数据可追溯性。",
          blindspots: [
            "盲区 1：ESOMAR 是行为伦理与透明准则，不替代具体海关 HS 编码映射技巧、亚马逊/跨境选品插件口径校准与竞争情报（CI）实战抓取工艺。",
            "本土红线：切忌引用“来源不明的二手研报截图”或混用不同年份/口径数据做环比；所有数据表必须附原始来源 URL、采集日期与口径备注。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁",
          points: [
            "《研究口径与证据溯源台账》：每条关键数字绑定信源、采集日期、样本量、口径差异说明与置信等级。",
            "《一页纸决策洞察摘要》：直接回答业务问题，明确给出机会结论与最大不确定性风险。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演首席商业研究与出海情报总监，严格对齐【方向 11：ICC/ESOMAR 准则第 5 版（2025 修订）+ ISO 20252】（https://esomar.org/icc-esomar-code-of-conduct）。
请针对我的市场/展会/海关调研主题，输出严谨的轻量化研究工作流：
1. 研究问题收敛：把我的目标拆解为 3–5 个可证伪的子问题，定义明确的时间、地理与品类/HS 口径。
2. 多源三角验证方案：指定 3 类互补信源（官方海关/行业统计 + 平台实采/竞品 + 一手访谈/展会）及交叉校验规则。
3. 证据台账模板：设计字段包含「结论、数据值、信源、口径说明、AI 介入标记（对齐 ESOMAR 2025）、置信度（事实/估算/假设）」。
4. 盲区防呆：指出该领域最易混淆的统计口径陷阱（如镜像贸易差、刷单样本污染、二手报告循环引用）。`,
        feedback: `请以「研究方法论园丁」角色，复盘本次调研/情报产出质量，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式沉淀：
- 来源领域：方向 11（ICC/ESOMAR 第 5 版 2025 修订 / ISO 20252）
请提取：
1. 【信源效度评估】：哪些数据源最可靠？哪些出现了口径冲突或显著偏差？
2. 【防呆口径补丁】：记录 2–3 条细分品类（如 HS 编码/电商前台估算）的校准经验。
3. 【台账结构优化】：给出证据溯源模板的最小增量改进。`
      },
      assets: [
        { code: "待沉淀", name: "出海情报三角验证与 ESOMAR 2025 证据溯源台账（随 W4 解锁）", status: "待解锁" }
      ],
      notebookBatch: "第 2 批（B 层专项骨架迁移 · 含 2025 修订条款待导入）",
      changelog: [
        { date: "2026-12-27", tag: "初始化建档", note: "完成方向 11 权威锚定（同步 2025 修订版 ICC/ESOMAR 第 5 版），绑定 W4 情报产品孵化主线。" }
      ]
    },
    {
      id: 12,
      tier: "C",
      semantic: "indigo",
      shortCode: "D12",
      coverTitle: "IBCS v2.0",
      coverSub: "ISO 24896 · MUNZNER · SWD",
      coverBadge: "VISUAL STD",
      motif: "ibcs",
      name: "视觉表达与数据可视化",
      enName: "Visual Communication & Data Visualization",
      officialVersion: "IBCS v2.0（ISO 24896）+ Tamara Munzner / Stephen Few / Cole Knaflic",
      agencies: ["IBCS", "ISO"],
      urls: [
        { label: "IBCS 国际商业沟通标准官网", url: "https://www.ibcs.com/" }
      ],
      status: "待解锁",
      statusDetail: "C 层按需 · P2 情报产品主干 / W5 外挂",
      priorityQueue: true,
      keyDates: [],
      boundProjects: ["出海市场/展会/海关情报产品（主干）", "AI 自动化、内容运营与个人业务探索（外挂）"],
      certAdvice: "作品集与高信噪比看板远重于考证；建议将 IBCS v2.0 的 SUCCESS 原则（语义一致、实心实际值/空心计划值、红负绿正偏差标注）直接固化为 hub-dashboards 的设计规范。",
      workflowMount: {
        triggers: [
          "把复杂海关数据、竞品榜单、供应链成本或项目进度转化为高决策效率的交互看板/汇报页",
          "规范同一系列报告/看板的语义配色、图表选型与标题结论表达",
          "审查现有图表是否存在视觉误导（截断 Y 轴、滥用 3D/饼图、彩虹撞色噪声）"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W4 与 方向 11 搭档为主干；在 W5 作为表达外挂）",
        upstream: "经校验的结构化数据表、核心受众角色（高管/客户/一线执行）、要传达的 1–3 个核心决策结论",
        mvd: "IBCS 规范标题与图表映射单、高信噪比数据卡片/看板原型、视觉去噪核查表"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "先写“一句话商业结论（Say）”，再挑最匹配视觉通道的图表",
          points: [
            "遵循 IBCS 标题三段式：对象（Who/What）+ 指标与单位（Measure）+ 时间与场景（When/Scenario），上方直接放核心洞察结论。",
            "识别数据关系（比较/趋势/分布/构成/偏差），按 Munzner 视觉编码优先级选用位置与长度，克制使用面积与角度。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "IBCS v2.0 SUCCESS + Knaflic 去噪核查",
          points: [
            "场景语义统一（Unify）：实际值（AC）深实色、预算/目标（PL）空心框、预测（FC）斜纹，全看板绝不前后矛盾。",
            "着墨克制（Condense）：背景与非焦点数据统一中性灰，仅用单一强调色或克制语义色突出核心变化，严禁彩虹撞色。",
            "数字与对齐：表格数字强制右对齐并开启 tabular-nums；柱状图必须从 0 基线开始，杜绝视觉夸大。",
            "双视口可读：390px 手机端卡片/表格零横向溢出，关键数字无需放大即可清晰扫读。"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "商业报告语义标准化（IBCS v2.0 / ISO 24896）、视觉编码理论（Munzner）、仪表盘布局（Few）与数据叙事（Knaflic）。",
          blindspots: [
            "盲区 1：不替代上游数据清洗与统计严谨性（垃圾数据画得再精美仍是误导），也不替代前端交互性能与无障碍工程实现。",
            "本土红线：国内常见“炫酷大屏暗黑霓虹特效”严重降低真实商业决策效率；坚持冷调编辑风、高对比可读性与 0 装饰噪声。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁",
          points: [
            "《图表选型与语义规范表》：每个数据视图绑定决策问题、图表类型、基线规则与强调色定义。",
            "《390px + 1440px 可读性自检单》：确认零截断误导、零彩虹撞色、零横向溢出、所有指标带单位与来源。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演商业信息设计与数据可视化总监，严格对齐【方向 12：IBCS v2.0（ISO 24896）+ Munzner / Few / Knaflic】（https://www.ibcs.com/）。
请将我的原始数据/报告需求转化为高信噪比可视化方案：
1. 结论前置：提炼 1–3 句管理层结论（IBCS Say 标题），标明对象、指标单位与时间口径。
2. 图表选型与语义编码：为每组数据指定最优图表（杜绝无意义饼图/雷达图），定义实际值/计划值/偏差值的统一视觉语义。
3. 去噪与版式规范：应用克制编辑配色、tabular-nums 对齐与 390px/1440px 响应式布局建议。
4. 防呆审查：指出原始数据呈现中可能误导读者的基线、口径或尺度问题。`,
        feedback: `请以「信息设计园丁」角色，复盘本次看板/报告的使用反馈，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式沉淀：
- 来源领域：方向 12（IBCS v2.0 / ISO 24896 / Munzner / Few / Knaflic）
请提炼：
1. 【认知摩擦点】：读者在 10 秒内没看懂或误解了哪张图表/哪项指标？
2. 【视觉设计补丁】：提炼 2 条可固化到 hub-dashboards 全局样式系统的版式/图表铁律。`
      },
      assets: [
        { code: "待沉淀", name: "IBCS v2.0 商业看板语义与去噪核查规范（随 W4/W5 解锁）", status: "待解锁" }
      ],
      notebookBatch: "第 3 批（C 层按需模块迁移 · 待从「超级学神」Notebook 导入）",
      changelog: [
        { date: "2026-12-27", tag: "初始化建档", note: "完成方向 12 标准锚定（IBCS v2.0 / ISO 24896），视觉规范已同步应用于本总看板设计。" }
      ]
    },
    {
      id: 13,
      tier: "C",
      semantic: "amber",
      shortCode: "D13",
      coverTitle: "CMA + BOM",
      coverSub: "IMA · STRATEGYZER · LTV",
      coverBadge: "UNIT ECON",
      motif: "finance",
      name: "商业模式、定价与财务",
      enName: "Business Models, Pricing & Unit Economics",
      officialVersion: "IMA CMA 成本与决策分析大纲 + Strategyzer + 硬件 BOM / 模具摊销 / LTV 模型",
      agencies: ["IMA", "Strategyzer"],
      urls: [
        { label: "IMA CMA 认证与管理会计大纲", url: "https://www.imanet.org/en/IMA-Certifications" }
      ],
      status: "已实战调用",
      statusDetail: "C 层高频外挂 · 外挂 13 已实战调用",
      priorityQueue: true,
      keyDates: [],
      boundProjects: ["水墨屏环境检测仪（外挂 硬件单位经济）", "海外客户开发与中国供应链服务（外挂 报价/成本/现金流）"],
      certAdvice: "IMA CMA 的成本核算、本量利（CVP）与资本预算决策模块极度契合硬件与外贸经营；先将「外挂 13」的 BOM/模具摊销/现金流测算在每个项目中跑成肌肉记忆，真实经营验证优先于刷证。",
      workflowMount: {
        triggers: [
          "硬件产品定价反推（目标零售价 → 渠道扣点/物流/退货/广告 → 目标 Landed Cost & BOM 上限）",
          "一次性工程投入（NRE/开模费/认证费）的盈亏平衡销量（BEP）与回本周期测算",
          "外贸大单/硬件首单的营运资金缺口与 13 周滚动现金流压力测试"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W2 与 W3 作为财务/单位经济外挂高频挂载）",
        upstream: "初步 BOM 与加工费、开模/认证报价、目标渠道佣金/FBA 物流费率、预估退货率与账期",
        mvd: "硬件单位经济（Unit Economics）测算表、盈亏平衡与敏感性矩阵、首单现金流峰值表（外挂 13）"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "先算“单台赚不赚钱、现金流断不断”，再决定投入研发或接单",
          points: [
            "区分一次性沉没/固定成本（模具、认证、研发 NRE）与单台变动成本（BOM、组装、包材、头程、关税、平台佣金、尾程配送、不良/退货损耗）。",
            "区分“纯硬件一次性毛利”与“硬件+云端 AI 订阅 LTV”的现金回正节奏。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "CMA 成本决策 + 硬件/跨境单位经济 5 项硬核算",
          points: [
            "倒推定价安全线：硬件 Landed Cost（含税到仓）占零售价比例是否控制在安全带（一般 DTC/亚马逊 <= 25%-30%，B2B 分销需留足渠道阶梯毛利）？",
            "隐性损耗全计入：是否计入了 3%-8% 退货率、15%-25% 广告 ACOS、平台佣金、汇率波动 2%-3% 与云端 AI Token 持续调用成本？",
            "盈亏平衡点（BEP）：固定投入（模具+认证+NRE）÷ 单台贡献毛利 = 保本销量，是否在首年现实销量之内？",
            "现金流压力测试：如果首单 MOQ 压货 90 天 + 账期延后 30 天，最大现金流负峰值是否超过可承受红线？"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "商业模式画布（Strategyzer）、变动/固定成本分析、本量利与资本预算（IMA CMA）及硬件单位经济模型。",
          blindspots: [
            "盲区 1：商业画布极易沦为定性填空，不替代精确财务建模、跨境税务合规（VAT/关税/出口退税）与真实客户付费意愿验证。",
            "本土红线：切忌“只拿物料 BOM 乘 2 当成本”，忽略模具修模、认证重测、空运救火、亚马逊长期仓储费与 AI 硬件长期服务器/Token 负毛利陷阱！"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁（外挂 13 实战模板）",
          points: [
            "《单台单位经济与 BEP 敏感性表（外挂 13）》：覆盖悲观 / 基准 / 乐观 3 档情景下的毛利率、保本销量与现金峰值。",
            "《定价与止损决策建议》：给出最低不可击穿底价与开模/接单 Go-NoGo 财务结论。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演硬件创业与跨境贸易 CFO / 商业决策顾问，严格对齐【方向 13：IMA CMA 成本与决策分析大纲 + Strategyzer + 硬件 BOM/模具摊销/LTV 模型】（https://www.imanet.org/en/IMA-Certifications）。
请为我的硬件产品/外贸报价项目构建轻量化单位经济与现金流测算模型：
1. 全成本倒推：完整列出变动成本（BOM、组装、包装、头程、关税、渠道佣金/尾程、退货损耗、广告/AI Token 续费）与固定投入（开模、认证、NRE）。
2. 本量利（CVP）与敏感性：计算单台贡献毛利、盈亏平衡销量（BEP），并做「悲观/基准/乐观」3 档敏感性测试（售价 -10%、退货 +5%、汇率波动）。
3. 现金流红线：测算首单 MOQ 备货与回款周期下的最大资金占用峰值。
4. 防呆提醒：标出最容易算漏导致“越卖越亏”的 3 个隐性成本科目。`,
        feedback: `请以「商业与财务园丁」角色，复盘本次真实订单结算/产品成本核算数据，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式沉淀：
- 来源领域：方向 13（IMA CMA / Strategyzer / 硬件 BOM·模具·LTV 模型）
- 关联资产：外挂 13 单位经济与现金流模板
请提炼：
1. 【预算 vs 实际偏差】：哪项隐性成本（认证重测/头程附加费/退货/汇损/Token 费用）显著超出测算？
2. 【模型参数校准】：更新外挂 13 中的默认费率系数或安全毛利底线。`
      },
      assets: [
        { code: "外挂 13", name: "硬件 BOM / 模具摊销 / 跨境报价与现金流单位经济模板", status: "已沉淀" }
      ],
      notebookBatch: "第 3 批（C 层高频外挂迁移 · 优先随实战同步导入）",
      changelog: [
        { date: "2026-12-27", tag: "实战调用", note: "外挂 13 已在水墨屏检测仪单位经济与海外供应链报价场景中实战调用。" }
      ]
    },
    {
      id: 14,
      tier: "B",
      semantic: "slate",
      shortCode: "D14",
      coverTitle: "EU CRA / RED",
      coverSub: "FCC · IAPP AIGP · WIPO",
      coverBadge: "2026.9 / 2027.12",
      motif: "compliance",
      name: "产品法规、隐私与 IP",
      enName: "Product Compliance, Privacy & Intellectual Property",
      officialVersion: "欧盟 RED / CRA（2026.9 上报生效、2027.12 全面强制）+ FCC Part 15 + IAPP AIGP/CIPP + WIPO 手册",
      agencies: ["EU", "FCC", "IAPP", "WIPO"],
      urls: [
        { label: "IAPP AIGP（AI 治理专家）官方页", url: "https://iapp.org/certify/aigp" },
        { label: "WIPO 知识产权信息与标准手册", url: "https://www.wipo.int/en/web/standards/handbook" }
      ],
      status: "待解锁",
      statusDetail: "B 层骨架 · 2026.9 CRA 关键红线临近",
      priorityQueue: true,
      keyDates: [
        { date: "2026.9", label: "欧盟 CRA（网络弹性法案）漏洞与严重事件强制上报义务生效" },
        { date: "2027.12", label: "欧盟 CRA 全面强制合规生效（联网硬件出口欧盟核心门槛）" }
      ],
      boundProjects: ["智能硬件交付流水线（外挂）", "出海市场/展会/海关情报产品（外挂 隐私/FTO）"],
      certAdvice: "法规与合规无单一静态教材，核心是建立“按产品 × 无线/电池/AI 功能 × 目标市场”的动态适用矩阵；IAPP AIGP/CIPP 在 AI 与隐私合规岗含金量极高，出海硬件必须紧盯 2026.9 与 2027.12 两个 EU CRA 强制节点。",
      workflowMount: {
        triggers: [
          "联网硬件/带电池产品出口欧美前的准入认证规划（EU CE-RED / CRA / RoHS / FCC Part 15 / UN38.3）",
          "AI 产品、用户数据采集与跨境情报系统的隐私合规评估（GDPR / CCPA / AI 治理）",
          "产品开模/上架前的专利侵权自由实施排查（FTO）与海外商标/外观抢注防呆"
        ],
        concurrency: "最多 2 主干 + 1 外挂（在 W1 与 W4 作为红线合规外挂按需触发）",
        upstream: "产品功能清单（是否含 Wi-Fi/BLE/雷达、锂电池、AI 数据上传）、目标销售国家清单、外观与核心技术点",
        mvd: "产品 × 市场动态法规适用矩阵、认证周期与费用预算单、FTO 与隐私红线预查清单"
      },
      steps: [
        {
          step: "Step 1 边界与触发识别",
          title: "按“物理特性 + 联网/AI 能力 + 销售国别”精准勾选适用法规",
          points: [
            "硬件准入触发器：含无线射频 → EU RED + FCC Part 15；含锂电池 → UN38.3 + MSDS + IEC 62133；带网络接口/OTA → EU CRA 网络弹性要求。",
            "数据与 IP 触发器：采集个人/环境位置数据或调用大模型 → GDPR/隐私声明与 IAPP AIGP 治理；出海新品开模前 → 目标国外观专利与商标初筛。"
          ]
        },
        {
          step: "Step 2 轻量化裁剪与核心检查清单",
          title: "出海准入、EU CRA 与 FTO 前置核查",
          points: [
            "射频模组捷径（降本 50%+）：优先选用已获 FCC ID / CE-RED 模块认证的无线模组，但必须核实天线增益未超标且整机仍需做 EMC 辐射测试。",
            "EU CRA 前置准备（2026.9 上报 / 2027.12 强制）：是否具备 SBOM（软件物料清单）、安全 OTA 更新能力、默认禁用弱口令与漏洞响应通道？",
            "隐私与数据最小化：数据收集是否遵循最小必要原则？是否提供用户删除/导出路径与清晰跨境传输声明？",
            "知识产权 FTO：上架欧美前是否在 USPTO / EUIPO / WIPO 检索过核心外观与商标冲突？"
          ]
        },
        {
          step: "Step 3 官方盲区与本土红线防呆",
          title: "覆盖骨架 vs 官方盲区与本土红线",
          coverage: "欧盟无线与网络弹性法规（RED/CRA）、北美射频准入（FCC Part 15）、AI/隐私治理框架（IAPP AIGP/CIPP）与国际 IP 标准（WIPO）。",
          blindspots: [
            "盲区 1：AI 生成的法规梳理绝不能替代持牌认证实验室（如 SGS/TÜV/Intertek）预检与专业专利律师正式 FTO 意见书。",
            "本土红线：切忌“货发到亚马逊/欧洲清关口才补做认证或查商标”，以及“忽略 EU CRA 2026.9 漏洞上报门槛导致老硬件固件无法 OTA 升级被迫下架”。认证周期至少前置 8–12 周纳入项目关键路径。"
          ]
        },
        {
          step: "Step 4 最小可执行交付物标准",
          title: "MVD 验收门禁",
          points: [
            "《动态法规适用矩阵》：逐条列出法规名称、强制日期、预计测试费与周期、模组复用策略及责任实验室。",
            "《CRA 安全设计 + 隐私/FTO 前置核查单》：在 ID 冻结和开模前完成一轮红线签字，避免昂贵返工。"
          ]
        }
      ],
      prompts: {
        generate: `你现在扮演跨境智能硬件合规、隐私与 IP 风控顾问，严格对齐【方向 14：欧盟 RED / CRA（2026.9 上报生效、2027.12 全面强制）+ FCC Part 15 + IAPP AIGP/CIPP + WIPO 手册】（https://iapp.org/certify/aigp）。
请根据我的产品硬件特性（无线/电池/传感/AI）与目标销售市场，输出前置合规工作流：
1. 动态法规矩阵：列出所有必做/选做认证（射频、安规、环保、电池运输、网络安全），标出强制生效日期与大致周期。
2. EU CRA 硬件安全核查：给出固件 OTA、SBOM、漏洞上报与默认安全配置的最小工程清单（对齐 2026.9 & 2027.12 节点）。
3. 隐私与 FTO 初筛清单：梳理数据采集最小化要求及专利/商标检索关键词建议。
4. 重要红线声明：标注哪些结论必须交由认证实验室或执业律师做最终法律/测试复核。`,
        feedback: `请以「合规风控园丁」角色，复盘本次实验室预检/认证整改或合规审查记录，按《00_inbox》与《02_已验证实战资产与方法论反哺台账》格式沉淀：
- 来源领域：方向 14（EU RED / CRA / FCC Part 15 / IAPP AIGP / WIPO）
请提炼：
1. 【整改根因】：EMC/射频/电池/CRA 或隐私审核中卡在哪个具体条款？整改成本与耗时多少？
2. 【前置设计补丁】：总结 2–3 条可前置到硬件原理图/固件架构阶段的合规防呆规则。
3. 【法规时间表校准】：标注是否有新的标准修订或生效日期变化需更新总看板时间轴。`
      },
      assets: [
        { code: "待沉淀", name: "出海硬件动态法规矩阵与 EU CRA 安全核查单（随 W1/W4 外挂解锁）", status: "待解锁" }
      ],
      notebookBatch: "第 2 批（B 层专项骨架迁移 · 重点追踪 EU CRA 2026.9 细则待导入）",
      changelog: [
        { date: "2026-12-27", tag: "红线预警", note: "完成方向 14 权威锚定与 2026.9 / 2027.12 EU CRA 关键时间节点入库。" }
      ]
    }
  ];

  const TIMELINE = [
    {
      date: "2024.3",
      domainId: 7,
      tag: "已生效",
      title: "AIAG APQP 第 3 版 & Control Plan 第 1 版发布",
      detail: "控制计划首次独立成册，强化采购风险、变更管理与量产爬坡门控。"
    },
    {
      date: "2025 修订",
      domainId: 11,
      tag: "已生效",
      title: "ICC/ESOMAR 国际研究准则第 5 版修订",
      detail: "明确 AI 辅助调研、合成数据透明度、受访者保护与证据可追溯红线。"
    },
    {
      date: "2026.6.1",
      domainId: 8,
      tag: "已启用",
      title: "ASCM CPIM 9.0 新版考纲正式启用",
      detail: "更新生产计划、库存控制与数字化供应链运营知识结构。"
    },
    {
      date: "2026.7.9",
      domainId: 2,
      tag: "已上线",
      title: "PMI 2026 新版 PMP ECO 正式上线",
      detail: "权重调整为人员 33% / 过程 41% / 商业环境 26%，强化价值交付与混合型实践。"
    },
    {
      date: "2026.9",
      domainId: 14,
      tag: "已生效",
      title: "欧盟 CRA 强制漏洞与严重事件上报生效",
      detail: "联网硬件制造商进入 24h 早期预警与漏洞处置合规窗口。"
    },
    {
      date: "2026.11.17",
      domainId: 4,
      tag: "已上线",
      title: "AWS SAP-C03 新版考纲上线（含 GenAI / Agentic AI）",
      detail: "云端架构师认证正式纳入生成式 AI 与多智能体生产架构评估。"
    },
    {
      date: "2026.12.1",
      domainId: 2,
      tag: "已生效",
      title: "PMI PMP 35h 培训与资格新规生效",
      detail: "配合 2026 新版考试要求执行最新 35 小时官方培训认定规范。"
    },
    {
      date: "2027.12",
      domainId: 14,
      tag: "即将强制",
      title: "欧盟 CRA（网络弹性法案）全面强制合规",
      detail: "所有进入欧盟市场的联网硬件必须全面满足 SBOM、安全默认配置与全周期 OTA 合规。"
    }
  ];

  const LEDGER = {
    settledAssets: [
      { code: "总纲规划 4 份", scope: "全局底座", domainIds: [1, 2, 3, 8], status: "已收官", desc: "14 域架构总览、A/B/C 分层规则、5 条业务线路由与 2 主干+1 外挂并发宪章。" },
      { code: "A1–A4", scope: "方向 3 · 主干 A", domainIds: [3], status: "已收官", desc: "系统边界与架构权衡（A1）、Mini-SRS（A2）、Mini-ICD（A3）、V&V 追溯矩阵（A4）。" },
      { code: "B1–B2", scope: "方向 1 & 7 · 主干 B", domainIds: [1, 7], status: "已收官", desc: "产品机会评分与立项论证（B1）、Stage-Gate × NPI（EVT/DVT/PVT）放行表（B2）。" },
      { code: "B3–B4", scope: "方向 2 · 主干 B", domainIds: [2], status: "已收官", desc: "混合型 WBS/RACI 与同步里程碑（B3）、RAID 风险与变更预警台账（B4）。" },
      { code: "外挂 13", scope: "方向 13 · 财务外挂", domainIds: [13], status: "已实战调用", desc: "硬件 BOM / 模具摊销 / LTV 与跨境报价现金流单位经济模型。" },
      { code: "外挂 8&9", scope: "方向 8 & 9 · 供应链/贸易", domainIds: [8, 9], status: "已实战调用", desc: "源头厂 Should-Cost 核价横评 + Incoterms® 2020 / UCP 600 报价风控联动包。" },
      { code: "外挂 AQL", scope: "方向 7 · 品控外挂", domainIds: [7], status: "已实战调用", desc: "出货前 AQL 抽检判定标准、Golden Sample 封样与 AVL 锁料防呆清单。" },
      { code: "C1 / PMP W1", scope: "方向 4 & 2 · 二阶段", domainIds: [4, 2], status: "进行中", desc: "C1（AI 架构评测集与 NIST 护栏，当前 P1 核心升级）与 PMP 2026 ECO 冲刺 W1。" }
    ],
    notebookBatches: [
      {
        batch: "第 1 批 · A 层核心主干导入",
        status: "待导入",
        domains: "方向 1（PDMA）/ 方向 2（PMBOK 8 & PMP 2026）/ 方向 3（INCOSE v5 & IREB）/ 方向 8（ASCM CSCP & CPIM 9.0）",
        note: "从「超级学神」Notebook 迁移完整外部正文、官方条款摘录与例题拆解，与 A1–A4 / B1–B4 实战模板挂钩。"
      },
      {
        batch: "第 2 批 · B 层权威骨架导入",
        status: "待导入",
        domains: "方向 5（BPMN 2.0.2）/ 方向 7（APQP 3rd & IPC）/ 方向 9（Incoterms & UCP 600）/ 方向 11（ESOMAR 2025）/ 方向 14（EU CRA & RED）",
        note: "重点补齐 EU CRA 2026.9/2027.12 条文细则、APQP 第 3 版独立控制计划清单与 ESOMAR 2025 AI 调研条款。"
      },
      {
        batch: "第 3 批 · C 层按需与 P1 提速导入",
        status: "规划中（方向 4 提速）",
        domains: "方向 4（AWS SAP-C03 GenAI & NIST AI 600-1 · 优先）/ 方向 6 / 方向 10 / 方向 12（IBCS v2.0）/ 方向 13（CMA）",
        note: "方向 4 随 P1 升级主干先行切入正文迁移与 C1 评测建设，其余 C 层域随具体项目触发按需迁移。"
      }
    ],
    feedbackLoop: [
      {
        step: "01",
        title: "项目挂载运行",
        desc: "严格遵守「最多 2 主干 + 1 外挂」并发上限，一键复制工作流 Prompt 驱动真实项目产出 MVD。"
      },
      {
        step: "02",
        title: "原始偏差入 00_inbox",
        desc: "项目里程碑结束后，使用领域内「实战反哺 Prompt」将踩坑记录、交期/成本偏差与本土暗门原始写入 00_inbox。"
      },
      {
        step: "03",
        title: "园丁提炼入 02 反哺台账",
        desc: "去噪抽象为可复用 Diff 补丁，更新至《02_已验证实战资产与方法论反哺台账》与对应 A/B/C 模板。"
      },
      {
        step: "04",
        title: "周期巡检与版本校准",
        desc: "盯紧 8 大法规/标准时间节点（如 CRA 2027.12、考纲修订），同步刷新总看板锚点与 Prompt 模板。"
      }
    ]
  };

  return {
    SEMANTIC_META: SEMANTIC_META,
    TIER_META: TIER_META,
    WORKFLOWS: WORKFLOWS,
    DOMAINS: DOMAINS,
    TIMELINE: TIMELINE,
    LEDGER: LEDGER
  };
})();
