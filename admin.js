/* Admin Dashboard — content editor for portfolio */
(function () {
  "use strict";

  const DEFAULT_PASS = "admin123";
  const AUTH_KEY = "sibgathullah_admin_auth";
  const PASS_KEY = "sibgathullah_admin_pass";
  const DATA_KEY = "sibgathullah_site_data";

  function getPass() {
    return localStorage.getItem(PASS_KEY) || DEFAULT_PASS;
  }

  function getData() {
    try {
      const s = localStorage.getItem(DATA_KEY);
      if (s) return JSON.parse(s);
    } catch (e) {}
    return JSON.parse(JSON.stringify(typeof SITE_DATA !== "undefined" ? SITE_DATA : {}));
  }

  function saveData(data) {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
  }

  let data = getData();

  // ---------- Auth ----------
  const loginWrap = document.getElementById("loginWrap");
  const dashboard = document.getElementById("dashboard");
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");

  function showDashboard() {
    loginWrap.style.display = "none";
    dashboard.classList.add("active");
    populateAll();
  }

  if (sessionStorage.getItem(AUTH_KEY) === "1") {
    showDashboard();
  }

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const pass = document.getElementById("password").value;
    if (pass === getPass()) {
      sessionStorage.setItem(AUTH_KEY, "1");
      loginError.hidden = true;
      showDashboard();
    } else {
      loginError.hidden = false;
    }
  });

  document.getElementById("logout")?.addEventListener("click", () => {
    sessionStorage.removeItem(AUTH_KEY);
    location.reload();
  });

  document.getElementById("viewSite")?.addEventListener("click", () => {
    window.open("../index.html", "_blank");
  });

  // ---------- Sidebar ----------
  document.querySelectorAll(".sidebar button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sidebar button").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("panel-" + btn.dataset.panel)?.classList.add("active");
    });
  });

  // ---------- Helpers ----------
  function field(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value ?? "";
  }

  function val(id) {
    return document.getElementById(id)?.value?.trim() ?? "";
  }

  function listEditor(containerId, items, fields, onChange) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";
    items.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "card";
      const header = document.createElement("div");
      header.className = "card-header";
      header.innerHTML = `<strong>Item ${index + 1}</strong>`;
      const del = document.createElement("button");
      del.className = "btn btn-sm btn-danger";
      del.textContent = "Remove";
      del.onclick = () => {
        items.splice(index, 1);
        onChange();
      };
      header.appendChild(del);
      card.appendChild(header);

      fields.forEach((f) => {
        const wrap = document.createElement("div");
        wrap.className = "field";
        const label = document.createElement("label");
        label.textContent = f.label;
        wrap.appendChild(label);
        let input;
        if (f.type === "textarea") {
          input = document.createElement("textarea");
        } else {
          input = document.createElement("input");
          input.type = f.type || "text";
        }
        input.value = item[f.key] ?? "";
        input.dataset.key = f.key;
        input.dataset.index = index;
        input.addEventListener("input", () => {
          items[index][f.key] = input.value;
        });
        wrap.appendChild(input);
        card.appendChild(wrap);
      });
      container.appendChild(card);
    });
  }

  // ---------- Populate ----------
  function populateAll() {
    const p = data.personal || {};
    field("p-fullName", p.fullName);
    field("p-shortName", p.shortName);
    field("p-tagline", p.tagline);
    field("p-subtitle", p.subtitle);
    field("p-photo", p.photo);
    field("p-email", p.email);
    field("p-hometown", p.hometown);
    field("p-institution", p.institution);
    field("p-department", p.department);
    field("p-degree", p.degree);
    field("p-joinedYear", p.joinedYear);

    const a = data.about || {};
    field("a-intro", a.intro);
    field("a-childhood", a.childhood);
    field("a-journey", a.journey);
    field("a-interests", a.interests);
    field("a-philosophy", a.philosophy);
    field("a-vision", a.vision);

    const v = data.vision || {};
    field("v-headline", v.headline);
    field("v-paragraphs", (v.paragraphs || []).join("\n"));

    const s = data.social || {};
    field("s-linkedin", s.linkedin);
    field("s-twitter", s.twitter);
    field("s-github", s.github);
    field("s-email", s.email);

    renderJourney();
    renderEdu();
    renderCourses();
    renderAch();
    renderResearch();
    renderExp();
    renderSkills();
    renderLangs();
    renderGallery();
    renderMessages();
  }

  function renderJourney() {
    if (!data.journey) data.journey = [];
    listEditor("journeyList", data.journey, [
      { key: "year", label: "Year / period" },
      { key: "title", label: "Title" },
      { key: "description", label: "Description", type: "textarea" }
    ], renderJourney);
  }
  document.getElementById("addJourney")?.addEventListener("click", () => {
    data.journey = data.journey || [];
    data.journey.push({ year: "", title: "", description: "" });
    renderJourney();
  });

  function renderEdu() {
    if (!data.education) data.education = [];
    listEditor("eduList", data.education, [
      { key: "institution", label: "Institution" },
      { key: "location", label: "Location" },
      { key: "department", label: "Department" },
      { key: "degree", label: "Degree / programme" },
      { key: "period", label: "Period" },
      { key: "details", label: "Details", type: "textarea" }
    ], renderEdu);
  }
  document.getElementById("addEdu")?.addEventListener("click", () => {
    data.education = data.education || [];
    data.education.push({ institution: "", location: "", department: "", degree: "", period: "", details: "" });
    renderEdu();
  });

  function renderCourses() {
    if (!data.additionalCourses) data.additionalCourses = [];
    listEditor("courseList", data.additionalCourses, [
      { key: "title", label: "Title" },
      { key: "issuer", label: "Issuer" },
      { key: "year", label: "Year" }
    ], renderCourses);
  }
  document.getElementById("addCourse")?.addEventListener("click", () => {
    data.additionalCourses = data.additionalCourses || [];
    data.additionalCourses.push({ title: "", issuer: "", year: "" });
    renderCourses();
  });

  function renderAch() {
    if (!data.achievements) data.achievements = [];
    listEditor("achList", data.achievements, [
      { key: "category", label: "Category" },
      { key: "title", label: "Title" },
      { key: "description", label: "Description", type: "textarea" }
    ], renderAch);
  }
  document.getElementById("addAch")?.addEventListener("click", () => {
    data.achievements = data.achievements || [];
    data.achievements.push({ category: "", title: "", description: "" });
    renderAch();
  });

  function renderResearch() {
    if (!data.research) data.research = [];
    listEditor("researchList", data.research, [
      { key: "title", label: "Title" },
      { key: "category", label: "Category" },
      { key: "conference", label: "Conference / venue" },
      { key: "date", label: "Date" },
      { key: "abstract", label: "Abstract", type: "textarea" },
      { key: "pdf", label: "PDF path or URL" }
    ], renderResearch);
  }
  document.getElementById("addResearch")?.addEventListener("click", () => {
    data.research = data.research || [];
    data.research.push({ title: "", category: "", conference: "", date: "", abstract: "", pdf: null });
    renderResearch();
  });

  function renderExp() {
    if (!data.experiences) data.experiences = [];
    listEditor("expList", data.experiences, [
      { key: "role", label: "Role" },
      { key: "period", label: "Period" },
      { key: "description", label: "Description", type: "textarea" }
    ], renderExp);
  }
  document.getElementById("addExp")?.addEventListener("click", () => {
    data.experiences = data.experiences || [];
    data.experiences.push({ role: "", period: "", description: "" });
    renderExp();
  });

  function renderSkills() {
    const container = document.getElementById("skillList");
    if (!container) return;
    if (!data.skills) data.skills = [];
    container.innerHTML = "";
    data.skills.forEach((s, index) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<div class="card-header"><strong>Category ${index + 1}</strong></div>`;
      const del = document.createElement("button");
      del.className = "btn btn-sm btn-danger";
      del.textContent = "Remove";
      del.onclick = () => {
        data.skills.splice(index, 1);
        renderSkills();
      };
      card.querySelector(".card-header").appendChild(del);

      const catField = document.createElement("div");
      catField.className = "field";
      catField.innerHTML = "<label>Category name</label>";
      const catInput = document.createElement("input");
      catInput.value = s.category || "";
      catInput.oninput = () => { data.skills[index].category = catInput.value; };
      catField.appendChild(catInput);
      card.appendChild(catField);

      const itemsField = document.createElement("div");
      itemsField.className = "field";
      itemsField.innerHTML = "<label>Skills (comma-separated)</label>";
      const itemsInput = document.createElement("input");
      itemsInput.value = (s.items || []).join(", ");
      itemsInput.oninput = () => {
        data.skills[index].items = itemsInput.value.split(",").map((x) => x.trim()).filter(Boolean);
      };
      itemsField.appendChild(itemsInput);
      card.appendChild(itemsField);
      container.appendChild(card);
    });
  }
  document.getElementById("addSkill")?.addEventListener("click", () => {
    data.skills = data.skills || [];
    data.skills.push({ category: "", items: [] });
    renderSkills();
  });

  function renderLangs() {
    if (!data.languages) data.languages = [];
    listEditor("langList", data.languages, [
      { key: "name", label: "Language" },
      { key: "level", label: "Level" }
    ], renderLangs);
  }
  document.getElementById("addLang")?.addEventListener("click", () => {
    data.languages = data.languages || [];
    data.languages.push({ name: "", level: "" });
    renderLangs();
  });

  function renderGallery() {
    if (!data.gallery) data.gallery = [];
    listEditor("galleryList", data.gallery, [
      { key: "category", label: "Category" },
      { key: "caption", label: "Caption" },
      { key: "src", label: "Image path (e.g. assets/photo1.jpg)" }
    ], renderGallery);
  }
  document.getElementById("addGallery")?.addEventListener("click", () => {
    data.gallery = data.gallery || [];
    data.gallery.push({ category: "Academic Life", caption: "", src: "" });
    renderGallery();
  });

  function renderMessages() {
    const list = document.getElementById("msgList");
    if (!list) return;
    let msgs = [];
    try {
      msgs = JSON.parse(localStorage.getItem("sibgathullah_messages") || "[]");
    } catch (e) {}
    list.innerHTML = "";
    if (!msgs.length) {
      list.innerHTML = "<li class='meta'>No messages yet.</li>";
      return;
    }
    msgs.slice().reverse().forEach((m) => {
      const li = document.createElement("li");
      li.innerHTML = `<div class="meta">${m.date || ""} · ${m.email || ""}</div>
        <strong>${m.name || ""}</strong> — ${m.subject || "(no subject)"}<br/>
        <span style="color:var(--muted)">${m.message || ""}</span>`;
      list.appendChild(li);
    });
  }
  document.getElementById("clearMsgs")?.addEventListener("click", () => {
    localStorage.removeItem("sibgathullah_messages");
    renderMessages();
  });

  // ---------- Collect & Save ----------
  function collectFromForms() {
    data.personal = {
      fullName: val("p-fullName"),
      shortName: val("p-shortName"),
      tagline: val("p-tagline"),
      subtitle: val("p-subtitle"),
      photo: val("p-photo"),
      email: val("p-email"),
      hometown: val("p-hometown"),
      institution: val("p-institution"),
      department: val("p-department"),
      degree: val("p-degree"),
      joinedYear: val("p-joinedYear"),
      location: (data.personal && data.personal.location) || ""
    };
    data.about = {
      intro: val("a-intro"),
      childhood: val("a-childhood"),
      journey: val("a-journey"),
      interests: val("a-interests"),
      philosophy: val("a-philosophy"),
      vision: val("a-vision")
    };
    data.vision = {
      headline: val("v-headline"),
      paragraphs: val("v-paragraphs").split("\n").map((x) => x.trim()).filter(Boolean)
    };
    data.social = {
      linkedin: val("s-linkedin"),
      twitter: val("s-twitter"),
      github: val("s-github"),
      email: val("s-email")
    };
    // lists already mutated in place
  }

  document.getElementById("saveAll")?.addEventListener("click", () => {
    collectFromForms();
    saveData(data);
    const status = document.getElementById("saveStatus");
    if (status) {
      status.hidden = false;
      setTimeout(() => { status.hidden = true; }, 4000);
    }
  });

  document.getElementById("exportData")?.addEventListener("click", () => {
    collectFromForms();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "sibgathullah-site-data.json";
    a.click();
  });

  document.getElementById("setPass")?.addEventListener("click", () => {
    const p1 = document.getElementById("newPass").value;
    const p2 = document.getElementById("newPass2").value;
    const err = document.getElementById("passError");
    const ok = document.getElementById("passOk");
    err.hidden = true;
    ok.hidden = true;
    if (!p1 || p1.length < 6) {
      err.textContent = "Password must be at least 6 characters.";
      err.hidden = false;
      return;
    }
    if (p1 !== p2) {
      err.textContent = "Passwords do not match.";
      err.hidden = false;
      return;
    }
    localStorage.setItem(PASS_KEY, p1);
    ok.hidden = false;
    document.getElementById("newPass").value = "";
    document.getElementById("newPass2").value = "";
  });
})();
