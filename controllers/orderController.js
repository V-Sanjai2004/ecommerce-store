const Order = require('../models/orderModel');
const Product = require('../models/productModel');

// 👇 Old logic: Order multiple products at once (cart-based)
exports.createOrder = async (req, res) => {
  try {
    const { products } = req.body;

    let totalAmount = 0;

    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ error: 'Product not found' });
      totalAmount += product.price * item.quantity;
    }

    const newOrder = new Order({ products, totalAmount });
    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (err) {
    console.error('Error in createOrder:', err.message);
    res.status(500).json({ error: 'Failed to place order' });
  }
};

// ✅ New logic: Order one product at a time
exports.placeOrder = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  if (!userId || !productId || !quantity) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const totalAmount = product.price * quantity;

    const newOrder = new Order({
      userId,
      products: [{ productId, quantity }],
      totalAmount,
    });

    await newOrder.save();
    res.status(201).json({ message: 'Order placed successfully', order: newOrder });
  } catch (err) {
    console.error('Error placing order:', err.message);
    res.status(500).json({ error: 'Failed to place order' });
  }
};

// 📦 Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('products.productId');
    res.json(orders);
  } catch (err) {
    console.error('Error fetching orders:', err.message);
    res.status(500).json({ error: 'Error fetching orders' });
  }
};
