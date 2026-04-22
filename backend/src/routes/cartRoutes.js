const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getCart, addToCart, removeFromCart } = require('../controllers/cartController');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

router.get('/', protect, asyncHandler(getCart));
router.post('/', protect, asyncHandler(addToCart));
router.delete('/:productId', protect, asyncHandler(removeFromCart));

module.exports = router;
