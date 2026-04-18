const express = require('express');
const router = express.Router();
const { products, categories } = require('../data/products');

// GET /api/products — list all products, optional ?category= filter
router.get('/', (req, res) => {
  const { category, search } = req.query;
  let result = products;

  if (category) {
    result = result.filter(p => p.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  res.json({ products: result });
});

// GET /api/products/categories
router.get('/categories', (_req, res) => {
  res.json({ categories });
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json({ product });
});

module.exports = router;
