/* ============================================================
   Muhammad Sibgathullah — Portfolio Main Script
   ============================================================ */

(function () {
  "use strict";

  // Load data (prefer localStorage override from Admin, else SITE_DATA)
  function getData() {
    try {
      const saved = localStorage.getItem("sibgathullah_site_data");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return typeof SITE_DATA !== "undefined" ? SITE_DATA : {};
  }

  const data = getData();

  // ---------- Theme ----------
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("sibgathullah_theme", theme);
    if (theme === "dark") {
      iconSun.classList.add("hidden");
      iconMoon.classList.remove("hidden");
    } else {
      iconMoon.classList.add("hidden");
      iconSun.classList.remove("hidden");
    }
  }

  // Default is premium pure black. Light mode is the alternate.
  const savedTheme = localStorage.getItem("sibgathullah_theme") || "dark";
  applyTheme(savedTheme);

  themeToggle?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // ---------- Navbar ----------
  const navbar = document.getElementById("navbar");
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 40);
  });

  menuBtn?.addEventListener("click", () => {
    navLinks?.classList.toggle("open");
  });

  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll("section[id]");
  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      const link = navLinks?.querySelector(`a[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) link.classList.add("active");
        else link.classList.remove("active");
      }
    });
  }
  window.addEventListener("scroll", updateActiveNav);

  // ---------- Render helpers ----------
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === "className") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "html") node.innerHTML = v;
      else node.setAttribute(k, v);
    });
    children.forEach((c) => {
      if (typeof c === "string") node.appendChild(document.createTextNode(c));
      else if (c) node.appendChild(c);
    });
    return node;
  }

  // ---------- Hero ----------
  function renderHero() {
    const p = data.personal || {};
    const nameEl = document.getElementById("heroName");
    const tagEl = document.getElementById("heroTagline");
    const subEl = document.getElementById("heroSub");
    const photoEl = document.getElementById("heroPhoto");
    if (nameEl) nameEl.textContent = p.fullName || "Muhammad Sibgathullah";
    if (tagEl) tagEl.textContent = p.tagline || "";
    if (subEl) subEl.textContent = p.subtitle || "";
    if (photoEl && p.photo) photoEl.src = p.photo;

    const statsRow = document.getElementById("statsRow");
    if (statsRow && data.stats) {
      statsRow.innerHTML = "";
      data.stats.forEach((s) => {
        const item = el("div", { className: "stat-item" }, [
          el("div", { className: "stat-value", "data-target": String(s.value) }, [
            document.createTextNode("0")
          ]),
          el("div", { className: "stat-label", text: s.label })
        ]);
        // append suffix via data
        item.querySelector(".stat-value").dataset.suffix = s.suffix || "";
        statsRow.appendChild(item);
      });
      animateStats();
    }
  }

  function animateStats() {
    const counters = document.querySelectorAll(".stat-value[data-target]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          const suffix = el.dataset.suffix || "";
          const duration = 1400;
          const start = performance.now();
          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            el.textContent = current + suffix;
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target + suffix;
          }
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => observer.observe(c));
  }

  // ---------- About ----------
  function renderAbout() {
    const grid = document.getElementById("aboutGrid");
    if (!grid || !data.about) return;
    const blocks = [
      { title: "Background", text: data.about.intro },
      { title: "Early Life", text: data.about.childhood },
      { title: "Journey to DHIU", text: data.about.journey },
      { title: "Interests & Philosophy", text: data.about.interests + " " + (data.about.philosophy || "") },
      { title: "Vision", text: data.about.vision }
    ];
    grid.innerHTML = "";
    blocks.forEach((b) => {
      if (!b.text) return;
      const card = el("div", { className: "card about-block fade-in" }, [
        el("h3", { text: b.title }),
        el("p", { text: b.text })
      ]);
      grid.appendChild(card);
    });
  }

  // ---------- Journey ----------
  function renderJourney() {
    const timeline = document.getElementById("timeline");
    if (!timeline || !data.journey) return;
    timeline.innerHTML = "";
    data.journey.forEach((item) => {
      const node = el("div", { className: "timeline-item fade-in" }, [
        el("div", { className: "timeline-year", text: item.year }),
        el("h3", { text: item.title }),
        el("p", { text: item.description })
      ]);
      timeline.appendChild(node);
    });
  }

  // ---------- Education ----------
  function renderEducation() {
    const grid = document.getElementById("educationGrid");
    if (grid && data.education) {
      grid.innerHTML = "";
      data.education.forEach((edu) => {
        const card = el("div", { className: "card edu-card fade-in" }, [
          el("div", { className: "period", text: edu.period }),
          el("div", { className: "institution", text: edu.institution }),
          el("div", { className: "dept", text: edu.department + (edu.location ? " · " + edu.location : "") }),
          el("div", { className: "details", text: edu.details || edu.degree })
        ]);
        grid.appendChild(card);
      });
    }
    const courses = document.getElementById("coursesGrid");
    if (courses && data.additionalCourses) {
      courses.innerHTML = "";
      data.additionalCourses.forEach((c) => {
        const card = el("div", { className: "card fade-in" }, [
          el("h3", { text: c.title, style: "font-size:1rem;margin-bottom:0.35rem" }),
          el("p", { text: c.issuer + (c.year ? " · " + c.year : ""), style: "color:var(--text-muted);font-size:0.85rem" })
        ]);
        courses.appendChild(card);
      });
    }
  }

  // ---------- Achievements ----------
  function renderAchievements() {
    const grid = document.getElementById("achievementsGrid");
    if (!grid || !data.achievements) return;
    grid.innerHTML = "";
    data.achievements.forEach((a) => {
      const card = el("div", { className: "card ach-card fade-in" }, [
        el("div", { className: "category", text: a.category }),
        el("h3", { text: a.title }),
        el("p", { text: a.description })
      ]);
      grid.appendChild(card);
    });
  }

  // ---------- Research ----------
  function renderResearch() {
    const grid = document.getElementById("researchGrid");
    if (!grid || !data.research) return;
    grid.innerHTML = "";
    data.research.forEach((r) => {
      const meta = el("div", { className: "research-meta" }, [
        el("span", { text: r.category || "" }),
        el("span", { text: r.conference || "" }),
        el("span", { text: r.date || "" })
      ]);
      const children = [
        el("h3", { text: r.title, style: "font-size:1.05rem" }),
        meta,
        el("p", { className: "abstract", text: r.abstract || "" })
      ];
      if (r.pdf) {
        children.push(
          el("a", { href: r.pdf, className: "btn btn-outline", style: "align-self:start;margin-top:0.5rem;padding:0.5rem 1rem;font-size:0.8rem", target: "_blank", rel: "noopener" }, [
            document.createTextNode("Download PDF")
          ])
        );
      }
      const card = el("div", { className: "card research-card fade-in" }, children);
      grid.appendChild(card);
    });
  }

  // ---------- Experiences ----------
  function renderExperiences() {
    const grid = document.getElementById("experiencesGrid");
    if (!grid || !data.experiences) return;
    grid.innerHTML = "";
    data.experiences.forEach((e) => {
      const card = el("div", { className: "card fade-in" }, [
        el("div", { className: "period", text: e.period, style: "font-size:0.8rem;color:var(--gold);font-weight:500;margin-bottom:0.35rem" }),
        el("h3", { text: e.role, style: "margin-bottom:0.5rem;font-size:1.05rem" }),
        el("p", { text: e.description, style: "color:var(--text-secondary);font-size:0.9rem" })
      ]);
      grid.appendChild(card);
    });
  }

  // ---------- Skills ----------
  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid || !data.skills) return;
    grid.innerHTML = "";
    data.skills.forEach((s) => {
      const list = el("ul");
      (s.items || []).forEach((item) => list.appendChild(el("li", { text: item })));
      const card = el("div", { className: "card skill-cat fade-in" }, [
        el("h3", { text: s.category }),
        list
      ]);
      grid.appendChild(card);
    });
  }

  // ---------- Languages ----------
  function renderLanguages() {
    const grid = document.getElementById("languagesGrid");
    if (!grid || !data.languages) return;
    grid.innerHTML = "";
    data.languages.forEach((l) => {
      const card = el("div", { className: "card lang-card fade-in" }, [
        el("div", { className: "name", text: l.name }),
        el("div", { className: "level", text: l.level })
      ]);
      grid.appendChild(card);
    });
  }

  // ---------- Vision ----------
  function renderVision() {
    const box = document.getElementById("visionBox");
    if (!box || !data.vision) return;
    box.innerHTML = "";
    box.appendChild(el("h2", { text: data.vision.headline || "My Vision" }));
    (data.vision.paragraphs || []).forEach((p) => {
      box.appendChild(el("p", { text: p }));
    });
  }

  // ---------- Gallery ----------
  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    if (!grid || !data.gallery) return;
    grid.innerHTML = "";
    data.gallery.forEach((g) => {
      const placeholder = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='450'%3E%3Crect fill='%23e2e8f0' width='600' height='450'/%3E%3Ctext x='50%25' y='48%25' text-anchor='middle' fill='%2364748b' font-family='system-ui' font-size='16'%3E${encodeURIComponent(g.category)}%3C/text%3E%3Ctext x='50%25' y='56%25' text-anchor='middle' fill='%2394a3b8' font-family='system-ui' font-size='13'%3EReplace with photo%3C/text%3E%3C/svg%3E`;
      const img = el("img", {
        src: g.src || placeholder,
        alt: g.caption || g.category,
        loading: "lazy"
      });
      img.onerror = function () { this.src = placeholder; };
      const item = el("div", {
        className: "gallery-item fade-in",
        "data-category": g.category
      }, [
        img,
        el("div", { className: "overlay" }, [
          el("span", { className: "caption", text: g.caption || g.category })
        ])
      ]);
      grid.appendChild(item);
    });

    // Filters
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;
        grid.querySelectorAll(".gallery-item").forEach((item) => {
          if (filter === "all" || item.dataset.category === filter) {
            item.style.display = "";
          } else {
            item.style.display = "none";
          }
        });
      });
    });
  }

  // ---------- Contact ----------
  function renderContact() {
    const links = document.getElementById("contactLinks");
    if (!links) return;
    const s = data.social || {};
    const p = data.personal || {};
    const items = [
      { label: p.email || "Email", href: s.email || ("mailto:" + (p.email || "")), icon: "✉" },
      { label: "LinkedIn", href: s.linkedin || "#", icon: "in" },
      { label: "𝕏 / Twitter", href: s.twitter || "#", icon: "𝕏" },
      { label: "GitHub", href: s.github || "#", icon: "⌥" }
    ];
    links.innerHTML = "";
    items.forEach((i) => {
      if (!i.href || i.href === "#") return;
      const a = el("a", { href: i.href, target: i.href.startsWith("mailto") ? undefined : "_blank", rel: "noopener" }, [
        document.createTextNode(i.icon + "  " + i.label)
      ]);
      links.appendChild(a);
    });
  }

  // Contact form (demo — stores in localStorage and shows confirmation)
  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
      date: new Date().toISOString()
    };
    try {
      const existing = JSON.parse(localStorage.getItem("sibgathullah_messages") || "[]");
      existing.push(payload);
      localStorage.setItem("sibgathullah_messages", JSON.stringify(existing));
    } catch (err) {}
    if (status) {
      status.textContent = "Thank you. Your message has been recorded. (Demo mode — connect a backend or form service for live delivery.)";
    }
    form.reset();
  });

  // ---------- Fade-in on scroll ----------
  function setupFadeIn() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
  }

  // ---------- Year ----------
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Init ----------
  renderHero();
  renderAbout();
  renderJourney();
  renderEducation();
  renderAchievements();
  renderResearch();
  renderExperiences();
  renderSkills();
  renderLanguages();
  renderVision();
  renderGallery();
  renderContact();
  setupFadeIn();
})();
