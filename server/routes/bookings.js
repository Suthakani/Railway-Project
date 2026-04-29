// server/routes/bookings.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken'); // ⭐ Token Verify செய்ய இது தேவை
const Booking = require('../models/Booking');

// ⭐⭐ Normal User Auth Middleware ⭐⭐
const userAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ message: "Login செய்யுங்கள்" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id: ..., role: ... }
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid Token" });
  }
};

// Create new booking
router.post('/new', userAuth, async (req, res) => {
  try {
    console.log("📥 Incoming Data:", req.body);

    const {
      passengers,
      trainName,
      trainNumber,
      from,
      to,
      travelClass,
      price,
      seats
    } = req.body;

    // 🔴 Validation (user field இங்கே தேவையில்லை, ஏனெனில் Token-இல் இருந்து வருகிறது)
    if (!trainNumber || !passengers || passengers.length === 0) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    const pnr = "BY" + Math.floor(10000000 + Math.random() * 90000000);

    const newBooking = new Booking({
      user: req.user.id, // ⭐⭐ Frontend-இல் இருந்து user அனுப்ப வேண்டாம், Token-இல் இருந்து ID எடுக்கிறோம்
      passengers,
      trainName,
      trainNumber,
      from,
      to,
      travelClass,
      price,
      seats,
      pnr
    });

    const savedBooking = await newBooking.save();

    res.status(201).json(savedBooking);

  } catch (err) {
    console.log("❌ Validation Error:", err.message);
    res.status(400).json({ message: err.message });
  }
});

// Get bookings by user (My Bookings)
router.get('/my-bookings', userAuth, async (req, res) => {
  try {
    // ⭐⭐ URL-இல் userId கொடுக்க வேண்டாம், Token-இல் இருந்து தானா எடுத்துக்கொள்ளும்
    const bookings = await Booking
      .find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;