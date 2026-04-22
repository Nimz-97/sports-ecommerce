const Order = require('../models/Order');

const validStatuses = ['pending', 'processing', 'shipped', 'delivered'];

const getAllOrders = async (req, res) => {
  const orders = await Order.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  res.json(orders);
};

const acceptOrder = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  if (order.status !== 'pending') {
    return res.status(400).json({ message: 'Only pending orders can be accepted' });
  }

  order.status = 'processing';
  const updatedOrder = await order.save();

  res.json(updatedOrder);
};

const updateOrderStatus = async (req, res) => {
  const { status } = req.body;
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid order status' });
  }

  order.status = status;
  const updatedOrder = await order.save();

  res.json(updatedOrder);
};

module.exports = { getAllOrders, acceptOrder, updateOrderStatus };
