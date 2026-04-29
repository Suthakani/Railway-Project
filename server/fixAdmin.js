const mongoose = require('mongoose');
const User = require('./models/User'); // Unga User model path
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/railway_db";

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log("✅ Connected to DB. Checking User...");
    
    const email = "admin123@gmail.com";
    const password = "admin123"; 

    // User find pannu
    let user = await User.findOne({ email: email });

    if (user) {
      // User irundhaal Role update pannu
      console.log("👤 User found. Updating Role to Admin...");
      user.role = 'admin';
      await user.save();
      console.log("✅ Role Updated Successfully!");
    } else {
      // User illa na create pannu
      console.log("🚫 User not found. Creating Admin User...");
      user = new User({
        name: 'Super Admin', // ✅ FIXED: Added Name
        email: email,
        password: password, 
        role: 'admin'
      });
      await user.save();
      console.log("✅ Admin User Created Successfully!");
    }

    mongoose.connection.close();
    process.exit();
  })
  .catch(err => {
    console.error("❌ Error:", err);
    process.exit();
  });