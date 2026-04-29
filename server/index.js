// server/index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Routes Import
const authRoutes = require('./routes/authRoutes');
const trainRoutes = require('./routes/trains');
const bookingRoutes = require('./routes/bookings');
const adminRoutes = require('./routes/admin'); // ✅ Admin Route Imported
const Train = require('./models/Train'); // Model for Seeding

const app = express();

// 1. MIDDLEWARE
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true
}));
app.use(express.json());

// 2. SPECIFIC GET ALL TRAINS ROUTE
// Public API (Login vendam)
app.get('/api/trains', async (req, res) => {
  try {
    const trains = await Train.find({}); 
    res.json(trains);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. ROUTE MOUNTING
app.use('/api/auth', authRoutes);
app.use('/api/trains', trainRoutes);     // Handles other train routes like Search/Book
app.use('/api/bookings', bookingRoutes);
app.use('/api/admin', adminRoutes);     // ✅ Admin Dashboard Routes Active here

// 4. DB CONNECTION & SEEDING
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/railway_db";

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully!");
    seedDB(); // Call seeding function after connection
  })
  .catch((err) => {
    console.log("❌ DB Connection Error:", err.message);
  });

// Sample Data Injection (Seeding)
const seedDB = async () => {
  try {
    const count = await Train.countDocuments();
    if (count === 0) {
      console.log("🌱 Seeding Database...");
      const sampleTrains = [
        // ⭐ Fields updated to 'from' & 'to' to match Admin logic
        { trainName: "Vande Bharat", trainNumber: 22436, from: "Chennai", to: "Madurai", departureTime: "06:00", arrivalTime: "12:10", price: 1200 },
        { trainName: "Pandian Exp", trainNumber: 12637, from: "Chennai", to: "Madurai", departureTime: "21:40", arrivalTime: "05:15", price: 540 },
        { trainName: "Nellai Express", trainNumber: 12631, from: "Chennai", to: "Tirunelveli", departureTime: "20:10", arrivalTime: "06:40", price: 600 },
        { trainName: "Shatabdi Exp", trainNumber: 12007, from: "Chennai", to: "Coimbatore", departureTime: "07:15", arrivalTime: "14:15", price: 950 }
      ];
      await Train.insertMany(sampleTrains);
      console.log("🚂 Sample Trains Seeded Successfully!");
    } else {
      console.log("ℹ️ Database already contains trains. Skipping seed.");
    }
  } catch (error) {
    console.log("❌ Seeding Error:", error);
  }
};

app.get('/', (req, res) => {
  res.send("Bharat Yatri Server is Running...");
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});