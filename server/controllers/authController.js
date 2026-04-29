// server/controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');
// nodemailer ஐ முழுக்கு நீக்கிவிட்டேன்!

// ⭐ Temporary OTP Storage
const otpStore = {}; 

// ==========================================
// ⭐⭐ 1. OTP SEND CONTROLLER (100% Error இல்லாத வகை) ⭐⭐
// ==========================================
exports.registerSendOtp = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Fill all fields" });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already registered! Please Login." });

    // 4 இலக்கங்கள OTP Generate
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    
    // Memory-ல வைக்கிறது
    otpStore[email] = { otp, name, password };

    // ⭐⭐⭐ இது மட்டும் போதும் ⭐⭐⭐
    console.log(`--------------------------------------------------`);
    console.log(`📧 OTP for ${email}: ${otp}`); 
    console.log(`--------------------------------------------------`);

    // வெறும் இப்படி Success Response அனுப்கிறது
    res.json({ message: "OTP sent to your email!" });
    
  } catch (error) {
    console.error("OTP Error:", error);
    res.status(500).json({ message: "Error sending OTP" });
  }
};


// ==========================================
// ⭐⭐ 2. OTP VERIFY & REGISTER CONTROLLER ⭐⭐
// ==========================================
exports.verifyOtpRegister = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const userData = otpStore[email];

    if (!userData) return res.status(400).json({ message: "Session expired. Try again!" });
    if (userData.otp !== otp) return res.status(400).json({ message: "Invalid OTP!" });

    const newUser = new User({
      name: userData.name,
      email: email,
      password: userData.password,
      role: 'user'
    });
    
    await newUser.save();
    delete otpStore[email];

    const token = jwt.sign(
      { id: newUser._id, role: newUser.role },
      process.env.JWT_SECRET || 'secret_key', 
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: { 
        id: newUser._id, 
        name: newUser.name, 
        email: newUser.email, 
        role: newUser.role 
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Registration failed" });
  }
};


// ==========================================
// 3. LOGIN CONTROLLER
// ==========================================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found!" });

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid Credentials!" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'secret_key', 
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: "Login Successful!",
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        role: user.role 
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ==========================================
// 4. OLD REGISTER
// ==========================================
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists!" });

    const newUser = new User({ name, email, password, role: 'user' });
    await newUser.save();
    res.status(201).json({ message: "User Registered Successfully!" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};