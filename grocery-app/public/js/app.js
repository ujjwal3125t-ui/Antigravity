// ─── FreshCart App ───────────────────────────────────────────
// Main SPA controller — view routing, rendering, event handling.

(function () {
  'use strict';

  /* ── DOM refs ────────────────────────────────────────────── */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const views       = $$('.view');
  const badge       = $('#cart-badge');
  const toast       = $('#toast');
  const grid        = $('#product-grid');
  const catBar      = $('#categories-bar');
  const cartItems   = $('#cart-items');
  const cartSummary = $('#cart-summary');
  const cartEmpty   = $('#cart-empty');
  const checkoutSum = $('#checkout-summary');
  const confCard    = $('#confirmation-card');

  let toastTimer = null;
  let currentCategory = 'all';
  let products = [];
  let categories = [];

  /* ── Helpers ─────────────────────────────────────────────── */
  function showToast(message, icon = '✓') {
    clearTimeout(toastTimer);
    toast.innerHTML = `<span>${icon}</span> ${message}`;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function switchView(id) {
    views.forEach(v => v.classList.remove('active'));
    const target = $(`#view-${id}`);
    if (target) target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function fmtPrice(n) {
    return '$' + n.toFixed(2);
  }

  function discountedPrice(price, discount) {
    return price * (1 - (discount || 0) / 100);
  }

  /* ── Badge ───────────────────────────────────────────────── */
  function updateBadge(count) {
    badge.textContent = count;
    if (count > 0) {
      badge.classList.add('visible');
      badge.classList.remove('bump');
      void badge.offsetWidth; // trigger reflow
      badge.classList.add('bump');
    } else {
      badge.classList.remove('visible');
    }
  }

  /* ── Header scroll shadow ────────────────────────────────── */
  window.addEventListener('scroll', () => {
    $('#main-header').classList.toggle('scrolled', window.scrollY > 8);
  });

  /* ═══════════════════════════════════════════════════════════
     PRODUCTS VIEW
     ═══════════════════════════════════════════════════════════ */
  async function loadProducts() {
    try {
      const [prodData, catData] = await Promise.all([
        API.getProducts(),
        API.getCategories(),
      ]);
      products = prodData.products;
      categories = catData.categories;
      renderCategories();
      renderProducts(products);
    } catch (err) {
      grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--fc-text-sec);">Failed to load products. Please refresh.</p>`;
    }
  }

  function renderCategories() {
    const categoryEmojis = {
      'Fruits & Vegetables': '🥬',
      'Dairy & Eggs': '🥛',
      'Bakery': '🍞',
      'Beverages': '🥤',
      'Snacks': '🍿',
      'Meat & Seafood': '🥩',
      'Pantry Staples': '🫙',
      'Frozen Foods': '🧊',
    };
    catBar.innerHTML = `<button class="cat-pill active" data-category="all">All</button>` +
      categories.map(c =>
        `<button class="cat-pill" data-category="${c}">${categoryEmojis[c] || ''} ${c}</button>`
      ).join('');

    catBar.addEventListener('click', (e) => {
      const pill = e.target.closest('.cat-pill');
      if (!pill) return;
      catBar.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.dataset.category;
      filterAndRender();
    });
  }

  function filterAndRender() {
    const search = $('#search-input').value.toLowerCase().trim();
    let filtered = products;
    if (currentCategory !== 'all') {
      filtered = filtered.filter(p => p.category === currentCategory);
    }
    if (search) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
      );
    }
    renderProducts(filtered);
  }

  function renderProducts(list) {
    if (list.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:60px 0;">
          <span style="font-size:48px;display:block;margin-bottom:16px;">🔍</span>
          <p style="color:var(--fc-text-sec);font-size:16px;">No products found. Try a different search or category.</p>
        </div>`;
      return;
    }

    grid.innerHTML = list.map(p => {
      const dp = discountedPrice(p.price, p.discount);
      const hasDiscount = p.discount > 0;
      return `
        <div class="product-card" data-id="${p.id}">
          <div class="product-thumb">
            ${hasDiscount ? `<span class="discount-tag">${p.discount}% OFF</span>` : ''}
            <span>${p.emoji}</span>
          </div>
          <div class="product-info">
            <div class="product-category">${p.category}</div>
            <div class="product-name">${p.name}</div>
            <div class="product-desc">${p.description}</div>
            <div class="product-meta">
              <span class="product-rating">★ ${p.rating}</span>
              <span class="product-unit">per ${p.unit}</span>
            </div>
            <div class="product-bottom">
              <span class="product-price">
                ${fmtPrice(dp)}
                ${hasDiscount ? `<span class="original-price">${fmtPrice(p.price)}</span>` : ''}
              </span>
              <button class="add-to-cart-btn" data-product-id="${p.id}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add
              </button>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  // Search
  let searchDebounce = null;
  $('#search-input').addEventListener('input', () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(filterAndRender, 250);
  });

  // Add to cart (delegated)
  grid.addEventListener('click', async (e) => {
    const btn = e.target.closest('.add-to-cart-btn');
    if (!btn) return;
    const productId = Number(btn.dataset.productId);
    try {
      const { cart } = await API.addToCart(productId);
      const total = cart.reduce((s, i) => s + i.quantity, 0);
      updateBadge(total);
      const prod = products.find(p => p.id === productId);
      showToast(`${prod.emoji} ${prod.name} added to cart`);
    } catch (err) {
      showToast(err.message, '⚠️');
    }
  });

  /* ═══════════════════════════════════════════════════════════
     CART VIEW
     ═══════════════════════════════════════════════════════════ */
  async function loadCart() {
    try {
      const { cart, total } = await API.getCart();
      if (cart.length === 0) {
        cartItems.style.display = 'none';
        cartSummary.style.display = 'none';
        cartEmpty.style.display = 'block';
        return;
      }
      cartItems.style.display = 'block';
      cartSummary.style.display = 'block';
      cartEmpty.style.display = 'none';

      // Items
      cartItems.innerHTML = cart.map(i => {
        const dp = discountedPrice(i.price, i.discount);
        return `
          <div class="cart-item" data-cart-id="${i.cartItemId}">
            <div class="cart-item-emoji">${i.emoji}</div>
            <div class="cart-item-details">
              <div class="cart-item-name">${i.name}</div>
              <div class="cart-item-price">${fmtPrice(dp)} / ${i.unit}${i.discount ? ` <span style="color:var(--fc-green-600);font-weight:600;font-size:11px;">${i.discount}% off</span>` : ''}</div>
            </div>
            <div class="qty-stepper">
              <button class="qty-dec" data-cart-id="${i.cartItemId}" data-qty="${i.quantity - 1}">−</button>
              <span class="qty-value">${i.quantity}</span>
              <button class="qty-inc" data-cart-id="${i.cartItemId}" data-qty="${i.quantity + 1}">+</button>
            </div>
            <span class="cart-item-subtotal">${fmtPrice(dp * i.quantity)}</span>
            <button class="remove-btn" data-cart-id="${i.cartItemId}" aria-label="Remove">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>`;
      }).join('');

      // Summary
      const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
      const savings = subtotal - total;
      const delivery = total > 35 ? 0 : 4.99;
      const grandTotal = total + delivery;

      cartSummary.innerHTML = `
        <h3 class="summary-title">Order Summary</h3>
        <div class="summary-row"><span>Subtotal (${cart.reduce((s,i) => s+i.quantity, 0)} items)</span><span>${fmtPrice(subtotal)}</span></div>
        ${savings > 0.01 ? `<div class="summary-row"><span>Discounts</span><span class="savings">-${fmtPrice(savings)}</span></div>` : ''}
        <div class="summary-row"><span>Delivery</span><span>${delivery === 0 ? '<span class="savings">FREE</span>' : fmtPrice(delivery)}</span></div>
        ${delivery > 0 ? `<div class="summary-row" style="font-size:12px"><span style="color:var(--fc-green-600);">Add ${fmtPrice(35 - total)} more for free delivery</span><span></span></div>` : ''}
        <div class="summary-row total"><span>Total</span><span>${fmtPrice(grandTotal)}</span></div>
        <button class="btn btn-primary btn-lg" id="go-checkout" style="margin-top:20px;">Proceed to Checkout</button>
      `;

      // Checkout btn
      $('#go-checkout').addEventListener('click', () => {
        switchView('checkout');
        renderCheckoutSummary(cart, total);
      });

    } catch (err) {
      showToast('Failed to load cart', '⚠️');
    }
  }

  // Cart interactions (delegated)
  document.addEventListener('click', async (e) => {
    // Quantity change
    const qtyBtn = e.target.closest('.qty-dec, .qty-inc');
    if (qtyBtn) {
      const cartId = Number(qtyBtn.dataset.cartId);
      const qty = Number(qtyBtn.dataset.qty);
      try {
        if (qty <= 0) {
          await API.removeCartItem(cartId);
        } else {
          await API.updateCartItem(cartId, qty);
        }
        await loadCart();
        const { cart } = await API.getCart();
        updateBadge(cart.reduce((s, i) => s + i.quantity, 0));
      } catch (err) { showToast(err.message, '⚠️'); }
      return;
    }

    // Remove
    const rmBtn = e.target.closest('.remove-btn');
    if (rmBtn) {
      const cartId = Number(rmBtn.dataset.cartId);
      try {
        await API.removeCartItem(cartId);
        await loadCart();
        const { cart } = await API.getCart();
        updateBadge(cart.reduce((s, i) => s + i.quantity, 0));
        showToast('Item removed from cart', '🗑️');
      } catch (err) { showToast(err.message, '⚠️'); }
    }
  });

  /* ═══════════════════════════════════════════════════════════
     CHECKOUT VIEW
     ═══════════════════════════════════════════════════════════ */
  function renderCheckoutSummary(cart, total) {
    const delivery = total > 35 ? 0 : 4.99;
    const grandTotal = total + delivery;

    checkoutSum.innerHTML = `
      <h3 class="summary-title">Your Order</h3>
      ${cart.map(i => {
        const dp = discountedPrice(i.price, i.discount);
        return `
          <div class="order-item">
            <span class="order-item-emoji">${i.emoji}</span>
            <span class="order-item-name">${i.name}</span>
            <span class="order-item-qty">×${i.quantity}</span>
            <span class="order-item-price">${fmtPrice(dp * i.quantity)}</span>
          </div>`;
      }).join('')}
      <div class="summary-row" style="margin-top:12px;"><span>Subtotal</span><span>${fmtPrice(total)}</span></div>
      <div class="summary-row"><span>Delivery</span><span>${delivery === 0 ? '<span class="savings">FREE</span>' : fmtPrice(delivery)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${fmtPrice(grandTotal)}</span></div>
    `;
  }

  // Payment option UI
  document.addEventListener('change', (e) => {
    if (e.target.name === 'payment') {
      $$('.payment-option').forEach(o => o.classList.remove('selected'));
      e.target.closest('.payment-option').classList.add('selected');
    }
  });

  // Place order
  $('#checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#place-order-btn');
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner"></span> Placing Order…`;

    const customer = {
      name:    $('#cust-name').value.trim(),
      email:   $('#cust-email').value.trim(),
      phone:   $('#cust-phone').value.trim(),
      address: $('#cust-address').value.trim(),
    };

    try {
      const { order } = await API.placeOrder(customer);
      updateBadge(0);
      renderConfirmation(order);
      switchView('confirmation');
      showToast('Order placed successfully! 🎉');
      $('#checkout-form').reset();
      $$('.payment-option').forEach(o => o.classList.remove('selected'));
      $$('.payment-option')[0].classList.add('selected');
    } catch (err) {
      showToast(err.message, '⚠️');
    } finally {
      btn.disabled = false;
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Place Order`;
    }
  });

  /* ═══════════════════════════════════════════════════════════
     CONFIRMATION VIEW
     ═══════════════════════════════════════════════════════════ */
  function renderConfirmation(order) {
    confCard.innerHTML = `
      <div class="conf-check-circle">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h2 class="conf-title">Order Confirmed!</h2>
      <p class="conf-sub">Thank you, ${order.customer.name}. Your order is being prepared.</p>
      <div class="conf-order-id">Order #${order.orderId}</div>

      <div class="conf-items">
        <h4>Items Ordered</h4>
        ${order.items.map(i => {
          const dp = discountedPrice(i.price, i.discount);
          return `
            <div class="order-item">
              <span class="order-item-emoji">${i.emoji}</span>
              <span class="order-item-name">${i.name}</span>
              <span class="order-item-qty">×${i.quantity}</span>
              <span class="order-item-price">${fmtPrice(dp * i.quantity)}</span>
            </div>`;
        }).join('')}
        <div class="conf-total">
          <span>Total Paid</span>
          <span>${fmtPrice(order.total + (order.total > 35 ? 0 : 4.99))}</span>
        </div>
      </div>

      <button class="btn btn-primary btn-lg" id="continue-shopping-btn">Continue Shopping</button>
    `;

    $('#continue-shopping-btn').addEventListener('click', () => {
      switchView('products');
    });
  }

  /* ═══════════════════════════════════════════════════════════
     NAVIGATION
     ═══════════════════════════════════════════════════════════ */
  $('#cart-btn').addEventListener('click', () => {
    switchView('cart');
    loadCart();
  });

  $('#logo-link').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('products');
  });

  $('#back-to-shop').addEventListener('click', () => switchView('products'));
  $('#empty-shop-btn').addEventListener('click', () => switchView('products'));
  $('#back-to-cart').addEventListener('click', () => {
    switchView('cart');
    loadCart();
  });

  /* ═══════════════════════════════════════════════════════════
     BOOT
     ═══════════════════════════════════════════════════════════ */
  async function init() {
    await loadProducts();
    // Sync badge with server cart
    try {
      const { cart } = await API.getCart();
      updateBadge(cart.reduce((s, i) => s + i.quantity, 0));
    } catch {}
  }

  init();
})();
