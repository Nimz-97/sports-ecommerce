const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { checkout, getMyOrders } = require('../controllers/orderController');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

router.post('/checkout', protect, asyncHandler(checkout));
router.get('/my-orders', protect, asyncHandler(getMyOrders));

module.exports = router;
