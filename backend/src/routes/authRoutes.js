const express = require('express');
const { body } = require('express-validator');
const { sendRegistrationOtp, registerUser, loginUser, getProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

router.post(
  '/send-otp',
  [body('email').isEmail().withMessage('Valid email is required')],
  asyncHandler(sendRegistrationOtp)
);

router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 chars'),
    body('otp').isLength({ min: 6, max: 6 }).withMessage('Valid 6-digit OTP is required')
  ],
  asyncHandler(registerUser)
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  asyncHandler(loginUser)
);

router.get('/profile', protect, asyncHandler(getProfile));

module.exports = router;
