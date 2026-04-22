const express = require('express');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { getAllOrders, acceptOrder, updateOrderStatus } = require('../controllers/adminController');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

router.get('/orders', protect, adminOnly, asyncHandler(getAllOrders));
router.patch('/orders/:id/accept', protect, adminOnly, asyncHandler(acceptOrder));
router.patch('/orders/:id/status', protect, adminOnly, asyncHandler(updateOrderStatus));

module.exports = router;
