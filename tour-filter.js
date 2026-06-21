// ========== TOUR FILTER SYSTEM — UPDATED (Luxor & Aswan added) ==========

(function () {
  const TOUR_CAT_MAP = {
    cairo: [
      "Egyptian Museum",
      "Grand Egyptian Museum",
      "Cave Monastery",
      "Old Cairo",
      "Salah El-Din",
      "Pyramids",
      "Sphinx",
      "Memphis",
      "Saqqara",
      "Dahshur",
      "GEM",
      "NMEC",
      "Coptic Cairo",
      "Citadel",
    ],
    luxor: [
      "Luxor",
      "Karnak",
      "Valley of the Kings",
      "Hatshepsut",
      "Colossi of Memnon",
      "Habu",
      "Ramesseum",
      "Deir El Madina",
      "Carter",
      "Hot Air Balloon",
    ],
    aswan: [
      "Abu Simbel",
      "Philae",
      "Unfinished Obelisk",
      "High Dam",
      "Nile Felucca",
      "Nubian",
    ],
    alexandria: ["Citadel, Catacombs", "Pompey", "Alexandria"],
    fayoum: ["Fayoum"],
  };

  const PKG_CAT_MAP = {
    cairo: [
      "Holy Family",
      "Cairo +",
      "Budget Nile",
      "Around Egypt",
      "Abu Simbel",
      "Sharm",
    ],
    luxor_aswan: ["Luxor", "Karnak", "Aswan"],
    other: ["White Desert", "Siwa"],
  };

  const TOUR_FILTERS = [
    { key: "cairo", label: "Cairo & Giza" },
    { key: "luxor", label: "Luxor" },
    { key: "aswan", label: "Aswan" },
    { key: "alexandria", label: "Alexandria" },
    { key: "fayoum", label: "Fayoum" },
  ];

  const PKG_FILTERS = [
    { key: "cairo", label: "Cairo & Giza" },
    { key: "luxor_aswan", label: "Luxor & Aswan" },
    { key: "other", label: "Other" },
  ];

  // ---- HELPERS ----
  function cardMatchesKey(title, key, catMap) {
    return (catMap[key] || []).some(function (kw) {
      return title.includes(kw);
    });
  }

  function getAllCards(section) {
    var cards = [];
    section.querySelectorAll(".tours-grid .tour-card").forEach(function (c) {
      cards.push(c);
    });
    return cards;
  }

  function getCardTitle(card) {
    var h3 = card.querySelector("h3");
    return h3 ? h3.textContent.trim() : "";
  }

  function closeMobileMenu() {
    var hamburger = document.getElementById("hamburger");
    var mobileMenuEl = document.getElementById("mobileMenu");
    if (hamburger) hamburger.classList.remove("open");
    if (mobileMenuEl) mobileMenuEl.classList.remove("open");
  }

  // ---- FILTER SECTION ----
  function filterSection(sectionId, filterKey, catMap, showAllBtn) {
    var section = document.getElementById(sectionId);
    if (!section) return;

    if (filterKey !== "all") {
      section.querySelectorAll('[id^="extra"]').forEach(function (g) {
        g.style.display = "grid";
        g.style.marginTop = "2rem";
      });
      section.querySelectorAll('[id^="seeMoreWrap"]').forEach(function (w) {
        w.style.display = "none";
      });
    } else {
      section.querySelectorAll('[id^="extra"]').forEach(function (g) {
        g.style.display = "none";
      });
      section.querySelectorAll('[id^="seeMoreWrap"]').forEach(function (w) {
        w.style.display = "flex";
      });
    }

    var cards = getAllCards(section);
    var visibleCount = 0;

    cards.forEach(function (card) {
      var title = getCardTitle(card);
      var show =
        filterKey === "all" || cardMatchesKey(title, filterKey, catMap);
      if (show) {
        visibleCount++;
        card.style.display = "";
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        var delay = (visibleCount - 1) * 0.07;
        (function (c, d) {
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              c.style.transition =
                "opacity 0.45s ease " +
                d +
                "s, transform 0.45s ease " +
                d +
                "s, box-shadow 0.4s ease";
              c.style.opacity = "1";
              c.style.transform = "translateY(0)";
            });
          });
        })(card, delay);
      } else {
        card.style.display = "none";
        card.style.opacity = "";
        card.style.transform = "";
        card.style.transition = "";
      }
    });

    var noResults = section.querySelector(".nv-no-results");
    if (visibleCount === 0 && filterKey !== "all") {
      if (!noResults) {
        noResults = document.createElement("p");
        noResults.className = "nv-no-results";
        noResults.style.cssText =
          "text-align:center;color:hsl(215,16%,55%);font-size:1rem;padding:2rem 0;";
        var firstGrid = section.querySelector(".tours-grid");
        if (firstGrid) firstGrid.appendChild(noResults);
      }
      noResults.textContent = "No tours available for this filter yet.";
      noResults.style.display = "block";
    } else if (noResults) {
      noResults.style.display = "none";
    }

    if (showAllBtn) {
      showAllBtn.style.display = filterKey === "all" ? "none" : "inline-flex";
    }
  }

  // ---- FIX GRID COLUMNS ----
  function fixGridColumns(sectionId) {
    var section = document.getElementById(sectionId);
    if (!section) return;
    section.querySelectorAll(".tours-grid").forEach(function (grid) {
      grid.style.gridTemplateColumns = "repeat(3, 1fr)";
    });
  }

  // ---- BUILD "SEE ALL" BUTTON ----
  function buildShowAllBtn(sectionId, desktopMenu, catMap) {
    var section = document.getElementById(sectionId);
    if (!section) return null;
    var header = section.querySelector(".section-header");
    if (!header) return null;

    var wrap = document.createElement("div");
    wrap.style.cssText =
      "display:flex;align-items:center;justify-content:flex-end;gap:14px;flex-wrap:wrap;margin-right:-185px;font-size:0.9rem;";

    var btn = document.createElement("button");
    btn.className = "nv-show-all-btn";
    btn.setAttribute("data-section", sectionId);
    btn.innerHTML =
      '<svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg> See All';
    btn.style.cssText =
      "display:none;align-items:center;gap:5px;background:none;border:1.5px solid hsl(40,65%,52%);color:hsl(40,45%,30%);font-family:inherit;font-size:0.78rem;font-weight:600;padding:5px 14px;border-radius:9999px;cursor:pointer;transition:all 0.22s ease;white-space:nowrap;letter-spacing:0.03em;";

    btn.addEventListener("mouseenter", function () {
      btn.style.background = "hsl(40,70%,92%)";
      btn.style.borderColor = "hsl(40,65%,42%)";
    });
    btn.addEventListener("mouseleave", function () {
      btn.style.background = "none";
      btn.style.borderColor = "hsl(40,65%,52%)";
    });
    btn.addEventListener("click", function () {
      filterSection(sectionId, "all", catMap, btn);
      if (desktopMenu) {
        desktopMenu
          .querySelectorAll("button[data-filter-key]")
          .forEach(function (b) {
            b.dataset.active = "false";
            b.style.background = "";
            b.style.color = "hsl(215,60%,12%)";
            b.style.fontWeight = "500";
          });
      }
    });

    var h2 = header.querySelector("h2");
    if (h2) {
      h2.parentNode.insertBefore(wrap, h2.nextSibling);
      wrap.appendChild(btn);
    } else {
      header.appendChild(btn);
    }

    return btn;
  }

  // ---- BUILD DESKTOP DROPDOWN ----
  function buildDropdown(filters, navHref, sectionId, catMap, originalLabel) {
    var navLink = document.querySelector(
      '.nav-links a[href="#' + navHref + '"]',
    );
    if (!navLink) return null;
    var li = navLink.closest("li");
    if (!li) return null;

    li.style.position = "relative";
    navLink.style.display = "inline-flex";
    navLink.style.alignItems = "center";
    navLink.style.gap = "3px";

    var chevronWrap = document.createElement("span");
    chevronWrap.style.cssText =
      "display:inline-flex;align-items:center;line-height:0;pointer-events:none;";
    chevronWrap.innerHTML =
      '<svg width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
    var chevronSvg = chevronWrap.querySelector("svg");
    chevronSvg.style.transition = "transform 0.22s ease";
    navLink.appendChild(chevronWrap);

    var menu = document.createElement("div");
    menu.className = "nv-filter-dropdown";
    menu.setAttribute("data-section", sectionId);
    menu.style.cssText =
      "position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%) translateY(-8px);background:#fff;border-radius:12px;box-shadow:0 12px 40px -8px rgba(10,22,50,0.2),0 2px 8px rgba(0,0,0,0.07);min-width:200px;padding:6px;opacity:0;pointer-events:none;transition:opacity 0.18s ease,transform 0.2s ease;z-index:300;border:1px solid rgba(215,225,240,0.8);";

    var showAllBtn = buildShowAllBtn(sectionId, menu, catMap);

    filters.forEach(function (f) {
      var item = document.createElement("button");
      item.textContent = f.label;
      item.dataset.filterKey = f.key;
      item.dataset.active = "false";
      item.style.cssText =
        "display:block;width:100%;text-align:left;padding:10px 14px;font-family:inherit;font-size:0.82rem;font-weight:500;color:hsl(215,60%,12%);background:none;border:none;border-radius:8px;cursor:pointer;transition:background 0.15s ease,color 0.15s ease;white-space:nowrap;";

      item.addEventListener("mouseenter", function () {
        if (item.dataset.active !== "true") {
          item.style.background = "hsl(36,30%,96%)";
          item.style.color = "hsl(40,55%,30%)";
        }
      });
      item.addEventListener("mouseleave", function () {
        if (item.dataset.active !== "true") {
          item.style.background = "";
          item.style.color = "hsl(215,60%,12%)";
        }
      });
      item.addEventListener("click", function (e) {
        e.stopPropagation();
        var sec = document.getElementById(sectionId);
        if (sec)
          window.scrollTo({
            top: sec.getBoundingClientRect().top + window.scrollY - 90,
            behavior: "smooth",
          });
        filterSection(sectionId, f.key, catMap, showAllBtn);
        menu.querySelectorAll("button[data-filter-key]").forEach(function (b) {
          b.dataset.active = "false";
          b.style.background = "";
          b.style.color = "hsl(215,60%,12%)";
          b.style.fontWeight = "500";
        });
        item.dataset.active = "true";
        item.style.background = "hsl(40,70%,92%)";
        item.style.color = "hsl(40,45%,28%)";
        item.style.fontWeight = "600";
        hideMenu();
      });
      menu.appendChild(item);
    });

    li.appendChild(menu);

    var hoverTimer;
    function showMenu() {
      clearTimeout(hoverTimer);
      menu.style.opacity = "1";
      menu.style.pointerEvents = "all";
      menu.style.transform = "translateX(-50%) translateY(0)";
      chevronSvg.style.transform = "rotate(180deg)";
    }
    function hideMenu() {
      hoverTimer = setTimeout(function () {
        menu.style.opacity = "0";
        menu.style.pointerEvents = "none";
        menu.style.transform = "translateX(-50%) translateY(-8px)";
        chevronSvg.style.transform = "rotate(0deg)";
      }, 100);
    }

    li.addEventListener("mouseenter", showMenu);
    li.addEventListener("mouseleave", hideMenu);
    menu.addEventListener("mouseenter", showMenu);
    menu.addEventListener("mouseleave", hideMenu);

    return { menu: menu, showAllBtn: showAllBtn };
  }

  // ---- BUILD MOBILE DROPDOWN ----
  function buildMobileDropdown(filters, navHref, sectionId, catMap, label) {
    var mobileMenuEl = document.getElementById("mobileMenu");
    if (!mobileMenuEl) return;
    var ul = mobileMenuEl.querySelector("ul");
    if (!ul) return;

    var existingLink =
      ul.querySelector('a[href="#' + navHref + '"]') ||
      ul.querySelector(
        'a[href="#' + navHref.charAt(0).toUpperCase() + navHref.slice(1) + '"]',
      );
    if (!existingLink) return;
    var existingLi = existingLink.closest("li");
    if (!existingLi) return;

    function getShowAllBtn() {
      return document.querySelector(
        ".nv-show-all-btn[data-section='" + sectionId + "']",
      );
    }
    function getDesktopMenu() {
      return document.querySelector(
        ".nv-filter-dropdown[data-section='" + sectionId + "']",
      );
    }

    var wrapper = document.createElement("li");

    var rowDiv = document.createElement("div");
    rowDiv.style.cssText =
      "display:flex;align-items:center;justify-content:space-between;padding:8px 0;";

    var mainLink = document.createElement("a");
    mainLink.href = "#" + navHref;
    mainLink.textContent = label;
    mainLink.className = "mobile-link";
    mainLink.style.cssText =
      "color:rgba(255,255,255,0.85);font-size:1rem;font-weight:500;padding:0;flex:1;";
    mainLink.addEventListener("click", closeMobileMenu);

    var chevBtn = document.createElement("button");
    chevBtn.setAttribute("aria-label", "Toggle " + label + " filters");
    chevBtn.style.cssText =
      "background:none;border:none;cursor:pointer;color:rgba(255,255,255,0.6);padding:6px 4px;display:flex;align-items:center;flex-shrink:0;";
    chevBtn.innerHTML =
      '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
    var chevSvg = chevBtn.querySelector("svg");
    chevSvg.style.transition = "transform 0.2s ease";

    rowDiv.appendChild(mainLink);
    rowDiv.appendChild(chevBtn);

    var subMenu = document.createElement("ul");
    subMenu.style.cssText =
      "padding:4px 0 8px 14px;display:none;flex-direction:column;gap:0;list-style:none;";

    var seeAllLi = document.createElement("li");
    var seeAllBtn = document.createElement("button");
    seeAllBtn.innerHTML =
      '<svg width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="margin-right:5px;flex-shrink:0"><path d="M4 6h16M4 12h16M4 18h16"/></svg>See All';
    seeAllBtn.style.cssText =
      "display:flex;align-items:center;width:100%;text-align:left;padding:8px 0;font-family:inherit;font-size:0.9rem;color:hsl(40,65%,72%);background:none;border:none;cursor:pointer;transition:color 0.15s;font-weight:600;letter-spacing:0.02em;";
    seeAllBtn.addEventListener("mouseenter", function () {
      seeAllBtn.style.color = "hsl(40,80%,82%)";
    });
    seeAllBtn.addEventListener("mouseleave", function () {
      seeAllBtn.style.color = "hsl(40,65%,72%)";
    });
    seeAllBtn.addEventListener("click", function () {
      var sec = document.getElementById(sectionId);
      if (sec)
        window.scrollTo({
          top: sec.getBoundingClientRect().top + window.scrollY - 90,
          behavior: "smooth",
        });
      filterSection(sectionId, "all", catMap, getShowAllBtn());
      var dm = getDesktopMenu();
      if (dm) {
        dm.querySelectorAll("button[data-filter-key]").forEach(function (b) {
          b.dataset.active = "false";
          b.style.background = "";
          b.style.color = "hsl(215,60%,12%)";
          b.style.fontWeight = "500";
        });
      }
      subMenu
        .querySelectorAll("button[data-mob-filter-key]")
        .forEach(function (b) {
          b.dataset.active = "false";
          b.style.color = "rgba(255,255,255,0.65)";
          b.style.fontWeight = "500";
        });
      closeMobileMenu();
    });
    seeAllLi.appendChild(seeAllBtn);
    subMenu.appendChild(seeAllLi);

    var divider = document.createElement("li");
    divider.style.cssText =
      "border-top:1px solid rgba(255,255,255,0.1);margin:3px 0 5px;";
    subMenu.appendChild(divider);

    filters.forEach(function (f) {
      var subLi = document.createElement("li");
      var subBtn = document.createElement("button");
      subBtn.textContent = f.label;
      subBtn.setAttribute("data-mob-filter-key", f.key);
      subBtn.style.cssText =
        "display:block;width:100%;text-align:left;padding:8px 0;font-family:inherit;font-size:0.9rem;color:rgba(255,255,255,0.65);background:none;border:none;cursor:pointer;transition:color 0.15s;font-weight:500;";

      subBtn.addEventListener("mouseenter", function () {
        subBtn.style.color = "hsl(40,65%,72%)";
      });
      subBtn.addEventListener("mouseleave", function () {
        if (subBtn.dataset.active === "true") {
          subBtn.style.color = "hsl(40,65%,72%)";
        } else {
          subBtn.style.color = "rgba(255,255,255,0.65)";
        }
      });
      subBtn.addEventListener("click", function () {
        var sec = document.getElementById(sectionId);
        if (sec)
          window.scrollTo({
            top: sec.getBoundingClientRect().top + window.scrollY - 90,
            behavior: "smooth",
          });
        filterSection(sectionId, f.key, catMap, getShowAllBtn());

        var dm = getDesktopMenu();
        if (dm) {
          dm.querySelectorAll("button[data-filter-key]").forEach(function (b) {
            b.dataset.active = "false";
            b.style.background = "";
            b.style.color = "hsl(215,60%,12%)";
            b.style.fontWeight = "500";
          });
          var matchDesktop = dm.querySelector(
            'button[data-filter-key="' + f.key + '"]',
          );
          if (matchDesktop) {
            matchDesktop.dataset.active = "true";
            matchDesktop.style.background = "hsl(40,70%,92%)";
            matchDesktop.style.color = "hsl(40,45%,28%)";
            matchDesktop.style.fontWeight = "600";
          }
        }

        subMenu
          .querySelectorAll("button[data-mob-filter-key]")
          .forEach(function (b) {
            b.dataset.active = "false";
            b.style.color = "rgba(255,255,255,0.65)";
            b.style.fontWeight = "500";
          });
        subBtn.dataset.active = "true";
        subBtn.style.color = "hsl(40,65%,72%)";
        subBtn.style.fontWeight = "600";

        closeMobileMenu();
      });
      subLi.appendChild(subBtn);
      subMenu.appendChild(subLi);
    });

    var open = false;
    chevBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      open = !open;
      subMenu.style.display = open ? "flex" : "none";
      chevSvg.style.transform = open ? "rotate(180deg)" : "rotate(0deg)";
    });

    wrapper.appendChild(rowDiv);
    wrapper.appendChild(subMenu);
    existingLi.parentNode.replaceChild(wrapper, existingLi);
  }
  function buildInlineFilterBar(sectionId, filters, catMap) {
    var section = document.getElementById(sectionId);
    if (!section) return;
    var header = section.querySelector(".section-header");
    if (!header) return;

    var bar = document.createElement("div");
    bar.className = "nv-filter-bar";
    bar.setAttribute("data-section", sectionId);

    // "الكل" chip
    var allChip = document.createElement("button");
    allChip.className = "nv-chip nv-chip-active";
    allChip.dataset.key = "all";
    try {
      var lang = localStorage.getItem("nv_lang") || "en";
      var T = window.__NV_TRANSLATIONS;
      allChip.textContent =
        T && T[lang] && T[lang].filter_all ? T[lang].filter_all : "All";
    } catch (e) {
      allChip.textContent = "All";
    }
    allChip.addEventListener("click", function () {
      setActiveChip(bar, "all");
      filterSection(sectionId, "all", catMap, null);
    });
    bar.appendChild(allChip);

    filters.forEach(function (f) {
      var chip = document.createElement("button");
      chip.className = "nv-chip";
      chip.dataset.key = f.key;
      chip.textContent = f.label;
      chip.addEventListener("click", function () {
        setActiveChip(bar, f.key);
        filterSection(sectionId, f.key, catMap, null);
      });
      bar.appendChild(chip);
    });

    header.insertAdjacentElement("afterend", bar);
  }

  function setActiveChip(bar, key) {
    bar.querySelectorAll(".nv-chip").forEach(function (c) {
      c.classList.toggle("nv-chip-active", c.dataset.key === key);
    });
  }
  // ---- INIT ----
  document.addEventListener("DOMContentLoaded", function () {
    buildDropdown(TOUR_FILTERS, "tours", "tours", TOUR_CAT_MAP, "Tours");
    buildDropdown(PKG_FILTERS, "packages", "packages", PKG_CAT_MAP, "Packages");
    buildMobileDropdown(TOUR_FILTERS, "tours", "tours", TOUR_CAT_MAP, "Tours");
    buildMobileDropdown(
      PKG_FILTERS,
      "packages",
      "packages",
      PKG_CAT_MAP,
      "Packages",
    );
    buildInlineFilterBar("tours", TOUR_FILTERS, TOUR_CAT_MAP);
    buildInlineFilterBar("packages", PKG_FILTERS, PKG_CAT_MAP);
    fixGridColumns("tours");
    fixGridColumns("packages");

    window.addEventListener("resize", function () {
      fixGridColumns("tours");
      fixGridColumns("packages");
    });
  });
})();
