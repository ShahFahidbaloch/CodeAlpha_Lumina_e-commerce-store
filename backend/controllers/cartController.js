const Cart = require('../models/Cart');

exports.getCart = async (req, res) => {
  const userId = req.user.id;
  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
      await cart.save();
    }
    res.status(200).json({ items: cart.items });
  } catch (err) {
    console.error('Get cart error:', err);
    res.status(500).json({ message: 'Error retrieving shopping cart' });
  }
};

exports.syncCart = async (req, res) => {
  const userId = req.user.id;
  const { items } = req.body;

  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ message: 'Cart items list is required and must be an array' });
  }

  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items });
    } else {
      cart.items = items;
    }
    await cart.save();
    res.status(200).json({ message: 'Shopping cart synced successfully' });
  } catch (err) {
    console.error('Sync cart error:', err);
    res.status(500).json({ message: 'Error synchronizing shopping cart' });
  }
};
