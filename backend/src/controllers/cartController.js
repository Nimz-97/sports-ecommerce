const User = require('../models/User');
const Product = require('../models/Product');

const getCart = async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart.product');
  res.json(user.cart);
};

const addToCart = async (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return res.status(400).json({ message: 'productId is required' });
  }

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  if (product.stock < quantity) {
    return res.status(400).json({ message: 'Insufficient stock available' });
  }

  const user = await User.findById(req.user._id);
  const existingItem = user.cart.find((item) => item.product.toString() === productId);

  if (existingItem) {
    const newQty = existingItem.quantity + Number(quantity);
    if (newQty > product.stock) {
      return res.status(400).json({ message: 'Cannot add more than available stock' });
    }
    existingItem.quantity = newQty;
  } else {
    user.cart.push({ product: productId, quantity: Number(quantity) });
  }

  await user.save();
  const updatedUser = await User.findById(req.user._id).populate('cart.product');
  res.status(201).json(updatedUser.cart);
};

const removeFromCart = async (req, res) => {
  const { productId } = req.params;
  const user = await User.findById(req.user._id);

  user.cart = user.cart.filter((item) => item.product.toString() !== productId);
  await user.save();

  const updatedUser = await User.findById(req.user._id).populate('cart.product');
  res.json(updatedUser.cart);
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart
};
