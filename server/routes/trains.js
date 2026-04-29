// server/routes/trains.js
const express = require('express');
const router = express.Router();
const Train = require('../models/Train');

// ரயில்களைத் தேடும் API
// server/routes/trains.js
// server/routes/trains.js
router.get('/search', async (req, res) => {
  const { from, to } = req.query;
  try {
    // DB-யில் உள்ள 'from' மற்றும் 'to' ஃபீல்டுகளைத் தேடவும்
    const trains = await Train.find({ 
      from: { $regex: new RegExp(from, "i") }, 
      to: { $regex: new RegExp(to, "i") } 
    });
    res.json(trains);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;