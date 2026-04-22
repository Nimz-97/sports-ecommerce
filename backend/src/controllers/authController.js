const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const EmailOtp = require('../models/EmailOtp');
const generateToken = require('../utils/generateToken');
const sendEmail = require('../utils/sendEmail');

const hashOtp = (otp) => crypto.createHash('sha256').update(otp).digest('hex');

const sendRegistrationOtp = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const email = req.body.email.toLowerCase();
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const now = new Date();
  const existingOtp = await EmailOtp.findOne({ email });
  if (existingOtp && now.getTime() - existingOtp.sentAt.getTime() < 60 * 1000) {
    return res.status(429).json({ message: 'Please wait 60 seconds before requesting another OTP' });
  }

  const otp = `${Math.floor(100000 + Math.random() * 900000)}`;
  const otpHash = hashOtp(otp);
  const expiryMinutes = Number(process.env.OTP_EXPIRY_MINUTES || 10);
  const expiresAt = new Date(now.getTime() + expiryMinutes * 60 * 1000);

  await EmailOtp.findOneAndUpdate(
    { email },
    {
      email,
      otpHash,
      expiresAt,
      sentAt: now,
      attempts: 0
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const otpDevMode = String(process.env.OTP_DEV_MODE || 'false') === 'true';
  if (otpDevMode) {
    return res.json({
      message: 'OTP generated in development mode',
      otp
    });
  }

  try {
    await sendEmail({
      to: email,
      subject: 'Your Sports Store Registration OTP',
      text: `Your OTP is ${otp}. It expires in ${expiryMinutes} minutes.`
    });
  } catch (error) {
    if (error.message && error.message.includes('535-5.7.8')) {
      return res.status(500).json({
        message:
          'SMTP login failed. Your account does not allow Gmail app passwords. Use another SMTP provider or enable OTP_DEV_MODE=true for local testing.'
      });
    }

    throw error;
  }

  return res.json({ message: 'OTP sent successfully to your email' });
};

const registerUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password, otp } = req.body;
  const normalizedEmail = email.toLowerCase();

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const otpRecord = await EmailOtp.findOne({ email: normalizedEmail });
  if (!otpRecord) {
    return res.status(400).json({ message: 'OTP verification required. Please request OTP first.' });
  }

  if (new Date() > otpRecord.expiresAt) {
    await EmailOtp.deleteOne({ _id: otpRecord._id });
    return res.status(400).json({ message: 'OTP expired. Please request a new OTP.' });
  }

  if (otpRecord.attempts >= 5) {
    return res.status(400).json({ message: 'Too many invalid OTP attempts. Request a new OTP.' });
  }

  const isOtpValid = hashOtp(otp) === otpRecord.otpHash;
  if (!isOtpValid) {
    otpRecord.attempts += 1;
    await otpRecord.save();
    return res.status(400).json({ message: 'Invalid OTP' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword
  });

  await EmailOtp.deleteOne({ _id: otpRecord._id });

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
    token: generateToken(user._id, user.isAdmin)
  });
};

const loginUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
    token: generateToken(user._id, user.isAdmin)
  });
};

const getProfile = async (req, res) => {
  res.json(req.user);
};

module.exports = {
  sendRegistrationOtp,
  registerUser,
  loginUser,
  getProfile
};
