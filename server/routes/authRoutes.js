// server/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// ⭐ பழைய Direct Register Route-ஐ இப்படி Comment பண்ணுங்கள் (தேவைப்பட்டால் மட்டும் பயன்படுத்துங்கள், OTP வருறதால் இது வேண்டாம்)
// router.post('/register', authController.register);

// Login Route (இது மாற்றம் இல்லை)
router.post('/login', authController.login); 

// ⭐⭐ புதிய OTP Routes ⭐⭐
router.post('/register-send-otp', authController.registerSendOtp);
router.post('/verify-otp-register', authController.verifyOtpRegister);

module.exports = router;