/* ==========================================================================
   Academic Website Interactive Data & Logic — Uzzwal Kumar Mallick
   Supports hashbang routing (#!/research/, #!/publications/, etc.), live search,
   category filtering, citation copying, and dark/light theme toggle.
   ========================================================================== */

const PUBLICATIONS = [
  // --- 2026 Journal Articles ---
  {
    id: "J26",
    type: "journal",
    topic: "agriculture",
    year: 2026,
    authors: "U. K. Mallick*, P. Kundu",
    title: "Numerical Analysis of Threats to Rice Production Due to Excess Use of Chemical Fertilizers",
    venue: "Jambura Journal of Biomathematics (JJBM), 7(2): 315–357",
    doi: "https://doi.org/10.37905/jjbm.v7i2.129",
    scopus: true
  },
  {
    id: "J25",
    type: "journal",
    topic: "agriculture",
    year: 2026,
    authors: "P. Kundu, U. K. Mallick*",
    title: "Dynamics of the Public's Attitude towards the Emerging Sustainable Aeroponics Farming: A Mathematical Modeling Approach",
    venue: "International Journal of Biomathematics (World Scientific), 2650030",
    doi: "https://doi.org/10.1142/S1793524526500300",
    scopus: true
  },
  {
    id: "J24",
    type: "journal",
    topic: "agriculture",
    year: 2026,
    authors: "R. Mondal, J. F. Puspo, U. K. Mallick*",
    title: "Mathematical Modeling and Analysis on Nitrogen Fixation for Controlling Sunflower Oil Production",
    venue: "Jambura Journal of Biomathematics (JJBM), 7(1): 60–74",
    doi: "https://doi.org/10.37905/jjbm.v7i1.11",
    scopus: true
  },
  {
    id: "J23",
    type: "journal",
    topic: "control-disease",
    year: 2026,
    authors: "U. K. Mallick*, M. H. A. Biswas, P. Kundu, M. A. Huda",
    title: "Comparison of Different Control Strategies with Optimal Control of Immunotherapeutic Treatment for HIV Infections",
    venue: "Applied Mathematics E-Notes, 26: 105–121",
    url: "https://www.math.nthu.edu.tw/~amen/2026/AMEN-A240530.pdf",
    scopus: true
  },
  // --- 2025 Journal Articles ---
  {
    id: "J22",
    type: "journal",
    topic: "agriculture",
    year: 2025,
    authors: "P. Kundu, U. K. Mallick*",
    title: "Dynamics of Root Growth and Nutrient for Potato Mini Tuber Production in an Aeroponics Environment: A Fractional Modeling Approach",
    venue: "Nonlinear Science (Elsevier), 100099",
    doi: "https://doi.org/10.1016/j.nls.2025.100099",
    citations: 1,
    scopus: true
  },
  {
    id: "J21",
    type: "journal",
    topic: "agriculture",
    year: 2025,
    authors: "P. Kundu, U. K. Mallick*",
    title: "Investigating the Market Dynamics of Aeroponically Cultivated Products with Delay",
    venue: "Mathematical Modelling and Numerical Simulation with Applications, 5(3): 7",
    doi: "https://doi.org/10.53391/2791-8564.1006",
    scopus: true
  },
  {
    id: "J20",
    type: "journal",
    topic: "oncology-biomed",
    year: 2025,
    authors: "U. K. Mallick*, F. Rahim, S. M. S. Sadi, P. Kundu",
    title: "Effects of Stress, Diet and Physical Exercise on Type 1 Diabetes Mellitus with the Use of Exogenous Insulin",
    venue: "Biomath, 14(2): 2509085",
    doi: "https://doi.org/10.55630/j.biomath.2025.09.085",
    citations: 2,
    scopus: true
  },
  {
    id: "J19",
    type: "journal",
    topic: "agriculture",
    year: 2025,
    authors: "M. S. Rahman, U. K. Mallick*",
    title: "Mathematical Analysis on the Effects of Microplastic Pollution and Ocean Acidification on Coral Reefs in Aquatic Ecosystem",
    venue: "Jambura Journal of Biomathematics (JJBM), 6(3): 188–199",
    citations: 2,
    scopus: true
  },
  {
    id: "J18",
    type: "journal",
    topic: "control-disease",
    year: 2025,
    authors: "P. Kundu, U. K. Mallick*",
    title: "Cost-Effectiveness with Optimal Strategies for Enhancing Population Birth Rate Trends in Japan",
    venue: "Jambura Journal of Biomathematics (JJBM), 6(2): 71–87",
    doi: "https://doi.org/10.37905/jjbm.v6i2.30983",
    citations: 1,
    scopus: true
  },
  {
    id: "J17",
    type: "journal",
    topic: "control-disease",
    year: 2025,
    authors: "S. I. Rokib, S. Hossain, M. B. Malek, F. A. Ruhi, U. K. Mallick*",
    title: "Mathematical Analysis on Transmission of Nosocomial Infection Applying Combination Therapy",
    venue: "Journal of Applied Mathematics, 2025(1): 3002490",
    doi: "https://doi.org/10.1155/jama/3002490",
    citations: 1,
    scopus: true
  },
  // --- 2024 Journal Articles ---
  {
    id: "J16",
    type: "journal",
    topic: "socio-fluid",
    year: 2024,
    authors: "P. Kundu, U. K. Mallick*",
    title: "Mathematical Modeling and Analysis on the Population Birth Rate Trends in Japan",
    venue: "Journal of Mathematics, 2024(1): 2246763",
    doi: "https://doi.org/10.1155/jom/2246763",
    citations: 1,
    scopus: true
  },
  {
    id: "J15",
    type: "journal",
    topic: "agriculture",
    year: 2024,
    authors: "P. Kundu, U. K. Mallick*",
    title: "Optimal Control Analysis of a Mathematical Model for Guava Nutrients in an Integrated Farming with Cost-Effectiveness",
    venue: "Results in Control and Optimization (Elsevier), 17: 100490",
    doi: "https://doi.org/10.1016/j.rico.2024.100490",
    citations: 3,
    scopus: true
  },
  {
    id: "J14",
    type: "journal",
    topic: "agriculture",
    year: 2024,
    authors: "P. Kundu, U. K. Mallick*",
    title: "Modeling the Analysis for the Exploitation of Fertilizers and Pesticides on Rice Production in Bangladesh",
    venue: "Organic Farming, 10(1): 13–42",
    doi: "https://doi.org/10.56578/of100102",
    citations: 8,
    scopus: true
  },
  {
    id: "J13",
    type: "journal",
    topic: "agriculture",
    year: 2024,
    authors: "P. Kundu, U. K. Mallick*",
    title: "Modeling the Impact of Natural Pesticides on Optimize Guava Nutrients in an Integrated Cultivation",
    venue: "Modeling Earth Systems and Environment (Springer), 10: 2329–2348",
    doi: "https://doi.org/10.1007/s40808-023-01894-0",
    citations: 13,
    scopus: true
  },
  // --- 2023 Journal Articles ---
  {
    id: "J12",
    type: "journal",
    topic: "socio-fluid",
    year: 2023,
    authors: "U. K. Mallick*, M. H. A. Biswas",
    title: "Mathematical Modeling for Optimal Management of Human Resources in Banking Sector of Bangladesh",
    venue: "Journal of Applied Mathematics, 2023: 1321365",
    doi: "https://doi.org/10.1155/2023/1321365",
    citations: 2,
    scopus: true
  },
  {
    id: "J11",
    type: "journal",
    topic: "oncology-biomed",
    year: 2023,
    authors: "M. A. Ullah, U. K. Mallick*",
    title: "Mathematical Modeling and Analysis on the Effects of Surgery and Chemotherapy on Lung Cancer",
    venue: "Journal of Applied Mathematics, 2023: 4201373",
    doi: "https://doi.org/10.1155/2023/4201373",
    citations: 13,
    scopus: true
  },
  {
    id: "J10",
    type: "journal",
    topic: "agriculture",
    year: 2023,
    authors: "B. M. Rakibul Hasan, M. S. Islam, P. Kundu, U. K. Mallick*",
    title: "Modeling the Effects of Algal Bloom on Dissolved Oxygen in Eutrophic Water Bodies",
    venue: "Journal of Mathematics, 2023: 2335570",
    doi: "https://doi.org/10.1155/2023/2335570",
    citations: 41,
    scopus: true
  },
  {
    id: "J09",
    type: "journal",
    topic: "control-disease",
    year: 2023,
    authors: "U. K. Mallick*, A. Rahman, M. H. A. Biswas, M. Samsuzzoha, S. K. Roy",
    title: "An Optimal Immunotherapeutic Treatment of HIV Infections to Regain the Targeted CD4+ T Cell Count: A Boundary Value Problem Approach",
    venue: "Journal of Applied Nonlinear Dynamics, 12(1): 39–51",
    doi: "https://doi.org/10.5890/jand.2023.03.003",
    citations: 4,
    scopus: true
  },
  // --- 2022–2008 Journal Articles ---
  {
    id: "J08",
    type: "journal",
    topic: "agriculture",
    year: 2022,
    authors: "M. A. Ullah, P. Kundu, U. K. Mallick*, B. C. Sarker",
    title: "Mathematical Modeling and Analysis on Wheat Yield in Southwestern Coastal Region of Bangladesh",
    venue: "Khulna University Studies, Special Issue: 584–596",
    citations: 4,
    scopus: false
  },
  {
    id: "J07",
    type: "journal",
    topic: "socio-fluid",
    year: 2020,
    authors: "U. K. Mallick*, M. M. Alam",
    title: "Blood Flow Behaviour in a Straight Vein under the Influence of a Magnetic Field",
    venue: "International Journal of Computational Fluid Dynamics (Taylor & Francis), 34(6): 656–670",
    doi: "https://doi.org/10.1080/10618562.2020.1817903",
    citations: 2,
    scopus: true
  },
  {
    id: "J06",
    type: "journal",
    topic: "control-disease",
    year: 2020,
    authors: "U. K. Mallick*, M. H. A. Biswas",
    title: "Mathematical Approach with Optimal Control: Reduction of Unemployment Problem in Bangladesh",
    venue: "Journal of Applied Nonlinear Dynamics, 9(2): 231–246",
    doi: "https://doi.org/10.5890/jand.2020.06.006",
    citations: 15,
    scopus: true
  },
  {
    id: "J05",
    type: "journal",
    topic: "control-disease",
    year: 2019,
    authors: "M. H. A. Biswas, M. M. Haque, U. K. Mallick",
    title: "Optimal Control Strategy for the Immunotherapeutic Treatment of HIV Infection with State Constraint",
    venue: "Optimal Control, Applications and Methods (Wiley), 40(4): 807–818",
    doi: "https://doi.org/10.1002/oca.2516",
    citations: 36,
    scopus: true
  },
  {
    id: "J04",
    type: "journal",
    topic: "agriculture",
    year: 2018,
    authors: "S. Karmaker, F. Y. Ruhi, U. K. Mallick*",
    title: "Mathematical Analysis of a Model on Guava for Biological Pest Control",
    venue: "Mathematical Modelling of Engineering Problems, 5(4): 427–440",
    doi: "https://doi.org/10.18280/mmep.050420",
    citations: 14,
    scopus: true
  },
  {
    id: "J03",
    type: "journal",
    topic: "control-disease",
    year: 2018,
    authors: "U. K. Mallick*, M. H. A. Biswas",
    title: "Optimal Analysis of Unemployment Model Taking Policies to Control",
    venue: "Advanced Modeling and Optimization, 20(1): 303–312",
    citations: 12,
    scopus: false
  },
  {
    id: "J02",
    type: "journal",
    topic: "socio-fluid",
    year: 2018,
    authors: "H. Mondol, U. K. Mallick, M. H. A. Biswas",
    title: "Mathematical Modeling and Predicting the Current Trends of Human Population Growth in Bangladesh",
    venue: "Advances in Modelling and Analysis A, 55(2): 62–69",
    doi: "https://doi.org/10.18280/ama_a.550204",
    citations: 34,
    scopus: true
  },
  {
    id: "J01",
    type: "journal",
    topic: "socio-fluid",
    year: 2008,
    authors: "M. H. A. Biswas, U. K. Mallick, S. Pervin, A. Islam",
    title: "Curvature Invariants of Spherically Symmetric Schwarzschild Solution without Cosmological Constant",
    venue: "Journal of Applied Sciences Research, 4(1): 16–31",
    scopus: true
  },

  // --- Preprints & Submitted Manuscripts (5) ---
  {
    id: "P05",
    type: "preprint",
    topic: "oncology-biomed",
    year: 2026,
    authors: "A. Akter, M. S. B. S. Efty, U. K. Mallick",
    title: "Modeling the Microenvironmental Dynamics of Adenoid Cystic Carcinoma in Lacrimal Gland with Treatment Intervention",
    venue: "arXiv Preprint (arXiv:2610.18936)",
    url: "https://arxiv.org/abs/2610.18936"
  },
  {
    id: "P04",
    type: "preprint",
    topic: "agriculture",
    year: 2025,
    authors: "P. Kundu, U. K. Mallick",
    title: "Modeling the Prey-Predator Dynamics of Habu Snakes and Mongooses Leading to Ecological Disaster on Amami Oshima Island in Japan",
    venue: "arXiv Preprint (arXiv:2512.12388)",
    url: "https://arxiv.org/abs/2512.12388"
  },
  {
    id: "P03",
    type: "preprint",
    topic: "control-disease",
    year: 2025,
    authors: "U. K. Mallick, J. Ahmed, K. A. Islam, P. Kundu",
    title: "Modeling the Effects of Over and Under Doses Antibiotic Treatment to Bacterial Resistance in Presence of Immune System",
    venue: "arXiv Preprint (arXiv:2509.16687)",
    url: "https://arxiv.org/abs/2509.16687",
    citations: 1
  },
  {
    id: "P02",
    type: "preprint",
    topic: "oncology-biomed",
    year: 2025,
    authors: "U. K. Mallick, P. Kundu, A. Rahman, F. Rahim, A. M. F. Mostofa, M. T. Ahmed",
    title: "Mathematical Model Assessment of Physical Exercise, Stress and Diet on Glucose Level of Type 2 Diabetes in the Presence of Exogenous Insulin",
    venue: "Manuscript Under Review"
  },
  {
    id: "P01",
    type: "preprint",
    topic: "agriculture",
    year: 2025,
    authors: "M. Islam, U. K. Mallick, P. Kundu",
    title: "Mathematical Modeling of Root Growth of Tomato Plant for Nutrient Uptake in Hydroponics",
    venue: "Manuscript Under Review"
  },

  // --- Peer-Reviewed Conference Papers & International Abstracts (5) ---
  {
    id: "C05",
    type: "conference",
    topic: "socio-fluid",
    year: 2021,
    authors: "D. S. A. Aashiqur Reza, M. A. Ullah, U. K. Mallick, M. A. T. Rony",
    title: "A Machine Learning Approach to Identify Customer Attrition for a Long Time Business Planning",
    venue: "IEEE EICT 2021, pp. 1–6",
    doi: "https://doi.org/10.1109/EICT54103.2021.9733713",
    citations: 5,
    scopus: true
  },
  {
    id: "C04",
    type: "conference",
    topic: "control-disease",
    year: 2019,
    authors: "M. H. A. Biswas, U. K. Mallick, M. S. Khatun, K. M. Parves",
    title: "Optimal Control Applied to an Economic Model for Reducing Unemployment Problems in Bangladesh (Best Track Paper Award)",
    venue: "Proceedings of IEOM Bangkok, Thailand, pp. 1990–2000",
    citations: 1,
    scopus: true
  },
  {
    id: "C03",
    type: "conference",
    topic: "control-disease",
    year: 2018,
    authors: "M. H. A. Biswas, U. K. Mallick",
    title: "Advances of HAART to the Immunotherapeutic Treatment of HIV Infection: An Optimal Control Approach",
    venue: "EuroSciCon Infectious Disease and STD-AIDS, Rome, Italy (Apr 26–27, 2018), p. 69"
  },
  {
    id: "C02",
    type: "conference",
    topic: "control-disease",
    year: 2018,
    authors: "M. H. A. Biswas, U. K. Mallick",
    title: "Modeling the Impact of Climate Change on Vector-Borne Disease in Bangladesh",
    venue: "9th Workshop on Dynamical Systems Applied to Biology and Natural Sciences (DSABNS 2018), Turin, Italy (Feb 7–9, 2018)"
  },
  {
    id: "C01",
    type: "conference",
    topic: "control-disease",
    year: 2017,
    authors: "U. K. Mallick, M. H. A. Biswas",
    title: "Optimal Control Strategies Applied to Reduce the Unemployed Population",
    venue: "IEEE Region 10 Humanitarian Technology Conference (R10-HTC 2017), pp. 408–411",
    doi: "https://doi.org/10.1109/R10-HTC.2017.8288986",
    citations: 12,
    scopus: true
  }
];

const CITATION_YEARS = [
  { year: "2018", count: 2 },
  { year: "2019", count: 5 },
  { year: "2020", count: 16 },
  { year: "2021", count: 17 },
  { year: "2022", count: 20 },
  { year: "2023", count: 26 },
  { year: "2024", count: 32 },
  { year: "2025", count: 49 },
  { year: "2026", count: 57 }
];

let currentFilter = "all";
let currentSearch = "";

function formatAuthors(authorsStr) {
  return authorsStr.replace(
    /U\. K\. Mallick\*?/g,
    (match) => `<strong>${match}</strong>`
  );
}

function renderPublications() {
  const container = document.getElementById("publications-container");
  const countEl = document.getElementById("pub-results-count");
  if (!container) return;

  const q = currentSearch.trim().toLowerCase();
  const filtered = PUBLICATIONS.filter((p) => {
    const matchesCat =
      currentFilter === "all" ||
      p.type === currentFilter ||
      p.topic === currentFilter;
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.authors.toLowerCase().includes(q) ||
      p.venue.toLowerCase().includes(q) ||
      String(p.year).includes(q);
    return matchesCat && matchesQuery;
  });

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${PUBLICATIONS.length} works`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div class="timeline-item"><p class="timeline-desc">No publications match your search filter.</p></div>`;
    return;
  }

  container.innerHTML = filtered
    .map((p) => {
      const badgeLabel =
        p.type === "journal"
          ? "Journal Article"
          : p.type === "preprint"
          ? "Preprint / Under Review"
          : "Conference / Abstract";
      const badgeClass = p.type === "preprint" ? "pub-badge preprint" : "pub-badge";
      const linkUrl = p.doi || p.url || "";
      const citeText = `${p.authors} (${p.year}). ${p.title}. ${p.venue}.${linkUrl ? " " + linkUrl : ""}`;

      return `
        <article class="pub-item">
          <div class="pub-meta-top">
            <div>
              <span class="${badgeClass}">[${p.id}] ${badgeLabel}</span>
              ${p.scopus ? `<span class="pub-badge" style="margin-left:4px;">Scopus</span>` : ""}
              ${p.citations ? `<span class="pub-badge" style="margin-left:4px;">Cited: ${p.citations}</span>` : ""}
            </div>
            <span class="pub-year">${p.year}</span>
          </div>
          <h3 class="pub-title">${p.title}</h3>
          <p class="pub-authors">${formatAuthors(p.authors)}</p>
          <p class="pub-venue">${p.venue}</p>
          <div class="pub-links">
            ${
              linkUrl
                ? `<a class="pub-link-btn" href="${linkUrl}" target="_blank" rel="noopener">DOI / Full Text ↗</a>`
                : ""
            }
            <button class="pub-link-btn copy-cite-btn" data-cite="${citeText.replace(/"/g, "&quot;")}" type="button">Copy Citation</button>
          </div>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll(".copy-cite-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.getAttribute("data-cite");
      navigator.clipboard.writeText(text).then(() => {
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1400);
      });
    });
  });
}

function renderCitationChart() {
  const chartEl = document.getElementById("citation-chart");
  if (!chartEl) return;
  const maxVal = Math.max(...CITATION_YEARS.map((d) => d.count));
  chartEl.innerHTML = CITATION_YEARS.map((d) => {
    const pct = Math.max(8, Math.round((d.count / maxVal) * 98));
    return `
      <div class="chart-col" title="${d.year}: ${d.count} citations">
        <span class="chart-count">${d.count}</span>
        <div class="chart-bar" style="height: ${pct}%;"></div>
        <span class="chart-year">${d.year}</span>
      </div>
    `;
  }).join("");
}

const VALID_TABS = ["home", "research", "publications", "grants", "teaching", "contact"];

function switchTab(tabId, updateHash = true) {
  const target = VALID_TABS.includes(tabId) ? tabId : "home";
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `panel-${target}`);
  });
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === target);
  });
  if (updateHash) {
    history.replaceState(null, "", `#!/` + (target === "home" ? "" : `${target}/`));
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function parseHashRoute() {
  const raw = window.location.hash || "";
  const cleaned = raw.replace(/^#!?\/?/, "").replace(/\/+$/, "").toLowerCase();
  if (!cleaned) return "home";
  return VALID_TABS.includes(cleaned) ? cleaned : "home";
}

function initTheme() {
  const saved = localStorage.getItem("ukm_theme");
  const toggleBtn = document.getElementById("theme-toggle");
  if (saved === "light") {
    document.documentElement.removeAttribute("data-theme");
    if (toggleBtn) toggleBtn.textContent = "🌙";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    if (toggleBtn) toggleBtn.textContent = "☀️";
  }
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("ukm_theme", "light");
        toggleBtn.textContent = "🌙";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("ukm_theme", "dark");
        toggleBtn.textContent = "☀️";
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderCitationChart();
  renderPublications();

  // Tab button listeners
  document.querySelectorAll("[data-tab]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(el.getAttribute("data-tab"), true);
    });
  });

  // Publication filter pills
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      currentFilter = pill.getAttribute("data-filter") || "all";
      renderPublications();
    });
  });

  // Search box
  const searchInput = document.getElementById("pub-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value || "";
      renderPublications();
    });
  }

  // Initial route from URL hash (supports #!/research/ style!)
  switchTab(parseHashRoute(), false);
  window.addEventListener("hashchange", () => {
    switchTab(parseHashRoute(), false);
  });
});
