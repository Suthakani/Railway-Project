const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Booking = require('../models/Booking');
const Train = require('../models/Train');
const User = require('../models/User');

// ⭐⭐ ADMIN AUTH MIDDLEWARE ⭐⭐
// Token verify panni User ID find pannu
const adminAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: "Access Denied. No Token Provided." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password'); // Password exclude panni fetch pannu

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (user.role !== 'admin') {
      return res.status(403).json({ message: "Forbidden. Admin Access Required." });
    }

    req.user = user; // Attach user to request
    next();
  } catch (err) {
    console.error("Admin Auth Error:", err);
    return res.status(401).json({ message: "Invalid Token." });
  }
};

// ⭐ Admin Auth Apply செய்யுங்கள் (Indha route kulla vara ellarum admin-aa nu check aagum)
router.use(adminAuth);

// 1. GET ALL BOOKINGS (UPDATED FOR SCHEMA MATCH)
// User Name fetch pannudhu -> "Yar book pannirukanga nu theriyum"
router.get('/all-bookings', async (req, res) => {
  try {
    const allBookings = await Booking.find()
      .sort({ createdAt: -1 }) // Latest bookings first (createdAt-ukum match aagum)
      .populate('user', 'name email phone');    // ⭐ 'userId' -> 'user' nu maathirom (Schema-ku match aagum)
    
    // Note: Train details already Booking object-la irukkum (trainName, trainNumber), 
    // so 'populate('trainId')' vechurukka vendam.

    res.json(allBookings);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

// 2. GET ALL TRAINS
router.get('/all-trains', async (req, res) => {
  try {
    const allTrains = await Train.find().sort({ createdAt: -1 });
    res.json(allTrains);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch trains" });
  }
});

// 3. ADD NEW TRAIN (With Duplicate Check)
router.post('/add-train', async (req, res) => {
  try {
    // Check if Train Number already exists
    const existingTrain = await Train.findOne({ trainNumber: req.body.trainNumber });
    if (existingTrain) {
      return res.status(400).json({ message: "Train Number already exists!" });
    }

    const trainData = {
      trainName: req.body.trainName,
      trainNumber: req.body.trainNumber,
      price: req.body.price,
      from: req.body.source || req.body.from, 
      to: req.body.destination || req.body.to, 
      departureTime: req.body.departureTime || '10:00',
      arrivalTime: req.body.arrivalTime || '18:00',
      type: 'Express' // Default type
    };

    const newTrain = new Train(trainData);
    const savedTrain = await newTrain.save();
    
    res.status(201).json({ message: "Train Added Successfully!", train: savedTrain });
  } catch (err) {
    console.error("Error adding train:", err);
    res.status(400).json({ message: "Error adding train: " + err.message });
  }
});

// 4. DELETE TRAIN
router.delete('/delete-train/:id', async (req, res) => {
  try {
    const deletedTrain = await Train.findByIdAndDelete(req.params.id);
    if (!deletedTrain) {
      return res.status(404).json({ message: "Train not found" });
    }
    res.json({ message: "Train Deleted Successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting train" });
  }
});

// 5. DELETE BOOKING (Or Cancel)
router.delete('/delete-booking/:id', async (req, res) => {
  try {
    const deletedBooking = await Booking.findByIdAndDelete(req.params.id);
    if (!deletedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json({ message: "Booking Cancelled Successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error cancelling booking" });
  }
});

module.exports = router;