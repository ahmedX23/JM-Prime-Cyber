/**
 * Shared UI: marquee, header, footer, homepage sections, contact form, scroll reveal.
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

  // Top announcement strip (scrolls away with the page, not sticky)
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

  // Header + mobile nav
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
        <a href="index.html" class="site-logo" aria-label="${escapeHTML(STUDIO_CONFIG.brandName)} Home">
          <span class="site-logo__mark" aria-hidden="true">JM</span>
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

  // Footer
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

  // Homepage category tiles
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

  // Services grid (home + about)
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

  // Projects page grid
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

  // Contact details + form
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

  // Fade sections in as they scroll into view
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

  document.addEventListener("DOMContentLoaded", () => {
    renderMarquee();
    renderHeader();
    renderFooter();
    renderCategories();
    renderServices();
    renderProjects();
    initContact();
    initScrollReveal();
  });
})();
