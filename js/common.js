// =====================================================
// FeastExpress - Shared code used on every page
// Cart storage (Local Storage), navbar, toast messages
// =====================================================

const CART_KEY = "fe_cart";
const PROMO_KEY = "fe_promo";
const ORDERS_KEY = "fe_orders";
const DELIVERY_FEE = 150;
const FREE_DELIVERY_MIN = 2500; // free delivery on orders of Rs. 2500 or more

// ---------- Local Storage helpers ----------
function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null ? fallback : value;
  } catch (err) {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ---------- Cart ----------
function getCart() {
  return readStorage(CART_KEY, []);
}

function saveCart(cart) {
  writeStorage(CART_KEY, cart);
  updateCartCount();
}

function findProduct(id) {
  return MENU_ITEMS.find(item => item.id === id) || DEALS.find(deal => deal.id === id);
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 });
  }

  saveCart(cart);
  showToast(product.name + " added to cart");
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

// ---------- Promo code ----------
function getPromo() {
  return readStorage(PROMO_KEY, null);
}

// ---------- Price calculator ----------
function calcTotals(cart) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const promo = getPromo();
  const discount = promo ? Math.round(subtotal * promo.percent / 100) : 0;
  const afterDiscount = subtotal - discount;

  let delivery = DELIVERY_FEE;
  if (subtotal === 0 || afterDiscount >= FREE_DELIVERY_MIN) {
    delivery = 0;
  }

  return {
    subtotal: subtotal,
    discount: discount,
    delivery: delivery,
    total: afterDiscount + delivery,
    promoCode: promo ? promo.code : null
  };
}

// ---------- Formatting ----------
function formatPrice(amount) {
  return "Rs. " + amount.toLocaleString("en-PK");
}

// Stops user-typed text from being treated as HTML
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ---------- Navbar cart badge ----------
function updateCartCount() {
  const count = getCartCount();
  document.querySelectorAll(".cart-count").forEach(badge => {
    badge.textContent = count;
    badge.classList.toggle("hidden", count === 0);
  });
}

// ---------- Toast message ----------
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = "✓ " + message;
  toast.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// ---------- Food card (used on Home and Menu) ----------
function foodCardHTML(item) {
  const category = CATEGORIES.find(c => c.id === item.category);
  return `
    <article class="food-card">
      <div class="food-img cat-${item.category}"><img src="${item.image}" alt="${item.name}" loading="lazy"></div>
      <div class="food-body">
        <span class="tag">${category.name}</span>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="food-footer">
          <span class="price">${formatPrice(item.price)}</span>
          <button class="btn btn-sm" data-add="${item.id}">Add to Cart</button>
        </div>
      </div>
    </article>`;
}

// ---------- Page setup ----------
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  // Highlight the current page in the navbar
  const currentPage = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Mobile menu toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  // Footer year
  document.querySelectorAll(".year").forEach(el => (el.textContent = new Date().getFullYear()));
});

// Any button with data-add="itemId" adds that item to the cart
document.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;

  const product = findProduct(button.dataset.add);
  if (!product) return;

  addToCart(product);

  const originalText = button.dataset.label || button.textContent;
  button.dataset.label = originalText;
  button.textContent = "Added ✓";
  button.classList.add("added");
  setTimeout(() => {
    button.textContent = originalText;
    button.classList.remove("added");
  }, 1200);
});
