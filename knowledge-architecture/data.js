window.KA_DATA = {
  "SEMANTIC_META": {
    "cobalt": {
      "label": "系统与产品主干",
      "hex": "#1D4ED8",
      "tint": "rgba(29, 78, 216, 0.03)"
    },
    "teal": {
      "label": "硬件工程与质量",
      "hex": "#0F766E",
      "tint": "rgba(15, 118, 110, 0.03)"
    },
    "amber": {
      "label": "商业、供应链与贸易",
      "hex": "#9A5B13",
      "tint": "rgba(154, 91, 19, 0.035)"
    },
    "indigo": {
      "label": "AI 架构、自动化与可视化",
      "hex": "#4338CA",
      "tint": "rgba(67, 56, 202, 0.03)"
    },
    "slate": {
      "label": "法规合规、调研与 UX",
      "hex": "#334155",
      "tint": "rgba(51, 65, 85, 0.03)"
    }
  },
  "TIER_META": [
    {
      "id": "A",
      "name": "A 层 · 核心主干",
      "badge": "A 层主干 · 4 域",
      "summary": "产品立项、项目管理、系统工程和供应链。",
      "order": [
        1,
        2,
        3,
        8
      ]
    },
    {
      "id": "B",
      "name": "B 层 · 专业方法",
      "badge": "B 层骨架 · 5 域",
      "summary": "流程编排、硬件质量、国际贸易、市场调研和法规。",
      "order": [
        5,
        7,
        9,
        11,
        14
      ]
    },
    {
      "id": "C",
      "name": "C 层 · 按需组合",
      "badge": "C 层按需 · 5 域",
      "summary": "架构、体验、内容、可视化和成本分析。",
      "order": [
        4,
        6,
        10,
        12,
        13
      ]
    }
  ],
  "WORKFLOWS": [
    {
      "id": "hw-pipeline",
      "code": "W1",
      "name": "智能硬件开发",
      "tagline": "评估机会，制定交付计划",
      "primaryIds": [
        1,
        2
      ],
      "pluginIds": [
        7,
        14
      ],
      "semantic": "cobalt"
    },
    {
      "id": "eink-monitor",
      "code": "W2",
      "name": "产品系统设计",
      "tagline": "梳理水墨屏设备的端云接口",
      "primaryIds": [
        3,
        4
      ],
      "pluginIds": [
        13,
        6
      ],
      "semantic": "indigo"
    },
    {
      "id": "overseas-sc",
      "code": "W3",
      "name": "供应链与贸易",
      "tagline": "比较供应商报价与交货风险",
      "primaryIds": [
        8,
        9
      ],
      "pluginIds": [
        13,
        7
      ],
      "semantic": "amber"
    },
    {
      "id": "intel-product",
      "code": "W4",
      "name": "海外市场调研",
      "tagline": "核对展会、海关和市场数据",
      "primaryIds": [
        11,
        12
      ],
      "pluginIds": [
        1,
        14
      ],
      "semantic": "slate"
    },
    {
      "id": "ai-ops-solo",
      "code": "W5",
      "name": "AI 自动化与内容",
      "tagline": "设计内容生产和人工审核流程",
      "primaryIds": [
        5,
        4
      ],
      "pluginIds": [
        10,
        12
      ],
      "semantic": "indigo"
    }
  ],
  "DOMAINS": [
    {
      "id": 1,
      "tier": "A",
      "semantic": "cobalt",
      "shortCode": "D01",
      "coverTitle": "PDMA BoK 3e",
      "coverSub": "NPDP · STAGE-GATE",
      "coverBadge": "HANDBOOK 4E",
      "motif": "stagegate",
      "name": "产品管理、创新与战略",
      "enName": "Product Management, Innovation & Strategy",
      "officialVersion": "PDMA BoK 第 3 版 / PDMA 新产品开发手册第 4 版",
      "agencies": [
        "PDMA"
      ],
      "urls": [
        {
          "label": "PDMA NPDP BoK 第 3 版官方页",
          "url": "https://www.pdma.org/page/npdp-bok-third-edition"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [],
      "boundProjects": [
        "智能硬件开发",
        "海外市场调研"
      ],
      "workflowMount": {
        "triggers": [
          "新硬件品类立项、创意海选与 Go/Kill/Hold/Recycle 阶段门决策",
          "多产品线资源冲突时的组合优先级排序（Portfolio Management）",
          "商业论证（Business Case）编制与产品生命周期退市/迭代评审"
        ],
        "upstream": "市场痛点假设、海关/亚马逊选品线索、竞品拆解与初步 BOM 估算",
        "mvd": "机会评分卡（Opportunity Scorecard）、1 页纸 MRD/商业论证、Gate 0–5 评审放行记录"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "判定“做什么值不值得做”，不越界做工程详细设计",
          "points": [
            "确认当前问题属于「市场机会筛选 / 战略定位 / 组合排序 / 阶段门决策」，而非底层电路或排期执行。",
            "明确产品类型（全新平台 vs 迭代衍生 vs 降本换代），决定采用完整 5 门还是精简 3 门裁剪路径。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "Stage-Gate 0–5 轻量门控 + 组合评分清单",
          "points": [
            "Gate 0/1 创意筛查：目标人群是否清晰、痛点频率是否刚性、是否命中公司/个人核心供应链优势？",
            "Gate 2 商业论证：目标零售价、BOM 占比（硬件通常 <= 25%-30%）、模具分摊盈亏点与渠道毛利是否闭环？",
            "Gate 3 开发放行：核心技术风险是否完成 PoC 验证？是否有明确的 Kill Criteria（止损退出条件）？",
            "Gate 4/5 测试与上市：小批试产良率、合规证书、首单备货与售后退货预案是否全部签字？"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "创新战略、组合管理、Stage-Gate 流程、市场洞察框架、产品生命周期与跨职能团队协同。",
          "blindspots": [
            "盲区 1：不替代系统工程（SEBoK）、硬件工程（EVT/DVT/PVT）、质量（APQP）与各国法规认证。",
            "本土红线：欧美大厂 Stage-Gate 过重，在深圳/珠三角硬件创业环境直接照搬会拖死节奏；必须裁剪为“轻门控 + 明确止损线”，且严防“没做模具/合规估算就提前开模”。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁（1 份评审包即可拍板）",
          "points": [
            "《机会评分矩阵》：5 个量化维度（市场规模、痛点强度、差异化壁垒、供应链可行性、单位经济），给出 Go / Hold / Kill 结论。",
            "《轻量商业论证与 Gate 检查表》：含目标售价、目标 BOM 上限、关键风险 Top 3 与明确止损阈值。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考产品管理、创新与战略（PDMA BoK 3e）。\n输入参考：市场痛点假设、海关/亚马逊选品线索、竞品拆解与初步 BOM 估算。\n从以下交付物中选最相关的一项，直接给出可用草案：机会评分卡（Opportunity Scorecard）、1 页纸 MRD/商业论证、Gate 0–5 评审放行记录。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘产品管理、创新与战略：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "产品机会评分卡与轻量化立项评审模板",
          "status": "仅供参考"
        },
        {
          "code": "示例",
          "name": "硬件 Stage-Gate × NPI 阶段门核查清单",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 2,
      "tier": "A",
      "semantic": "cobalt",
      "shortCode": "D02",
      "coverTitle": "PMBOK® 8",
      "coverSub": "PMI · 2026 PMP ECO",
      "coverBadge": "2026.7.9",
      "motif": "pmbok",
      "name": "项目管理与敏捷协作",
      "enName": "Project Management & Agile Delivery",
      "officialVersion": "PMI PMBOK® 第 8 版 + 2026 新版 PMP ECO（2026.7.9 上线：人员 33% / 过程 41% / 商业环境 26%；2026.12.1 35h 新规）",
      "agencies": [
        "PMI"
      ],
      "urls": [
        {
          "label": "PMI 2026 新版 PMP 考试官方说明",
          "url": "https://www.pmi.org/certifications/project-management-pmp/new-exam"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [
        {
          "date": "2026.7.9",
          "label": "2026 新版 PMP ECO 正式上线（人员 33% / 过程 41% / 商业环境 26%）"
        },
        {
          "date": "2026.12.1",
          "label": "PMP 35h 培训新规生效"
        }
      ],
      "boundProjects": [
        "智能硬件开发"
      ],
      "workflowMount": {
        "triggers": [
          "软硬件混合交付排期（硬件预测型长周期模具/备料 + 软件/云端敏捷冲刺）",
          "跨部门/供应商 RACI 责权切分、里程碑变更控制与风险升级",
          "PMP 2026 考纲映射学习与真实硬件项目复盘对齐"
        ],
        "upstream": "已通过 Gate 的立项商业论证、产品范围基线、核心供应商交期约束",
        "mvd": "混合型 WBS & 里程碑甘特表、RACI 责任矩阵、RAID 风险与变更台账"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "管“怎么按时按质按预算交付价值”，明确开发生命周期模型",
          "points": [
            "区分硬件长交期任务（开模/认证/打样 → 预测型关键路径）与固件/App/AI 任务（迭代型/敏捷冲刺），强制采用混合型（Hybrid）治理。",
            "识别关键干系人（老板/客户/工厂/模具厂/认证实验室）的真实诉求与权力-利益象限。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "对齐 PMBOK® 8 价值交付原则 + 2026 ECO 三域权重",
          "points": [
            "商业环境（26%）：项目交付物是否持续对齐商业价值与合规前提？外部市场或法规变化是否触发基线重估？",
            "过程（41%）：关键路径（CPM）浮动时间是否为零？长交期物料（芯片/墨水屏/模具）是否提前锁死采购前置期？变更是否走轻量 CCB 评估影响？",
            "人员（33%）：跨工厂/研发协作是否明确 RACI 单一责任人（A 只能有 1 人）？冲突升级路径是否透明？"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "价值交付系统、预测/敏捷/混合裁剪、范围/进度/成本/风险/干系人/变更治理与绩效域。",
          "blindspots": [
            "盲区 1：不替代产品战略决策（选错产品再准时交付也是浪费），也不替代底层电子/结构/软件技术拍板。",
            "本土红线：中国中小供应链极少使用正式书面变更单，常见“微信群口头改规格导致物料呆滞”；必须建立“一页纸变更确认 + 工厂交期加 20%-30% 缓冲”的防呆机制。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《混合型里程碑与关键路径表》：标红所有零浮动时间节点与长交期物料锁单日。",
            "《RAID 风险/假设/问题/依赖台账》：每条 Top 风险必须包含触发信号、应急预案与唯一责任人（Owner）。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考项目管理与敏捷协作（PMBOK® 8）。\n输入参考：已通过 Gate 的立项商业论证、产品范围基线、核心供应商交期约束。\n从以下交付物中选最相关的一项，直接给出可用草案：混合型 WBS & 里程碑甘特表、RACI 责任矩阵、RAID 风险与变更台账。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘项目管理与敏捷协作：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "硬件混合型项目 WBS、RACI 与同步里程碑模板",
          "status": "仅供参考"
        },
        {
          "code": "示例",
          "name": "RAID 风险、变更控制与供应商交期预警台账",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 3,
      "tier": "A",
      "semantic": "cobalt",
      "shortCode": "D03",
      "coverTitle": "INCOSE v5",
      "coverSub": "ISO 15288 · SEBoK · IREB",
      "coverBadge": "V2.14 / V3.3",
      "motif": "vmodel",
      "name": "系统工程、需求与架构",
      "enName": "Systems Engineering, Requirements & Architecture",
      "officialVersion": "INCOSE SE Handbook 第 5 版（对齐 ISO/IEC/IEEE 15288:2023）+ SEBoK v2.14 + IREB CPRE v3.3.0",
      "agencies": [
        "INCOSE",
        "ISO/IEC/IEEE",
        "IREB"
      ],
      "urls": [
        {
          "label": "INCOSE SE Handbook 第 5 版",
          "url": "https://www.incose.org/resources-publications/technical-publications/se-handbook/"
        },
        {
          "label": "SEBoK v2.14 在线知识体系",
          "url": "https://sebokwiki.org/"
        },
        {
          "label": "IREB CPRE v3.3.0 官方大纲",
          "url": "https://cpre.ireb.org/en/downloads-and-resources/downloads"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [],
      "boundProjects": [
        "产品系统设计"
      ],
      "workflowMount": {
        "triggers": [
          "多学科软硬一体产品（电子+结构+嵌入式+射频+云端）的系统边界切分与架构权衡",
          "把模糊用户诉求转化为无歧义、可测试的系统需求（Mini-SRS）",
          "定义跨子系统电气/通信/协议/结构接口（Mini-ICD）与 V&V 验证追溯矩阵"
        ],
        "upstream": "立项 MRD/场景约束、目标成本与续航指标、合规前置红线",
        "mvd": "系统上下文与功能分解图、Mini-SRS、Mini-ICD、V&V 追溯矩阵"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "划清 System-of-Interest（目标系统）与外部环境的接口边界",
          "points": [
            "明确目标系统内包含哪些子系统（如传感模组、主控 MCU、水墨屏、电源管理、固件、云端网关），外部环境包含哪些交互对象（用户、App、温湿度环境、充电器）。",
            "识别核心系统级权衡指标（MOE/MOP）：如电池续航 vs 刷新频率 vs 传感精度 vs BOM 成本。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "ISO 15288 轻量 4 件套核心检验",
          "points": [
            "Mini-SRS（对齐 IREB CPRE v3.3.0）：每条需求是否具备唯一 ID、量化指标（禁止“很快/低功耗”等模糊词）和明确验收手段？",
            "架构权衡（Trade-off Study）：关键芯片/传感器/通信协议（Wi-Fi/BLE/Thread/Matter）是否有至少 2 个候选方案的量化对比？",
            "Mini-ICD（接口控制文档）：电源轨电压/峰值电流、I2C/SPI 引脚与时序、云端 JSON 字段及错误码是否全部锁死？",
            "V&V（验证与确认）：验证（Verification：造得对不对，测规格）与确认（Validation：造的对不对，测真实场景）是否分别列出测试用例？"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "生命周期过程（ISO 15288）、需求工程（IREB）、逻辑/物理架构设计、接口控制、配置管理与 V&V 集成验证。",
          "blindspots": [
            "盲区 1：不替代具体电子电路设计、天线调优、嵌入式驱动编码或具体传感物理校准工艺。",
            "本土红线：航天/军工版 SE 文档极易过度设计；消费硬件必须裁剪为“1 页系统图 + Mini-SRS + Mini-ICD + 关键 V&V 表”，重点防呆“硬件与固件接口口头对齐、打板回来引脚/电平不匹配”。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《Mini-SRS + 架构权衡表》：10–25 条带唯一编号与量化阈值的核心系统需求 + 关键方案选型矩阵。",
            "《Mini-ICD + V&V 追溯表》：跨模块接口清单与每条需求对应的测试方法（测试/分析/演示/检查）。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考系统工程、需求与架构（INCOSE v5）。\n输入参考：立项 MRD/场景约束、目标成本与续航指标、合规前置红线。\n从以下交付物中选最相关的一项，直接给出可用草案：系统上下文与功能分解图、Mini-SRS、Mini-ICD、V&V 追溯矩阵。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘系统工程、需求与架构：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "系统边界定义与架构权衡矩阵模板",
          "status": "仅供参考"
        },
        {
          "code": "示例",
          "name": "Mini-SRS 轻量化系统需求规格书模板",
          "status": "仅供参考"
        },
        {
          "code": "示例",
          "name": "Mini-ICD 跨子系统接口控制文档模板",
          "status": "仅供参考"
        },
        {
          "code": "示例",
          "name": "V&V 需求追溯与集成验证清单",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 4,
      "tier": "C",
      "semantic": "indigo",
      "shortCode": "D04",
      "coverTitle": "AWS + NIST",
      "coverSub": "GENAI · AGENTIC · 42001",
      "coverBadge": "2026.11.17 SAP",
      "motif": "agentic",
      "name": "AI 产品、架构、RAG/Agent 与治理",
      "enName": "AI Architecture, RAG/Agent Engineering & Governance",
      "officialVersion": "AWS Well-Architected + SAA-C03 / SAP-C03（2026.11.17 上线含 GenAI/Agentic AI）+ NIST AI RMF 1.0 / AI 600-1 + ISO/IEC 42001:2023",
      "agencies": [
        "AWS",
        "NIST",
        "ISO/IEC"
      ],
      "urls": [
        {
          "label": "AWS Solutions Architect 认证体系",
          "url": "https://aws.amazon.com/certification/certified-solutions-architect-associate/"
        },
        {
          "label": "NIST AI RMF 1.0 / GenAI 600-1",
          "url": "https://www.nist.gov/itl/ai-risk-management-framework"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [
        {
          "date": "2026.11.17",
          "label": "AWS SAP-C03 新版上线（正式纳入 GenAI / Agentic AI 架构考纲）"
        }
      ],
      "boundProjects": [
        "产品系统设计",
        "AI 自动化与内容"
      ],
      "workflowMount": {
        "triggers": [
          "设计端云协同 AI 能力、RAG 知识检索溯源与多 Agent 协作架构",
          "搭建 AI 效果评测集（Eval）、幻觉/越权护栏与 Token/延迟成本预算",
          "企业级或出海硬件 AI 功能的合规风险评估（对齐 NIST AI 600-1 & ISO 42001）"
        ],
        "upstream": "业务问题定义、数据源与隐私等级、目标响应延迟与单次调用成本上限",
        "mvd": "AI 系统架构与模型路由图、最小黄金评测集（Golden Eval Set）、NIST 风险与护栏清单"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "先判“该不该用 AI / 用 RAG 还是 Workflow 还是 Agent”",
          "points": [
            "遵循最小复杂度原则：确定性规则能解决的用代码，固定步骤用 Workflow，仅在需要动态工具调用与规划时引入 Agent。",
            "明确数据主权、隐私级别（PII/商业机密）、端侧推理 vs 云端 API 切分与可容忍延迟。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "AWS 六大支柱 + NIST AI RMF（Govern/Map/Measure/Manage）检查",
          "points": [
            "架构可靠性与成本（AWS Well-Architected）：是否做好大小模型分层路由、语义缓存、超时熔断与单日 Token 预算上限？",
            "RAG / Agent 质量（Measure）：是否建立 >= 20–50 条真实业务黄金测试集？检索召回率、引用溯源准确性、工具调用成功率是否可回归对比？",
            "安全与治理（NIST AI 600-1 / ISO 42001）：是否防范提示词注入、工具越权写操作、数据泄露与静默幻觉？高风险动作是否强制 HITL 人工确认？"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "云原生高可用/安全/成本架构（AWS）、AI 风险治理框架（NIST AI RMF / 600-1）与 AI 管理体系（ISO 42001）。",
          "blindspots": [
            "盲区 1：云厂商指南存在生态绑定；NIST 与 ISO 侧重治理框架而非具体 Prompt 工程、向量切分调优或边缘端模型量化代码。",
            "本土红线：切忌“Demo 很惊艳、线上无评测且账单失控”；任何接入外部写权限（发邮件/改库/下单/控硬件）的 Agent 必须具备权限最小化、审计日志与人工急停开关。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《AI 架构与成本延迟预算卡》：模型选型、Context/RAG 链路、降级策略、单次请求成本与 P95 延迟基线。",
            "《黄金评测集与 NIST 风险护栏表》：含正常/边界/对抗用例、通过阈值与人工复核触发条件。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考AI 产品、架构、RAG/Agent 与治理（AWS + NIST）。\n输入参考：业务问题定义、数据源与隐私等级、目标响应延迟与单次调用成本上限。\n从以下交付物中选最相关的一项，直接给出可用草案：AI 系统架构与模型路由图、最小黄金评测集（Golden Eval Set）、NIST 风险与护栏清单。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘AI 产品、架构、RAG/Agent 与治理：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "AI 架构选型、黄金评测集与 NIST 风险护栏模板",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 5,
      "tier": "B",
      "semantic": "indigo",
      "shortCode": "D05",
      "coverTitle": "BPMN 2.0.2",
      "coverSub": "BPM CBOK 4.0 · HITL",
      "coverBadge": "ISO 19510",
      "motif": "bpmn",
      "name": "AI 自动化与工作流编排",
      "enName": "AI Automation & Workflow Orchestration",
      "officialVersion": "ABPMP BPM CBOK 4.0 + OMG BPMN 2.0.2（ISO/IEC 19510）+ Agent 状态机",
      "agencies": [
        "ABPMP",
        "OMG",
        "ISO/IEC"
      ],
      "urls": [
        {
          "label": "OMG BPMN 2.0.2（ISO/IEC 19510）规范",
          "url": "https://www.omg.org/spec/BPMN/2.0.2/About-BPMN"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [],
      "boundProjects": [
        "AI 自动化与内容"
      ],
      "workflowMount": {
        "triggers": [
          "把重复性人工业务（日报抓取、潜客筛选、多看板更新、内容分发）流程化与自动化",
          "明确人类与 AI Agent 的泳道边界、人工审批门（HITL）及返工回路",
          "解决多步骤自动化任务的中断恢复、幂等重试与审计追溯问题"
        ],
        "upstream": "现有手工 SOP 痛点、输入触发源（定时/Webhook/邮件）、容错与人工复核要求",
        "mvd": "BPMN 2.0.2 精简泳道流程表、Agent 状态机迁移图、异常重试与 HITL 审批规则表"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "先理顺流程再自动化，禁止把混乱流程直接交给 AI",
          "points": [
            "识别流程触发器（定时 Cron / 事件 Webhook / 手工触发）与清晰终止条件。",
            "划分泳道（系统脚本 / AI 节点 / 人类审批者），明确每个交接点的输入输出契约。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "BPMN 核心图元 + 状态机工程化检查",
          "points": [
            "流程路径：是否覆盖「领取 → 执行 → 自动质检 → HITL 人工审批 → 归档/发布」完整闭环？",
            "网关与分支（XOR/AND）：异常分支、超时分支与人工驳回返工回路是否闭合，无死循环？",
            "状态持久化与幂等：任务中途断网/限流重跑时，是否会重复发送邮件、重复扣费或写入脏数据？"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "端到端流程建模、角色职责泳道、KPI 绩效度量、流程治理与标准 BPMN 符号语言。",
          "blindspots": [
            "盲区 1：BPM CBOK 与 BPMN 2.0.2 诞生于确定性企业流程时代，不覆盖 LLM 非确定性输出、并发限流、上下文窗口管理与工具重试退避。",
            "本土红线：切忌“无状态黑盒串联 10 个 Prompt”；必须为每一步落盘结构化中间态（JSON/Markdown），对外发客户邮件、公开社媒或生产部署动作强制设置 HITL 人工闸门。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《轻量 BPMN 泳道与状态机表》：列明状态名、触发条件、执行者（脚本/AI/人）、失败退避与最大重试次数。",
            "《HITL 审批与审计日志规范》：明确人工必须介入的红线条件及每次运行的留痕字段。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考AI 自动化与工作流编排（BPMN 2.0.2）。\n输入参考：现有手工 SOP 痛点、输入触发源（定时/Webhook/邮件）、容错与人工复核要求。\n从以下交付物中选最相关的一项，直接给出可用草案：BPMN 2.0.2 精简泳道流程表、Agent 状态机迁移图、异常重试与 HITL 审批规则表。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘AI 自动化与工作流编排：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "BPMN + HITL Agent 状态机编排标准模板",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 6,
      "tier": "C",
      "semantic": "slate",
      "shortCode": "D06",
      "coverTitle": "ISO 9241-210",
      "coverSub": "HUMAN-CENTERED · NN/g",
      "coverBadge": "E-INK UX",
      "motif": "ux",
      "name": "工业设计、UX 与交互",
      "enName": "Industrial Design, UX & Interaction",
      "officialVersion": "ISO 9241-210:2019（以人为中心的交互系统设计）+ NN/g 研究库",
      "agencies": [
        "ISO",
        "NN/g"
      ],
      "urls": [
        {
          "label": "Nielsen Norman Group (NN/g) 研究库",
          "url": "https://www.nngroup.com/"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [],
      "boundProjects": [
        "产品系统设计"
      ],
      "workflowMount": {
        "triggers": [
          "水墨屏/低功耗嵌入式屏幕的信息层级、刷新策略与实体按键交互设计",
          "硬件配网（BLE/Matter/QR）首次开箱体验（OOBE）防流失优化",
          "5 人小样本可用性测试（Guerrilla Usability Testing）与启发式体验走查"
        ],
        "upstream": "目标用户使用情境（桌面/卧室/办公）、屏幕分辨率与物理按键/声光硬件约束",
        "mvd": "核心任务旅程图、低保真交互线框与按键状态表、5 人可用性测试问题分级清单"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "锁定“使用情境 + 物理介质约束”，拒绝脱离硬件画 UI",
          "points": [
            "明确观看距离（桌面 50cm vs 墙面 2m）、环境光照（暗光无背光水墨屏可读性）与单手盲操需求。",
            "明确硬件交互件上限（屏幕灰阶/局刷残影约束、实体按键数、蜂鸣器/LED 反馈）。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "ISO 9241-210 闭环 + NN/g 10 条启发式 + 水墨屏专项",
          "points": [
            "一瞥可读性（Glanceability）：主指标（温湿度/CO2/PM2.5）是否在 1 秒内无歧义读懂？次级指标是否克制降噪？",
            "水墨屏物理适配：局刷与定期全刷清残影节奏是否自然？禁止高帧率动效与过细 1px 灰线。",
            "开箱配网 OOBE：从拆盒到连网看到首屏数据是否 <= 3 步？配网失败是否有清晰恢复指引？",
            "小样本实测：找 5 位非技术人员盲测核心任务，记录所有卡壳点并按严重度 P0–P2 修复。"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "以人为中心的设计流程、使用情境分析、交互原型、信息架构与可用性评估方法。",
          "blindspots": [
            "盲区 1：UX 标准不等于完整工业设计（ID）与结构工程，不覆盖 CMF 表面工艺、模具拔模斜度、跌落可靠性与人体工学结构细节。",
            "本土红线：严禁在电脑高亮 IPS 屏幕上验收水墨屏 UI！必须在真实水墨屏实机、自然光与室内暖光下逐屏实拍验收对比度与残影。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《水墨屏信息层级与按键状态机》：覆盖常态显示、异常告警、配网、低电、固件升级 5 种必经状态。",
            "《NN/g 启发式走查与 5 人盲测修复单》：列出每条体验缺陷、复现步骤与修改前后对照。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考工业设计、UX 与交互（ISO 9241-210）。\n输入参考：目标用户使用情境（桌面/卧室/办公）、屏幕分辨率与物理按键/声光硬件约束。\n从以下交付物中选最相关的一项，直接给出可用草案：核心任务旅程图、低保真交互线框与按键状态表、5 人可用性测试问题分级清单。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘工业设计、UX 与交互：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "水墨屏 UX 排版与 OOBE 配网可用性核查卡",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 7,
      "tier": "B",
      "semantic": "teal",
      "shortCode": "D07",
      "coverTitle": "APQP 3rd",
      "coverSub": "CONTROL PLAN · CQE · IPC",
      "coverBadge": "2024.3",
      "motif": "apqp",
      "name": "智能硬件 NPI/DFM/质量",
      "enName": "Hardware NPI, DFM/DFA & Quality Engineering",
      "officialVersion": "AIAG APQP 第 3 版 & Control Plan 第 1 版（2024.3）+ ASQ CQE 第 5 版 + IPC-A-610J",
      "agencies": [
        "AIAG",
        "ASQ",
        "IPC"
      ],
      "urls": [
        {
          "label": "AIAG APQP 第 3 版官方手册",
          "url": "https://www.aiag.org/training-and-resources/manuals/details/APQP-3"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [
        {
          "date": "2024.3",
          "label": "AIAG APQP 第 3 版与独立版 Control Plan 第 1 版正式发布"
        }
      ],
      "boundProjects": [
        "智能硬件开发",
        "供应链与贸易"
      ],
      "workflowMount": {
        "triggers": [
          "硬件从 EVT → DVT → PVT → MP 量产爬坡的门禁评审与 DFM/DFA 可制造性审查",
          "建立来料（IQC）、制程（IPQC）与出货前 AQL 抽检控制计划（Control Plan）",
          "试产不良归零（8D / CAPA）与 PCBA 焊接外观判定（IPC-A-610J Class 2）"
        ],
        "upstream": "冻结的 BOM / Gerber / 3D 结构图、供应商工艺能力基线、目标良率与售后返修容忍度",
        "mvd": "精简版 DFMEA Top 10、EVT/DVT/PVT 门禁表、出货 AQL 控制计划与检验指导书"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "区分“研发设计验证（EVT/DVT）”与“量产过程一致性（PVT/AQL）”",
          "points": [
            "判定当前痛点是设计本身脆弱（需做 DFMEA/DFM/DVP&R）还是产线波动/来料混料（需做 PFMEA/Control Plan/AQL）。",
            "明确产品品质分级（消费类电子一般对齐 IPC-A-610J Class 2，工业/医疗再升 Class 3）。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "APQP 3rd × EVT/DVT/PVT × AQL 核心核查点",
          "points": [
            "DFM / DFA 检查：PCB 拼板与测试点（TP）是否满足治具测试？外壳卡扣/螺丝防呆是否避免装反？",
            "关键风险（DFMEA 精简版）：聚焦 Top 10 失效模式（电池鼓包、进水腐蚀、跌落脱焊、ESD 死机、传感漂移），逐项绑定探测与预防措施。",
            "独立控制计划（Control Plan 1st）：关键特性（CTQ）是否标明公差、量具、抽检频次与超差反应计划？",
            "出货 AQL 抽检（ISO 2859-1）：常规消费品 Critical=0、Major=1.5/2.5、Minor=4.0；确认封样（Golden Sample）已签字留存双方。"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "质量先期策划（APQP 3rd）、独立控制计划、FMEA、PPAP、MSA、SPC、可靠性抽样与电子组装外观（IPC-A-610J）。",
          "blindspots": [
            "盲区 1：APQP 源于汽车行业，直接全套跑 PPAP 18 项会让消费电子小批量项目成本爆炸；且不替代具体 EMC 整改与固件稳定性测试。",
            "本土红线：严防工厂“拿手工精选样充当量产样（Golden Sample 造假）”与“未经告知擅自换料（PCN 静默替代）”；合同与检验单必须写死关键料号（AVL）锁死条款与 100% 关键功能老化测试。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《NPI 阶段转产放行表（EVT/DVT/PVT）》：含直通良率（FPY）门槛、可靠性必测项（高低温/跌落/ESD/老化）与遗留问题关闭清单。",
            "《出货前 AQL 检验单与控制计划》：明确 Defect 分级定义、检验工具清单与不合格批退货/返工判定规则。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考智能硬件 NPI/DFM/质量（APQP 3rd）。\n输入参考：冻结的 BOM / Gerber / 3D 结构图、供应商工艺能力基线、目标良率与售后返修容忍度。\n从以下交付物中选最相关的一项，直接给出可用草案：精简版 DFMEA Top 10、EVT/DVT/PVT 门禁表、出货 AQL 控制计划与检验指导书。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘智能硬件 NPI/DFM/质量：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "硬件 Stage-Gate × NPI（EVT/DVT/PVT）放行检查表",
          "status": "仅供参考"
        },
        {
          "code": "示例",
          "name": "跨境出货前 AQL 抽检标准与验货红线清单",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 8,
      "tier": "A",
      "semantic": "amber",
      "shortCode": "D08",
      "coverTitle": "CPIM 9.0",
      "coverSub": "ASCM CSCP · CPSM · CIPS",
      "coverBadge": "2026.6.1",
      "motif": "supplychain",
      "name": "供应链、采购与制造运营",
      "enName": "Supply Chain, Procurement & Manufacturing Ops",
      "officialVersion": "ASCM CSCP / CPIM 9.0（2026.6.1 启用）/ ISM CPSM / CIPS",
      "agencies": [
        "ASCM",
        "ISM",
        "CIPS"
      ],
      "urls": [
        {
          "label": "ASCM 官方网站（CSCP / CPIM 9.0 / SCOR）",
          "url": "https://www.ascm.org/"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [
        {
          "date": "2026.6.1",
          "label": "ASCM CPIM 9.0 新版考纲正式启用"
        }
      ],
      "boundProjects": [
        "供应链与贸易"
      ],
      "workflowMount": {
        "triggers": [
          "中国产业带工厂寻源、打样比价、产能评估与 ABC 供应商分级（AVL）",
          "长交期物料备料策略、MOQ 谈判、安全库存与交付波动缓冲设计",
          "代工/OEM/ODM 合作中的成本结构拆解（Should-Cost）与交期履约管控"
        ],
        "upstream": "海外客户 RFQ/技术规格、目标单价与交期窗口、最小起订量与质量等级要求",
        "mvd": "供应商三维评估矩阵（质量/交期/成本）、BOM Should-Cost 拆解表、阶梯报价与交期保障单"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "识别供应链瓶颈：寻源、成本、产能还是库存现金流？",
          "points": [
            "按卡拉杰克矩阵（Kraljic Matrix）定位物料/品类象限（战略/瓶颈/杠杆/常规），决定单一绑定还是多源比价。",
            "区分贸易商/二道贩子与源头工厂，核查真实产线设备、外协工序占比与旺季排产拥堵度。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "ASCM SCOR（Plan/Source/Make/Deliver/Return）轻量检验",
          "points": [
            "核价透明化（Should-Cost）：要求拆出原材料、加工费、包材、损耗率、模具费与管销利，拒绝“一口黑盒价”。",
            "交期可靠性：拆解长交期子料清单（芯片/定制包材/表面处理），确认工厂承诺交期是否包含节假日与排队时间。",
            "备选与冗余（Dual Sourcing）：核心瓶颈部件是否至少有 1 家经打样验证的 B 供？",
            "库存与 MOQ 约束：首次试单能否通过“小批阶梯价 + 原料锁定协议”压低现金流占用？"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "端到端供应链规划（CSCP）、生产与库存控制（CPIM 9.0）、战略采购与供应商关系管理（CPSM/CIPS）。",
          "blindspots": [
            "盲区 1：国际教材不覆盖中国具体细分产业带（如深圳电子、永康五金、义乌小商品、宁波模具）的真实加工工艺单价与现场验厂要点。",
            "本土红线：切忌仅凭 1688 最低价定厂！必须防范“低价接单后减配偷料、产能外发黑作坊、交期临近才告知缺料”，关键订单必须做视频/现场核产并设置分期里程碑付款。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《3 家源头厂横评与 Should-Cost 核价表》：同口径对比单价、MOQ、打样/大货交期、付款条件与关键风险点。",
            "《采购合同与交期追踪表》：明确关键物料锁定日、逾期违约/空运补差机制及来料品质验收标准。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考供应链、采购与制造运营（CPIM 9.0）。\n输入参考：海外客户 RFQ/技术规格、目标单价与交期窗口、最小起订量与质量等级要求。\n从以下交付物中选最相关的一项，直接给出可用草案：供应商三维评估矩阵（质量/交期/成本）、BOM Should-Cost 拆解表、阶梯报价与交期保障单。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘供应链、采购与制造运营：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "跨境供应链寻源核价 × 国际贸易报价条款联动实战包",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 9,
      "tier": "B",
      "semantic": "amber",
      "shortCode": "D09",
      "coverTitle": "Incoterms 2020",
      "coverSub": "ICC · UCP 600 · CGBP",
      "coverBadge": "TRADE RISK",
      "motif": "trade",
      "name": "国际贸易与海外 B2B 销售",
      "enName": "International Trade & Overseas B2B Sales",
      "officialVersion": "ICC Incoterms® 2020 + UCP 600 + NASBITE CGBP",
      "agencies": [
        "ICC",
        "NASBITE"
      ],
      "urls": [
        {
          "label": "ICC Incoterms® 2020 官方规则",
          "url": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [],
      "boundProjects": [
        "供应链与贸易"
      ],
      "workflowMount": {
        "triggers": [
          "向海外 B2B 客户出具正式报价单（EXW / FOB / CIF / DAP / DDP 权责与成本边界切分）",
          "跨境收汇风险把控（T/T 定金比例、信用证 UCP 600 审单防软条款、赊账风控）",
          "海外潜客 ICP 筛选、开发信/跟进节奏与 B2B 采购决策链推进"
        ],
        "upstream": "核实后的工厂出厂价与货代运价、目标国关税/清关政策、潜客背景与历史进口记录",
        "mvd": "分术语阶梯报价单（EXW/FOB/DDP 对照）、PI/合同风险审核单、B2B 潜客资质评级表"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "先定贸易术语与结算安全底线，再谈价格与折扣",
          "points": [
            "核查客户类型（品牌商/分销商/亚马逊大卖/工程承包商）与进口清关能力，避免对无清关能力的客户误报 FOB 或盲目承诺 DDP。",
            "识别目标国反倾销、高关税、制裁名单与外汇管制风险。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "Incoterms® 2020 + UCP 600 + B2B 转化核查",
          "points": [
            "术语精准写法：必须写全「术语 + 指定港口/地点 + Incoterms® 2020」（如 FOB Shenzhen Port, Incoterms® 2020），明确风险转移点与费用分界点。",
            "结算风控：新客首选 30% T/T 定金 + 70% 见提单副本或出货前付清；若走 L/C 必须逐条核对 UCP 600，清除“软条款”（如客检证由买方单方签发）。",
            "单证一致：发票、箱单、提单、原产地证（CO/Form E）品名、HS 编码、毛净重与金额零出入。",
            "报价有效期与汇率锚：标明报价有效期（如 15 天）及汇率波动重议条款（超过 ±2% 重核）。"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "贸易术语费用与风险划分（Incoterms® 2020）、跟单信用证国际惯例（UCP 600）与跨境贸易实务（CGBP）。",
          "blindspots": [
            "盲区 1：贸易实务标准不等于 B2B 销售打法——不教如何挖海外采购决策链（ICP）、如何破冰跟进、如何应对压价与样品白嫖。",
            "本土红线：严禁在未核实目的港清关资质和税率变化时轻率报 DDP 固定包税价；严禁“无定金先开模/先备专用料”，避免弃货滞港吞噬全年利润。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《专业阶梯报价单（Quotation / PI）》：同时给出 FOB 与参考海空运/DDP 估算，清晰标注有效期、付款方式、交期与包装箱规。",
            "《接单前风控 6 问核对表》：买家背景、收汇路径、清关/认证责任、退换货边界、汇率缓冲与备货押金全部勾核。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考国际贸易与海外 B2B 销售（Incoterms 2020）。\n输入参考：核实后的工厂出厂价与货代运价、目标国关税/清关政策、潜客背景与历史进口记录。\n从以下交付物中选最相关的一项，直接给出可用草案：分术语阶梯报价单（EXW/FOB/DDP 对照）、PI/合同风险审核单、B2B 潜客资质评级表。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘国际贸易与海外 B2B 销售：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "跨境供应链寻源核价 × 国际贸易报价条款联动实战包",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 10,
      "tier": "C",
      "semantic": "indigo",
      "shortCode": "D10",
      "coverTitle": "AMA + GEO",
      "coverSub": "PCM · SEO/GEO · KOL",
      "coverBadge": "B2B GROWTH",
      "motif": "growth",
      "name": "社媒、内容与 B2B 增长",
      "enName": "Social Media, Content & B2B Growth",
      "officialVersion": "AMA PCM 大纲 + SEO / GEO（生成式引擎优化）/ 红人转化",
      "agencies": [
        "AMA"
      ],
      "urls": [
        {
          "label": "AMA PCM 营销认证官方大纲",
          "url": "https://www.ama.org/certifications/"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [],
      "boundProjects": [
        "AI 自动化与内容"
      ],
      "workflowMount": {
        "triggers": [
          "面向海外采购商（LinkedIn/独立站/YouTube）或个人 IP 的内容定位与获客漏斗搭建",
          "结合传统 SEO 与新一代 GEO（结构化数据、权威实证、问答摘要）提升搜索与 AI 引用曝光",
          "海外垂类红人（KOL/KOC）筛选、寄样转化脚本与 ROI 归因复盘"
        ],
        "upstream": "清晰目标受众 ICP、核心卖点/实证案例、转化承接页（独立站/WhatsApp/邮件/看板）",
        "mvd": "受众定位与内容支柱矩阵、SEO/GEO 选题与结构模板、周度漏斗转化指标卡（曝光→点击→询盘）"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "先定“转化终点与 ICP”，拒绝为了发内容而发内容",
          "points": [
            "区分 B2B 信任建立型（LinkedIn 深度案例/验厂视频/白皮书 → 拿有效询盘）与 B2C 冲动/种草型（短视频/红人实测 → 引导下单）。",
            "明确唯一主转化动作（CTA）：如预约 15 分钟选型通话、领取行业报告或进入商品页。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "AMA 漏斗 + SEO/GEO + 红人转化检查",
          "points": [
            "内容支柱（3×3 矩阵）：痛点拆解（引流）+ 实测对比/工厂实景（建信任）+ 客户案例/合作方式（收割转化）。",
            "GEO 友好度：页面/文章是否包含清晰结论前置、具体实测参数、对比表格与可验证来源，方便 AI 搜索引擎抽取引用？",
            "红人筛选底线：不看虚高粉丝数，核查近 10 条视频真实互动率、评论区买家意图与受众国家占比。",
            "线索闭环：每条内容是否附带可追踪 UTM/专属着陆页，确保能归因有效询盘而非只看点赞数？"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "营销定位、客户价值主张、全渠道漏斗管理、内容营销与绩效度量（AMA PCM）。",
          "blindspots": [
            "盲区 1：传统营销教材不覆盖最新平台推荐机制、TikTok/YouTube 钩子节奏、AI 批量内容降权风险及 GEO 引用规律。",
            "本土红线：切忌用纯 AI 生成空洞无证据的“正确废话”轰炸海外买家——不仅转化率为零，还会拉黑域名信誉；必须用“真实工厂画面 + 一手数据/拆解 + 清晰 CTA”形成差异化。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《单月内容与 GEO 选题排期表》：8–12 篇高意图选题，每篇绑定目标搜索词/AI 提问词、证据素材与明确 CTA。",
            "《红人/渠道转化归因表》：追踪寄样/投放成本、有效点击、合格线索（MQL/SQL）与单条线索获取成本（CPL）。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考社媒、内容与 B2B 增长（AMA + GEO）。\n输入参考：清晰目标受众 ICP、核心卖点/实证案例、转化承接页（独立站/WhatsApp/邮件/看板）。\n从以下交付物中选最相关的一项，直接给出可用草案：受众定位与内容支柱矩阵、SEO/GEO 选题与结构模板、周度漏斗转化指标卡（曝光→点击→询盘）。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘社媒、内容与 B2B 增长：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "B2B 海外内容支柱与 GEO 结构化发布模板",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 11,
      "tier": "B",
      "semantic": "slate",
      "shortCode": "D11",
      "coverTitle": "ESOMAR 5th",
      "coverSub": "ICC/ESOMAR · ISO 20252",
      "coverBadge": "2025 REV",
      "motif": "research",
      "name": "市场/用户研究与情报",
      "enName": "Market Research, User Insights & Intelligence",
      "officialVersion": "ICC/ESOMAR 准则第 5 版（2025 修订）+ ISO 20252",
      "agencies": [
        "ICC",
        "ESOMAR",
        "ISO"
      ],
      "urls": [
        {
          "label": "ICC/ESOMAR 准则第 5 版（2025 修订）",
          "url": "https://esomar.org/icc-esomar-code-of-conduct"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [
        {
          "date": "2025 修订",
          "label": "ICC/ESOMAR 国际市场与社会研究准则第 5 版正式修订（强化 AI 合成数据与隐私透明度）"
        }
      ],
      "boundProjects": [
        "海外市场调研"
      ],
      "workflowMount": {
        "triggers": [
          "出海品类市场规模估算（TAM/SAM/SOM）、海关贸易流向分析与展会竞品情报采集",
          "建立可复核的多源交叉验证研究台账（区分事实、估算与待验证假设）",
          "AI 辅助调研、网页/评论抓取与客户访谈中的研究伦理与样本偏差防控"
        ],
        "upstream": "明确的商业决策问题（Decision Question）、目标国/HS 编码/品类边界、可用数据源列表",
        "mvd": "研究设计与口径说明单、多源证据溯源台账（Evidence Ledger）、三角验证结论摘要"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "先写清“本次调研要服务哪个决策”，禁止漫无目的堆资料",
          "points": [
            "将宽泛提问收束为可证伪的研究问题（如“美国市场 2025–2026 毫米波存在传感器的均价带与头部差评集中在哪些维度？”）。",
            "明确数据口径边界：时间区间、货币单位、HS 6/8/10 位税则映射及线上/线下统计覆盖范围。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "ISO 20252 过程质控 + ESOMAR 2025 透明披露检查",
          "points": [
            "三角验证（Triangulation）：任何关键规模或趋势结论至少由 2 类独立信源交叉印证（如海关进出口数据 + 电商前台销量/评论 + 展会一手访谈）。",
            "口径显性化：区分海关出口 FOB 口径与进口 CIF 镜像差异，标明是否含转口贸易。",
            "AI 与样本透明（ESOMAR 2025）：若使用 AI 清洗、聚类或合成数据，必须显性标注来源与模型干预边界，严禁将 AI 臆测伪装成一手调研事实。",
            "置信度分级：所有输出强制打标「已验证事实 / 推算估算 / 待证实假设」。"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "研究伦理与透明披露（ICC/ESOMAR 2025）、抽样/访谈/质控流程规范（ISO 20252）与数据可追溯性。",
          "blindspots": [
            "盲区 1：ESOMAR 是行为伦理与透明准则，不替代具体海关 HS 编码映射技巧、亚马逊/跨境选品插件口径校准与竞争情报（CI）实战抓取工艺。",
            "本土红线：切忌引用“来源不明的二手研报截图”或混用不同年份/口径数据做环比；所有数据表必须附原始来源 URL、采集日期与口径备注。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《研究口径与证据溯源台账》：每条关键数字绑定信源、采集日期、样本量、口径差异说明与置信等级。",
            "《一页纸决策洞察摘要》：直接回答业务问题，明确给出机会结论与最大不确定性风险。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考市场/用户研究与情报（ESOMAR 5th）。\n输入参考：明确的商业决策问题（Decision Question）、目标国/HS 编码/品类边界、可用数据源列表。\n从以下交付物中选最相关的一项，直接给出可用草案：研究设计与口径说明单、多源证据溯源台账（Evidence Ledger）、三角验证结论摘要。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘市场/用户研究与情报：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "出海情报三角验证与 ESOMAR 2025 证据溯源台账",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 12,
      "tier": "C",
      "semantic": "indigo",
      "shortCode": "D12",
      "coverTitle": "IBCS v2.0",
      "coverSub": "ISO 24896 · MUNZNER · SWD",
      "coverBadge": "VISUAL STD",
      "motif": "ibcs",
      "name": "视觉表达与数据可视化",
      "enName": "Visual Communication & Data Visualization",
      "officialVersion": "IBCS v2.0（ISO 24896）+ Tamara Munzner / Stephen Few / Cole Knaflic",
      "agencies": [
        "IBCS",
        "ISO"
      ],
      "urls": [
        {
          "label": "IBCS 国际商业沟通标准官网",
          "url": "https://www.ibcs.com/"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [],
      "boundProjects": [
        "海外市场调研",
        "AI 自动化与内容"
      ],
      "workflowMount": {
        "triggers": [
          "把复杂海关数据、竞品榜单、供应链成本或项目进度转化为高决策效率的交互看板/汇报页",
          "规范同一系列报告/看板的语义配色、图表选型与标题结论表达",
          "审查现有图表是否存在视觉误导（截断 Y 轴、滥用 3D/饼图、彩虹撞色噪声）"
        ],
        "upstream": "经校验的结构化数据表、核心受众角色（高管/客户/一线执行）、要传达的 1–3 个核心决策结论",
        "mvd": "IBCS 规范标题与图表映射单、高信噪比数据卡片/看板原型、视觉去噪核查表"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "先写“一句话商业结论（Say）”，再挑最匹配视觉通道的图表",
          "points": [
            "遵循 IBCS 标题三段式：对象（Who/What）+ 指标与单位（Measure）+ 时间与场景（When/Scenario），上方直接放核心洞察结论。",
            "识别数据关系（比较/趋势/分布/构成/偏差），按 Munzner 视觉编码优先级选用位置与长度，克制使用面积与角度。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "IBCS v2.0 SUCCESS + Knaflic 去噪核查",
          "points": [
            "场景语义统一（Unify）：实际值（AC）深实色、预算/目标（PL）空心框、预测（FC）斜纹，全看板绝不前后矛盾。",
            "着墨克制（Condense）：背景与非焦点数据统一中性灰，仅用单一强调色或克制语义色突出核心变化，严禁彩虹撞色。",
            "数字与对齐：表格数字强制右对齐并开启 tabular-nums；柱状图必须从 0 基线开始，杜绝视觉夸大。",
            "双视口可读：390px 手机端卡片/表格零横向溢出，关键数字无需放大即可清晰扫读。"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "商业报告语义标准化（IBCS v2.0 / ISO 24896）、视觉编码理论（Munzner）、仪表盘布局（Few）与数据叙事（Knaflic）。",
          "blindspots": [
            "盲区 1：不替代上游数据清洗与统计严谨性（垃圾数据画得再精美仍是误导），也不替代前端交互性能与无障碍工程实现。",
            "本土红线：国内常见“炫酷大屏暗黑霓虹特效”严重降低真实商业决策效率；坚持冷调编辑风、高对比可读性与 0 装饰噪声。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《图表选型与语义规范表》：每个数据视图绑定决策问题、图表类型、基线规则与强调色定义。",
            "《390px + 1440px 可读性自检单》：确认零截断误导、零彩虹撞色、零横向溢出、所有指标带单位与来源。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考视觉表达与数据可视化（IBCS v2.0）。\n输入参考：经校验的结构化数据表、核心受众角色（高管/客户/一线执行）、要传达的 1–3 个核心决策结论。\n从以下交付物中选最相关的一项，直接给出可用草案：IBCS 规范标题与图表映射单、高信噪比数据卡片/看板原型、视觉去噪核查表。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘视觉表达与数据可视化：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "IBCS v2.0 商业看板语义与去噪核查规范",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 13,
      "tier": "C",
      "semantic": "amber",
      "shortCode": "D13",
      "coverTitle": "CMA + BOM",
      "coverSub": "IMA · STRATEGYZER · LTV",
      "coverBadge": "UNIT ECON",
      "motif": "finance",
      "name": "商业模式、定价与财务",
      "enName": "Business Models, Pricing & Unit Economics",
      "officialVersion": "IMA CMA 成本与决策分析大纲 + Strategyzer + 硬件 BOM / 模具摊销 / LTV 模型",
      "agencies": [
        "IMA",
        "Strategyzer"
      ],
      "urls": [
        {
          "label": "IMA CMA 认证与管理会计大纲",
          "url": "https://www.imanet.org/en/IMA-Certifications"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [],
      "boundProjects": [
        "产品系统设计",
        "供应链与贸易"
      ],
      "workflowMount": {
        "triggers": [
          "硬件产品定价反推（目标零售价 → 渠道扣点/物流/退货/广告 → 目标 Landed Cost & BOM 上限）",
          "一次性工程投入（NRE/开模费/认证费）的盈亏平衡销量（BEP）与回本周期测算",
          "外贸大单/硬件首单的营运资金缺口与 13 周滚动现金流压力测试"
        ],
        "upstream": "初步 BOM 与加工费、开模/认证报价、目标渠道佣金/FBA 物流费率、预估退货率与账期",
        "mvd": "硬件单位经济（Unit Economics）测算表、盈亏平衡与敏感性矩阵、首单现金流峰值表"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "先算“单台赚不赚钱、现金流断不断”，再决定投入研发或接单",
          "points": [
            "区分一次性沉没/固定成本（模具、认证、研发 NRE）与单台变动成本（BOM、组装、包材、头程、关税、平台佣金、尾程配送、不良/退货损耗）。",
            "区分“纯硬件一次性毛利”与“硬件+云端 AI 订阅 LTV”的现金回正节奏。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "CMA 成本决策 + 硬件/跨境单位经济 5 项硬核算",
          "points": [
            "倒推定价安全线：硬件 Landed Cost（含税到仓）占零售价比例是否控制在安全带（一般 DTC/亚马逊 <= 25%-30%，B2B 分销需留足渠道阶梯毛利）？",
            "隐性损耗全计入：是否计入了 3%-8% 退货率、15%-25% 广告 ACOS、平台佣金、汇率波动 2%-3% 与云端 AI Token 持续调用成本？",
            "盈亏平衡点（BEP）：固定投入（模具+认证+NRE）÷ 单台贡献毛利 = 保本销量，是否在首年现实销量之内？",
            "现金流压力测试：如果首单 MOQ 压货 90 天 + 账期延后 30 天，最大现金流负峰值是否超过可承受红线？"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "商业模式画布（Strategyzer）、变动/固定成本分析、本量利与资本预算（IMA CMA）及硬件单位经济模型。",
          "blindspots": [
            "盲区 1：商业画布极易沦为定性填空，不替代精确财务建模、跨境税务合规（VAT/关税/出口退税）与真实客户付费意愿验证。",
            "本土红线：切忌“只拿物料 BOM 乘 2 当成本”，忽略模具修模、认证重测、空运救火、亚马逊长期仓储费与 AI 硬件长期服务器/Token 负毛利陷阱！"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《单台单位经济与 BEP 敏感性表》：覆盖悲观 / 基准 / 乐观 3 档情景下的毛利率、保本销量与现金峰值。",
            "《定价与止损决策建议》：给出最低不可击穿底价与开模/接单 Go-NoGo 财务结论。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考商业模式、定价与财务（CMA + BOM）。\n输入参考：初步 BOM 与加工费、开模/认证报价、目标渠道佣金/FBA 物流费率、预估退货率与账期。\n从以下交付物中选最相关的一项，直接给出可用草案：硬件单位经济（Unit Economics）测算表、盈亏平衡与敏感性矩阵、首单现金流峰值表。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘商业模式、定价与财务：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "硬件 BOM / 模具摊销 / 跨境报价与现金流单位经济模板",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    },
    {
      "id": 14,
      "tier": "B",
      "semantic": "slate",
      "shortCode": "D14",
      "coverTitle": "EU CRA / RED",
      "coverSub": "FCC · IAPP AIGP · WIPO",
      "coverBadge": "2026.9 / 2027.12",
      "motif": "compliance",
      "name": "产品法规、隐私与 IP",
      "enName": "Product Compliance, Privacy & Intellectual Property",
      "officialVersion": "欧盟 RED / CRA（2026.9 上报生效、2027.12 全面强制）+ FCC Part 15 + IAPP AIGP/CIPP + WIPO 手册",
      "agencies": [
        "EU",
        "FCC",
        "IAPP",
        "WIPO"
      ],
      "urls": [
        {
          "label": "IAPP AIGP（AI 治理专家）官方页",
          "url": "https://iapp.org/certify/aigp"
        },
        {
          "label": "WIPO 知识产权信息与标准手册",
          "url": "https://www.wipo.int/en/web/standards/handbook"
        }
      ],
      "status": "已建模板",
      "statusDetail": "可复制任务和复盘提示词，未核验项目交付记录。",
      "keyDates": [
        {
          "date": "2026.9",
          "label": "欧盟 CRA（网络弹性法案）漏洞与严重事件强制上报义务生效"
        },
        {
          "date": "2027.12",
          "label": "欧盟 CRA 全面强制合规生效（联网硬件出口欧盟核心门槛）"
        }
      ],
      "boundProjects": [
        "智能硬件开发",
        "海外市场调研"
      ],
      "workflowMount": {
        "triggers": [
          "联网硬件/带电池产品出口欧美前的准入认证规划（EU CE-RED / CRA / RoHS / FCC Part 15 / UN38.3）",
          "AI 产品、用户数据采集与跨境情报系统的隐私合规评估（GDPR / CCPA / AI 治理）",
          "产品开模/上架前的专利侵权自由实施排查（FTO）与海外商标/外观抢注防呆"
        ],
        "upstream": "产品功能清单（是否含 Wi-Fi/BLE/雷达、锂电池、AI 数据上传）、目标销售国家清单、外观与核心技术点",
        "mvd": "产品 × 市场动态法规适用矩阵、认证周期与费用预算单、FTO 与隐私红线预查清单"
      },
      "steps": [
        {
          "step": "Step 1 边界与触发识别",
          "title": "按“物理特性 + 联网/AI 能力 + 销售国别”精准勾选适用法规",
          "points": [
            "硬件准入触发器：含无线射频 → EU RED + FCC Part 15；含锂电池 → UN38.3 + MSDS + IEC 62133；带网络接口/OTA → EU CRA 网络弹性要求。",
            "数据与 IP 触发器：采集个人/环境位置数据或调用大模型 → GDPR/隐私声明与 IAPP AIGP 治理；出海新品开模前 → 目标国外观专利与商标初筛。"
          ]
        },
        {
          "step": "Step 2 轻量化裁剪与核心检查清单",
          "title": "出海准入、EU CRA 与 FTO 前置核查",
          "points": [
            "射频模组捷径（降本 50%+）：优先选用已获 FCC ID / CE-RED 模块认证的无线模组，但必须核实天线增益未超标且整机仍需做 EMC 辐射测试。",
            "EU CRA 前置准备（2026.9 上报 / 2027.12 强制）：是否具备 SBOM（软件物料清单）、安全 OTA 更新能力、默认禁用弱口令与漏洞响应通道？",
            "隐私与数据最小化：数据收集是否遵循最小必要原则？是否提供用户删除/导出路径与清晰跨境传输声明？",
            "知识产权 FTO：上架欧美前是否在 USPTO / EUIPO / WIPO 检索过核心外观与商标冲突？"
          ]
        },
        {
          "step": "Step 3 官方盲区与本土红线防呆",
          "title": "覆盖骨架 vs 官方盲区与本土红线",
          "coverage": "欧盟无线与网络弹性法规（RED/CRA）、北美射频准入（FCC Part 15）、AI/隐私治理框架（IAPP AIGP/CIPP）与国际 IP 标准（WIPO）。",
          "blindspots": [
            "盲区 1：AI 生成的法规梳理绝不能替代持牌认证实验室（如 SGS/TÜV/Intertek）预检与专业专利律师正式 FTO 意见书。",
            "本土红线：切忌“货发到亚马逊/欧洲清关口才补做认证或查商标”，以及“忽略 EU CRA 2026.9 漏洞上报门槛导致老硬件固件无法 OTA 升级被迫下架”。认证周期至少前置 8–12 周纳入项目关键路径。"
          ]
        },
        {
          "step": "Step 4 最小可执行交付物标准",
          "title": "MVD 验收门禁",
          "points": [
            "《动态法规适用矩阵》：逐条列出法规名称、强制日期、预计测试费与周期、模组复用策略及责任实验室。",
            "《CRA 安全设计 + 隐私/FTO 前置核查单》：在 ID 冻结和开模前完成一轮红线签字，避免昂贵返工。"
          ]
        }
      ],
      "prompts": {
        "generate": "任务：[填写目标、约束和现有资料]。参考产品法规、隐私与 IP（EU CRA / RED）。\n输入参考：产品功能清单（是否含 Wi-Fi/BLE/雷达、锂电池、AI 数据上传）、目标销售国家清单、外观与核心技术点。\n从以下交付物中选最相关的一项，直接给出可用草案：产品 × 市场动态法规适用矩阵、认证周期与费用预算单、FTO 与隐私红线预查清单。\n列明依据、假设和待确认项。没有原文不要编造条款，不替我审批。",
        "feedback": "复盘产品法规、隐私与 IP：[附交付物版本、原始证据和实际结果]。\n对照预期，列出偏差、原因、适用边界和建议修改。区分事实与推测，证据不足标待复核。只生成复盘草稿，不自动写库。"
      },
      "assets": [
        {
          "code": "示例",
          "name": "出海硬件动态法规矩阵与 EU CRA 安全核查单",
          "status": "仅供参考"
        }
      ],
      "changelog": [
        {
          "date": "2026-12-27",
          "note": "资料基准。用于决策前请核对原文版本、适用范围和生效日期。",
          "tag": "待复核"
        }
      ]
    }
  ],
  "TIMELINE": [
    {
      "date": "2024.3",
      "domainId": 7,
      "tag": "已生效",
      "title": "AIAG APQP 第 3 版 & Control Plan 第 1 版发布",
      "detail": "控制计划首次独立成册，强化采购风险、变更管理与量产爬坡门控。"
    },
    {
      "date": "2025 修订",
      "domainId": 11,
      "tag": "已生效",
      "title": "ICC/ESOMAR 国际研究准则第 5 版修订",
      "detail": "明确 AI 辅助调研、合成数据透明度、受访者保护与证据可追溯红线。"
    },
    {
      "date": "2026.6.1",
      "domainId": 8,
      "tag": "已启用",
      "title": "ASCM CPIM 9.0 新版考纲正式启用",
      "detail": "更新生产计划、库存控制与数字化供应链运营知识结构。"
    },
    {
      "date": "2026.7.9",
      "domainId": 2,
      "tag": "已上线",
      "title": "PMI 2026 新版 PMP ECO 正式上线",
      "detail": "权重调整为人员 33% / 过程 41% / 商业环境 26%，强化价值交付与混合型实践。"
    },
    {
      "date": "2026.9",
      "domainId": 14,
      "tag": "已生效",
      "title": "欧盟 CRA 强制漏洞与严重事件上报生效",
      "detail": "联网硬件制造商进入 24h 早期预警与漏洞处置合规窗口。"
    },
    {
      "date": "2026.11.17",
      "domainId": 4,
      "tag": "已上线",
      "title": "AWS SAP-C03 新版考纲上线（含 GenAI / Agentic AI）",
      "detail": "云端架构师认证正式纳入生成式 AI 与多智能体生产架构评估。"
    },
    {
      "date": "2026.12.1",
      "domainId": 2,
      "tag": "已生效",
      "title": "PMI PMP 35h 培训与资格新规生效",
      "detail": "配合 2026 新版考试要求执行最新 35 小时官方培训认定规范。"
    },
    {
      "date": "2027.12",
      "domainId": 14,
      "tag": "即将强制",
      "title": "欧盟 CRA（网络弹性法案）全面强制合规",
      "detail": "所有进入欧盟市场的联网硬件必须全面满足 SBOM、安全默认配置与全周期 OTA 合规。"
    }
  ],
  "LEDGER": {
    "settledAssets": [
      {
        "code": "智能硬件开发",
        "scope": "示例",
        "status": "仅供参考",
        "desc": "立项前，用机会评分表筛选产品，再列阶段评审条件。",
        "domainIds": [
          1,
          2
        ]
      },
      {
        "code": "产品系统设计",
        "scope": "示例",
        "status": "仅供参考",
        "desc": "把水墨屏功耗要求映射到端云接口和验收用例。",
        "domainIds": [
          3,
          4
        ]
      },
      {
        "code": "供应链与贸易",
        "scope": "示例",
        "status": "仅供参考",
        "desc": "将不同贸易条款下的报价换算到相同的到岸成本口径。",
        "domainIds": [
          8,
          9
        ]
      },
      {
        "code": "海外市场调研",
        "scope": "示例",
        "status": "仅供参考",
        "desc": "把展会照片与供应商资料逐项对应，标出未确认的参数。",
        "domainIds": [
          11,
          12
        ]
      },
      {
        "code": "AI 自动化与内容",
        "scope": "示例",
        "status": "仅供参考",
        "desc": "由 AI 起草内容，人工核对来源并决定是否发布。",
        "domainIds": [
          5,
          4
        ]
      }
    ],
    "feedbackLoop": [
      {
        "step": "01",
        "title": "选方法",
        "desc": "按任务选择领域，记下参考版本。"
      },
      {
        "step": "02",
        "title": "留证据",
        "desc": "保存交付物，记录结果与预期的差异。"
      },
      {
        "step": "03",
        "title": "写复盘",
        "desc": "说明哪里需要调整，经确认后存入收件箱。"
      },
      {
        "step": "04",
        "title": "核对版本",
        "desc": "复用前查看标准原文和生效日期。"
      }
    ]
  }
};
