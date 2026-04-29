// server/models/Train.js
const mongoose = require('mongoose');

const trainSchema = new mongoose.Schema({
  trainName: { type: String, required: true }, // required சேர்த்துள்ளேன் (பெயர் இல்லைன்னா Error வராது)
  trainNumber: { type: String, required: true }, // required சேர்த்துள்ளேன்
  from: { type: String, required: true },      // source
  to: { type: String, required: true },        // destination
  departureTime: { type: String },            // புறப்படும் நேரம்
  arrivalTime: { type: String },              // சேரும் நேரம்
  duration: { type: String },                  // ⭐ புதிது: பயண நேரம் (8h 00m)
  daysRun: { type: String },                   // ⭐ புதிது: எந்த நாட்கள் ஓடும் (Daily, Mon, Wed)
  type: { type: String },                     // ⭐ புதிது: ரயில் வகை (Superfast, Express)
  price: { type: Number, required: true }     // required சேர்த்துள்ளேன் (விலை இல்லைன்னா புக் பண்ண முடியாது)
  // image ஐ நீக்கிவிட்டேன் (Frontend-ல தானாக Dynamic-ஆக படம் போடும்)
});

module.exports = mongoose.model('Train', trainSchema);