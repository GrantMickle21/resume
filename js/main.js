/**
 * main.js — renders the content from content.js and wires up interactivity:
 *   1. Theme toggle (light/dark, remembered per visitor)
 *   2. Controller screen in the hero (typing intro, button previews)
 *   3. Skill filter that highlights matching experience and projects
 *   4. Expand/collapse for experience workstreams
 *   5. Live Modrinth download counts (with saved fallback numbers)
 *   6. Copy-email button
 *
 * No libraries or build step: this file runs as-is on GitHub Pages.
 */
(function () {
  "use strict";

  const data = window.RESUME;
  const $ = (selector) => document.querySelector(selector);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Escape text before putting it into HTML strings. */
  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Announce a short message to screen readers. */
  function announce(message) {
    const region = $("#announcer");
    region.textContent = "";
    // Small delay so repeated identical messages are still read out.
    setTimeout(() => { region.textContent = message; }, 50);
  }

  // Map every skill name to its group's color so tags can be colored anywhere.
  const skillColor = {};
  data.skillGroups.forEach((group) => {
    group.skills.forEach((skill) => { skillColor[skill] = group.color; });
  });

  /** Build the small list of skill tags shown under a workstream or project. */
  function tagList(skills) {
    if (!skills || !skills.length) return "";
    const items = skills
      .map((s) => `<li data-color="${esc(skillColor[s] || "teal")}" data-skill="${esc(s)}">${esc(s)}</li>`)
      .join("");
    return `<ul class="tag-list" aria-label="Skills used">${items}</ul>`;
  }

  // Icons used on project rows that don't have their own artwork.
  const glyphs = {
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l1 14H5L6 7Zm3 0V6a3 3 0 0 1 6 0v1h-2V6a1 1 0 0 0-2 0v1H9Z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>',
  };
  const chevron = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  /* ======================================================================
     Rendering
     ====================================================================== */

  function renderHero() {
    const p = data.person;
    $("#hero-name").textContent = p.name;
    $("#hero-role").textContent = `${p.role} at ${p.company}`;
    $("#hero-intro").textContent = p.intro;
    $("#hero-links").innerHTML = `
      <li><a class="pill-link primary" href="#experience">See my work</a></li>
      <li><a class="pill-link" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
      <li><a class="pill-link" href="${esc(p.links.github)}" target="_blank" rel="noopener">GitHub</a></li>`;
  }

  function renderSkills() {
    $("#skill-groups").innerHTML = data.skillGroups
      .map((group) => `
        <div class="skill-group" data-color="${esc(group.color)}">
          <h3>${esc(group.label)}</h3>
          <ul class="chips">
            ${group.skills
              .map((s) => `<li><button class="chip" type="button" aria-pressed="false" data-skill="${esc(s)}">${esc(s)}</button></li>`)
              .join("")}
          </ul>
        </div>`)
      .join("");
  }

  function renderExperience() {
    $("#experience-list").innerHTML = data.experience
      .map((job) => {
        const roles = job.roles
          .map((r) => `
            <li>
              <span class="role-title">${esc(r.title)}</span><br>
              <span class="role-dates">${esc(r.start)} – ${esc(r.end)}</span>
            </li>`)
          .join("");

        const workstreams = (job.workstreams || [])
          .map((w) => `
            <details class="workstream filterable" data-color="${esc(w.color)}" data-skills="${esc(w.skills.join("|"))}">
              <summary>
                <span class="marker" aria-hidden="true"></span>
                <span><span class="ws-title">${esc(w.title)}</span><span class="ws-summary">${esc(w.summary)}</span></span>
                <span class="ws-period">${esc(w.period)}</span>
                ${chevron}
              </summary>
              <div class="ws-body">
                <ul class="points">${w.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
                ${tagList(w.skills)}
              </div>
            </details>`)
          .join("");

        // Jobs without workstreams are filtered as a whole; jobs with
        // workstreams are filtered row by row instead.
        const filterWholeJob = !workstreams;
        const jobAttrs = filterWholeJob
          ? `class="job filterable" data-skills="${esc((job.skills || []).join("|"))}"`
          : `class="job"`;

        return `
          <article ${jobAttrs}>
            <div class="job-meta">
              <h3>${esc(job.company)}</h3>
              ${job.location ? `<p class="location">${esc(job.location)}</p>` : ""}
            </div>
            <div class="job-body">
              <ol class="roles" aria-label="Roles, most recent first">${roles}</ol>
              <p class="job-summary">${esc(job.summary)}</p>
              ${workstreams ? `<div class="workstreams">${workstreams}</div>` : tagList(job.skills)}
            </div>
          </article>`;
      })
      .join("");
  }

  /** Format a download count like "12,324 downloads". */
  function formatDownloads(n) {
    return `${Number(n).toLocaleString("en-US")} downloads`;
  }

  /**
   * The list of packs inside a "packCollection" card. Each pack gets its icon,
   * a live download count, a description, and one link per Modrinth project.
   */
  function packList(packs) {
    const items = packs
      .map((pk) => {
        const slugs = pk.links.map((l) => l.slug);
        const links = pk.links
          .map((l) => `<li><a href="https://modrinth.com/project/${esc(l.slug)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`)
          .join("");
        return `
          <li class="pack">
            <img class="pack-icon" src="${esc(pk.icon)}" alt="" width="56" height="56" loading="lazy">
            <div>
              <h5 class="pack-title">${esc(pk.title)}</h5>
              <p class="pack-dl" data-modrinth="${esc(slugs.join(","))}">${formatDownloads(pk.fallbackDownloads)}</p>
              <p class="pack-desc">${esc(pk.description)}</p>
              <ul class="pack-links" aria-label="${esc(pk.title)} on Modrinth">${links}</ul>
            </div>
          </li>`;
      })
      .join("");
    return `<ul class="pack-list">${items}</ul>`;
  }

  /** One project card. Every kind shares this layout; a pack collection adds its pack list. */
  function projectCard(proj) {
    const isCollection = proj.kind === "packCollection";

    // Collections show an icon per pack instead of one for the whole card.
    let icon = "";
    if (proj.icon) {
      icon = `<img class="project-icon" src="${esc(proj.icon)}" alt="" width="96" height="96" loading="lazy">`;
    } else if (!isCollection) {
      icon = `<div class="project-icon glyph" aria-hidden="true">${proj.kind === "channel" ? glyphs.play : glyphs.bag}</div>`;
    }

    // Combined live download count for every pack in the collection.
    let downloads = "";
    if (isCollection) {
      const allSlugs = proj.packs.flatMap((pk) => pk.links.map((l) => l.slug));
      const totalFallback = proj.packs.reduce((sum, pk) => sum + pk.fallbackDownloads, 0);
      const suffix = ` across ${allSlugs.length} Modrinth projects`;
      downloads = `<p class="downloads" data-modrinth="${esc(allSlugs.join(","))}" data-suffix="${esc(suffix)}">${formatDownloads(totalFallback)}${esc(suffix)}</p>`;
    }

    const link = proj.linkLabel
      ? `<p class="project-links"><a href="${esc(proj.url)}" target="_blank" rel="noopener">${esc(proj.linkLabel)}</a></p>`
      : "";

    return `
      <article class="project filterable${icon ? "" : " no-icon"}" data-color="${esc(proj.color)}" data-skills="${esc(proj.skills.join("|"))}">
        ${icon}
        <div>
          <p class="project-where">${esc(proj.where)}</p>
          <h4 class="project-title">${esc(proj.title)}</h4>
          <p class="desc">${esc(proj.description)}</p>
          ${downloads}
          ${isCollection ? packList(proj.packs) : ""}
          ${link}
          ${tagList(proj.skills)}
        </div>
      </article>`;
  }

  /** Projects are grouped (professional, passion), each group under its own subheading. */
  function renderProjects() {
    $("#project-list").innerHTML = data.projectGroups
      .map((group) => `
        <div class="project-group">
          <h3 class="group-title">${esc(group.title)}</h3>
          <div class="project-cards">${group.projects.map(projectCard).join("")}</div>
        </div>`)
      .join("");
  }

  function renderEducation() {
    $("#education-list").innerHTML = data.education
      .map((ed) => `
        <div class="edu">
          <p class="muted">${esc(ed.end)}</p>
          <div>
            <h3>${esc(ed.credential)}</h3>
            <p>${esc(ed.school)}</p>
            ${data.extras && data.extras.length
              ? `<ul class="extras">${data.extras.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`
              : ""}
          </div>
        </div>`)
      .join("");
  }

  function renderContact() {
    const p = data.person;
    $("#contact-actions").innerHTML = `
      <button class="pill-link primary" type="button" id="copy-email">Copy my email address</button>
      <a class="pill-link" id="mail-link" href="#">Open in your email app</a>
      <a class="pill-link" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
      <a class="pill-link" href="${esc(p.links.github)}" target="_blank" rel="noopener">GitHub</a>
      <a class="pill-link" href="${esc(p.links.youtube)}" target="_blank" rel="noopener">YouTube</a>
      <a class="pill-link" href="${esc(p.links.modrinth)}" target="_blank" rel="noopener">Modrinth</a>`;
  }

  /* ======================================================================
     Interactivity
     ====================================================================== */

  /** 1. Theme toggle. Saves the choice; falls back to the system setting. */
  function setupThemeToggle() {
    const root = document.documentElement;
    const meta = document.querySelector('meta[name="theme-color"]');

    function currentTheme() {
      const explicit = root.getAttribute("data-theme");
      if (explicit) return explicit;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    function syncMeta() { meta.setAttribute("content", currentTheme() === "dark" ? "#0c1f2e" : "#eef5f3"); }

    $(".theme-toggle").addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* Storage blocked; the choice lasts this visit only. */ }
      syncMeta();
      announce(`${next} theme on`);
    });
    syncMeta();
  }

  /** 2. Controller screen: types an intro, then previews each button's destination on hover/focus. */
  function setupConsole() {
    const screen = $("#screen-text");
    const intro = "> whoami\ngrant mickle\n> cat role\nsoftware engineer\nat q90";
    const previews = {
      experience: "> cd experience\njobs and the\nwork behind them",
      projects: "> cd projects\napps, data packs,\nand youtube",
      skills: "> cd skills\nfilter my work\nby skill",
      education: "> cd education\nb.s. computer\nscience",
      contact: "> cd contact\nsay hello",
    };
    let typingTimer = null;

    function show(text) {
      screen.innerHTML = esc(text) + '<span class="cursor">&nbsp;</span>';
    }

    // Type text one character at a time (skipped for reduced-motion visitors).
    function type(text, speed) {
      clearTimeout(typingTimer);
      if (prefersReducedMotion) { show(text); return; }
      let i = 0;
      (function step() {
        show(text.slice(0, i));
        if (i++ < text.length) typingTimer = setTimeout(step, text[i - 1] === "\n" ? speed * 4 : speed);
      })();
    }

    document.querySelectorAll(".c-btn").forEach((btn) => {
      const preview = previews[btn.dataset.target];
      const enter = () => type(preview, 18);
      const leave = () => type(intro, 0);
      btn.addEventListener("mouseenter", enter);
      btn.addEventListener("focus", enter);
      btn.addEventListener("mouseleave", leave);
      btn.addEventListener("blur", leave);
    });

    // The one orchestrated motion on the page: the intro types itself on load.
    setTimeout(() => type(intro, 45), 300);
  }

  /** 3. Skill filter. One skill at a time; click again (or Clear) to reset. */
  function setupSkillFilter() {
    let active = null;
    const body = document.body;

    function apply(skill) {
      active = skill;
      document.querySelectorAll(".chip").forEach((chip) => {
        chip.setAttribute("aria-pressed", String(chip.dataset.skill === skill));
      });

      let hits = 0;
      document.querySelectorAll(".filterable").forEach((el) => {
        const skills = (el.dataset.skills || "").split("|");
        const isHit = skill !== null && skills.includes(skill);
        el.classList.toggle("hit", isHit);
        el.classList.toggle("dim", skill !== null && !isHit);
        if (isHit) hits++;
        // Open matching workstreams so the relevant detail is visible right away.
        if (el.tagName === "DETAILS") el.open = isHit ? true : (skill === null ? el.open : false);
      });
      document.querySelectorAll(".tag-list li").forEach((tag) => {
        tag.classList.toggle("match", tag.dataset.skill === skill);
      });

      body.classList.toggle("is-filtering", skill !== null);
      const bar = $("#filter-bar");
      bar.hidden = skill === null;
      if (skill !== null) {
        const label = `${hits} ${hits === 1 ? "item uses" : "items use"} ${skill}`;
        $("#filter-label").textContent = label;
        announce(`Highlighting work that uses ${skill}. ${label}.`);
      } else {
        announce("Filter cleared");
      }
      updateToggleLabel();
    }

    $("#skill-groups").addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) return;
      const skill = chip.dataset.skill;
      apply(active === skill ? null : skill);
      // After picking a skill, take the visitor to the highlighted work.
      if (active) {
        const firstHit = document.querySelector(".filterable.hit");
        if (firstHit) firstHit.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
      }
    });
    $("#filter-clear").addEventListener("click", () => apply(null));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && active) apply(null); });
  }

  /** 4. Expand/collapse all workstreams. */
  function updateToggleLabel() {
    const all = [...document.querySelectorAll(".workstream")];
    const allOpen = all.length && all.every((d) => d.open);
    $("#toggle-all").textContent = allOpen ? "Collapse all" : "Expand all";
  }
  function setupExpandAll() {
    const button = $("#toggle-all");
    button.addEventListener("click", () => {
      const all = [...document.querySelectorAll(".workstream")];
      const open = !all.every((d) => d.open);
      all.forEach((d) => { d.open = open; });
      updateToggleLabel();
    });
    document.querySelectorAll(".workstream").forEach((d) => d.addEventListener("toggle", updateToggleLabel));
  }

  /** 5. Live Modrinth download counts. Fallback numbers from content.js stay if the request fails. */
  async function loadModrinthCounts() {
    try {
      const res = await fetch("https://api.modrinth.com/v2/user/TacoSocks21/projects");
      if (!res.ok) return;
      const projects = await res.json();
      const bySlug = {};
      projects.forEach((p) => { bySlug[p.slug] = p.downloads; });

      // Every element with data-modrinth shows the summed downloads of the slugs it lists.
      document.querySelectorAll("[data-modrinth]").forEach((el) => {
        const slugs = el.dataset.modrinth.split(",");
        if (!slugs.every((s) => s in bySlug)) return; // keep fallback if any slug is missing
        const sum = slugs.reduce((acc, s) => acc + bySlug[s], 0);
        el.textContent = formatDownloads(sum) + (el.dataset.suffix || "");
      });
    } catch (e) {
      // Offline or blocked: the fallback numbers already on the page are fine.
    }
  }

  /** 6. Email: assembled in the browser so the full address never sits in the HTML. */
  function setupEmail() {
    const address = data.person.emailParts.join("@");
    $("#mail-link").setAttribute("href", `mailto:${address}`);

    const button = $("#copy-email");
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(address);
        button.textContent = `Copied ${address}`;
        announce("Email address copied");
      } catch (e) {
        // Clipboard blocked: show the address so it can be copied by hand.
        button.textContent = address;
      }
      setTimeout(() => { button.textContent = "Copy my email address"; }, 4000);
    });
  }

  /* ======================================================================
     Start
     ====================================================================== */
  renderHero();
  renderSkills();
  renderExperience();
  renderProjects();
  renderEducation();
  renderContact();

  setupThemeToggle();
  setupConsole();
  setupSkillFilter();
  setupExpandAll();
  setupEmail();
  loadModrinthCounts();
})();
