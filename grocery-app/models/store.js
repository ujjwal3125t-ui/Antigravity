// ─── In-Memory Store ─────────────────────────────────────────
// Shared mutable state for cart items and placed orders.

const cart = [];   // { cartItemId, productId, name, emoji, price, unit, quantity }
const orders = []; // { orderId, items[], total, status, createdAt, customer }

let nextCartId  = 1;
let nextOrderId = 1000;

/* ── Cart helpers ──────────────────────────────────────────── */

function getCart() {
  return cart;
}

function addToCart(product, quantity = 1) {
  const existing = cart.find(i => i.productId === product.id);
  if (existing) {
    existing.quantity += quantity;
    return existing;
  }
  const item = {
    cartItemId: nextCartId++,
    productId: product.id,
    name: product.name,
    emoji: product.emoji,
    price: product.price,
    unit: product.unit,
    discount: product.discount || 0,
    quantity,
  };
  cart.push(item);
  return item;
}

function updateCartItem(cartItemId, quantity) {
  const item = cart.find(i => i.cartItemId === cartItemId);
  if (!item) return null;
  if (quantity <= 0) return removeCartItem(cartItemId);
  item.quantity = quantity;
  return item;
}

function removeCartItem(cartItemId) {
  const idx = cart.findIndex(i => i.cartItemId === cartItemId);
  if (idx === -1) return null;
  return cart.splice(idx, 1)[0];
}

function clearCart() {
  cart.length = 0;
}

function cartTotal() {
  return cart.reduce((sum, i) => {
    const discounted = i.price * (1 - (i.discount || 0) / 100);
    return sum + discounted * i.quantity;
  }, 0);
}

/* ── Order helpers ─────────────────────────────────────────── */

function placeOrder(customer) {
  if (cart.length === 0) return null;
  const order = {
    orderId: nextOrderId++,
    items: cart.map(i => ({ ...i })),
    total: cartTotal(),
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    customer,
  };
  orders.push(order);
  clearCart();
  return order;
}

function getOrders() {
  return orders;
}

function getOrderById(orderId) {
  return orders.find(o => o.orderId === orderId) || null;
}

module.exports = {
  getCart, addToCart, updateCartItem, removeCartItem, clearCart, cartTotal,
  placeOrder, getOrders, getOrderById,
};
