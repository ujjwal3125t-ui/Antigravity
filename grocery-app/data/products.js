// ─── Product Seed Data ───────────────────────────────────────
// Each product has an emoji "thumbnail", category, price & unit.

const products = [
  // ── Fruits & Vegetables ──
  { id: 1,  name: 'Organic Bananas',     category: 'Fruits & Vegetables', price: 1.49, unit: 'bunch',  emoji: '🍌', rating: 4.8, inStock: true,  discount: 0,  description: 'Sweet, ripe organic bananas — perfect for smoothies or snacking.' },
  { id: 2,  name: 'Fresh Strawberries',   category: 'Fruits & Vegetables', price: 3.99, unit: 'pack',   emoji: '🍓', rating: 4.7, inStock: true,  discount: 10, description: 'Juicy, hand-picked strawberries bursting with flavor.' },
  { id: 3,  name: 'Hass Avocado',         category: 'Fruits & Vegetables', price: 1.99, unit: 'each',   emoji: '🥑', rating: 4.6, inStock: true,  discount: 0,  description: 'Creamy, ripe Hass avocados — ideal for toast and guacamole.' },
  { id: 4,  name: 'Baby Spinach',         category: 'Fruits & Vegetables', price: 2.99, unit: 'bag',    emoji: '🥬', rating: 4.5, inStock: true,  discount: 0,  description: 'Tender baby spinach leaves, triple-washed and ready to eat.' },
  { id: 5,  name: 'Red Bell Pepper',      category: 'Fruits & Vegetables', price: 1.29, unit: 'each',   emoji: '🫑', rating: 4.4, inStock: true,  discount: 0,  description: 'Crisp, sweet red bell peppers — great roasted or fresh.' },

  // ── Dairy & Eggs ──
  { id: 6,  name: 'Whole Milk',           category: 'Dairy & Eggs', price: 3.49, unit: 'gallon', emoji: '🥛', rating: 4.7, inStock: true,  discount: 0,  description: 'Farm-fresh whole milk with natural creaminess.' },
  { id: 7,  name: 'Free Range Eggs',      category: 'Dairy & Eggs', price: 4.99, unit: 'dozen',  emoji: '🥚', rating: 4.9, inStock: true,  discount: 5,  description: 'Pasture-raised eggs from free-roaming hens.' },
  { id: 8,  name: 'Greek Yogurt',         category: 'Dairy & Eggs', price: 5.49, unit: 'tub',    emoji: '🍶', rating: 4.6, inStock: true,  discount: 0,  description: 'Thick, protein-rich Greek yogurt — plain and versatile.' },
  { id: 9,  name: 'Aged Cheddar',         category: 'Dairy & Eggs', price: 6.99, unit: 'block',  emoji: '🧀', rating: 4.8, inStock: true,  discount: 0,  description: '18-month aged sharp cheddar with bold, complex flavor.' },

  // ── Bakery ──
  { id: 10, name: 'Sourdough Bread',      category: 'Bakery', price: 4.99, unit: 'loaf',   emoji: '🍞', rating: 4.9, inStock: true,  discount: 0,  description: 'Artisan sourdough with a crisp crust and tangy crumb.' },
  { id: 11, name: 'Butter Croissants',    category: 'Bakery', price: 3.99, unit: '4-pack', emoji: '🥐', rating: 4.7, inStock: true,  discount: 15, description: 'Flaky, golden croissants made with real French butter.' },
  { id: 12, name: 'Blueberry Muffins',    category: 'Bakery', price: 5.49, unit: '6-pack', emoji: '🧁', rating: 4.5, inStock: true,  discount: 0,  description: 'Moist muffins loaded with wild blueberries.' },
  { id: 13, name: 'Everything Bagels',    category: 'Bakery', price: 3.49, unit: '6-pack', emoji: '🥯', rating: 4.6, inStock: true,  discount: 0,  description: 'Classic New York-style bagels with everything seasoning.' },

  // ── Beverages ──
  { id: 14, name: 'Fresh Orange Juice',   category: 'Beverages', price: 4.99, unit: 'carton', emoji: '🍊', rating: 4.7, inStock: true,  discount: 0,  description: 'Not-from-concentrate orange juice, squeezed fresh daily.' },
  { id: 15, name: 'Sparkling Water',      category: 'Beverages', price: 1.29, unit: 'bottle', emoji: '💧', rating: 4.3, inStock: true,  discount: 0,  description: 'Naturally carbonated mineral water — zero calories.' },
  { id: 16, name: 'Cold Brew Coffee',     category: 'Beverages', price: 5.99, unit: 'bottle', emoji: '☕', rating: 4.8, inStock: true,  discount: 10, description: 'Smooth, bold cold brew steeped for 16 hours.' },
  { id: 17, name: 'Green Smoothie',       category: 'Beverages', price: 4.49, unit: 'bottle', emoji: '🥤', rating: 4.4, inStock: true,  discount: 0,  description: 'Kale, banana, and mango blended into a nutrient-packed smoothie.' },

  // ── Snacks ──
  { id: 18, name: 'Trail Mix',            category: 'Snacks', price: 6.99, unit: 'bag',  emoji: '🥜', rating: 4.5, inStock: true,  discount: 0,  description: 'Almonds, cashews, raisins, and dark chocolate chips.' },
  { id: 19, name: 'Dark Chocolate 72%',   category: 'Snacks', price: 3.49, unit: 'bar',  emoji: '🍫', rating: 4.8, inStock: true,  discount: 0,  description: 'Rich 72% cacao dark chocolate — smooth and bittersweet.' },
  { id: 20, name: 'Organic Popcorn',      category: 'Snacks', price: 2.99, unit: 'bag',  emoji: '🍿', rating: 4.3, inStock: true,  discount: 0,  description: 'Lightly salted organic popcorn — the perfect movie snack.' },
  { id: 21, name: 'Rice Crackers',        category: 'Snacks', price: 3.99, unit: 'box',  emoji: '🍘', rating: 4.2, inStock: true,  discount: 0,  description: 'Crispy rice crackers seasoned with soy and sesame.' },

  // ── Meat & Seafood ──
  { id: 22, name: 'Chicken Breast',       category: 'Meat & Seafood', price: 7.99,  unit: 'lb', emoji: '🍗', rating: 4.6, inStock: true,  discount: 0,  description: 'Boneless, skinless chicken breast — antibiotic-free.' },
  { id: 23, name: 'Atlantic Salmon',      category: 'Meat & Seafood', price: 12.99, unit: 'lb', emoji: '🐟', rating: 4.9, inStock: true,  discount: 5,  description: 'Wild-caught Atlantic salmon fillet, rich in omega-3.' },
  { id: 24, name: 'Ground Turkey',        category: 'Meat & Seafood', price: 6.49,  unit: 'lb', emoji: '🦃', rating: 4.4, inStock: true,  discount: 0,  description: 'Lean ground turkey — great for burgers and chili.' },
  { id: 25, name: 'Jumbo Shrimp',         category: 'Meat & Seafood', price: 10.99, unit: 'lb', emoji: '🦐', rating: 4.7, inStock: true,  discount: 0,  description: 'Wild-caught jumbo shrimp, peeled and deveined.' },

  // ── Pantry Staples ──
  { id: 26, name: 'Extra Virgin Olive Oil',category: 'Pantry Staples', price: 8.99, unit: 'bottle', emoji: '🫒', rating: 4.8, inStock: true,  discount: 0,  description: 'Cold-pressed extra virgin olive oil from Tuscany.' },
  { id: 27, name: 'Basmati Rice',         category: 'Pantry Staples', price: 4.99, unit: 'bag',    emoji: '🍚', rating: 4.6, inStock: true,  discount: 0,  description: 'Aged basmati rice with long, fluffy grains.' },
  { id: 28, name: 'Penne Pasta',          category: 'Pantry Staples', price: 1.99, unit: 'box',    emoji: '🍝', rating: 4.4, inStock: true,  discount: 0,  description: 'Bronze-die cut penne — holds sauce perfectly.' },
  { id: 29, name: 'San Marzano Tomatoes', category: 'Pantry Staples', price: 3.49, unit: 'can',    emoji: '🍅', rating: 4.7, inStock: true,  discount: 0,  description: 'Imported San Marzano whole peeled tomatoes.' },

  // ── Frozen Foods ──
  { id: 30, name: 'Frozen Berry Mix',     category: 'Frozen Foods', price: 5.99, unit: 'bag',  emoji: '🫐', rating: 4.5, inStock: true,  discount: 0,  description: 'Blueberries, raspberries, and blackberries — flash-frozen.' },
  { id: 31, name: 'Vanilla Ice Cream',    category: 'Frozen Foods', price: 4.99, unit: 'pint', emoji: '🍦', rating: 4.8, inStock: true,  discount: 0,  description: 'Small-batch vanilla bean ice cream with real Madagascar vanilla.' },
  { id: 32, name: 'Margherita Pizza',     category: 'Frozen Foods', price: 6.99, unit: 'box',  emoji: '🍕', rating: 4.3, inStock: true,  discount: 20, description: 'Stone-fired thin-crust pizza with mozzarella and basil.' },
];

// Derive unique categories
const categories = [...new Set(products.map(p => p.category))];

module.exports = { products, categories };
