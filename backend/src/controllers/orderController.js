const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');

const checkout = async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart.product');

  if (!user.cart.length) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  let totalAmount = 0;
  const orderItems = [];

  for (const item of user.cart) {
    const product = await Product.findById(item.product._id);

    if (!product || product.stock < item.quantity) {
      return res.status(400).json({
        message: `Stock unavailable for ${item.product.name}`
      });
    }

    product.stock -= item.quantity;
    await product.save();

    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity
    });

    totalAmount += product.price * item.quantity;
  }

  const order = await Order.create({
    user: user._id,
    items: orderItems,
    totalAmount
  });

  user.cart = [];
  await user.save();

  res.status(201).json(order);
};

const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

module.exports = {
  checkout,
  getMyOrders
};
