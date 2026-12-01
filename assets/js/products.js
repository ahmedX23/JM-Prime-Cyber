/**
 * JM PRIME — Dynamic Product Grid, Filtering, Search & Redirection Engine
 */

(function () {
  function getPublishedProducts() {
    if (typeof products === "undefined" || !Array.isArray(products)) return [];
    return products.filter((item) => item.published === true);
  }

  function createProductCardHTML(product) {
    const safeUrl = product.url || "#";
    const badgeHTML = product.badge
      ? `<span class="product-badge">${escapeHTML(product.badge)}</span>`
      : "";
    const priceHTML = product.price
      ? `<span class="product-price">${escapeHTML(product.price)}</span>`
      : "";

    return `
      <article class="product-card" data-category="${escapeHTML(product.category)}">
        <a href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer" class="product-card-link-overlay" aria-label="Open ${escapeHTML(product.title)}">
          <div class="product-media">
            <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.title)}" loading="lazy" width="800" height="500" />
            ${badgeHTML}
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span class="product-category">${escapeHTML(product.category)}</span>
              ${priceHTML}
            </div>
            <h3 class="product-title">${escapeHTML(product.title)}</h3>
            <p class="product-desc">${escapeHTML(product.description)}</p>
          </div>
        </a>
        <div class="product-footer">
          <a href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            Buy Now
            <span aria-hidden="true">&nearr;</span>
          </a>
        </div>
      </article>
    `;
  }

  function escapeHTML(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function renderFeaturedProducts() {
    const container = document.getElementById("featured-products-grid");
    if (!container) return;

    const published = getPublishedProducts();
    const featured = published.filter((p) => p.featured).slice(0, 8);
    const itemsToShow = featured.length > 0 ? featured : published.slice(0, 8);

    if (itemsToShow.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>No Featured Releases Available</h3>
          <p>Check back soon for upcoming digital products and courses.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = itemsToShow.map(createProductCardHTML).join("");
  }

  function initFullCatalog() {
    const grid = document.getElementById("catalog-products-grid");
    const filterContainer = document.getElementById("category-filters");
    const searchInput = document.getElementById("product-search");
    if (!grid) return;

    const published = getPublishedProducts();
    const urlParams = new URLSearchParams(window.location.search);
    const initialCategory = urlParams.get("category") || "All";

    let activeCategory = initialCategory;
    let searchQuery = "";

    // Build dynamic category tabs
    const categories = ["All", ...new Set(published.map((p) => p.category))];
    if (!categories.includes(activeCategory)) {
      activeCategory = "All";
    }

    if (filterContainer) {
      filterContainer.innerHTML = categories
        .map(
          (cat) => `
          <button
            type="button"
            class="filter-btn ${cat === activeCategory ? "active" : ""}"
            data-filter="${escapeHTML(cat)}"
            aria-pressed="${cat === activeCategory}"
          >
            ${escapeHTML(cat)}
          </button>
        `
        )
        .join("");

      filterContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        activeCategory = btn.dataset.filter;

        filterContainer.querySelectorAll(".filter-btn").forEach((b) => {
          const isMatch = b.dataset.filter === activeCategory;
          b.classList.toggle("active", isMatch);
          b.setAttribute("aria-pressed", String(isMatch));
        });

        renderFiltered();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        renderFiltered();
      });
    }

    function renderFiltered() {
      const filtered = published.filter((item) => {
        const matchesCat =
          activeCategory === "All" || item.category === activeCategory;
        const matchesSearch =
          !searchQuery ||
          item.title.toLowerCase().includes(searchQuery) ||
          item.description.toLowerCase().includes(searchQuery) ||
          item.category.toLowerCase().includes(searchQuery);
        return matchesCat && matchesSearch;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>No Matching Products Found</h3>
            <p>No digital products matched your current filter or search query.</p>
            <button type="button" class="btn btn-primary btn-sm" id="reset-catalog-btn">Reset Filters</button>
          </div>
        `;
        const resetBtn = document.getElementById("reset-catalog-btn");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            activeCategory = "All";
            searchQuery = "";
            if (searchInput) searchInput.value = "";
            if (filterContainer) {
              filterContainer.querySelectorAll(".filter-btn").forEach((b) => {
                const isAll = b.dataset.filter === "All";
                b.classList.toggle("active", isAll);
                b.setAttribute("aria-pressed", String(isAll));
              });
            }
            renderFiltered();
          });
        }
        return;
      }

      grid.innerHTML = filtered.map(createProductCardHTML).join("");
    }

    renderFiltered();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderFeaturedProducts();
    initFullCatalog();
  });
})();
