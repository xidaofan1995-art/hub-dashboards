(function () {
  "use strict";

  var configEl = document.getElementById("hub-config");
  var rootEl = document.getElementById("hub-root");
  if (!configEl || !rootEl) return;

  var config;
  try {
    config = JSON.parse(configEl.textContent || "{}");
  } catch (err) {
    console.error("Hub config parse error:", err);
    return;
  }

  var tabs = Array.isArray(config.tabs) ? config.tabs : [];
  if (tabs.length === 0) return;

  var baseTitle = config.title || document.title || "聚合工作台";
  var badgeText = config.badge || (tabs.length + " 合 1");
  var homeHref = config.homeHref || "../index.html";
  var prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resolveUrl(rawUrl) {
    try {
      return new URL(rawUrl, window.location.href);
    } catch (err) {
      return null;
    }
  }

  function isSamePageOrRootIndex(resolved) {
    if (!resolved) return false;
    var cur = window.location;
    if (resolved.origin !== cur.origin) return false;
    var p = resolved.pathname.replace(/\/+$/, "");
    var curP = cur.pathname.replace(/\/+$/, "");
    if (p === curP) return true;
    // Detect root index.html (e.g. /index.html or / when inside /<hub>/)
    if (p === "" || p === "/index.html") return true;
    return false;
  }

  function shouldRenderCard(tab) {
    if (tab.mode === "card") return true;
    var resolved = resolveUrl(tab.url);
    if (!resolved) return true;
    if (resolved.origin !== window.location.origin) return true;
    if (isSamePageOrRootIndex(resolved)) return true;
    return false;
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function createHomeMarkSvg() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 32 32");
    svg.setAttribute("aria-hidden", "true");

    var defs = document.createElementNS(ns, "defs");
    var grad = document.createElementNS(ns, "linearGradient");
    grad.setAttribute("id", "hubCrystalMark");
    grad.setAttribute("x1", "0");
    grad.setAttribute("y1", "0");
    grad.setAttribute("x2", "1");
    grad.setAttribute("y2", "1");

    var stops = [
      ["0%", "#22d3ee"],
      ["55%", "#2563eb"],
      ["100%", "#1e40af"]
    ];
    stops.forEach(function (item) {
      var stop = document.createElementNS(ns, "stop");
      stop.setAttribute("offset", item[0]);
      stop.setAttribute("stop-color", item[1]);
      grad.appendChild(stop);
    });
    defs.appendChild(grad);
    svg.appendChild(defs);

    var poly1 = document.createElementNS(ns, "polygon");
    poly1.setAttribute("points", "16,2 28,12 16,30 4,12");
    poly1.setAttribute("fill", "url(#hubCrystalMark)");
    svg.appendChild(poly1);

    var poly2 = document.createElementNS(ns, "polygon");
    poly2.setAttribute("points", "16,2 28,12 16,15");
    poly2.setAttribute("fill", "#67e8f9");
    poly2.setAttribute("opacity", "0.68");
    svg.appendChild(poly2);

    var poly3 = document.createElementNS(ns, "polygon");
    poly3.setAttribute("points", "16,2 4,12 16,15");
    poly3.setAttribute("fill", "#bae6fd");
    poly3.setAttribute("opacity", "0.48");
    svg.appendChild(poly3);

    return svg;
  }

  // Build Shell DOM
  rootEl.textContent = "";
  rootEl.className = "hub-shell";

  var header = createEl("header", "hub-bar");
  var barInner = createEl("div", "hub-bar-inner");

  // Left: Brand
  var brand = createEl("div", "hub-brand");
  var homeLink = createEl("a", "hub-home-link");
  homeLink.href = homeHref;
  homeLink.title = "返回看板中心总索引";
  homeLink.setAttribute("aria-label", "返回看板中心总索引");
  homeLink.appendChild(createHomeMarkSvg());

  var titleGroup = createEl("div", "hub-title-group");
  var titleEl = createEl("h1", "hub-title", baseTitle);
  var badgeEl = createEl("span", "hub-badge", badgeText);
  titleGroup.appendChild(titleEl);
  titleGroup.appendChild(badgeEl);

  brand.appendChild(homeLink);
  brand.appendChild(titleGroup);

  // Center: Tablist
  var navWrap = createEl("div", "hub-nav-wrap");
  var tablist = createEl("div", "hub-tablist");
  tablist.setAttribute("role", "tablist");
  tablist.setAttribute("aria-label", baseTitle + " 切换栏");
  navWrap.appendChild(tablist);

  // Right: Open current page in new tab
  var actions = createEl("div", "hub-actions");
  var openBtn = createEl("a", "hub-open-btn");
  openBtn.target = "_blank";
  openBtn.rel = "noopener noreferrer";
  openBtn.title = "在新标签页打开当前子看板";

  var openFull = createEl("span", "hub-open-full", "新标签页打开当前页 ↗");
  var openShort = createEl("span", "hub-open-short", "新窗口 ↗");
  openBtn.appendChild(openFull);
  openBtn.appendChild(openShort);
  actions.appendChild(openBtn);

  barInner.appendChild(brand);
  barInner.appendChild(navWrap);
  barInner.appendChild(actions);
  header.appendChild(barInner);

  // Stage
  var stage = createEl("main", "hub-stage");
  stage.setAttribute("aria-live", "polite");

  rootEl.appendChild(header);
  rootEl.appendChild(stage);

  // Build Tab Buttons and Panel Slots
  var tabButtons = new Map();
  var tabMap = new Map();
  var panelMap = new Map();
  var activeKey = null;

  function buildDirectCardPanel(tab, panelId, btnId) {
    var panel = createEl("section", "hub-panel hub-panel--card");
    panel.id = panelId;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", btnId);
    panel.hidden = true;

    var resolved = resolveUrl(tab.url);
    var isExternal = resolved && resolved.origin !== window.location.origin;

    var card = createEl("article", "hub-direct-card");
    card.appendChild(createEl("div", "hub-card-accent"));

    var body = createEl("div", "hub-card-body");

    var topRow = createEl("div", "hub-card-top");
    var tagText =
      tab.cardBadge ||
      (isExternal ? "外域独立站点 · 安全直达" : "总索引直达 · 防嵌套循环");
    topRow.appendChild(createEl("span", "hub-card-tag", tagText));
    topRow.appendChild(
      createEl(
        "span",
        "hub-card-domain",
        isExternal && resolved ? resolved.host + resolved.pathname : tab.url
      )
    );
    body.appendChild(topRow);

    body.appendChild(
      createEl("h2", "hub-card-title", tab.cardTitle || tab.label)
    );

    if (tab.summary) {
      body.appendChild(createEl("p", "hub-card-desc", tab.summary));
    }

    if (Array.isArray(tab.highlights) && tab.highlights.length > 0) {
      var list = createEl("ul", "hub-highlights");
      tab.highlights.forEach(function (item) {
        list.appendChild(createEl("li", "", item));
      });
      body.appendChild(list);
    }

    var ctaRow = createEl("div", "hub-card-cta-row");
    var primaryCta = createEl(
      "a",
      "hub-cta-primary",
      tab.ctaLabel || (isExternal ? "打开完整站点 ↗" : "打开看板总索引 ↗")
    );
    primaryCta.href = tab.url;
    primaryCta.target = "_blank";
    primaryCta.rel = "noopener noreferrer";
    ctaRow.appendChild(primaryCta);

    var copyBtn = createEl("button", "hub-cta-secondary", "复制直达链接");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", function () {
      var fullUrl = resolved ? resolved.href : tab.url;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(fullUrl).then(
          function () {
            copyBtn.textContent = "已复制链接 ✓";
            window.setTimeout(function () {
              copyBtn.textContent = "复制直达链接";
            }, 1800);
          },
          function () {
            copyBtn.textContent = "请点击主按钮直接访问";
          }
        );
      } else {
        copyBtn.textContent = "请点击主按钮直接访问";
      }
    });
    ctaRow.appendChild(copyBtn);
    body.appendChild(ctaRow);

    var noteText =
      tab.note ||
      (isExternal
        ? "该站点托管于独立域名，为避免跨站嵌入策略（X-Frame-Options / CSP）导致白屏并保留完整交互体验，请点击上方按钮在新标签页打开。"
        : "为避免总索引页在当前工作台内发生自我嵌套循环，这里提供一键直达入口，点击即可全屏查看全部看板总索引。");
    var noteEl = createEl("p", "hub-card-note");
    var strongEl = createEl("strong", "", "可用性提示：");
    noteEl.appendChild(strongEl);
    noteEl.appendChild(document.createTextNode(noteText));
    body.appendChild(noteEl);

    card.appendChild(body);
    panel.appendChild(card);
    return panel;
  }

  function buildFramePanel(tab, panelId, btnId) {
    var panel = createEl("section", "hub-panel hub-panel--frame");
    panel.id = panelId;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", btnId);
    panel.hidden = true;
    panel.dataset.loaded = "false";
    return panel;
  }

  function ensureFrameLoaded(tab, panel) {
    if (panel.dataset.loaded === "true") return;
    panel.dataset.loaded = "true";

    var loader = createEl("div", "hub-frame-loader");
    loader.appendChild(createEl("div", "hub-spinner"));
    loader.appendChild(createEl("span", "", "正在加载「" + tab.label + "」…"));

    var iframe = createEl("iframe", "hub-frame");
    iframe.title = tab.label;
    iframe.loading = "eager";
    iframe.src = tab.url;
    iframe.addEventListener("load", function () {
      loader.classList.add("is-done");
    });

    panel.appendChild(loader);
    panel.appendChild(iframe);
  }

  tabs.forEach(function (tab, idx) {
    var key = String(tab.key || "tab-" + idx);
    var btnId = "hub-tab-" + key;
    var panelId = "hub-panel-" + key;
    var isCard = shouldRenderCard(tab);

    var btn = createEl("button", "hub-tab");
    btn.type = "button";
    btn.id = btnId;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", "false");
    btn.setAttribute("tabindex", "-1");
    btn.dataset.tabKey = key;

    btn.appendChild(createEl("span", "hub-tab-label", tab.label));
    if (isCard) {
      var extIcon = createEl("span", "hub-tab-ext", "↗");
      extIcon.setAttribute("aria-hidden", "true");
      btn.appendChild(extIcon);
    }

    btn.addEventListener("click", function () {
      activateTab(key, { pushHistory: true, scrollTab: true });
    });

    tablist.appendChild(btn);

    var panel = isCard
      ? buildDirectCardPanel(tab, panelId, btnId)
      : buildFramePanel(tab, panelId, btnId);
    stage.appendChild(panel);

    tabMap.set(key, { tab: tab, isCard: isCard });
    tabButtons.set(key, btn);
    panelMap.set(key, panel);
  });

  // Keyboard navigation (selection by activation: arrows move focus, Enter/Space activates)
  tablist.addEventListener("keydown", function (e) {
    var keys = Array.from(tabButtons.keys());
    var currentBtn = document.activeElement;
    var currentIdx = keys.findIndex(function (k) {
      return tabButtons.get(k) === currentBtn;
    });
    if (currentIdx === -1) return;

    var nextIdx = null;
    if (e.key === "ArrowRight") {
      nextIdx = (currentIdx + 1) % keys.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (currentIdx - 1 + keys.length) % keys.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = keys.length - 1;
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activateTab(keys[currentIdx], { pushHistory: true, scrollTab: true });
      return;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      var nextBtn = tabButtons.get(keys[nextIdx]);
      if (nextBtn) {
        nextBtn.focus();
        nextBtn.scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      }
    }
  });

  // Scrollability fade fallback when scroll-driven animations are not supported
  if (
    typeof CSS === "undefined" ||
    typeof CSS.supports !== "function" ||
    !CSS.supports("animation-timeline", "scroll()")
  ) {
    var firstTab = tablist.firstElementChild;
    var lastTab = tablist.lastElementChild;
    if (firstTab && lastTab && typeof IntersectionObserver === "function") {
      var scrollObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.target === firstTab) {
              tablist.classList.toggle("more-start", entry.intersectionRatio < 1);
            }
            if (entry.target === lastTab) {
              tablist.classList.toggle("more-end", entry.intersectionRatio < 1);
            }
          });
        },
        { root: tablist, threshold: 1, rootMargin: "1px" }
      );
      scrollObserver.observe(firstTab);
      scrollObserver.observe(lastTab);
    }
  }

  function getTabKeyFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var requested = params.get("tab");
    if (requested && tabMap.has(requested)) return requested;
    return tabs[0].key;
  }

  function updateHistoryUrl(key, mode) {
    var url = new URL(window.location.href);
    if (url.searchParams.get("tab") === key && mode === "push") return;
    url.searchParams.set("tab", key);
    try {
      if (mode === "push") {
        window.history.pushState({ tab: key }, "", url.toString());
      } else if (mode === "replace") {
        window.history.replaceState({ tab: key }, "", url.toString());
      }
    } catch (err) {
      // Ignore history restrictions under file://
    }
  }

  function activateTab(key, options) {
    var opts = options || {};
    if (!tabMap.has(key)) key = tabs[0].key;
    var entry = tabMap.get(key);
    var isChanged = key !== activeKey;
    activeKey = key;

    tabButtons.forEach(function (btn, k) {
      var selected = k === key;
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.setAttribute("tabindex", selected ? "0" : "-1");
      if (selected && opts.scrollTab) {
        btn.scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      }
    });

    panelMap.forEach(function (panel, k) {
      var selected = k === key;
      panel.hidden = !selected;
      if (selected && !entry.isCard) {
        ensureFrameLoaded(entry.tab, panel);
      }
    });

    openBtn.href = entry.tab.url;
    openBtn.setAttribute(
      "aria-label",
      "在新标签页打开「" + entry.tab.label + "」"
    );
    openBtn.title = "新标签页打开：" + entry.tab.label;

    document.title = entry.tab.label + " · " + baseTitle;

    if (opts.pushHistory && isChanged) {
      updateHistoryUrl(key, "push");
    } else if (opts.replaceHistory) {
      updateHistoryUrl(key, "replace");
    }
  }

  window.addEventListener("popstate", function (e) {
    var nextKey =
      e.state && e.state.tab && tabMap.has(e.state.tab)
        ? e.state.tab
        : getTabKeyFromUrl();
    activateTab(nextKey, { pushHistory: false, scrollTab: true });
  });

  // Initial activation
  var initialKey = getTabKeyFromUrl();
  activateTab(initialKey, {
    pushHistory: false,
    replaceHistory: new URLSearchParams(window.location.search).has("tab"),
    scrollTab: true
  });
})();
