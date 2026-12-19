/**
 * JEEVANA KARANI - PORTFOLIO INTERACTIVITY
 * Clean Vanilla JavaScript
 */

// Additional Projects Data
const additionalProjects = [
  {
    id: 1,
    title: "Driving School Web Platform",
    category: "web",
    categoryLabel: "Web & Full Stack",
    stat: "Full-Stack • Booking Flow",
    image: "./images/projects/driving-school.png",
    description: "Full-stack booking and scheduling application for driving institutions with student progress tracking and test slot management.",
    tech: ["JavaScript", "HTML5", "CSS3", "Backend"],
    gitUrl: "https://github.com/JeevanaMohanKarani/Driving-School"
  },
  {
    id: 2,
    title: "Explainable AI Customer Churn",
    category: "ai",
    categoryLabel: "Machine Learning / XAI",
    stat: "SHAP / LIME • Feature Attribution",
    image: "./images/projects/explainable-churn.png",
    description: "Predictive classification model paired with SHAP/LIME feature importance to explain factors driving subscriber attrition.",
    tech: ["Python", "scikit-learn", "XAI", "Pandas"],
    gitUrl: "https://github.com/JeevanaMohanKarani/explainable-ai-churn"
  },
  {
    id: 3,
    title: "Exploratory Data Analysis Suite",
    category: "iot",
    categoryLabel: "Data Analytics",
    stat: "300 Rows • 5 Features • IQR Outliers",
    image: "./images/projects/correlation_heatmap.png",
    description: "Statistical distributions, correlation matrices, and automated outlier detection pipelines on multivariate business datasets.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    gitUrl: "https://github.com/JeevanaMohanKarani/exploratory-data-analysis-suite"
  },
  {
    id: 4,
    title: "Cloud Telemetry & Sensor Logger",
    category: "iot",
    categoryLabel: "IoT / Cloud",
    stat: "40 Packets • 2 Alerts • SQLite",
    image: "./images/projects/water-monitoring.png",
    description: "Microcontroller telemetry ingestion pipeline streaming sensor parameters to cloud storage with automated anomaly alerts.",
    tech: ["IoT", "AWS Cloud", "Python", "SQLite"],
    gitUrl: "https://github.com/JeevanaMohanKarani/cloud-telemetry-sensor-logger"
  },
  {
    id: 5,
    title: "Algorithm & Data Structures Toolkit",
    category: "web",
    categoryLabel: "Core Algorithms",
    stat: "4 Modules • BFS/DFS/DP/AVL",
    image: null,
    description: "High-performance implementations of graph traversals, dynamic programming algorithms, and custom memory trees in C & Java.",
    tech: ["C Language", "Java", "Data Structures"],
    gitUrl: "https://github.com/JeevanaMohanKarani/algorithm-data-structures-toolkit"
  },
  {
    id: 6,
    title: "MATLAB Computational Modeling",
    category: "ai",
    categoryLabel: "Computational Modeling",
    stat: "0.641 → 0.105 RMSE (-83.7%)",
    image: "./images/projects/signal_spectrum.png",
    description: "Signal processing, matrix calculus, and mathematical simulation scripts completed under MathWorks Onramp certifications.",
    tech: ["MATLAB", "Linear Algebra", "Simulations"],
    gitUrl: "https://github.com/JeevanaMohanKarani/matlab-computational-modeling"
  }
];

// Prevent automatic scroll restoration when opening without a section hash
if ("scrollRestoration" in history && !window.location.hash) {
  history.scrollRestoration = "manual";
}

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  if (!window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
  initThemeToggle();
  initMobileMenu();
  initProjectsFilter();
  initPreviewModeToggles();
  initProjectCharts();
  initCopyEmail();
  initContactForm();
  initScrollHighlight();
});

/* --- Theme Toggle (Dark / Light) --- */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  
  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem("jk_theme") || "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme, themeIcon);

  toggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("jk_theme", nextTheme);
    updateThemeIcon(nextTheme, themeIcon);
  });
}

function updateThemeIcon(theme, iconElement) {
  if (!iconElement) return;
  if (theme === "light") {
    iconElement.className = "fa-solid fa-sun";
  } else {
    iconElement.className = "fa-solid fa-moon";
  }
}

/* --- Mobile Menu Drawer --- */
function initMobileMenu() {
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (mobileMenu) {
        mobileMenu.classList.remove("open");
      }
    });
  });
}

/* --- Additional Projects Filtering --- */
function initProjectsFilter() {
  const grid = document.getElementById("more-projects-grid");
  const filterTabs = document.querySelectorAll(".filter-tab");
  
  if (!grid) return;

  function renderProjects(filter = "all") {
    const filtered = filter === "all" 
      ? additionalProjects 
      : additionalProjects.filter(p => p.category === filter);

    grid.innerHTML = "";

    filtered.forEach(project => {
      const card = document.createElement("div");
      card.className = "mini-project-card";
      
      const techBadges = project.tech.map(t => `<span class="tech-pill">${t}</span>`).join(" ");

      const isProfileUrl = project.gitUrl === "https://github.com/JeevanaMohanKarani";
      const linkLabel = isProfileUrl ? "GitHub Profile" : "Repository";
      const thumbHtml = project.image
        ? `<div class="mini-card-thumb"><img src="${project.image}" alt="${project.title}" loading="lazy"></div>`
        : "";
      const statHtml = project.stat
        ? `<div class="mini-card-stat">${project.stat}</div>`
        : "";

      card.innerHTML = `
        ${thumbHtml}
        <div class="mini-card-top">
          <span class="mini-card-category">${project.categoryLabel}</span>
          <h4 class="mini-card-title">${project.title}</h4>
          ${statHtml}
          <p class="mini-card-desc">${project.description}</p>
        </div>
        <div class="project-tech-tags" style="margin-bottom: 1rem;">
          ${techBadges}
        </div>
        <div class="mini-card-bottom">
          <a href="${project.gitUrl}" target="_blank" rel="noopener noreferrer" class="mini-link">
            <span>${linkLabel}</span>
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // Initial render
  renderProjects("all");

  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      filterTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.getAttribute("data-filter");
      renderProjects(filter);
    });
  });
}

/* --- Copy Email to Clipboard --- */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyIcon = document.getElementById("copy-icon");
  const copyText = document.getElementById("copy-text");
  const email = "jeevanakarani06@gmail.com";

  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyIcon.className = "fa-solid fa-check";
      copyText.textContent = "Copied!";
      copyBtn.style.backgroundColor = "var(--accent-primary)";
      copyBtn.style.color = "#0B0C10";

      setTimeout(() => {
        copyIcon.className = "fa-regular fa-copy";
        copyText.textContent = "Copy";
        copyBtn.style.backgroundColor = "";
        copyBtn.style.color = "";
      }, 2000);
    } catch (err) {
      // Fallback
      window.location.href = `mailto:${email}`;
    }
  });
}

/* --- Contact Form Handling --- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
      if (status) {
        status.className = "form-status error";
        status.textContent = "Please fill in all fields.";
      }
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
    }
    if (status) {
      status.className = "form-status";
      status.textContent = "Transmitting message...";
    }

    try {
      const istTime = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }) + ' (IST)';

      const formData = new FormData();
      formData.append("Name", name);
      formData.append("Email", email);
      formData.append("Subject", subject);
      formData.append("Message", message);
      formData.append("Submitted_At_IST", istTime);
      formData.append("_subject", `Portfolio Inquiry: ${subject} [${istTime}]`);
      formData.append("_captcha", "false");
      formData.append("_template", "table");

      const response = await fetch("https://formsubmit.co/ajax/portfolio9963@gmail.com", {
        method: "POST",
        headers: {
          "Accept": "application/json"
        },
        body: formData
      });

      const data = await response.json();

      if (response.ok && (data.success === "true" || data.success === true)) {
        if (status) {
          status.className = "form-status success";
          status.textContent = "✓ Message sent successfully!";
        }
        form.reset();
      } else {
        if (status) {
          status.className = "form-status error";
          status.textContent = "Unable to send message right now. Please email jeevanakarani06@gmail.com directly.";
        }
      }
    } catch (err) {
      if (status) {
        status.className = "form-status error";
        status.textContent = "Network error while sending. Please email jeevanakarani06@gmail.com directly.";
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
      }
    }
  });
}

/* --- Scroll Spy Navigation Highlight --- */
function initScrollHighlight() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

/* --- Selected Work Chart / Preview Toggle --- */
function initPreviewModeToggles() {
  const cards = document.querySelectorAll("[data-preview-card]");
  cards.forEach(card => {
    const buttons = card.querySelectorAll(".preview-mode-btn");
    const chartPane = card.querySelector(".preview-chart-pane");
    const imagePane = card.querySelector(".preview-image-pane");

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-mode");
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        if (mode === "chart") {
          chartPane.classList.add("active");
          imagePane.classList.remove("active");
        } else {
          imagePane.classList.add("active");
          chartPane.classList.remove("active");
        }
      });
    });
  });
}

/* --- Statistical Project Visuals (Chart.js) --- */
function initProjectCharts() {
  if (typeof Chart === "undefined") return;

  const isLight = () => document.documentElement.getAttribute("data-theme") === "light";
  const getPalette = () => ({
    text: isLight() ? "#475569" : "#9CA3AF",
    grid: isLight() ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.07)",
    accent: isLight() ? "#059669" : "#10B981",
    accentSoft: isLight() ? "rgba(5, 150, 105, 0.22)" : "rgba(16, 185, 129, 0.25)",
    secondary: isLight() ? "#64748B" : "#6B7280",
  });

  const p = getPalette();
  const charts = [];

  // Selected Work Card 1: CNN Damage Detection (92% Val Accuracy)
  const w1 = document.getElementById("workChart1");
  if (w1) {
    charts.push(new Chart(w1, {
      type: "doughnut",
      data: {
        labels: ["Validated Predictions (92%)", "Residual Error (8%)"],
        datasets: [{
          data: [92, 8],
          backgroundColor: [p.accent, "rgba(239, 68, 68, 0.28)"],
          borderColor: [p.accent, "#EF4444"],
          borderWidth: 1.5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "66%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: p.text, font: { family: "JetBrains Mono", size: 11 } }
          },
          title: {
            display: true,
            text: "CNN Damage Classification (92% Val Acc.)",
            color: p.text,
            font: { family: "JetBrains Mono", size: 11 }
          }
        }
      }
    }));
  }

  // Selected Work Card 2: Real-Time CV (24 FPS, <5% Deviation)
  const w2 = document.getElementById("workChart2");
  if (w2) {
    charts.push(new Chart(w2, {
      type: "bar",
      data: {
        labels: ["Stream Rate (FPS)", "Spatial Precision (%)", "Max Deviation (%)"],
        datasets: [{
          data: [24, 95, 5],
          backgroundColor: [p.accentSoft, p.accentSoft, "rgba(245, 158, 11, 0.28)"],
          borderColor: [p.accent, p.accent, "#F59E0B"],
          borderWidth: 1.5,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: "Real-Time CV Pipeline (24 FPS • <5% Error)",
            color: p.text,
            font: { family: "JetBrains Mono", size: 11 }
          }
        },
        scales: {
          x: { ticks: { color: p.text, font: { family: "JetBrains Mono", size: 10 } }, grid: { display: false } },
          y: { beginAtZero: true, max: 100, ticks: { color: p.text }, grid: { color: p.grid } }
        }
      }
    }));
  }

  // Selected Work Card 3: RAG PDF Chatbot (Pipeline Architecture)
  const w3 = document.getElementById("workChart3");
  if (w3) {
    charts.push(new Chart(w3, {
      type: "bar",
      data: {
        labels: ["PDF Chunking", "Vector Embed", "Cosine Search", "Cited Answer"],
        datasets: [{
          label: "Pipeline Stage",
          data: [1, 2, 3, 4],
          backgroundColor: p.accentSoft,
          borderColor: p.accent,
          borderWidth: 1.5,
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: "RAG Grounded Retrieval Pipeline (4 Stages)",
            color: p.text,
            font: { family: "JetBrains Mono", size: 11 }
          },
          tooltip: {
            callbacks: { label: (ctx) => `Stage ${ctx.parsed.x} of 4` }
          }
        },
        scales: {
          x: { beginAtZero: true, max: 4, ticks: { stepSize: 1, color: p.text }, grid: { color: p.grid } },
          y: { ticks: { color: p.text, font: { family: "JetBrains Mono", size: 10 } }, grid: { display: false } }
        }
      }
    }));
  }

  // Selected Work Card 4: AquaSense IoT Telemetry (Thresholds & Drop Cut)
  const w4 = document.getElementById("workChart4");
  if (w4) {
    charts.push(new Chart(w4, {
      type: "bar",
      data: {
        labels: ["pH Safe Max", "Temp Max (°C)", "Drop Rate Cut (%)"],
        datasets: [{
          data: [8.5, 42, 15],
          backgroundColor: ["rgba(59, 130, 246, 0.28)", "rgba(245, 158, 11, 0.28)", p.accentSoft],
          borderColor: ["#3B82F6", "#F59E0B", p.accent],
          borderWidth: 1.5,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: "IoT Sensor Thresholds & -15% Drop Rate",
            color: p.text,
            font: { family: "JetBrains Mono", size: 11 }
          }
        },
        scales: {
          x: { ticks: { color: p.text, font: { family: "JetBrains Mono", size: 10 } }, grid: { display: false } },
          y: { beginAtZero: true, ticks: { color: p.text }, grid: { color: p.grid } }
        }
      }
    }));
  }

  const benchmarkCtx = document.getElementById("benchmarkChart");
  const signalCtx = document.getElementById("signalChart");
  if (benchmarkCtx) {
    charts.push(new Chart(benchmarkCtx, {
      type: "bar",
      data: {
        labels: [
          "CNN Damage Acc.",
          "Signal Noise Cut",
          "Asset Pipeline Cut",
          "CLS Shift Cut",
          "Retention Lift"
        ],
        datasets: [{
          label: "Measured %",
          data: [92.0, 83.7, 40.0, 30.0, 25.0],
          backgroundColor: p.accentSoft,
          borderColor: p.accent,
          borderWidth: 1.5,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.parsed.y}%`
            }
          }
        },
        scales: {
          x: {
            ticks: { color: p.text, font: { family: "JetBrains Mono", size: 11 } },
            grid: { display: false }
          },
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { color: p.text, callback: (v) => `${v}%` },
            grid: { color: p.grid }
          }
        }
      }
    }));
  }

  if (signalCtx) {
    charts.push(new Chart(signalCtx, {
      type: "bar",
      data: {
        labels: ["Raw Noisy RMSE", "Filtered LPF RMSE", "IoT Drop Cut (%)"],
        datasets: [
          {
            label: "Measured Value",
            data: [0.6413, 0.1048, 0.15],
            backgroundColor: [
              "rgba(239, 68, 68, 0.35)",
              p.accentSoft,
              "rgba(59, 130, 246, 0.3)"
            ],
            borderColor: ["#EF4444", p.accent, "#3B82F6"],
            borderWidth: 1.5,
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            ticks: { color: p.text, font: { family: "JetBrains Mono", size: 11 } },
            grid: { display: false }
          },
          y: {
            beginAtZero: true,
            ticks: { color: p.text },
            grid: { color: p.grid }
          }
        }
      }
    }));
  }

  // Sync chart theme on toggle
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      setTimeout(() => {
        const next = getPalette();
        charts.forEach(chart => {
          if (chart.options.scales?.x) chart.options.scales.x.ticks.color = next.text;
          if (chart.options.scales?.y) {
            chart.options.scales.y.ticks.color = next.text;
            chart.options.scales.y.grid.color = next.grid;
          }
          if (chart.options.plugins?.legend?.labels) {
            chart.options.plugins.legend.labels.color = next.text;
          }
          if (chart.options.plugins?.title) {
            chart.options.plugins.title.color = next.text;
          }
          chart.update();
        });
      }, 20);
    });
  }
}
