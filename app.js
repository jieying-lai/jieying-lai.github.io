/**
 * ============================================================================
 * CINEMATIC DARK LUXURY PORTFOLIO ENGINE
 * Lai Jie Ying — jieying-lai.github.io
 * ============================================================================
 */

(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  /* --------------------------------------------------------------------------
     1. HYDRATE CONTENT FROM data.js
     -------------------------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function hydrateProfile() {
    const p = DATA.profile;
    $("#nav-monogram").textContent = p.monogram;
    $("#nav-name").textContent = p.fullName;
    $("#hero-status").textContent = p.statusBadge;
    $("#hero-title").innerHTML = `
      <span class="hero-line">${p.heroHeadline.line1} <em class="gold-italic">${p.heroHeadline.italicAccent}</em></span>
      <span class="hero-line">${p.heroHeadline.line2}</span>
    `;
    $("#hero-subcopy").textContent = p.heroSubcopy;

    $("#hero-metrics").innerHTML = p.stats
      .map(
        (s) => `
        <div class="metric-item">
          <div class="metric-value">${s.value}</div>
          <div class="metric-label">${s.label}</div>
        </div>
      `
      )
      .join("");

    $("#philosophy-eyebrow").textContent = DATA.philosophy.eyebrow;
    $("#philosophy-statement").textContent = `“${DATA.philosophy.statement}”`;
    $("#pillars-grid").innerHTML = DATA.philosophy.pillars
      .map(
        (pillar) => `
        <article class="pillar-card reveal spotlight-card">
          <div class="pillar-index">${pillar.index}</div>
          <h3 class="pillar-title">${pillar.title}</h3>
          <p class="pillar-desc">${pillar.description}</p>
        </article>
      `
      )
      .join("");

    $("#capabilities-grid").innerHTML = DATA.capabilities
      .map(
        (cap) => `
        <article class="capability-card reveal spotlight-card">
          <div class="cap-head">
            <h3 class="cap-title">${cap.domain}</h3>
            <span class="cap-index">${cap.index}</span>
          </div>
          <p class="cap-tagline">${cap.tagline}</p>
          <div class="cap-skills">
            ${cap.skills.map((sk) => `<span class="cap-skill">${sk}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");

    $("#aside-location").textContent = p.location;
    $("#aside-university").textContent = p.university;
    $("#journey-ledger").innerHTML = DATA.journey
      .map(
        (item) => `
        <article class="ledger-row reveal">
          <div class="ledger-period">${item.period}</div>
          <div>
            <h3 class="ledger-role">${item.role}</h3>
            <div class="ledger-org">${item.organization}</div>
            <p class="ledger-desc">${item.description}</p>
          </div>
        </article>
      `
      )
      .join("");

    $("#contact-email-btn").href = `mailto:${p.email}?subject=Hello%20Jie%20Ying%20%E2%80%94%20Portfolio%20Inquiry`;
    $("#footer-name").textContent = p.fullName;
    $("#footer-year").textContent = new Date().getFullYear();

    const socials = [
      { label: "GitHub", href: p.github },
      { label: "LinkedIn", href: p.linkedin },
      { label: "Email", href: `mailto:${p.email}` }
    ];
    if (p.resumeUrl && p.resumeUrl !== "#") {
      socials.push({ label: "Resume PDF", href: p.resumeUrl });
    }

    $("#contact-links").innerHTML = socials
      .map(
        (s) => `
        <a href="${s.href}" target="${s.href.startsWith("http") ? "_blank" : "_self"}" rel="noopener noreferrer" class="social-link">
          <span>${s.label}</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M7 17L17 7M17 7H8M17 7V16" />
          </svg>
        </a>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     2. SELECTED WORKS + FILTERING + CASE STUDY MODAL
     -------------------------------------------------------------------------- */
  let activeCategory = "All";

  function renderProjectFilters() {
    const categories = ["All", ...new Set(DATA.projects.map((p) => p.category))];
    $("#project-filters").innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${cat === activeCategory ? "is-active" : ""}"
          data-category="${cat}"
          role="tab"
          aria-selected="${cat === activeCategory}"
        >
          ${cat === "All" ? "All Works" : cat}
        </button>
      `
      )
      .join("");

    $$(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const list = $("#works-list");
    const items =
      activeCategory === "All"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === activeCategory);

    list.innerHTML = items
      .map(
        (proj) => `
        <article class="work-card reveal is-visible spotlight-card" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="Open case study for ${proj.title}">
          <div class="work-media">
            <img src="${proj.image}" alt="${proj.title} editorial artwork" loading="lazy" />
            <div class="work-media-overlay"></div>
            <div class="work-index-badge">${proj.index}</div>
          </div>

          <div class="work-content">
            <div>
              <div class="work-meta-row">
                <span>${proj.category}</span>
                <span>${proj.year}</span>
              </div>
              <h3 class="work-title">${proj.title}</h3>
              <div class="work-subtitle">${proj.subtitle}</div>
              <p class="work-summary">${proj.summary}</p>
            </div>

            <div class="work-metrics">
              ${proj.metrics
                .map(
                  (m) => `
                  <div>
                    <div class="work-metric-label">${m.label}</div>
                    <div class="work-metric-val">${m.value}</div>
                  </div>
                `
                )
                .join("")}
            </div>

            <div class="work-stack">
              ${proj.stack.map((s) => `<span class="stack-chip">${s}</span>`).join("")}
            </div>

            <div class="work-footer">
              <span class="work-cta">
                <span>Read Case Study</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span class="work-role">${proj.role}</span>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    $$(".work-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    bindSpotlightCards();
    bindCursorHoverTargets();
  }

  function openProjectModal(projectId) {
    const proj = DATA.projects.find((p) => p.id === projectId);
    if (!proj) return;

    const modal = $("#project-modal");
    $("#modal-body").innerHTML = `
      <img class="modal-hero-img" src="${proj.image}" alt="${proj.title}" />
      <div class="modal-content-pad">
        <div class="modal-kicker">${proj.index} · ${proj.category} · ${proj.year}</div>
        <h2 class="modal-title" id="modal-title">${proj.title}</h2>
        <div class="modal-subtitle">${proj.subtitle} — ${proj.role}</div>
        <p class="modal-summary">${proj.summary}</p>

        <div class="modal-section-label">Key Metrics &amp; Architecture</div>
        <div class="work-metrics">
          ${proj.metrics
            .map(
              (m) => `
              <div>
                <div class="work-metric-label">${m.label}</div>
                <div class="work-metric-val">${m.value}</div>
              </div>
            `
            )
            .join("")}
        </div>

        <div class="modal-section-label">Engineering Highlights</div>
        <ul class="modal-highlights">
          ${proj.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>

        <div class="modal-section-label">Technology Stack</div>
        <div class="work-stack">
          ${proj.stack.map((s) => `<span class="stack-chip">${s}</span>`).join("")}
        </div>

        <div class="modal-actions">
          ${
            proj.links.github
              ? `<a href="${proj.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">
                  <span>View on GitHub</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                    <path d="M7 17L17 7M17 7H8M17 7V16" />
                  </svg>
                </a>`
              : ""
          }
          ${
            proj.links.live
              ? `<a href="${proj.links.live}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Live Experience</a>`
              : ""
          }
        </div>
      </div>
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeProjectModal() {
    const modal = $("#project-modal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  /* --------------------------------------------------------------------------
     3. LIVE LOCAL CLOCK (MYT) & TOAST
     -------------------------------------------------------------------------- */
  function startClock() {
    const el = $("#nav-clock");
    const update = () => {
      try {
        const now = new Intl.DateTimeFormat("en-GB", {
          timeZone: DATA.profile.timezone || "Asia/Kuala_Lumpur",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
        el.textContent = `MYT · ${now}`;
      } catch {
        el.textContent = DATA.profile.location;
      }
    };
    update();
    setInterval(update, 30000);
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function copyEmail() {
    const email = DATA.profile.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        () => showToast(`Copied ${email} to clipboard`),
        () => showToast(`Email: ${email}`)
      );
    } else {
      showToast(`Email: ${email}`);
    }
  }

  /* --------------------------------------------------------------------------
     4. ⌘K COMMAND PALETTE
     -------------------------------------------------------------------------- */
  const cmdOverlay = $("#cmd-overlay");
  const cmdInput = $("#cmd-input");
  const cmdList = $("#cmd-list");
  let cmdSelectedIdx = 0;
  let filteredCommands = [];

  function getCommands() {
    const navCommands = [
      { label: "Jump to Philosophy", type: "Section", run: () => scrollToSection("#philosophy") },
      { label: "Jump to Selected Works", type: "Section", run: () => scrollToSection("#works") },
      { label: "Jump to Capabilities & Blueprint", type: "Section", run: () => scrollToSection("#capabilities") },
      { label: "Jump to Journey & Education", type: "Section", run: () => scrollToSection("#journey") },
      { label: "Jump to Contact", type: "Section", run: () => scrollToSection("#contact") }
    ];

    const projectCommands = DATA.projects.map((p) => ({
      label: `Open Case Study: ${p.title}`,
      type: "Project",
      run: () => openProjectModal(p.id)
    }));

    const actionCommands = [
      { label: `Copy Email (${DATA.profile.email})`, type: "Action", run: copyEmail },
      { label: "Open GitHub Profile", type: "External", run: () => window.open(DATA.profile.github, "_blank", "noopener") },
      { label: "Toggle Ambient Gold Light-Field", type: "Preference", run: toggleAmbientMotion }
    ];

    return [...projectCommands, ...navCommands, ...actionCommands];
  }

  function scrollToSection(hash) {
    const target = $(hash);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  function renderCmdList(query = "") {
    const q = query.trim().toLowerCase();
    filteredCommands = getCommands().filter(
      (c) => c.label.toLowerCase().includes(q) || c.type.toLowerCase().includes(q)
    );
    cmdSelectedIdx = 0;

    if (!filteredCommands.length) {
      cmdList.innerHTML = `<li class="cmd-item" style="pointer-events:none;opacity:0.55">No matching commands</li>`;
      return;
    }

    cmdList.innerHTML = filteredCommands
      .map(
        (c, i) => `
        <li class="cmd-item ${i === 0 ? "is-selected" : ""}" data-idx="${i}" role="option">
          <span>${c.label}</span>
          <span class="cmd-item-type">${c.type}</span>
        </li>
      `
      )
      .join("");

    $$(".cmd-item", cmdList).forEach((li) => {
      li.addEventListener("click", () => executeCmd(Number(li.dataset.idx)));
    });
  }

  function executeCmd(idx) {
    const cmd = filteredCommands[idx];
    if (!cmd) return;
    closeCmd();
    cmd.run();
  }

  function openCmd() {
    cmdOverlay.classList.add("is-open");
    cmdOverlay.setAttribute("aria-hidden", "false");
    cmdInput.value = "";
    renderCmdList("");
    setTimeout(() => cmdInput.focus(), 40);
  }

  function closeCmd() {
    cmdOverlay.classList.remove("is-open");
    cmdOverlay.setAttribute("aria-hidden", "true");
  }

  /* --------------------------------------------------------------------------
     5. CELESTIAL GOLD LIGHT-FIELD CANVAS (60FPS AMBIENT ENGINE)
     -------------------------------------------------------------------------- */
  let ambientEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rafId = null;

  function initAtelierCanvas() {
    const canvas = $("#atelier-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const pointer = { x: w * 0.5, y: h * 0.4, active: false };

    const count = Math.min(72, Math.floor((w * h) / 22000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.5,
      alpha: Math.random() * 0.5 + 0.18
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    window.addEventListener("mousemove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    });

    function frame() {
      if (!ambientEnabled) return;
      ctx.clearRect(0, 0, w, h);

      // Soft warm golden aura following cursor
      if (pointer.active) {
        const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 280);
        aura.addColorStop(0, "rgba(212, 166, 74, 0.11)");
        aura.addColorStop(1, "rgba(212, 166, 74, 0)");
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, w, h);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 1) {
            p.x -= (dx / dist) * 0.18;
            p.y -= (dy / dist) * 0.18;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 134, 45, ${p.alpha * 0.68})`;
        ctx.fill();

        // Subtle architectural constellation hairlines
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(184, 134, 45, ${(1 - d / 130) * 0.13})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(frame);
    }

    if (ambientEnabled) frame();

    window.__resumeAtelier = () => {
      cancelAnimationFrame(rafId);
      frame();
    };
  }

  function toggleAmbientMotion() {
    ambientEnabled = !ambientEnabled;
    const btn = $("#toggle-ambient");
    const canvas = $("#atelier-canvas");
    btn.textContent = `Ambient Motion: ${ambientEnabled ? "On" : "Off"}`;
    canvas.style.opacity = ambientEnabled ? "0.85" : "0";
    if (ambientEnabled && window.__resumeAtelier) {
      window.__resumeAtelier();
    } else {
      cancelAnimationFrame(rafId);
    }
    showToast(`Ambient motion ${ambientEnabled ? "enabled" : "paused"}`);
  }

  /* --------------------------------------------------------------------------
     6. MAGNETIC CURSOR, SPOTLIGHT CARDS & SCROLL CHOREOGRAPHY
     -------------------------------------------------------------------------- */
  const cursorDot = $("#cursor-dot");
  const cursorRing = $("#cursor-ring");

  function initCursor() {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    let mx = -100, my = -100;
    let rx = -100, ry = -100;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursorDot.style.opacity = "1";
      cursorRing.style.opacity = "1";
      cursorDot.style.left = `${mx}px`;
      cursorDot.style.top = `${my}px`;
    });

    function lerpLoop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      cursorRing.style.left = `${rx}px`;
      cursorRing.style.top = `${ry}px`;
      requestAnimationFrame(lerpLoop);
    }
    lerpLoop();
  }

  function bindCursorHoverTargets() {
    if (!cursorRing) return;
    const targets = $$("a, button, .work-card, .filter-pill");
    targets.forEach((el) => {
      el.addEventListener("mouseenter", () => cursorRing.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => cursorRing.classList.remove("is-hover"));
    });
  }

  function bindSpotlightCards() {
    $$(".spotlight-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initScrollChoreography() {
    const header = $("#site-header");
    const progress = $("#scroll-progress");
    const heroArt = $("#hero-artwork");

    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 28);

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
      progress.style.width = `${pct}%`;

      if (heroArt && y < window.innerHeight) {
        heroArt.style.transform = `scale(${1.04 + y * 0.00012}) translateY(${y * 0.12}px)`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Intersection Observer for editorial reveals
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    $$(".reveal").forEach((el) => observer.observe(el));

    // Active Nav Highlight
    const sections = $$("main section[id]");
    const navLinks = $$(".main-nav .nav-link");
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => navObs.observe(s));
  }

  /* --------------------------------------------------------------------------
     7. OPENING CURTAIN & EVENT WIRING
     -------------------------------------------------------------------------- */
  function runCurtain() {
    const curtain = $("#curtain");
    const fill = $("#curtain-fill");
    if (!curtain) return;

    requestAnimationFrame(() => {
      fill.style.width = "100%";
    });

    setTimeout(() => {
      curtain.classList.add("is-done");
    }, 680);
  }

  function wireEvents() {
    $("#copy-email-btn").addEventListener("click", copyEmail);
    $("#toggle-ambient").addEventListener("click", toggleAmbientMotion);

    // Modal close
    $("#modal-close").addEventListener("click", closeProjectModal);
    $("#modal-backdrop").addEventListener("click", closeProjectModal);

    // Command palette
    $("#open-cmd").addEventListener("click", openCmd);
    $("#cmd-backdrop").addEventListener("click", closeCmd);
    cmdInput.addEventListener("input", (e) => renderCmdList(e.target.value));

    cmdInput.addEventListener("keydown", (e) => {
      const items = $$(".cmd-item", cmdList);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % Math.max(1, filteredCommands.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeCmd(cmdSelectedIdx);
        return;
      }
      items.forEach((el, i) => el.classList.toggle("is-selected", i === cmdSelectedIdx));
    });

    // Global keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        cmdOverlay.classList.contains("is-open") ? closeCmd() : openCmd();
      } else if (e.key === "Escape") {
        closeCmd();
        closeProjectModal();
      }
    });

    // Mobile drawer
    const mobileBtn = $("#mobile-menu-btn");
    const mobileDrawer = $("#mobile-drawer");
    const toggleMobile = (force) => {
      const open = typeof force === "boolean" ? force : !mobileDrawer.classList.contains("is-open");
      mobileDrawer.classList.toggle("is-open", open);
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      mobileBtn.setAttribute("aria-expanded", String(open));
    };

    mobileBtn.addEventListener("click", () => toggleMobile());
    $$(".mobile-link").forEach((l) => l.addEventListener("click", () => toggleMobile(false)));
  }

  /* --------------------------------------------------------------------------
     BOOT
     -------------------------------------------------------------------------- */
  hydrateProfile();
  renderProjectFilters();
  renderProjects();
  startClock();
  initAtelierCanvas();
  initCursor();
  bindSpotlightCards();
  bindCursorHoverTargets();
  initScrollChoreography();
  wireEvents();
  runCurtain();
})();
