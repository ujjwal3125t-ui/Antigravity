const express = require('express');
const router = express.Router();
const { products } = require('../data/products');
const store = require('../models/store');

// GET /api/cart
router.get('/', (_req, res) => {
  res.json({ cart: store.getCart(), total: store.cartTotal() });
});

// POST /api/cart  — body: { productId, quantity? }
router.post('/', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  if (!product.inStock) return res.status(400).json({ error: 'Product out of stock' });

  const item = store.addToCart(product, quantity);
  res.status(201).json({ item, cart: store.getCart(), total: store.cartTotal() });
});

// PUT /api/cart/:cartItemId  — body: { quantity }
router.put('/:cartItemId', (req, res) => {
  const { quantity } = req.body;
  const item = store.updateCartItem(Number(req.params.cartItemId), quantity);
  if (!item) return res.status(404).json({ error: 'Cart item not found' });
  res.json({ item, cart: store.getCart(), total: store.cartTotal() });
});

// DELETE /api/cart/:cartItemId
router.delete('/:cartItemId', (req, res) => {
  const removed = store.removeCartItem(Number(req.params.cartItemId));
  if (!removed) return res.status(404).json({ error: 'Cart item not found' });
  res.json({ removed, cart: store.getCart(), total: store.cartTotal() });
});

module.exports = router;
