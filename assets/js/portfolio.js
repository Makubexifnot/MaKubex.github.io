(function () {
  "use strict";
  var root = document.documentElement;
  var storageKey = "makubex-color-mode";
  var themeButton = document.getElementById("portfolio-theme-toggle");
  var themeColor = document.querySelector('meta[name="theme-color"]');
  function setTheme(mode) {
    var dark = mode !== "light";
    root.setAttribute("data-theme", dark ? "dark" : "light");
    if (themeColor) themeColor.setAttribute("content", dark ? "#0b111b" : "#f5f8fc");
    if (themeButton) {
      var label = dark ? themeButton.dataset.labelLight : themeButton.dataset.labelDark;
      themeButton.setAttribute("aria-label", label);
      themeButton.setAttribute("title", label);
      themeButton.setAttribute("aria-pressed", String(dark));
    }
  }
  setTheme(root.getAttribute("data-theme"));
  if (themeButton) themeButton.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
    try { window.localStorage.setItem(storageKey, next); } catch (error) {}
  });
  window.addEventListener("storage", function (event) {
    if (event.key === storageKey) setTheme(event.newValue);
  });
  var navButton = document.getElementById("portfolio-nav-toggle");
  var nav = document.getElementById("portfolio-navigation");
  function closeNav() {
    if (!nav || !navButton) return;
    nav.classList.remove("is-open");
    navButton.setAttribute("aria-expanded", "false");
    navButton.setAttribute("aria-label", navButton.dataset.labelOpen);
  }
  if (nav && navButton) {
    navButton.addEventListener("click", function () {
      var opened = navButton.getAttribute("aria-expanded") !== "true";
      navButton.setAttribute("aria-expanded", String(opened));
      navButton.setAttribute("aria-label", opened ? navButton.dataset.labelClose : navButton.dataset.labelOpen);
      nav.classList.toggle("is-open", opened);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navButton.getAttribute("aria-expanded") === "true") {
        closeNav(); navButton.focus();
      }
    });
    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) && !navButton.contains(event.target)) closeNav();
    });
    if (window.matchMedia) {
      var wide = window.matchMedia("(min-width: 1101px)");
      if (wide.addEventListener) wide.addEventListener("change", closeNav);
    }
  }

  var occupiedIds = Object.create(null);
  var idCounts = Object.create(null);
  document.querySelectorAll("[id]").forEach(function (element) {
    occupiedIds[element.id] = true;
    idCounts[element.id] = (idCounts[element.id] || 0) + 1;
  });
  function readingAnchorId(text) {
    var normalized = typeof text.normalize === "function" ? text.normalize("NFD") : text;
    var slug = normalized.toLowerCase().replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
    var base = "section-" + (slug || "heading");
    var candidate = base;
    var suffix = 2;
    while (occupiedIds[candidate] || document.getElementById(candidate)) {
      candidate = base + "-" + suffix;
      suffix += 1;
    }
    occupiedIds[candidate] = true;
    return candidate;
  }
  document.querySelectorAll(".reading-article").forEach(function (article) {
    var language = (root.lang || "en").toLowerCase().split("-")[0];
    var fallbackTableLabels = { en: "Data table", pt: "Tabela de dados", es: "Tabla de datos" };
    var tableLabel = article.dataset.tableLabel || fallbackTableLabels[language] || fallbackTableLabels.en;
    article.querySelectorAll("table").forEach(function (table) {
      if (table.closest(".reading-table")) return;
      var wrapper = document.createElement("div");
      var caption = table.caption ? table.caption.textContent.trim() : "";
      wrapper.className = "reading-table";
      wrapper.tabIndex = 0;
      wrapper.setAttribute("role", "region");
      wrapper.setAttribute("aria-label", caption || tableLabel);
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });

    var layout = article.closest(".reading-layout");
    var toc = layout ? layout.querySelector("[data-reading-toc]") : null;
    var list = toc ? toc.querySelector("[data-reading-toc-list]") : null;
    if (!toc || !list || toc.dataset.readingTocReady === "true") return;
    while (list.firstChild) list.removeChild(list.firstChild);
    article.querySelectorAll("h2, h3").forEach(function (heading) {
      var text = heading.textContent.trim();
      if (!text) return;
      var targetId = heading.id;
      if (!targetId) {
        targetId = readingAnchorId(text);
        heading.id = targetId;
      } else if (idCounts[targetId] > 1) {
        // Preserve authored IDs while giving duplicate IDs distinct TOC targets.
        var anchor = document.createElement("span");
        targetId = readingAnchorId(text);
        anchor.id = targetId;
        anchor.className = "reading-anchor";
        anchor.setAttribute("aria-hidden", "true");
        heading.insertBefore(anchor, heading.firstChild);
      }
      var item = document.createElement("li");
      var link = document.createElement("a");
      if (heading.tagName === "H3") item.className = "toc-level-3";
      link.setAttribute("href", "#" + encodeURIComponent(targetId));
      link.textContent = text;
      item.appendChild(link);
      list.appendChild(item);
    });
    var hasHeadings = list.children.length > 0;
    toc.hidden = !hasHeadings;
    layout.classList.toggle("has-reading-toc", hasHeadings);
    toc.dataset.readingTocReady = "true";
  });

  var catalog = document.querySelector("[data-cert-catalog]");
  if (!catalog) return;
  var controls = catalog.querySelector("[data-catalog-controls]");
  var grid = document.getElementById("cert-grid");
  var search = document.getElementById("cert-search");
  var level = document.getElementById("cert-difficulty");
  var status = document.getElementById("cert-status");
  var locale = catalog.dataset.locale || "en-US";
  var resultsTemplate = catalog.dataset.results || "{count} of {total} certifications";
  var sort = document.getElementById("cert-sort");
  var count = document.getElementById("cert-count");
  var reset = document.getElementById("cert-reset");
  var empty = document.getElementById("cert-empty");
  var areaButtons = Array.prototype.slice.call(catalog.querySelectorAll("[data-filter-area]"));
  var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-cert-id]"));
  var activeArea = "all";
  function normalize(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase(locale);
  }
  cards.forEach(function (card, index) {
    card.dataset.originalOrder = String(index);
    card.dataset.searchNormalized = normalize(card.dataset.search || "");
  });
  function update() {
    var query = normalize(search.value.trim());
    var words = query.split(/\s+/).filter(Boolean);
    var visible = 0;
    cards.forEach(function (card) {
      var matches = (activeArea === "all" || card.dataset.area === activeArea) &&
        (level.value === "all" || card.dataset.difficulty === level.value) &&
        (status.value === "all" || card.dataset.status === status.value) &&
        words.every(function (word) { return card.dataset.searchNormalized.indexOf(word) !== -1; });
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    var ordered = cards.slice().sort(function (a, b) {
      if (sort.value === "name") return a.dataset.name.localeCompare(b.dataset.name, locale, { sensitivity: "base" });
      if (sort.value === "difficulty-desc") return Number(b.dataset.difficulty) - Number(a.dataset.difficulty) || Number(a.dataset.originalOrder) - Number(b.dataset.originalOrder);
      if (sort.value === "difficulty-asc") return Number(a.dataset.difficulty) - Number(b.dataset.difficulty) || Number(a.dataset.originalOrder) - Number(b.dataset.originalOrder);
      return Number(a.dataset.originalOrder) - Number(b.dataset.originalOrder);
    });
    ordered.forEach(function (card) { grid.appendChild(card); });
    count.textContent = resultsTemplate.replace("{count}", String(visible)).replace("{total}", String(cards.length));
    empty.hidden = visible !== 0;
    reset.hidden = !query && activeArea === "all" && level.value === "all" && status.value === "all" && sort.value === "default";
    areaButtons.forEach(function (button) {
      var active = button.dataset.filterArea === activeArea;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }
  function resetFilters() {
    activeArea = "all"; search.value = ""; level.value = "all"; status.value = "all"; sort.value = "default";
    update(); search.focus();
  }
  search.addEventListener("input", update);
  level.addEventListener("change", update);
  status.addEventListener("change", update);
  sort.addEventListener("change", update);
  areaButtons.forEach(function (button) {
    button.addEventListener("click", function () { activeArea = button.dataset.filterArea; update(); });
  });
  reset.addEventListener("click", resetFilters);
  catalog.querySelectorAll("[data-clear-filters]").forEach(function (button) { button.addEventListener("click", resetFilters); });
  controls.hidden = false;
  update();
}());
