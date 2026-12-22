// =====================================================
// FeastExpress - Home, Menu and Special Deals pages
// (Member 1: Zainab Faisal)
// =====================================================

// ---------- HOME PAGE ----------
function renderHomeCategories() {
  const box = document.getElementById("home-categories");
  if (!box) return;

  box.innerHTML = CATEGORIES.map(cat => {
    const count = MENU_ITEMS.filter(item => item.category === cat.id).length;
    return `
      <a class="category-tile cat-${cat.id}" href="menu.html?cat=${cat.id}">
        <span class="category-emoji">${cat.emoji}</span>
        <strong>${cat.name}</strong>
        <small>${count} items</small>
      </a>`;
  }).join("");
}

function renderFeatured() {
  const box = document.getElementById("featured-grid");
  if (!box) return;

  const featured = MENU_ITEMS.filter(item => item.featured);
  box.innerHTML = featured.map(foodCardHTML).join("");
}

function renderHomeDeals() {
  const box = document.getElementById("home-deals");
  if (!box) return;

  box.innerHTML = DEALS.slice(0, 3).map(dealCardHTML).join("");
}

// ---------- MENU PAGE (search + filter + sort) ----------
let activeCategory = "all";

function renderFilters() {
  const box = document.getElementById("filters");
  if (!box) return;

  const buttons = [{ id: "all", name: "All", emoji: "🍽️" }].concat(CATEGORIES);
  box.innerHTML = buttons.map(cat => `
    <button class="filter-btn ${cat.id === activeCategory ? "active" : ""}" data-cat="${cat.id}">
      ${cat.emoji} ${cat.name}
    </button>`).join("");

  box.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderFilters();
      renderMenu();
    });
  });
}

function renderMenu() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const searchText = document.getElementById("search").value.trim().toLowerCase();
  const sortBy = document.getElementById("sort").value;

  // 1. Filter by category
  let items = MENU_ITEMS.filter(item => activeCategory === "all" || item.category === activeCategory);

  // 2. Filter by search text (name or description)
  if (searchText) {
    items = items.filter(item =>
      item.name.toLowerCase().includes(searchText) ||
      item.desc.toLowerCase().includes(searchText)
    );
  }

  // 3. Sort
  if (sortBy === "low") items.sort((a, b) => a.price - b.price);
  if (sortBy === "high") items.sort((a, b) => b.price - a.price);
  if (sortBy === "name") items.sort((a, b) => a.name.localeCompare(b.name));

  // 4. Show results
  const count = document.getElementById("result-count");
  count.textContent = items.length + (items.length === 1 ? " dish" : " dishes") + " found";

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <span>🔍</span>
        <h3>No dishes found</h3>
        <p>Try a different search word or category.</p>
      </div>`;
    return;
  }

  grid.innerHTML = items.map(foodCardHTML).join("");
}

function setupMenuPage() {
  if (!document.getElementById("menu-grid")) return;

  // Open a category directly, e.g. menu.html?cat=pizza (used by the Home page tiles)
  const urlCategory = new URLSearchParams(location.search).get("cat");
  if (CATEGORIES.some(c => c.id === urlCategory)) {
    activeCategory = urlCategory;
  }

  document.getElementById("search").addEventListener("input", renderMenu);
  document.getElementById("sort").addEventListener("change", renderMenu);

  renderFilters();
  renderMenu();
}

// ---------- SPECIAL DEALS PAGE ----------
function dealCardHTML(deal) {
  const saving = deal.original - deal.price;
  const percent = Math.round((saving / deal.original) * 100);

  return `
    <article class="deal-card">
      <div class="deal-top">
        <span class="deal-badge">${percent}% OFF</span>
        <img class="deal-img" src="${deal.image}" alt="${deal.name}" loading="lazy">
        <span class="deal-tag">${deal.tag}</span>
      </div>
      <div class="deal-body">
        <h3>${deal.name}</h3>
        <ul>${deal.includes.map(i => `<li>${i}</li>`).join("")}</ul>
        <div class="deal-prices">
          <span class="old-price">${formatPrice(deal.original)}</span>
          <span class="price">${formatPrice(deal.price)}</span>
        </div>
        <p class="saving">You save ${formatPrice(saving)}</p>
        <button class="btn btn-block" data-add="${deal.id}">Grab This Deal</button>
      </div>
    </article>`;
}

function renderDealsPage() {
  const box = document.getElementById("deals-grid");
  if (!box) return;

  box.innerHTML = DEALS.map(dealCardHTML).join("");
}

// ---------- Run ----------
document.addEventListener("DOMContentLoaded", () => {
  renderHomeCategories();
  renderFeatured();
  renderHomeDeals();
  setupMenuPage();
  renderDealsPage();
});
