// =====================================================
// FeastExpress - Cart, Checkout and Order Confirmation
// (Member 2: Muhammad Danyal Usman)
// =====================================================

// ---------- Shared: fill in the price summary box ----------
function renderTotals() {
  const totals = calcTotals(getCart());

  document.getElementById("sum-subtotal").textContent = formatPrice(totals.subtotal);
  document.getElementById("sum-delivery").textContent =
    totals.delivery === 0 ? "FREE" : formatPrice(totals.delivery);
  document.getElementById("sum-total").textContent = formatPrice(totals.total);

  const discountRow = document.getElementById("discount-row");
  if (totals.discount > 0) {
    discountRow.classList.remove("hidden");
    document.getElementById("discount-label").textContent = "Discount (" + totals.promoCode + ")";
    document.getElementById("sum-discount").textContent = "− " + formatPrice(totals.discount);
  } else {
    discountRow.classList.add("hidden");
  }

  const note = document.getElementById("delivery-note");
  if (note) {
    const remaining = FREE_DELIVERY_MIN - (totals.subtotal - totals.discount);
    note.textContent = remaining > 0
      ? "Add " + formatPrice(remaining) + " more for FREE delivery!"
      : "🎉 You've unlocked free delivery!";
  }
}

// ---------- CART PAGE ----------
function renderCart() {
  const list = document.getElementById("cart-items");
  if (!list) return;

  const cart = getCart();
  const layout = document.getElementById("cart-layout");
  const empty = document.getElementById("cart-empty");

  if (cart.length === 0) {
    layout.classList.add("hidden");
    empty.classList.remove("hidden");
    localStorage.removeItem(PROMO_KEY);
    return;
  }

  layout.classList.remove("hidden");
  empty.classList.add("hidden");

  list.innerHTML = cart.map(item => `
    <div class="cart-row">
      <div class="cart-thumb">${(findProduct(item.id) || {}).image ? `<img src="${findProduct(item.id).image}" alt="">` : item.emoji}</div>
      <div class="cart-info">
        <h4>${item.name}</h4>
        <span>${formatPrice(item.price)} each</span>
      </div>
      <div class="qty-control">
        <button data-qty="minus" data-id="${item.id}" aria-label="Decrease quantity">−</button>
        <span>${item.qty}</span>
        <button data-qty="plus" data-id="${item.id}" aria-label="Increase quantity">+</button>
      </div>
      <strong class="line-total">${formatPrice(item.price * item.qty)}</strong>
      <button class="remove-btn" data-remove="${item.id}" aria-label="Remove ${item.name}">✕</button>
    </div>`).join("");

  document.getElementById("item-count").textContent =
    getCartCount() + (getCartCount() === 1 ? " item" : " items");

  renderTotals();
  renderPromoStatus();
}

function changeQuantity(id, change) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    removeItem(id);
    return;
  }
  saveCart(cart);
  renderCart();
}

function removeItem(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  renderCart();
}

function renderPromoStatus() {
  const msg = document.getElementById("promo-msg");
  const promo = getPromo();
  if (promo) {
    msg.className = "form-msg success";
    msg.innerHTML = `Code <strong>${promo.code}</strong> applied: ${promo.percent}% off.
      <button type="button" class="link-btn" id="remove-promo">Remove</button>`;
    document.getElementById("remove-promo").addEventListener("click", () => {
      localStorage.removeItem(PROMO_KEY);
      msg.textContent = "";
      renderTotals();
    });
  }
}

function setupCartPage() {
  if (!document.getElementById("cart-items")) return;

  // Quantity and remove buttons (event delegation)
  document.getElementById("cart-items").addEventListener("click", event => {
    const qtyBtn = event.target.closest("[data-qty]");
    const removeBtn = event.target.closest("[data-remove]");

    if (qtyBtn) {
      changeQuantity(qtyBtn.dataset.id, qtyBtn.dataset.qty === "plus" ? 1 : -1);
    }
    if (removeBtn) {
      removeItem(removeBtn.dataset.remove);
    }
  });

  document.getElementById("clear-cart").addEventListener("click", () => {
    if (confirm("Remove all items from your cart?")) {
      saveCart([]);
      renderCart();
    }
  });

  // Promo code
  document.getElementById("promo-form").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("promo-input");
    const code = input.value.trim().toUpperCase();
    const msg = document.getElementById("promo-msg");

    if (PROMO_CODES[code]) {
      writeStorage(PROMO_KEY, { code: code, percent: PROMO_CODES[code] });
      input.value = "";
      renderTotals();
      renderPromoStatus();
    } else {
      msg.className = "form-msg error";
      msg.textContent = code ? "\"" + code + "\" is not a valid promo code." : "Please enter a promo code.";
    }
  });

  renderCart();
}

// ---------- CHECKOUT PAGE ----------
function renderCheckoutSummary() {
  const cart = getCart();
  const list = document.getElementById("checkout-items");

  list.innerHTML = cart.map(item => `
    <div class="mini-row">
      <span>${item.emoji} ${item.name} <em>× ${item.qty}</em></span>
      <span>${formatPrice(item.price * item.qty)}</span>
    </div>`).join("");

  renderTotals();
}

// Shows or clears an error message under a form field
function setError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById("err-" + fieldId);
  if (message) {
    error.textContent = message;
    if (field) field.classList.add("invalid");
    return false;
  }
  error.textContent = "";
  if (field) field.classList.remove("invalid");
  return true;
}

function validateCheckout(data) {
  let valid = true;

  if (!/^[A-Za-z\s.]{3,}$/.test(data.name)) {
    valid = setError("name", "Please enter your full name (letters only, at least 3).") && valid;
  } else setError("name", "");

  if (!/^03\d{9}$/.test(data.phone)) {
    valid = setError("phone", "Enter a valid mobile number, e.g. 03001234567.") && valid;
  } else setError("phone", "");

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    valid = setError("email", "Please enter a valid email address.") && valid;
  } else setError("email", "");

  if (data.address.length < 10) {
    valid = setError("address", "Please enter your complete delivery address.") && valid;
  } else setError("address", "");

  if (!data.city) {
    valid = setError("city", "Please select your city.") && valid;
  } else setError("city", "");

  if (!data.payment) {
    valid = setError("payment", "Please choose a payment method.") && valid;
  } else setError("payment", "");

  return valid;
}

function setupCheckoutPage() {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  if (getCart().length === 0) {
    document.getElementById("checkout-layout").classList.add("hidden");
    document.getElementById("checkout-empty").classList.remove("hidden");
    return;
  }

  renderCheckoutSummary();

  form.addEventListener("submit", event => {
    event.preventDefault();

    const selectedPayment = form.querySelector("input[name='payment']:checked");
    const f = form.elements;
    const data = {
      name: f["name"].value.trim(),
      phone: f["phone"].value.replace(/[\s-]/g, ""),
      email: f["email"].value.trim(),
      address: f["address"].value.trim(),
      city: f["city"].value,
      payment: selectedPayment ? selectedPayment.value : "",
      notes: f["notes"].value.trim()
    };

    if (!validateCheckout(data)) {
      const firstError = form.querySelector(".invalid");
      if (firstError) firstError.focus();
      return;
    }

    // Build and save the order
    const cart = getCart();
    const order = Object.assign(
      {
        id: "FE-" + Date.now().toString().slice(-6),
        date: new Date().toISOString(),
        customer: data,
        items: cart
      },
      calcTotals(cart)
    );

    const orders = readStorage(ORDERS_KEY, []);
    orders.push(order);
    writeStorage(ORDERS_KEY, orders);

    // Empty the cart and go to the confirmation page
    saveCart([]);
    localStorage.removeItem(PROMO_KEY);
    location.href = "confirmation.html?order=" + order.id;
  });
}

// ---------- ORDER CONFIRMATION PAGE ----------
function setupConfirmationPage() {
  const box = document.getElementById("confirmation");
  if (!box) return;

  const orders = readStorage(ORDERS_KEY, []);
  const orderId = new URLSearchParams(location.search).get("order");
  const order = orders.find(o => o.id === orderId) || orders[orders.length - 1];

  if (!order) {
    box.innerHTML = `
      <div class="empty-state">
        <span>📦</span>
        <h3>No order found</h3>
        <p>You haven't placed an order yet.</p>
        <a href="menu.html" class="btn">Browse the Menu</a>
      </div>`;
    return;
  }

  const placed = new Date(order.date);
  const eta = new Date(placed.getTime() + 40 * 60000);
  const timeOptions = { hour: "numeric", minute: "2-digit" };
  const c = order.customer;

  box.innerHTML = `
    <div class="confirm-head">
      <div class="confirm-check">✓</div>
      <h1>Thank you, ${escapeHTML(c.name.split(" ")[0])}!</h1>
      <p>Your order has been placed and our kitchen is already on it.</p>
      <div class="order-id">Order ID: <strong>${order.id}</strong></div>
    </div>

    <div class="confirm-grid">
      <div class="card">
        <h3>🛵 Delivery Details</h3>
        <dl class="details">
          <dt>Name</dt><dd>${escapeHTML(c.name)}</dd>
          <dt>Phone</dt><dd>${escapeHTML(c.phone)}</dd>
          ${c.email ? `<dt>Email</dt><dd>${escapeHTML(c.email)}</dd>` : ""}
          <dt>Address</dt><dd>${escapeHTML(c.address)}, ${escapeHTML(c.city)}</dd>
          <dt>Payment</dt><dd>${escapeHTML(c.payment)}</dd>
          ${c.notes ? `<dt>Notes</dt><dd>${escapeHTML(c.notes)}</dd>` : ""}
          <dt>Placed at</dt><dd>${placed.toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" })}</dd>
          <dt>Estimated arrival</dt><dd class="eta">${eta.toLocaleTimeString("en-PK", timeOptions)} (30–45 min)</dd>
        </dl>
      </div>

      <div class="card">
        <h3>🧾 Order Summary</h3>
        ${order.items.map(item => `
          <div class="mini-row">
            <span>${item.emoji} ${item.name} <em>× ${item.qty}</em></span>
            <span>${formatPrice(item.price * item.qty)}</span>
          </div>`).join("")}
        <div class="summary-lines">
          <div class="summary-line"><span>Subtotal</span><span>${formatPrice(order.subtotal)}</span></div>
          ${order.discount > 0 ? `<div class="summary-line discount"><span>Discount (${order.promoCode})</span><span>− ${formatPrice(order.discount)}</span></div>` : ""}
          <div class="summary-line"><span>Delivery</span><span>${order.delivery === 0 ? "FREE" : formatPrice(order.delivery)}</span></div>
          <div class="summary-line total"><span>Total</span><span>${formatPrice(order.total)}</span></div>
        </div>
      </div>
    </div>

    <div class="confirm-actions">
      <a href="menu.html" class="btn">Order Something Else</a>
      <a href="index.html" class="btn btn-outline">Back to Home</a>
    </div>`;
}

// ---------- Run ----------
document.addEventListener("DOMContentLoaded", () => {
  setupCartPage();
  setupCheckoutPage();
  setupConfirmationPage();
});
