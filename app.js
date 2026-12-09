(() => {
  const state = {
    search: "",
    category: "All",
    brands: new Set(),
    maxPrice: 6500,
    ram: "ALL",
    sort: "featured",
    page: 1,
    perPage: 24,
    wishlistOnly: false,
    wishlist: new Set(JSON.parse(localStorage.getItem("vt_wishlist") || "[]")),
    compareIds: JSON.parse(localStorage.getItem("vt_compare") || "[]"),
    cart: JSON.parse(localStorage.getItem("vt_cart") || "[]"),
    promoDiscount: 0,
    theme: localStorage.getItem("vt_theme") || "dark",
  };

  const seenUrls = new Set();
  PRODUCTS.forEach((p, idx) => {
    if (seenUrls.has(p.imageUrl)) {
      p.imageUrl = `${p.imageUrl}&uniq=${idx + 1}`;
    }
    seenUrls.add(p.imageUrl);
  });

  window.handleImageFallback = function (imgEl, productId) {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = "1";
    const prod = PRODUCTS.find((item) => item.id === productId) || {
      name: "VeloceTech System",
      brand: "VeloceTech",
      category: "Hardware",
      specs: { CPU: "High-Performance", RAM: "DDR5" },
    };
    const safeTitle = String(prod.name).replace(/[<>&"]/g, "");
    const safeSub = String(`${prod.brand} • ${prod.specs.RAM}`).replace(/[<>&"]/g, "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="55%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <rect x="36" y="36" width="728" height="428" rx="22" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
      <text x="72" y="130" fill="#38bdf8" font-family="Inter,Arial,sans-serif" font-size="22" font-weight="700" letter-spacing="2">${prod.category.toUpperCase()}</text>
      <text x="72" y="215" fill="#ffffff" font-family="Inter,Arial,sans-serif" font-size="42" font-weight="800">${safeTitle}</text>
      <text x="72" y="275" fill="#cbd5e1" font-family="Inter,Arial,sans-serif" font-size="24">${safeSub}</text>
      <text x="72" y="405" fill="#94a3b8" font-family="Inter,Arial,sans-serif" font-size="18">VELOCETECH VERIFIED HARDWARE SPEC</text>
    </svg>`;
    imgEl.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  };

  const els = {
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIcon: document.getElementById("themeIcon"),
    wishlistFilterBtn: document.getElementById("wishlistFilterBtn"),
    wishlistCount: document.getElementById("wishlistCount"),
    openCompareNavBtn: document.getElementById("openCompareNavBtn"),
    navCompareCount: document.getElementById("navCompareCount"),
    openCartBtn: document.getElementById("openCartBtn"),
    cartCount: document.getElementById("cartCount"),
    categoryPills: document.getElementById("categoryPills"),
    priceRange: document.getElementById("priceRange"),
    priceReadout: document.getElementById("priceReadout"),
    ramFilterGroup: document.getElementById("ramFilterGroup"),
    brandFilterList: document.getElementById("brandFilterList"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    catalogHeading: document.getElementById("catalogHeading"),
    resultsCount: document.getElementById("resultsCount"),
    sortSelect: document.getElementById("sortSelect"),
    perPageSelect: document.getElementById("perPageSelect"),
    activeFiltersBar: document.getElementById("activeFiltersBar"),
    productGrid: document.getElementById("productGrid"),
    emptyState: document.getElementById("emptyState"),
    paginationBar: document.getElementById("paginationBar"),
    mobileFilterBtn: document.getElementById("mobileFilterBtn"),
    filtersPanel: document.getElementById("filtersPanel"),
    compareTray: document.getElementById("compareTray"),
    compareTrayCount: document.getElementById("compareTrayCount"),
    compareSlots: document.getElementById("compareSlots"),
    clearCompareBtn: document.getElementById("clearCompareBtn"),
    openCompareModalBtn: document.getElementById("openCompareModalBtn"),
    heroFeaturedCompareBtn: document.getElementById("heroFeaturedCompareBtn"),
    quickViewModal: document.getElementById("quickViewModal"),
    quickViewContent: document.getElementById("quickViewContent"),
    compareModal: document.getElementById("compareModal"),
    compareTableContainer: document.getElementById("compareTableContainer"),
    cartDrawer: document.getElementById("cartDrawer"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    drawerCartCount: document.getElementById("drawerCartCount"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    promoInput: document.getElementById("promoInput"),
    applyPromoBtn: document.getElementById("applyPromoBtn"),
    promoMessage: document.getElementById("promoMessage"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    discountRow: document.getElementById("discountRow"),
    cartDiscount: document.getElementById("cartDiscount"),
    cartTax: document.getElementById("cartTax"),
    cartTotal: document.getElementById("cartTotal"),
    checkoutBtn: document.getElementById("checkoutBtn"),
    checkoutSuccess: document.getElementById("checkoutSuccess"),
  };

  function persistState() {
    localStorage.setItem("vt_wishlist", JSON.stringify([...state.wishlist]));
    localStorage.setItem("vt_compare", JSON.stringify(state.compareIds));
    localStorage.setItem("vt_cart", JSON.stringify(state.cart));
    localStorage.setItem("vt_theme", state.theme);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    els.themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function formatMoney(num) {
    return "$" + Number(num).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatIntMoney(num) {
    return "$" + Number(num).toLocaleString("en-US");
  }

  function parseRamGB(ramStr) {
    const match = String(ramStr).match(/(\d+)\s*GB/i);
    return match ? parseInt(match[1], 10) : 0;
  }

  function matchesRamFilter(product, filterVal) {
    if (filterVal === "ALL") return true;
    const gb = parseRamGB(product.specs.RAM);
    if (filterVal === "8GB") return gb === 8;
    if (filterVal === "16GB") return gb === 16;
    if (filterVal === "32GB") return gb === 32;
    if (filterVal === "64GB+") return gb >= 64;
    return true;
  }

  function renderCategories() {
    const categories = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
    els.categoryPills.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="cat-pill ${state.category === cat ? "active" : ""}" data-cat="${cat}">${cat}</button>`
      )
      .join("");
  }

  function renderBrandFilters() {
    const brandCounts = {};
    PRODUCTS.forEach((p) => {
      brandCounts[p.brand] = (brandCounts[p.brand] || 0) + 1;
    });
    const sortedBrands = Object.keys(brandCounts).sort((a, b) => a.localeCompare(b));
    els.brandFilterList.innerHTML = sortedBrands
      .map((brand) => {
        const checked = state.brands.has(brand) ? "checked" : "";
        return `
          <label class="brand-item">
            <span class="brand-label-left">
              <input type="checkbox" class="brand-checkbox" value="${brand}" ${checked} />
              <span>${brand}</span>
            </span>
            <span class="brand-count">${brandCounts[brand]}</span>
          </label>
        `;
      })
      .join("");
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (state.category !== "All" && p.category !== state.category) return false;
      if (state.brands.size > 0 && !state.brands.has(p.brand)) return false;
      if (p.price > state.maxPrice) return false;
      if (!matchesRamFilter(p, state.ram)) return false;
      if (state.wishlistOnly && !state.wishlist.has(p.id)) return false;

      if (q) {
        const haystack = [
          p.name,
          p.brand,
          p.category,
          p.specs.CPU,
          p.specs.GPU,
          p.specs.RAM,
          p.specs.Storage,
          p.specs.Display,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === "rating-desc") {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    } else {
      list = [...list].sort((a, b) => a.id - b.id);
    }

    return list;
  }

  function renderActiveFilters() {
    const tags = [];
    if (state.search) tags.push({ label: `Search: "${state.search}"`, type: "search" });
    if (state.category !== "All") tags.push({ label: `Category: ${state.category}`, type: "category" });
    if (state.ram !== "ALL") tags.push({ label: `RAM: ${state.ram}`, type: "ram" });
    if (state.maxPrice < 6500) tags.push({ label: `Max: ${formatIntMoney(state.maxPrice)}`, type: "price" });
    if (state.wishlistOnly) tags.push({ label: "Wishlist Only", type: "wishlist" });
    state.brands.forEach((b) => tags.push({ label: `Brand: ${b}`, type: "brand", value: b }));

    if (!tags.length) {
      els.activeFiltersBar.classList.add("hidden");
      els.activeFiltersBar.innerHTML = "";
      return;
    }

    els.activeFiltersBar.classList.remove("hidden");
    els.activeFiltersBar.innerHTML = tags
      .map(
        (t) =>
          `<button type="button" class="filter-tag" data-filter-type="${t.type}" data-filter-val="${t.value || ""}">${t.label} ✕</button>`
      )
      .join("");
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();
    const totalFiltered = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalFiltered / state.perPage));
    if (state.page > totalPages) state.page = totalPages;

    const startIdx = (state.page - 1) * state.perPage;
    const pageItems = filtered.slice(startIdx, startIdx + state.perPage);

    els.catalogHeading.textContent = state.wishlistOnly
      ? "Saved Wishlist"
      : state.category === "All"
      ? "All Systems"
      : state.category;

    els.resultsCount.textContent = `Showing ${pageItems.length} of ${totalFiltered} matching systems`;

    renderActiveFilters();

    if (!pageItems.length) {
      els.productGrid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      els.paginationBar.innerHTML = "";
      return;
    }

    els.emptyState.classList.add("hidden");
    els.productGrid.innerHTML = pageItems
      .map((p) => {
        const isWished = state.wishlist.has(p.id);
        const isCompared = state.compareIds.includes(p.id);
        const badgeClass =
          p.badge.toLowerCase() === "sale"
            ? "sale"
            : p.badge.toLowerCase() === "new"
            ? "new"
            : "";

        return `
          <article class="product-card" data-id="${p.id}">
            <div class="card-img-wrap" data-qv="${p.id}">
              <img
                src="${p.imageUrl}"
                alt="${p.name}"
                loading="lazy"
                onerror="handleImageFallback(this, ${p.id})"
              />
              <span class="product-badge ${badgeClass}">${p.badge}</span>
              <button
                type="button"
                class="wish-btn ${isWished ? "active" : ""}"
                data-wish="${p.id}"
                title="${isWished ? "Remove from Wishlist" : "Add to Wishlist"}"
                aria-label="Toggle wishlist"
              >${isWished ? "♥" : "♡"}</button>
            </div>

            <div class="card-body">
              <div class="card-meta-top">
                <span>${p.brand} • ${p.category}</span>
                <span class="rating-pill">★ ${p.rating.toFixed(1)} (${p.reviewsCount})</span>
              </div>

              <h3 class="card-title" data-qv="${p.id}">${p.name}</h3>

              <div class="card-specs">
                <span title="${p.specs.CPU}">⚙️ ${p.specs.CPU}</span>
                <span title="${p.specs.GPU}">🎮 ${p.specs.GPU}</span>
                <span title="${p.specs.RAM} • ${p.specs.Storage}">💾 ${p.specs.RAM} • ${p.specs.Storage}</span>
              </div>

              <div class="card-price-row">
                <span class="price-now">${formatIntMoney(p.price)}</span>
                <span class="price-was">${formatIntMoney(p.originalPrice)}</span>
              </div>

              <div class="card-actions">
                <button type="button" class="btn btn-primary btn-sm" data-add-cart="${p.id}">Add to Cart</button>
                <button
                  type="button"
                  class="btn btn-outline btn-sm compare-toggle-btn ${isCompared ? "compared" : ""}"
                  data-compare="${p.id}"
                >${isCompared ? "✓ Compared" : "+ Compare"}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) {
      els.paginationBar.innerHTML = "";
      return;
    }

    let html = `<button type="button" class="page-btn" data-page="${Math.max(1, state.page - 1)}" ${
      state.page === 1 ? "disabled" : ""
    }>‹ Prev</button>`;

    for (let i = 1; i <= totalPages; i++) {
      html += `<button type="button" class="page-btn ${i === state.page ? "active" : ""}" data-page="${i}">${i}</button>`;
    }

    html += `<button type="button" class="page-btn" data-page="${Math.min(totalPages, state.page + 1)}" ${
      state.page === totalPages ? "disabled" : ""
    }>Next ›</button>`;

    els.paginationBar.innerHTML = html;
  }

  function toggleCompare(id) {
    const idx = state.compareIds.indexOf(id);
    if (idx > -1) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= 4) {
        state.compareIds.shift();
      }
      state.compareIds.push(id);
    }
    persistState();
    renderCompareTray();
    renderCatalog();
  }

  function renderCompareTray() {
    const count = state.compareIds.length;
    els.navCompareCount.textContent = count;
    els.compareTrayCount.textContent = count;
    els.openCompareModalBtn.disabled = count < 2;

    if (count === 0) {
      els.compareTray.classList.add("hidden");
      els.compareSlots.innerHTML = "";
      return;
    }

    els.compareTray.classList.remove("hidden");
    const items = state.compareIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    els.compareSlots.innerHTML = items
      .map(
        (p) => `
          <div class="compare-chip">
            <img src="${p.imageUrl}" alt="${p.name}" onerror="handleImageFallback(this, ${p.id})" />
            <span>${p.name}</span>
            <button type="button" data-remove-compare="${p.id}" title="Remove">✕</button>
          </div>
        `
      )
      .join("");
  }

  function openComparisonModal() {
    const items = state.compareIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    if (items.length < 2) return;

    const minPrice = Math.min(...items.map((i) => i.price));
    const maxRam = Math.max(...items.map((i) => parseRamGB(i.specs.RAM)));
    const maxRating = Math.max(...items.map((i) => i.rating));

    const headerCols = items
      .map(
        (p) => `
          <th>
            <div class="compare-prod-head">
              <img src="${p.imageUrl}" alt="${p.name}" onerror="handleImageFallback(this, ${p.id})" />
              <div>${p.name}</div>
              <button type="button" class="btn btn-primary btn-sm" style="margin-top:8px" data-add-cart="${p.id}">Add to Cart</button>
            </div>
          </th>
        `
      )
      .join("");

    const rows = [
      {
        label: "Price",
        cells: items.map((p) => {
          const isBest = p.price === minPrice;
          return `<td class="${isBest ? "best-highlight" : ""}">${formatIntMoney(p.price)}${
            isBest ? '<span class="best-tag">Best Value</span>' : ""
          }</td>`;
        }),
      },
      {
        label: "Brand",
        cells: items.map((p) => `<td>${p.brand}</td>`),
      },
      {
        label: "Rating",
        cells: items.map((p) => {
          const isBest = p.rating === maxRating;
          return `<td class="${isBest ? "best-highlight" : ""}">★ ${p.rating.toFixed(1)} (${p.reviewsCount})${
            isBest ? '<span class="best-tag">Top Rated</span>' : ""
          }</td>`;
        }),
      },
      {
        label: "CPU",
        cells: items.map((p) => `<td>${p.specs.CPU}</td>`),
      },
      {
        label: "GPU",
        cells: items.map((p) => `<td>${p.specs.GPU}</td>`),
      },
      {
        label: "RAM",
        cells: items.map((p) => {
          const isBest = parseRamGB(p.specs.RAM) === maxRam && maxRam > 0;
          return `<td class="${isBest ? "best-highlight" : ""}">${p.specs.RAM}${
            isBest ? '<span class="best-tag">Highest RAM</span>' : ""
          }</td>`;
        }),
      },
      {
        label: "Storage",
        cells: items.map((p) => `<td>${p.specs.Storage}</td>`),
      },
      {
        label: "Display",
        cells: items.map((p) => `<td>${p.specs.Display}</td>`),
      },
      {
        label: "Battery / OS",
        cells: items.map((p) => `<td>${p.specs["Battery/OS"]}</td>`),
      },
    ];

    els.compareTableContainer.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th>Specification</th>
            ${headerCols}
          </tr>
        </thead>
        <tbody>
          ${rows.map((r) => `<tr><th>${r.label}</th>${r.cells.join("")}</tr>`).join("")}
        </tbody>
      </table>
    `;

    els.compareModal.classList.remove("hidden");
  }

  function openQuickView(id) {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;

    els.quickViewContent.innerHTML = `
      <div>
        <img
          src="${p.imageUrl}"
          alt="${p.name}"
          class="qv-img"
          onerror="handleImageFallback(this, ${p.id})"
        />
      </div>
      <div>
        <span class="hero-pill" style="margin-bottom:8px">${p.brand} • ${p.category}</span>
        <h2 id="qvTitle">${p.name}</h2>
        <p class="muted-text" style="margin-top:4px">★ ${p.rating.toFixed(1)} (${p.reviewsCount} verified reviews) • ${p.badge}</p>
        <div class="card-price-row" style="margin-top:10px">
          <span class="price-now" style="font-size:1.5rem">${formatIntMoney(p.price)}</span>
          <span class="price-was">${formatIntMoney(p.originalPrice)}</span>
        </div>

        <table class="qv-specs-table">
          <tr><td>Processor</td><td>${p.specs.CPU}</td></tr>
          <tr><td>Graphics</td><td>${p.specs.GPU}</td></tr>
          <tr><td>Memory</td><td>${p.specs.RAM}</td></tr>
          <tr><td>Storage</td><td>${p.specs.Storage}</td></tr>
          <tr><td>Display</td><td>${p.specs.Display}</td></tr>
          <tr><td>Battery / OS</td><td>${p.specs["Battery/OS"]}</td></tr>
        </table>

        <div class="hero-cta" style="margin-bottom:0">
          <button type="button" class="btn btn-primary" data-add-cart="${p.id}">Add to Cart</button>
          <button type="button" class="btn btn-outline" data-compare="${p.id}">
            ${state.compareIds.includes(p.id) ? "✓ In Compare" : "+ Add to Compare"}
          </button>
        </div>
      </div>
    `;

    els.quickViewModal.classList.remove("hidden");
  }

  function addToCart(id) {
    const existing = state.cart.find((item) => item.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id, qty: 1 });
    }
    els.checkoutSuccess.classList.add("hidden");
    persistState();
    renderCart();
  }

  function updateCartQty(id, delta) {
    const item = state.cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.id !== id);
    }
    persistState();
    renderCart();
  }

  function renderCart() {
    const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
    els.cartCount.textContent = totalQty;
    els.drawerCartCount.textContent = totalQty;
    els.wishlistCount.textContent = state.wishlist.size;

    if (!state.cart.length) {
      els.cartItemsContainer.innerHTML = `<p class="muted-text" style="text-align:center;padding:36px 12px">Your cart is currently empty.</p>`;
    } else {
      els.cartItemsContainer.innerHTML = state.cart
        .map((entry) => {
          const p = PRODUCTS.find((item) => item.id === entry.id);
          if (!p) return "";
          return `
            <div class="cart-item">
              <img src="${p.imageUrl}" alt="${p.name}" onerror="handleImageFallback(this, ${p.id})" />
              <div>
                <div style="font-weight:700;font-size:0.9rem">${p.name}</div>
                <div class="muted-text" style="font-size:0.8rem">${formatIntMoney(p.price)} each</div>
                <div class="qty-controls">
                  <button type="button" class="qty-btn" data-qty-delta="-1" data-qty-id="${p.id}">-</button>
                  <span style="font-weight:700;font-size:0.85rem">${entry.qty}</span>
                  <button type="button" class="qty-btn" data-qty-delta="1" data-qty-id="${p.id}">+</button>
                </div>
              </div>
              <button type="button" class="icon-btn" data-remove-cart="${p.id}" title="Remove item">🗑️</button>
            </div>
          `;
        })
        .join("");
    }

    const subtotal = state.cart.reduce((sum, entry) => {
      const p = PRODUCTS.find((item) => item.id === entry.id);
      return sum + (p ? p.price * entry.qty : 0);
    }, 0);

    const discount = subtotal * state.promoDiscount;
    const taxable = Math.max(0, subtotal - discount);
    const tax = taxable * 0.08;
    const total = taxable + tax;

    els.cartSubtotal.textContent = formatMoney(subtotal);
    if (discount > 0) {
      els.discountRow.classList.remove("hidden");
      els.cartDiscount.textContent = `-${formatMoney(discount)}`;
    } else {
      els.discountRow.classList.add("hidden");
    }
    els.cartTax.textContent = formatMoney(tax);
    els.cartTotal.textContent = formatMoney(total);
  }

  function resetAllFilters() {
    state.search = "";
    state.category = "All";
    state.brands.clear();
    state.maxPrice = 6500;
    state.ram = "ALL";
    state.sort = "featured";
    state.page = 1;
    state.wishlistOnly = false;

    els.searchInput.value = "";
    els.clearSearchBtn.classList.add("hidden");
    els.priceRange.value = "6500";
    els.priceReadout.textContent = "$6,500";
    els.sortSelect.value = "featured";

    document.querySelectorAll("#ramFilterGroup .chip-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.ram === "ALL");
    });

    renderCategories();
    renderBrandFilters();
    renderCatalog();
  }

  els.themeToggleBtn.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    persistState();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    state.page = 1;
    els.clearSearchBtn.classList.toggle("hidden", !state.search);
    renderCatalog();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    els.searchInput.value = "";
    els.clearSearchBtn.classList.add("hidden");
    state.page = 1;
    renderCatalog();
  });

  els.categoryPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-pill");
    if (!btn) return;
    state.category = btn.dataset.cat;
    state.wishlistOnly = false;
    state.page = 1;
    renderCategories();
    renderCatalog();
  });

  els.priceRange.addEventListener("input", (e) => {
    state.maxPrice = Number(e.target.value);
    els.priceReadout.textContent = formatIntMoney(state.maxPrice);
    state.page = 1;
    renderCatalog();
  });

  els.ramFilterGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip-btn");
    if (!btn) return;
    state.ram = btn.dataset.ram;
    state.page = 1;
    document.querySelectorAll("#ramFilterGroup .chip-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCatalog();
  });

  els.brandFilterList.addEventListener("change", (e) => {
    if (!e.target.classList.contains("brand-checkbox")) return;
    if (e.target.checked) {
      state.brands.add(e.target.value);
    } else {
      state.brands.delete(e.target.value);
    }
    state.page = 1;
    renderCatalog();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  els.perPageSelect.addEventListener("change", (e) => {
    state.perPage = Number(e.target.value);
    state.page = 1;
    renderCatalog();
  });

  els.paginationBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".page-btn");
    if (!btn || btn.disabled) return;
    state.page = Number(btn.dataset.page);
    renderCatalog();
    document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
  });

  els.activeFiltersBar.addEventListener("click", (e) => {
    const tag = e.target.closest(".filter-tag");
    if (!tag) return;
    const type = tag.dataset.filterType;
    const val = tag.dataset.filterVal;
    if (type === "search") {
      state.search = "";
      els.searchInput.value = "";
      els.clearSearchBtn.classList.add("hidden");
    } else if (type === "category") {
      state.category = "All";
      renderCategories();
    } else if (type === "ram") {
      state.ram = "ALL";
      document.querySelectorAll("#ramFilterGroup .chip-btn").forEach((b) => b.classList.toggle("active", b.dataset.ram === "ALL"));
    } else if (type === "price") {
      state.maxPrice = 6500;
      els.priceRange.value = "6500";
      els.priceReadout.textContent = "$6,500";
    } else if (type === "wishlist") {
      state.wishlistOnly = false;
    } else if (type === "brand") {
      state.brands.delete(val);
      renderBrandFilters();
    }
    state.page = 1;
    renderCatalog();
  });

  els.productGrid.addEventListener("click", (e) => {
    const wishBtn = e.target.closest("[data-wish]");
    if (wishBtn) {
      const id = Number(wishBtn.dataset.wish);
      if (state.wishlist.has(id)) state.wishlist.delete(id);
      else state.wishlist.add(id);
      persistState();
      renderCart();
      renderCatalog();
      return;
    }

    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(Number(addBtn.dataset.addCart));
      return;
    }

    const cmpBtn = e.target.closest("[data-compare]");
    if (cmpBtn) {
      toggleCompare(Number(cmpBtn.dataset.compare));
      return;
    }

    const qvTrigger = e.target.closest("[data-qv]");
    if (qvTrigger) {
      openQuickView(Number(qvTrigger.dataset.qv));
    }
  });

  els.quickViewContent.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(Number(addBtn.dataset.addCart));
    }
    const cmpBtn = e.target.closest("[data-compare]");
    if (cmpBtn) {
      toggleCompare(Number(cmpBtn.dataset.compare));
      openQuickView(Number(cmpBtn.dataset.compare));
    }
  });

  els.compareTableContainer.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(Number(addBtn.dataset.addCart));
    }
  });

  els.compareSlots.addEventListener("click", (e) => {
    const rem = e.target.closest("[data-remove-compare]");
    if (!rem) return;
    toggleCompare(Number(rem.dataset.removeCompare));
  });

  els.clearCompareBtn.addEventListener("click", () => {
    state.compareIds = [];
    persistState();
    renderCompareTray();
    renderCatalog();
  });

  els.openCompareModalBtn.addEventListener("click", openComparisonModal);
  els.openCompareNavBtn.addEventListener("click", () => {
    if (state.compareIds.length >= 2) {
      openComparisonModal();
    } else {
      alert("Select at least 2 products using '+ Compare' to open the side-by-side comparison table.");
    }
  });

  els.heroFeaturedCompareBtn.addEventListener("click", () => {
    state.compareIds = [1, 17, 33, 49];
    persistState();
    renderCompareTray();
    renderCatalog();
    openComparisonModal();
  });

  els.wishlistFilterBtn.addEventListener("click", () => {
    state.wishlistOnly = !state.wishlistOnly;
    state.page = 1;
    renderCatalog();
    document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
  });

  els.openCartBtn.addEventListener("click", () => els.cartDrawer.classList.remove("hidden"));
  els.closeCartBtn.addEventListener("click", () => els.cartDrawer.classList.add("hidden"));
  els.cartDrawer.addEventListener("click", (e) => {
    if (e.target === els.cartDrawer) els.cartDrawer.classList.add("hidden");
  });

  els.cartItemsContainer.addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-delta]");
    if (qtyBtn) {
      updateCartQty(Number(qtyBtn.dataset.qtyId), Number(qtyBtn.dataset.qtyDelta));
      return;
    }
    const remBtn = e.target.closest("[data-remove-cart]");
    if (remBtn) {
      const id = Number(remBtn.dataset.removeCart);
      state.cart = state.cart.filter((i) => i.id !== id);
      persistState();
      renderCart();
    }
  });

  els.applyPromoBtn.addEventListener("click", () => {
    const code = els.promoInput.value.trim().toUpperCase();
    if (code === "TECH10") {
      state.promoDiscount = 0.1;
      els.promoMessage.textContent = "Promo code TECH10 applied (10% off subtotal).";
    } else {
      state.promoDiscount = 0;
      els.promoMessage.textContent = "Invalid code. Try TECH10 for 10% off.";
    }
    renderCart();
  });

  els.checkoutBtn.addEventListener("click", () => {
    if (!state.cart.length) return;
    state.cart = [];
    state.promoDiscount = 0;
    els.promoInput.value = "";
    els.promoMessage.textContent = "";
    persistState();
    renderCart();
    els.checkoutSuccess.classList.remove("hidden");
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.closeModal).classList.add("hidden");
    });
  });

  [els.quickViewModal, els.compareModal].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  });

  els.resetFiltersBtn.addEventListener("click", resetAllFilters);
  els.emptyResetBtn.addEventListener("click", resetAllFilters);
  els.mobileFilterBtn.addEventListener("click", () => {
    els.filtersPanel.classList.toggle("mobile-open");
  });

  applyTheme();
  renderCategories();
  renderBrandFilters();
  renderCompareTray();
  renderCart();
  renderCatalog();
})();
