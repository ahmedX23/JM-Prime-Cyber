/**
 * JM PRIME — Core UI, Navigation, Marquee, Dynamic Sections, Globe & Scroll Reveal
 */

(function () {
  function escapeHTML(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // 1. Render Top Non-Sticky Marquee
  function renderMarquee() {
    const marqueeEl = document.getElementById("top-marquee");
    if (!marqueeEl || typeof STUDIO_CONFIG === "undefined") return;

    const items = STUDIO_CONFIG.marqueeItems || [];
    const buildSequence = () =>
      items
        .map(
          (text) =>
            `<span>${escapeHTML(text)}</span><span class="marquee-dot" aria-hidden="true"></span>`
        )
        .join("");

    marqueeEl.innerHTML = `
      <div class="marquee-track">
        <div class="marquee-content">${buildSequence()}</div>
        <div class="marquee-content" aria-hidden="true">${buildSequence()}</div>
      </div>
    `;
  }

  // 2. Render Global Header & Mobile Navigation (Claude Style + Working Hamburger/X)
  function renderHeader() {
    const headerEl = document.getElementById("site-header");
    if (!headerEl || typeof STUDIO_CONFIG === "undefined") return;

    const activePage = document.body.dataset.page || "home";
    const navItemsHTML = STUDIO_CONFIG.navigation
      .map(
        (item) => `
        <li>
          <a href="${escapeHTML(item.href)}" class="nav-link ${item.id === activePage ? "active" : ""}" ${item.id === activePage ? 'aria-current="page"' : ""}>
            ${escapeHTML(item.label)}
          </a>
        </li>
      `
      )
      .join("");

    headerEl.innerHTML = `
      <div class="container nav-bar">
        <a href="index.html" class="logo-claude" aria-label="${escapeHTML(STUDIO_CONFIG.brandName)} Home">
          <span class="logo-claude__mark" aria-hidden="true">JM</span>
          <span>${escapeHTML(STUDIO_CONFIG.brandName)}</span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul class="nav-links" id="primary-nav-list">
            ${navItemsHTML}
          </ul>
        </nav>

        <div class="nav-actions">
          <a href="products.html" class="btn btn-primary btn-sm">Explore Catalog</a>
          <button
            type="button"
            class="menu-toggle"
            id="mobile-menu-toggle"
            aria-expanded="false"
            aria-controls="primary-nav-list"
            aria-label="Toggle navigation menu"
          >
            <span class="hamburger-bars" aria-hidden="true"></span>
          </button>
        </div>
      </div>
    `;

    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const navList = document.getElementById("primary-nav-list");
    if (toggleBtn && navList) {
      const setMenuState = (open) => {
        headerEl.classList.toggle("is-open", open);
        navList.classList.toggle("open", open);
        toggleBtn.setAttribute("aria-expanded", String(open));
      };

      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setMenuState(!navList.classList.contains("open"));
      });

      navList.addEventListener("click", (e) => {
        if (e.target.closest("a")) setMenuState(false);
      });

      document.addEventListener("click", (e) => {
        if (navList.classList.contains("open") && !headerEl.contains(e.target)) {
          setMenuState(false);
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navList.classList.contains("open")) {
          setMenuState(false);
          toggleBtn.focus();
        }
      });
    }
  }

  // 3. Render Global Footer
  function renderFooter() {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl || typeof STUDIO_CONFIG === "undefined") return;

    const navLinks = STUDIO_CONFIG.navigation
      .map(
        (item) =>
          `<li><a href="${escapeHTML(item.href)}">${escapeHTML(item.label)}</a></li>`
      )
      .join("");

    const featuredLinks =
      typeof products !== "undefined"
        ? products
            .filter((p) => p.published)
            .slice(0, 4)
            .map(
              (p) =>
                `<li><a href="${escapeHTML(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.title)}</a></li>`
            )
            .join("")
        : "";

    const socialLinks = STUDIO_CONFIG.socials
      .map(
        (s) =>
          `<li><a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.label)}</a></li>`
      )
      .join("");

    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand-logo">
              <span class="brand-mark" aria-hidden="true"><span></span></span>
              <span>${escapeHTML(STUDIO_CONFIG.brandName)}</span>
            </a>
            <p class="footer-brand-desc">${escapeHTML(STUDIO_CONFIG.description)}</p>
          </div>

          <div>
            <h2 class="footer-heading">Navigation</h2>
            <ul class="footer-list">${navLinks}</ul>
          </div>

          <div>
            <h2 class="footer-heading">Featured Offerings</h2>
            <ul class="footer-list">${featuredLinks}</ul>
          </div>

          <div>
            <h2 class="footer-heading">Connect</h2>
            <ul class="footer-list">
              <li><a href="mailto:${escapeHTML(STUDIO_CONFIG.email)}">${escapeHTML(STUDIO_CONFIG.email)}</a></li>
              <li>${escapeHTML(STUDIO_CONFIG.location)}</li>
            </ul>
            <ul class="social-list" style="margin-top: 1rem;">${socialLinks}</ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; ${escapeHTML(STUDIO_CONFIG.copyrightYear)} ${escapeHTML(STUDIO_CONFIG.brandName)}. All rights reserved.</p>
          <div class="footer-legal">
            <a href="about.html#privacy">Privacy Policy</a>
            <a href="about.html#terms">Terms of Use</a>
          </div>
        </div>
      </div>
    `;
  }

  // 4. Render Categories Grid (Homepage)
  function renderCategories() {
    const container = document.getElementById("categories-grid");
    if (!container || typeof productCategories === "undefined") return;

    container.innerHTML = productCategories
      .map(
        (cat) => `
        <article class="category-tile reveal">
          <div>
            <span class="category-num">${escapeHTML(cat.index)} // DOMAIN</span>
            <h3 class="category-name" style="margin-top: 0.75rem;">${escapeHTML(cat.name)}</h3>
            <p class="category-info">${escapeHTML(cat.description)}</p>
          </div>
          <a href="products.html?category=${encodeURIComponent(cat.filterValue)}" class="category-link">
            Browse ${escapeHTML(cat.name)} &rarr;
          </a>
        </article>
      `
      )
      .join("");
  }

  // 5. Render Services Grid (Homepage & About)
  function renderServices() {
    const container = document.getElementById("services-grid");
    if (!container || typeof studioServices === "undefined") return;

    container.innerHTML = studioServices
      .map(
        (srv) => `
        <article class="service-card reveal">
          <div>
            <div class="service-symbol" aria-hidden="true">${escapeHTML(srv.symbol)}</div>
            <h3 class="service-title" style="margin-top: 1.35rem;">${escapeHTML(srv.title)}</h3>
            <p class="service-desc">${escapeHTML(srv.description)}</p>
          </div>
          <div class="service-tags">
            ${srv.tags.map((t) => `<span class="service-tag">${escapeHTML(t)}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  // 6. Render Projects Grid (Projects Page)
  function renderProjects() {
    const container = document.getElementById("projects-grid");
    if (!container || typeof studioProjects === "undefined") return;

    container.innerHTML = studioProjects
      .map(
        (proj) => `
        <article class="project-card reveal">
          <div class="project-cover">
            <img src="${escapeHTML(proj.image)}" alt="${escapeHTML(proj.title)}" loading="lazy" width="960" height="540" />
          </div>
          <div class="project-content">
            <div class="project-meta">
              <span>${escapeHTML(proj.category)}</span>
              <span>${escapeHTML(proj.year)}</span>
            </div>
            <h2 class="project-title">${escapeHTML(proj.title)}</h2>
            <p class="project-desc">${escapeHTML(proj.description)}</p>
            ${
              proj.url
                ? `<div><a href="${escapeHTML(proj.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Inspect Case Study &nearr;</a></div>`
                : ""
            }
          </div>
        </article>
      `
      )
      .join("");
  }

  // 7. Render Contact Details & External Form Handler
  function initContact() {
    const infoContainer = document.getElementById("contact-info-card");
    if (infoContainer && typeof STUDIO_CONFIG !== "undefined") {
      infoContainer.innerHTML = `
        <div class="contact-detail-item">
          <span class="contact-label">Direct Electronic Mail</span>
          <a href="mailto:${escapeHTML(STUDIO_CONFIG.email)}" style="font-size: 1.15rem; font-weight: 600;">
            ${escapeHTML(STUDIO_CONFIG.email)}
          </a>
        </div>
        <div class="contact-detail-item">
          <span class="contact-label">Studio Base</span>
          <p>${escapeHTML(STUDIO_CONFIG.location)}</p>
        </div>
        <div class="contact-detail-item">
          <span class="contact-label">Inquiries & Collaborations</span>
          <p style="font-size: 0.92rem; opacity: 0.9;">
            Available for custom web engineering, design systems, technical consulting, and institutional course licensing.
          </p>
        </div>
        <div class="contact-detail-item">
          <span class="contact-label">Official Channels</span>
          <ul class="social-list">
            ${STUDIO_CONFIG.socials
              .map(
                (s) =>
                  `<li><a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.label)}</a></li>`
              )
              .join("")}
          </ul>
        </div>
      `;
    }

    const form = document.getElementById("studio-contact-form");
    const statusBox = document.getElementById("form-status-msg");
    if (form && statusBox) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const action = form.getAttribute("action");
        const submitBtn = form.querySelector('button[type="submit"]');

        if (action && !action.includes("YOUR_FORM_ID")) {
          if (submitBtn) submitBtn.disabled = true;
          try {
            const response = await fetch(action, {
              method: "POST",
              body: new FormData(form),
              headers: { Accept: "application/json" }
            });
            if (response.ok) {
              statusBox.textContent = "Transmission received. Our studio team will respond within 1–2 business days.";
              statusBox.classList.add("visible");
              form.reset();
            } else {
              statusBox.textContent = "Unable to submit via endpoint. Please email us directly at " + STUDIO_CONFIG.email;
              statusBox.classList.add("visible");
            }
          } catch (err) {
            statusBox.textContent = "Network error. Please reach out directly via " + STUDIO_CONFIG.email;
            statusBox.classList.add("visible");
          } finally {
            if (submitBtn) submitBtn.disabled = false;
          }
        } else {
          statusBox.textContent =
            "Message validated in static mode. Configure your Formspree or Web3Forms endpoint in contact.html for live routing, or email " +
            STUDIO_CONFIG.email +
            ".";
          statusBox.classList.add("visible");
          form.reset();
        }
      });
    }
  }

  // 8. Intersection Observer Scroll Reveal
  function initScrollReveal() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll(".reveal");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // 9. Interactive Rotating Globe with Drag-to-Rotate & Continent Hover Borders
  function initHeroGlobe() {
    const canvas = document.getElementById("hero-globe");
    const labelEl = document.getElementById("globe-region-label");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.min(cx, cy) - 16;

    const continents = [
      {
        name: "NORTH AMERICA",
        coords: [[16, -98], [26, -112], [38, -123], [54, -132], [66, -162], [70, -135], [68, -92], [58, -64], [45, -62], [26, -80], [18, -92]]
      },
      {
        name: "SOUTH AMERICA",
        coords: [[11, -74], [2, -79], [-14, -76], [-34, -72], [-54, -69], [-40, -62], [-22, -41], [-6, -35], [6, -54]]
      },
      {
        name: "EUROPE",
        coords: [[36, -9], [44, -4], [52, 4], [62, 6], [70, 24], [64, 40], [50, 42], [42, 28], [38, 15]]
      },
      {
        name: "AFRICA",
        coords: [[36, -6], [24, -16], [10, -15], [4, 8], [-12, 13], [-34, 19], [-26, 33], [-4, 40], [11, 50], [22, 37], [32, 32]]
      },
      {
        name: "ASIA",
        coords: [[42, 35], [56, 48], [68, 72], [72, 120], [62, 165], [46, 142], [32, 131], [20, 110], [8, 103], [21, 88], [8, 77], [24, 66], [30, 48]]
      },
      {
        name: "AUSTRALIA",
        coords: [[-13, 130], [-21, 114], [-34, 115], [-38, 145], [-26, 153], [-12, 142]]
      }
    ];

    let rotY = -0.8;
    let rotX = 0.22;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let hovered = null;

    function project(latDeg, lonDeg) {
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180 + rotY;
      const x = radius * Math.cos(lat) * Math.sin(lon);
      const y = -radius * Math.sin(lat);
      const z = radius * Math.cos(lat) * Math.cos(lon);

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z * sinX;
      const z2 = y * sinX + z * cosX;

      return { x: cx + x, y: cy + y2, visible: z2 >= -12 };
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const grad = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.3, radius * 0.1, cx, cy, radius);
      grad.addColorStop(0, "rgba(108, 54, 104, 0.55)");
      grad.addColorStop(1, "rgba(26, 2, 22, 0.98)");
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#535353";
      ctx.stroke();

      ctx.strokeStyle = "rgba(252, 252, 252, 0.08)";
      ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 10) {
          const p = project(lat, lon);
          if (p.visible) {
            if (!started) { ctx.moveTo(p.x, p.y); started = true; }
            else ctx.lineTo(p.x, p.y);
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -85; lat <= 85; lat += 10) {
          const p = project(lat, lon);
          if (p.visible) {
            if (!started) { ctx.moveTo(p.x, p.y); started = true; }
            else ctx.lineTo(p.x, p.y);
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      for (const c of continents) {
        const pts = c.coords.map(([la, lo]) => project(la, lo)).filter((p) => p.visible);
        if (pts.length < 3) continue;

        const isHovered = hovered === c.name;
        ctx.beginPath();
        pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();

        ctx.fillStyle = isHovered ? "rgba(137, 211, 22, 0.25)" : "rgba(108, 54, 104, 0.45)";
        ctx.fill();

        ctx.lineWidth = isHovered ? 2.8 : 1.25;
        ctx.strokeStyle = isHovered ? "#89d316" : "rgba(252, 252, 252, 0.42)";
        ctx.stroke();
      }
    }

    function updateHover(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const mx = (clientX - rect.left) * scaleX;
      const my = (clientY - rect.top) * scaleY;

      let hit = null;
      for (const c of continents) {
        const pts = c.coords.map(([la, lo]) => project(la, lo)).filter((p) => p.visible);
        if (pts.length < 3) continue;
        ctx.beginPath();
        pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();
        if (ctx.isPointInPath(mx, my)) {
          hit = c.name;
          break;
        }
      }
      hovered = hit;
      canvas.style.cursor = dragging ? "grabbing" : hit ? "pointer" : "grab";
      if (labelEl) {
        labelEl.textContent = hit ? `CONTINENT // ${hit}` : "DRAG TO ROTATE · HOVER CONTINENT";
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (dragging) {
        rotY += (e.clientX - lastX) * 0.008;
        rotX = Math.max(-1.05, Math.min(1.05, rotX + (e.clientY - lastY) * 0.006));
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        updateHover(e.clientX, e.clientY);
      }
    });

    canvas.addEventListener("pointerup", () => { dragging = false; });
    canvas.addEventListener("pointerleave", () => {
      dragging = false;
      hovered = null;
      if (labelEl) labelEl.textContent = "DRAG TO ROTATE · HOVER CONTINENT";
    });

    function loop() {
      if (!dragging && !hovered) rotY += 0.004;
      draw();
      requestAnimationFrame(loop);
    }
    loop();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderMarquee();
    renderHeader();
    renderFooter();
    renderCategories();
    renderServices();
    renderProjects();
    initContact();
    initScrollReveal();
    initHeroGlobe();
  });
})();
