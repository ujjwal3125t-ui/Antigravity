const express = require('express');
const router = express.Router();
const store = require('../models/store');

// POST /api/orders — body: { customer: { name, email, phone, address } }
router.post('/', (req, res) => {
  const { customer } = req.body;
  if (!customer || !customer.name || !customer.email || !customer.address) {
    return res.status(400).json({ error: 'Customer name, email, and address are required.' });
  }

  const order = store.placeOrder(customer);
  if (!order) return res.status(400).json({ error: 'Cart is empty — add items before placing an order.' });

  res.status(201).json({ order });
});

// GET /api/orders
router.get('/', (_req, res) => {
  res.json({ orders: store.getOrders() });
});

// GET /api/orders/:orderId
router.get('/:orderId', (req, res) => {
  const order = store.getOrderById(Number(req.params.orderId));
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json({ order });
});

module.exports = router;
