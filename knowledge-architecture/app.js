/* ==========================================================================
   14 域权威知识体系总看板 · 交互逻辑与 6 段下钻渲染引擎
   零内联 on* 事件、零内联 style=、支持 ?domain=N 深链接与原生 dialog 降级
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.KA_DATA;
  const COVERS = window.KA_COVERS;

  const domainMap = new Map();
  DATA.DOMAINS.forEach(function (d) {
    domainMap.set(d.id, d);
  });

  const orderedIds = [];
  DATA.TIER_META.forEach(function (tier) {
    tier.order.forEach(function (id) {
      orderedIds.push(id);
    });
  });

  const state = {
    activeWorkflowId: null,
    tierFilter: "all",
    statusFilter: "all",
    searchQuery: "",
    activeDomainId: null
  };

  /* DOM 引用 */
  const workflowGrid = document.getElementById("workflowGrid");
  const routerBanner = document.getElementById("routerBanner");
  const routerActiveCode = document.getElementById("routerActiveCode");
  const routerActiveName = document.getElementById("routerActiveName");
  const routerActivePriority = document.getElementById("routerActivePriority");
  const routerActiveRule = document.getElementById("routerActiveRule");
  const routerMatchTags = document.getElementById("routerMatchTags");
  const routerCompositePrompt = document.getElementById("routerCompositePrompt");
  const copyCompositeBtn = document.getElementById("copyCompositeBtn");
  const clearRouterBtn = document.getElementById("clearRouterBtn");

  const tierFilterGroup = document.getElementById("tierFilterGroup");
  const statusFilter = document.getElementById("statusFilter");
  const searchInput = document.getElementById("searchInput");
  const resultCounter = document.getElementById("resultCounter");
  const bookshelfRoot = document.getElementById("bookshelfRoot");
  const emptyState = document.getElementById("emptyState");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  const timelineGrid = document.getElementById("timelineGrid");
  const settledAssetList = document.getElementById("settledAssetList");
  const notebookBatchList = document.getElementById("notebookBatchList");
  const feedbackLoopList = document.getElementById("feedbackLoopList");

  const domainDialog = document.getElementById("domainDialog");
  const dialogShell = document.getElementById("dialogShell");
  const dialogCodeBadge = document.getElementById("dialogCodeBadge");
  const dialogTierBadge = document.getElementById("dialogTierBadge");
  const dialogStatusBadge = document.getElementById("dialogStatusBadge");
  const dialogPrevBtn = document.getElementById("dialogPrevBtn");
  const dialogNextBtn = document.getElementById("dialogNextBtn");
  const dialogCloseBtn = document.getElementById("dialogCloseBtn");
  const dialogBody = document.getElementById("dialogBody");
  const copyToast = document.getElementById("copyToast");

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    copyToast.textContent = message;
    copyToast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      copyToast.hidden = true;
    }, 2400);
  }

  function copyText(text, triggerBtn, successLabel) {
    const fallbackCopy = function () {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.className = "sr-only";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(ta);
      return ok;
    };

    const done = function () {
      showToast(successLabel || "Prompt 已复制到剪贴板");
      if (triggerBtn) {
        const prevText = triggerBtn.dataset.origLabel || triggerBtn.textContent;
        triggerBtn.dataset.origLabel = prevText;
        triggerBtn.textContent = "已复制 ✓";
        triggerBtn.classList.add("btn-copied");
        window.setTimeout(function () {
          triggerBtn.textContent = prevText;
          triggerBtn.classList.remove("btn-copied");
        }, 1800);
      }
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy();
        done();
      });
    } else {
      fallbackCopy();
      done();
    }
  }

  function getActiveWorkflow() {
    if (!state.activeWorkflowId) return null;
    return DATA.WORKFLOWS.find(function (w) {
      return w.id === state.activeWorkflowId;
    }) || null;
  }

  function getWorkflowMatchRole(domainId) {
    const wf = getActiveWorkflow();
    if (!wf) return null;
    const pIdx = wf.primaryIds.indexOf(domainId);
    if (pIdx !== -1) {
      return { kind: "primary", label: "主干 #" + (pIdx + 1) };
    }
    if (wf.pluginIds.indexOf(domainId) !== -1) {
      return { kind: "plugin", label: "外挂 · 二选一" };
    }
    return null;
  }

  function domainMatchesFilters(domain) {
    if (state.tierFilter === "priority") {
      if (!domain.priorityQueue) return false;
    } else if (state.tierFilter !== "all" && domain.tier !== state.tierFilter) {
      return false;
    }

    if (state.statusFilter !== "all" && domain.status !== state.statusFilter) {
      return false;
    }

    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;

    const haystack = [
      "方向 " + domain.id,
      "方向" + domain.id,
      domain.shortCode,
      domain.name,
      domain.enName,
      domain.coverTitle,
      domain.officialVersion,
      domain.agencies.join(" "),
      domain.status,
      domain.statusDetail,
      domain.boundProjects.join(" "),
      domain.assets.map(function (a) { return a.code + " " + a.name; }).join(" "),
      domain.keyDates.map(function (k) { return k.date + " " + k.label; }).join(" ")
    ].join(" ").toLowerCase();

    return haystack.indexOf(q) !== -1;
  }

  /* 1. 渲染五大绑定业务工作流路由器 */
  function renderWorkflowRouter() {
    const html = DATA.WORKFLOWS.map(function (wf) {
      const isActive = wf.id === state.activeWorkflowId;
      const primaryText = wf.primaryIds.map(function (id) {
        const d = domainMap.get(id);
        return "方向 " + id + " " + d.coverTitle;
      }).join(" + ");
      const pluginText = wf.pluginIds.map(function (id) {
        const d = domainMap.get(id);
        return "方向 " + id + " " + d.coverTitle;
      }).join(" / ");

      return (
        '<button type="button" class="workflow-card' + (isActive ? " is-active" : "") + '" ' +
        'data-sem="' + wf.semantic + '" data-wf-id="' + wf.id + '" aria-pressed="' + (isActive ? "true" : "false") + '">' +
        '<div class="wf-top">' +
        '<span class="wf-code num-tabular">' + escapeHtml(wf.code) + "</span>" +
        '<span class="neutral-pill">' + escapeHtml(wf.priority) + "</span>" +
        "</div>" +
        '<h3 class="wf-name">' + escapeHtml(wf.name) + "</h3>" +
        '<p class="wf-tagline">' + escapeHtml(wf.tagline) + "</p>" +
        '<div class="wf-mapping">' +
        '<div class="wf-map-line"><strong>主干：</strong>' + escapeHtml(primaryText) + "</div>" +
        '<div class="wf-map-line"><strong>外挂：</strong>' + escapeHtml(pluginText) + "</div>" +
        "</div>" +
        "</button>"
      );
    }).join("");

    workflowGrid.innerHTML = html;

    const active = getActiveWorkflow();
    if (!active) {
      routerBanner.hidden = true;
      return;
    }

    routerBanner.hidden = false;
    routerBanner.setAttribute("data-sem", active.semantic);
    routerActiveCode.textContent = active.code;
    routerActiveName.textContent = active.name;
    routerActivePriority.textContent = active.priority;
    routerActiveRule.textContent = active.ruleNote;
    routerCompositePrompt.textContent = active.compositePrompt;

    const tags = [];
    active.primaryIds.forEach(function (id, idx) {
      const d = domainMap.get(id);
      tags.push(
        '<button type="button" class="neutral-pill" data-open-domain="' + id + '">' +
        "主干 #" + (idx + 1) + " · 方向 " + id + "：" + escapeHtml(d.name) +
        "</button>"
      );
    });
    active.pluginIds.forEach(function (id) {
      const d = domainMap.get(id);
      tags.push(
        '<button type="button" class="neutral-pill" data-open-domain="' + id + '">' +
        "外挂候选 · 方向 " + id + "：" + escapeHtml(d.name) +
        "</button>"
      );
    });
    routerMatchTags.innerHTML = tags.join("");
  }

  /* 2. 渲染 14 域书架图鉴 */
  function renderBookshelf() {
    const activeWf = getActiveWorkflow();
    let totalVisible = 0;

    const sectionsHtml = DATA.TIER_META.map(function (tier) {
      const visibleDomains = tier.order
        .map(function (id) { return domainMap.get(id); })
        .filter(domainMatchesFilters);

      if (visibleDomains.length === 0) return "";
      totalVisible += visibleDomains.length;

      const cardsHtml = visibleDomains.map(function (d) {
        const match = getWorkflowMatchRole(d.id);
        let cardStateCls = "";
        if (activeWf) {
          if (match && match.kind === "primary") {
            cardStateCls = " is-match-primary";
          } else if (match && match.kind === "plugin") {
            cardStateCls = " is-match-plugin";
          } else {
            cardStateCls = " is-dimmed";
          }
        }

        const matchBadgeHtml = match
          ? '<span class="match-badge' + (match.kind === "plugin" ? " match-badge-plugin" : "") + '">' +
            escapeHtml(match.label) + "</span>"
          : "";

        const projectPills = d.boundProjects.map(function (p) {
          return '<span class="neutral-pill">' + escapeHtml(p) + "</span>";
        }).join("");

        const datePills = d.keyDates.map(function (k) {
          return '<span class="neutral-pill num-tabular">节点 ' + escapeHtml(k.date) + "</span>";
        }).join("");

        const p1Pill = d.id === 4
          ? '<span class="neutral-pill">P1 升级核心主干</span>'
          : "";

        return (
          '<article class="book-card' + cardStateCls + '" data-sem="' + d.semantic + '" data-domain-id="' + d.id + '">' +
          '<button type="button" class="book-cover-btn" data-open-domain="' + d.id + '" aria-label="展开方向 ' + d.id + " " + escapeHtml(d.name) + ' 工作流框架">' +
          COVERS.renderBookSvg(d, "card") +
          "</button>" +
          '<div class="book-content">' +
          '<div class="book-meta-row">' +
          '<span class="domain-index num-tabular">方向 ' + (d.id < 10 ? "0" + d.id : d.id) + "</span>" +
          '<span class="neutral-pill">' + escapeHtml(d.tier + " 层") + "</span>" +
          '<span class="neutral-pill">' + escapeHtml(d.status) + "</span>" +
          p1Pill +
          matchBadgeHtml +
          "</div>" +
          '<button type="button" class="book-title-btn" data-open-domain="' + d.id + '">' +
          '<h4 class="book-title">' + escapeHtml(d.name) + "</h4>" +
          "</button>" +
          '<p class="book-version">' + escapeHtml(d.officialVersion) + "</p>" +
          '<p class="book-status-detail">' + escapeHtml(d.agencies.join(" / ")) + " · " + escapeHtml(d.statusDetail) + "</p>" +
          '<div class="book-tags">' + projectPills + datePills + "</div>" +
          '<div class="book-actions">' +
          '<button type="button" class="btn-ghost" data-copy-domain-prompt="' + d.id + '">复制 AI Prompt</button>' +
          '<button type="button" class="btn-secondary" data-open-domain="' + d.id + '">展开工作流框架 →</button>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      }).join("");

      return (
        '<div class="tier-group" data-tier-group="' + tier.id + '">' +
        '<div class="tier-header">' +
        '<div class="tier-title-wrap">' +
        "<h3>" + escapeHtml(tier.name) + "</h3>" +
        '<span class="neutral-pill num-tabular">当前显示 ' + visibleDomains.length + " / " + tier.order.length + " 域</span>" +
        "</div>" +
        '<p class="tier-summary">' + escapeHtml(tier.summary) + "</p>" +
        "</div>" +
        '<div class="book-grid">' + cardsHtml + "</div>" +
        "</div>"
      );
    }).join("");

    bookshelfRoot.innerHTML = sectionsHtml;
    resultCounter.textContent = "显示 " + totalVisible + " / " + DATA.DOMAINS.length + " 域";
    emptyState.hidden = totalVisible !== 0;
  }

  /* 3. 渲染法规时间轴与 Notebook / 反哺台账 */
  function renderTimelineAndLedger() {
    timelineGrid.innerHTML = DATA.TIMELINE.map(function (item) {
      const d = domainMap.get(item.domainId);
      return (
        '<button type="button" class="timeline-item" data-sem="' + d.semantic + '" data-open-domain="' + d.id + '">' +
        '<div class="tl-top">' +
        '<span class="tl-date num-tabular">' + escapeHtml(item.date) + "</span>" +
        '<span class="neutral-pill">' + escapeHtml(item.tag) + "</span>" +
        "</div>" +
        '<h4 class="tl-title">' + escapeHtml(item.title) + "</h4>" +
        '<p class="tl-detail">' + escapeHtml(item.detail) + "</p>" +
        '<span class="tl-jump">直达 方向 ' + d.id + " · " + escapeHtml(d.coverTitle) + " →</span>" +
        "</button>"
      );
    }).join("");

    settledAssetList.innerHTML = DATA.LEDGER.settledAssets.map(function (a) {
      const links = a.domainIds.map(function (id) {
        return '<button type="button" class="neutral-pill" data-open-domain="' + id + '">方向 ' + id + "</button>";
      }).join(" ");
      return (
        '<div class="asset-row">' +
        '<div class="asset-row-top">' +
        '<div><span class="asset-code">' + escapeHtml(a.code) + '</span> <span class="asset-scope">· ' + escapeHtml(a.scope) + "</span></div>" +
        '<span class="neutral-pill">' + escapeHtml(a.status) + "</span>" +
        "</div>" +
        '<p class="asset-desc">' + escapeHtml(a.desc) + "</p>" +
        '<div class="book-tags">' + links + "</div>" +
        "</div>"
      );
    }).join("");

    notebookBatchList.innerHTML = DATA.LEDGER.notebookBatches.map(function (b) {
      return (
        '<div class="batch-row">' +
        '<div class="batch-row-top">' +
        "<strong>" + escapeHtml(b.batch) + "</strong>" +
        '<span class="neutral-pill">' + escapeHtml(b.status) + "</span>" +
        "</div>" +
        '<p class="batch-domains">' + escapeHtml(b.domains) + "</p>" +
        '<p class="batch-note">' + escapeHtml(b.note) + "</p>" +
        "</div>"
      );
    }).join("");

    feedbackLoopList.innerHTML = DATA.LEDGER.feedbackLoop.map(function (l) {
      return (
        '<li class="loop-item">' +
        '<span class="loop-num num-tabular">' + escapeHtml(l.step) + "</span>" +
        "<div>" +
        '<h4 class="loop-title">' + escapeHtml(l.title) + "</h4>" +
        '<p class="loop-desc">' + escapeHtml(l.desc) + "</p>" +
        "</div>" +
        "</li>"
      );
    }).join("");
  }

  /* 4. 渲染 6 段 AI 工作流下钻视图 */
  function renderDomainModal(domain) {
    dialogShell.setAttribute("data-sem", domain.semantic);
    dialogCodeBadge.textContent = "方向 " + (domain.id < 10 ? "0" + domain.id : domain.id) + " · " + domain.shortCode;
    dialogTierBadge.textContent = domain.tier + " 层体系";
    dialogStatusBadge.textContent = domain.status;

    const officialLinksHtml = domain.urls.map(function (u) {
      return (
        '<a class="official-link-btn" href="' + escapeHtml(u.url) + '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(u.label) + " ↗</a>"
      );
    }).join("");

    const keyDatesHtml = domain.keyDates.length > 0
      ? '<div class="deadline-box"><strong>关键生效时间提醒：</strong><ul>' +
        domain.keyDates.map(function (k) {
          return '<li><strong class="num-tabular">' + escapeHtml(k.date) + "</strong>：" + escapeHtml(k.label) + "</li>";
        }).join("") +
        "</ul></div>"
      : "";

    const stepsHtml = domain.steps.map(function (s) {
      if (s.coverage) {
        return (
          '<div class="step-card">' +
          '<span class="step-label">' + escapeHtml(s.step) + "</span>" +
          "<h3>" + escapeHtml(s.title) + "</h3>" +
          '<div class="compare-grid">' +
          '<div class="compare-col"><strong>权威覆盖骨架</strong>' + escapeHtml(s.coverage) + "</div>" +
          '<div class="compare-col"><strong>官方盲区与本土红线防呆</strong><ul>' +
          s.blindspots.map(function (b) { return "<li>" + escapeHtml(b) + "</li>"; }).join("") +
          "</ul></div>" +
          "</div>" +
          "</div>"
        );
      }
      return (
        '<div class="step-card">' +
        '<span class="step-label">' + escapeHtml(s.step) + "</span>" +
        "<h3>" + escapeHtml(s.title) + "</h3>" +
        "<ul>" +
        s.points.map(function (pt) { return "<li>" + escapeHtml(pt) + "</li>"; }).join("") +
        "</ul>" +
        "</div>"
      );
    }).join("");

    const assetsHtml = domain.assets.map(function (a) {
      return (
        '<div class="drill-asset-row">' +
        "<div><strong>" + escapeHtml(a.code) + "</strong> · " + escapeHtml(a.name) + "</div>" +
        '<span class="neutral-pill">' + escapeHtml(a.status) + "</span>" +
        "</div>"
      );
    }).join("");

    const changelogHtml = domain.changelog.map(function (c) {
      return (
        '<div class="changelog-row">' +
        '<div><strong class="num-tabular">' + escapeHtml(c.date) + "</strong> · " + escapeHtml(c.note) + "</div>" +
        '<span class="neutral-pill">' + escapeHtml(c.tag) + "</span>" +
        "</div>"
      );
    }).join("");

    dialogBody.innerHTML =
      /* ① 权威书目与标准锚点 */
      '<section class="drill-section">' +
      '<div class="drill-head"><span class="drill-num num-tabular">1</span><h2>权威书目与标准锚点</h2></div>' +
      '<div class="anchor-grid">' +
      COVERS.renderBookSvg(domain, "modal") +
      '<div class="anchor-meta">' +
      '<h1 id="dialogTitle" class="dialog-main-title">' + escapeHtml(domain.name) + "</h1>" +
      '<p class="dialog-en-title">' + escapeHtml(domain.enName) + "</p>" +
      '<dl class="meta-kv-list">' +
      '<div class="meta-kv-row"><dt>官方版本</dt><dd>' + escapeHtml(domain.officialVersion) + "</dd></div>" +
      '<div class="meta-kv-row"><dt>维护机构</dt><dd>' + escapeHtml(domain.agencies.join(" / ")) + "</dd></div>" +
      '<div class="meta-kv-row"><dt>演进状态</dt><dd>' + escapeHtml(domain.status + "（" + domain.statusDetail + "）") + "</dd></div>" +
      '<div class="meta-kv-row"><dt>学习与考证</dt><dd>' + escapeHtml(domain.certAdvice) + "</dd></div>" +
      "</dl>" +
      '<div class="official-links">' + officialLinksHtml + "</div>" +
      keyDatesHtml +
      "</div>" +
      "</div>" +
      "</section>" +

      /* ② AI 工作流挂载位 */
      '<section class="drill-section">' +
      '<div class="drill-head"><span class="drill-num num-tabular">2</span><h2>AI 工作流挂载位（何时调用）</h2></div>' +
      '<div class="mount-grid">' +
      '<div class="mount-box"><h3>核心触发场景</h3><ul>' +
      domain.workflowMount.triggers.map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; }).join("") +
      "</ul></div>" +
      '<div class="mount-box"><h3>绑定项目与并发限制</h3>' +
      "<p><strong>绑定业务：</strong>" + escapeHtml(domain.boundProjects.join("；")) + "</p>" +
      "<p><strong>并发规则：</strong>" + escapeHtml(domain.workflowMount.concurrency) + "</p>" +
      "</div>" +
      '<div class="mount-box"><h3>上游输入（Upstream Inputs）</h3><p>' + escapeHtml(domain.workflowMount.upstream) + "</p></div>" +
      '<div class="mount-box"><h3>最小可执行输出物（MVD）</h3><p>' + escapeHtml(domain.workflowMount.mvd) + "</p></div>" +
      "</div>" +
      "</section>" +

      /* ③ 按工作流步骤编排的知识点 */
      '<section class="drill-section">' +
      '<div class="drill-head"><span class="drill-num num-tabular">3</span><h2>按工作流步骤编排的知识点（Workflow Steps）</h2></div>' +
      '<div class="steps-grid">' + stepsHtml + "</div>" +
      "</section>" +

      /* ④ 面向 AI 的双提示词模板 */
      '<section class="drill-section">' +
      '<div class="drill-head"><span class="drill-num num-tabular">4</span><h2>面向 AI 的双提示词模板（一键复制）</h2></div>' +
      '<div class="prompt-pair">' +
      '<div class="prompt-card">' +
      '<div class="prompt-card-head">' +
      "<h3>【工作流生成 Prompt】启动任务与产出一手交付件</h3>" +
      '<button type="button" class="btn-primary" data-copy-modal-prompt="generate">复制工作流生成 Prompt</button>' +
      "</div>" +
      '<pre class="prompt-code">' + escapeHtml(domain.prompts.generate) + "</pre>" +
      "</div>" +
      '<div class="prompt-card">' +
      '<div class="prompt-card-head">' +
      "<h3>【实战反哺 Prompt】沉淀偏差至 00_inbox 与 02 反哺台账</h3>" +
      '<button type="button" class="btn-secondary" data-copy-modal-prompt="feedback">复制实战反哺 Prompt</button>' +
      "</div>" +
      '<pre class="prompt-code">' + escapeHtml(domain.prompts.feedback) + "</pre>" +
      "</div>" +
      "</div>" +
      "</section>" +

      /* ⑤ 关联实战模板与待导入正文清单 */
      '<section class="drill-section">' +
      '<div class="drill-head"><span class="drill-num num-tabular">5</span><h2>关联实战模板与待导入正文清单</h2></div>' +
      '<div class="drill-asset-list">' + assetsHtml + "</div>" +
      '<p class="notebook-note"><strong>「超级学神」Notebook 迁移批次：</strong>' + escapeHtml(domain.notebookBatch) + "</p>" +
      "</section>" +

      /* ⑥ 版本演进与运行反哺记录 */
      '<section class="drill-section">' +
      '<div class="drill-head"><span class="drill-num num-tabular">6</span><h2>版本演进与运行反哺记录</h2></div>' +
      '<div class="changelog-list">' + changelogHtml + "</div>" +
      "</section>";

    dialogBody.scrollTop = 0;
  }

  function updateDomainUrlParam(domainId) {
    try {
      const url = new URL(window.location.href);
      if (domainId) {
        url.searchParams.set("domain", String(domainId));
      } else {
        url.searchParams.delete("domain");
      }
      window.history.replaceState(null, "", url.toString());
    } catch (err) {
      /* 忽略 file:// 等特殊协议下的 history 限制 */
    }
  }

  function openDomainModal(domainId, skipUrlSync) {
    const id = Number(domainId);
    const domain = domainMap.get(id);
    if (!domain) return;

    state.activeDomainId = id;
    renderDomainModal(domain);
    if (!skipUrlSync) {
      updateDomainUrlParam(id);
    }

    if (!domainDialog.open) {
      domainDialog.showModal();
    }
  }

  function stepDomain(delta) {
    if (!state.activeDomainId) return;
    const idx = orderedIds.indexOf(state.activeDomainId);
    if (idx === -1) return;
    const nextIdx = (idx + delta + orderedIds.length) % orderedIds.length;
    openDomainModal(orderedIds[nextIdx]);
  }

  /* 事件绑定 */
  workflowGrid.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-wf-id]");
    if (!btn) return;
    const wfId = btn.getAttribute("data-wf-id");
    state.activeWorkflowId = state.activeWorkflowId === wfId ? null : wfId;
    renderWorkflowRouter();
    renderBookshelf();
  });

  clearRouterBtn.addEventListener("click", function () {
    state.activeWorkflowId = null;
    renderWorkflowRouter();
    renderBookshelf();
  });

  copyCompositeBtn.addEventListener("click", function () {
    const wf = getActiveWorkflow();
    if (!wf) return;
    copyText(wf.compositePrompt, copyCompositeBtn, "已复制「" + wf.name + "」组合工作流 Prompt");
  });

  tierFilterGroup.addEventListener("click", function (e) {
    const pill = e.target.closest("[data-tier]");
    if (!pill) return;
    state.tierFilter = pill.getAttribute("data-tier");
    Array.prototype.forEach.call(tierFilterGroup.querySelectorAll(".filter-pill"), function (el) {
      el.classList.toggle("is-active", el === pill);
    });
    renderBookshelf();
  });

  statusFilter.addEventListener("change", function () {
    state.statusFilter = statusFilter.value;
    renderBookshelf();
  });

  searchInput.addEventListener("input", function () {
    state.searchQuery = searchInput.value;
    renderBookshelf();
  });

  resetFiltersBtn.addEventListener("click", function () {
    state.tierFilter = "all";
    state.statusFilter = "all";
    state.searchQuery = "";
    statusFilter.value = "all";
    searchInput.value = "";
    Array.prototype.forEach.call(tierFilterGroup.querySelectorAll(".filter-pill"), function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-tier") === "all");
    });
    renderBookshelf();
  });

  /* 全局事件委托：打开详情 / 复制单域 Prompt */
  document.addEventListener("click", function (e) {
    const copyCardBtn = e.target.closest("[data-copy-domain-prompt]");
    if (copyCardBtn) {
      const id = Number(copyCardBtn.getAttribute("data-copy-domain-prompt"));
      const d = domainMap.get(id);
      if (d) {
        copyText(d.prompts.generate, copyCardBtn, "已复制方向 " + d.id + "「工作流生成 Prompt」");
      }
      return;
    }

    const copyModalBtn = e.target.closest("[data-copy-modal-prompt]");
    if (copyModalBtn && state.activeDomainId) {
      const kind = copyModalBtn.getAttribute("data-copy-modal-prompt");
      const d = domainMap.get(state.activeDomainId);
      if (d && d.prompts[kind]) {
        const label = kind === "generate" ? "工作流生成 Prompt" : "实战反哺 Prompt";
        copyText(d.prompts[kind], copyModalBtn, "已复制方向 " + d.id + "「" + label + "」");
      }
      return;
    }

    const openTrigger = e.target.closest("[data-open-domain]");
    if (openTrigger) {
      const id = Number(openTrigger.getAttribute("data-open-domain"));
      openDomainModal(id);
    }
  });

  dialogCloseBtn.addEventListener("click", function () {
    domainDialog.close("close-button");
  });

  dialogPrevBtn.addEventListener("click", function () {
    stepDomain(-1);
  });

  dialogNextBtn.addEventListener("click", function () {
    stepDomain(1);
  });

  domainDialog.addEventListener("close", function () {
    domainDialog.returnValue = "";
    state.activeDomainId = null;
    updateDomainUrlParam(null);
  });

  /* Modern Web Guidance 降级：为不支持 dialog closedby="any" 的浏览器（如 Safari）提供点击遮罩关闭 */
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = function (ev, dialog) {
      const r = dialog.getBoundingClientRect();
      return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
    };
    let pressedOutside = false;
    domainDialog.addEventListener("pointerdown", function (ev) {
      pressedOutside = isOutside(ev, domainDialog);
    });
    domainDialog.addEventListener("pointerup", function (ev) {
      if (pressedOutside && isOutside(ev, domainDialog)) {
        domainDialog.close("backdrop");
      }
    });
  }

  /* 初始渲染与深链接直达 (?domain=4) */
  renderWorkflowRouter();
  renderBookshelf();
  renderTimelineAndLedger();

  try {
    const params = new URLSearchParams(window.location.search);
    const initialDomain = Number(params.get("domain"));
    if (initialDomain && domainMap.has(initialDomain)) {
      openDomainModal(initialDomain, true);
    }
  } catch (err) {
    /* 忽略异常查询参数 */
  }
})();
