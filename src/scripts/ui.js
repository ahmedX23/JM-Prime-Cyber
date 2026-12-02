// Progressive enhancement only: all content is already in the server-rendered HTML.

// Mobile menu
const headerEl = document.getElementById("site-header");
const toggleBtn = document.getElementById("mobile-menu-toggle");
const navList = document.getElementById("primary-nav-list");
if (headerEl && toggleBtn && navList) {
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
    if (navList.classList.contains("open") && !headerEl.contains(e.target)) setMenuState(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navList.classList.contains("open")) {
      setMenuState(false);
      toggleBtn.focus();
    }
  });
}

// Scroll reveal
const targets = document.querySelectorAll(".reveal");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (prefersReduced || !("IntersectionObserver" in window)) {
  targets.forEach((el) => el.classList.add("is-visible"));
} else {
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

// Contact form
const form = document.getElementById("studio-contact-form");
const statusBox = document.getElementById("form-status-msg");
if (form && statusBox) {
  const email = form.dataset.email || "";
  const show = (msg) => {
    statusBox.textContent = msg;
    statusBox.classList.add("visible");
  };
  form.addEventListener("submit", async (e) => {
    const action = form.getAttribute("action");
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    if (action && !action.includes("YOUR_FORM_ID")) {
      if (submitBtn) submitBtn.disabled = true;
      try {
        const res = await fetch(action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          show("Transmission received. Our studio team will respond within 1–2 business days.");
          form.reset();
        } else {
          show("Unable to submit via endpoint. Please email us directly at " + email);
        }
      } catch {
        show("Network error. Please reach out directly via " + email);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    } else {
      show(
        "Message validated in static mode. Configure your Formspree or Web3Forms endpoint in src/pages/contact.astro for live routing, or email " +
          email + "."
      );
      form.reset();
    }
  });
}
