const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');

exports.createOrder = async (req, res) => {
  const userId = req.user.id;
  const { items, address, payment } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Order items are required' });
  }
  if (!address || !address.name || !address.street || !address.city || !address.zip) {
    return res.status(400).json({ message: 'Shipping address details are incomplete' });
  }
  if (!payment || !payment.cardNumber) {
    return res.status(400).json({ message: 'Payment details are incomplete' });
  }

  try {
    let subtotal = 0;
    const orderItems = [];
    
    // Fetch product details securely from DB to calculate prices
    for (const item of items) {
      const p = await Product.findById(item.productId);
      if (!p) {
        return res.status(400).json({ message: `Product with ID ${item.productId} not found` });
      }
      subtotal += p.price * item.quantity;
      
      orderItems.push({
        productId: p._id,
        title: p.title,
        price: p.price,
        image: p.image,
        quantity: item.quantity,
        variant: item.variant
      });
    }

    const tax = subtotal * 0.07;
    const shipping = subtotal >= 150 ? 0 : 8.00;
    const total = subtotal + tax + shipping;

    // Generate custom order ID
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `LM-${randomSuffix}`;

    // Create Order in DB
    const order = new Order({
      userId,
      orderId,
      items: orderItems,
      address,
      payment: {
        method: payment.method || 'Credit Card',
        last4: payment.cardNumber.replace(/\s/g, '').slice(-4)
      },
      total
    });
    await order.save();

    // Clear user cart
    await Cart.findOneAndUpdate({ userId }, { items: [] });

    res.status(201).json({
      message: 'Order created successfully',
      orderId,
      total
    });
  } catch (err) {
    console.error('Create order error:', err);
    res.status(500).json({ message: 'Error processing order' });
  }
};

exports.getUserOrders = async (req, res) => {
  const userId = req.user.id;
  try {
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    console.error('Get user orders error:', err);
    res.status(500).json({ message: 'Error retrieving order history' });
  }
};
