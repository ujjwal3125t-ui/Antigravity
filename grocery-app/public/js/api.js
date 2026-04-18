// ─── API Client ──────────────────────────────────────────────
// Thin fetch wrapper for every backend endpoint.

const API = (() => {
  const BASE = '/api';

  async function request(path, opts = {}) {
    const res = await fetch(BASE + path, {
      headers: { 'Content-Type': 'application/json' },
      ...opts,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data;
  }

  return {
    // Products
    getProducts:    (params = '')  => request('/products' + (params ? '?' + params : '')),
    getCategories:  ()             => request('/products/categories'),
    getProduct:     (id)           => request('/products/' + id),

    // Cart
    getCart:        ()             => request('/cart'),
    addToCart:      (productId, quantity = 1) =>
      request('/cart', { method: 'POST', body: JSON.stringify({ productId, quantity }) }),
    updateCartItem: (cartItemId, quantity) =>
      request('/cart/' + cartItemId, { method: 'PUT', body: JSON.stringify({ quantity }) }),
    removeCartItem: (cartItemId) =>
      request('/cart/' + cartItemId, { method: 'DELETE' }),

    // Orders
    placeOrder:     (customer) =>
      request('/orders', { method: 'POST', body: JSON.stringify({ customer }) }),
    getOrders:      ()             => request('/orders'),
    getOrder:       (id)           => request('/orders/' + id),
  };
})();
