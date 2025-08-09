const express = require('express');
const router = express.Router();
const { createOrder, placeOrder, getAllOrders } = require('../controllers/orderController');

// Route to order multiple items (cart)
router.post('/create', createOrder);

// Route to place single item order
router.post('/', placeOrder);  // Or use /place if you want it clear

// View all orders
router.get('/', getAllOrders);

module.exports = router;
