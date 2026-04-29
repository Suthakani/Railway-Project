const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  // Yaar book pannirukaro (User ID) - Admin ku user details theriyum
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  trainName: { type: String, required: true },
  trainNumber: { type: String, required: true },
  
  from: { type: String, required: true },
  to: { type: String, required: true },
  
  // ✅ UPDATED: Codes like '1A', '2A', 'SL' added to fix the "is not a valid enum" error
  travelClass: { 
    type: String, 
    required: true, 
    enum: [
      'Sleeper', 'Third AC', 'Second AC', 'First AC', 'General', 
      '1A', '2A', '3A', 'SL', 'CC', '2S'
    ] 
  },
  
  seats: { type: [String], required: true }, // Example: ["S1", "S2"]
  price: { type: Number, required: true },
  
  // Passengers details list
  passengers: [
    {
      name: { type: String, required: true },
      age: { type: Number, required: true },
      gender: { 
        type: String, 
        required: true, 
        enum: ['Male', 'Female', 'Other'] 
      }
    }
  ],
  
  pnr: { type: String, unique: true, required: true }, // PNR Number unique aagavum
  status: { 
    type: String, 
    default: 'Confirmed', 
    enum: ['Confirmed', 'Cancelled', 'RAC', 'Waitlist'] // Admin intha status-ah change pannuvaan
  },
  
  bookedAt: { type: Date, default: Date.now } // Yaarum book panna date
});

module.exports = mongoose.model('Booking', bookingSchema);