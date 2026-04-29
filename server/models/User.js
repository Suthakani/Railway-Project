// server/models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    default: 'user', 
    enum: ['user', 'admin'] // ⭐ 'user' மற்றும் 'admin' மட்டுமே ஏற்றுக்கொள்ளும்
  }
});

module.exports = mongoose.model('User', userSchema);