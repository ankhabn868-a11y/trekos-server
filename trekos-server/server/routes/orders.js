const router = require('express').Router();
const Order = require('../models/Order');

// Create order
router.post('/', async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    const saved = await newOrder.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
// POST /api/orders
router.post('/', async (req, res) => {
  try {
    const newOrder = new Order({
      userId: req.body.userId || 'guest',
      cart: req.body.cart,
      total: req.body.total
    });
    const saved = await newOrder.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json(err);
  }
});
