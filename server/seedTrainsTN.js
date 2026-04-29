// server/seedTrainsTN.js
// module.exports = mongoose.model('Train', trainSchema);
require('dotenv').config();
const mongoose = require('mongoose');
const Train = require('./models/Train');

const tamilNaduTrains = [
  { trainName: "Chennai Egmore - Madurai SF Express", trainNumber: "12635", from: "Chennai", to: "Madurai", departureTime: "21:15", arrivalTime: "05:15", duration: "8h 00m", daysRun: "Daily", type: "Superfast", price: 450 },
  { trainName: "Chennai - Madurai Vande Bharat Express", trainNumber: "20601", from: "Chennai", to: "Madurai", departureTime: "06:00", arrivalTime: "13:00", duration: "7h 00m", daysRun: "Mon, Wed, Fri", type: "Vande Bharat", price: 1050 },
  { trainName: "West Coast SF Express", trainNumber: "12603", from: "Chennai", to: "Mangalore", departureTime: "21:00", arrivalTime: "11:15", duration: "14h 15m", daysRun: "Daily", type: "Superfast", price: 650 },
  { trainName: "Chennai - Coimbatore SF Express", trainNumber: "12675", from: "Chennai", to: "Coimbatore", departureTime: "22:30", arrivalTime: "05:45", duration: "7h 15m", daysRun: "Daily", type: "Superfast", price: 420 },
  { trainName: "Chennai - Trichy Rockfort SF Express", trainNumber: "12653", from: "Chennai", to: "Tiruchirappalli", departureTime: "23:00", arrivalTime: "04:10", duration: "5h 10m", daysRun: "Daily", type: "Superfast", price: 365 },
  { trainName: "Chennai - Tirunelveli Antyodaya Express", trainNumber: "16723", from: "Chennai", to: "Tirunelveli", departureTime: "05:15", arrivalTime: "17:30", duration: "12h 15m", daysRun: "Daily", type: "Antyodaya", price: 380 },
  { trainName: "Chennai - Nagercoil Antyodaya Express", trainNumber: "16861", from: "Chennai", to: "Nagercoil", departureTime: "04:00", arrivalTime: "20:20", duration: "16h 20m", daysRun: "Daily", type: "Antyodaya", price: 410 },
  { trainName: "Chennai - Rameswaram Weekly Express", trainNumber: "16713", from: "Chennai", to: "Rameswaram", departureTime: "17:00", arrivalTime: "05:00", duration: "12h 00m", daysRun: "Fri", type: "Mail Express", price: 360 },
  { trainName: "Coromandel SF Express", trainNumber: "12609", from: "Chennai", to: "Howrah", departureTime: "08:30", arrivalTime: "12:00", duration: "27h 30m", daysRun: "Mon, Wed, Sat", type: "Superfast", price: 850 },
  { trainName: "Tamil Nadu SF Express", trainNumber: "12611", from: "Chennai", to: "New Delhi", departureTime: "22:00", arrivalTime: "05:30", duration: "31h 30m", daysRun: "Mon, Wed, Fri", type: "Superfast", price: 1050 },
  { trainName: "Yercaud Express", trainNumber: "16627", from: "Chennai", to: "Erode", departureTime: "23:30", arrivalTime: "06:15", duration: "6h 45m", daysRun: "Daily", type: "Express", price: 320 },
  { trainName: "Pearl City SF Express", trainNumber: "12693", from: "Chennai", to: "Tuticorin", departureTime: "21:45", arrivalTime: "05:20", duration: "7h 35m", daysRun: "Daily", type: "Superfast", price: 445 },
  { trainName: "Pallavan SF Express", trainNumber: "12605", from: "Chennai", to: "Karaikudi", departureTime: "16:40", arrivalTime: "23:05", duration: "6h 25m", daysRun: "Daily", type: "Superfast", price: 380 },
  { trainName: "Chennai - Bangalore Brindavan SF Express", trainNumber: "12639", from: "Chennai", to: "Bangalore", departureTime: "07:40", arrivalTime: "14:50", duration: "7h 10m", daysRun: "Daily", type: "Superfast", price: 460 },
  { trainName: "Chennai - Bangalore Double Decker", trainNumber: "12607", from: "Chennai", to: "Bangalore", departureTime: "06:00", arrivalTime: "13:00", duration: "7h 00m", daysRun: "Daily", type: "Superfast", price: 475 },
  { trainName: "Chennai - Puducherry Weekly Express", trainNumber: "16127", from: "Chennai", to: "Puducherry", departureTime: "14:15", arrivalTime: "18:15", duration: "4h 00m", daysRun: "Tue, Fri, Sun", type: "Express", price: 220 },
  { trainName: "Chennai - Kanyakumari Weekly Express", trainNumber: "12665", from: "Chennai", to: "Kanyakumari", departureTime: "19:00", arrivalTime: "10:00", duration: "15h 00m", daysRun: "Mon", type: "Express", price: 425 },
  { trainName: "Sengottai SF Express", trainNumber: "12661", from: "Chennai", to: "Sengottai", departureTime: "22:00", arrivalTime: "08:30", duration: "10h 30m", daysRun: "Tue, Sat", type: "Superfast", price: 415 },
  { trainName: "Chennai - Mysore SF Express", trainNumber: "22681", from: "Chennai", to: "Mysore", departureTime: "23:00", arrivalTime: "07:45", duration: "8h 45m", daysRun: "Daily", type: "Superfast", price: 490 },
  { trainName: "Chennai - Mettur Dam SF Express", trainNumber: "12671", from: "Chennai", to: "Mettur Dam", departureTime: "23:45", arrivalTime: "04:45", duration: "5h 00m", daysRun: "Mon-Sat", type: "Superfast", price: 310 },
  { trainName: "Chennai - Salem SF Express", trainNumber: "22183", from: "Chennai", to: "Salem", departureTime: "06:15", arrivalTime: "11:15", duration: "5h 00m", daysRun: "Daily", type: "Superfast", price: 345 },
  { trainName: "Pandian SF Express", trainNumber: "12637", from: "Chennai", to: "Tirunelveli", departureTime: "21:00", arrivalTime: "07:40", duration: "10h 40m", daysRun: "Daily", type: "Superfast", price: 430 },
  { trainName: "Nellai SF Express", trainNumber: "12631", from: "Chennai", to: "Tirunelveli", departureTime: "20:00", arrivalTime: "06:30", duration: "10h 30m", daysRun: "Daily", type: "Superfast", price: 435 },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/railway');
    console.log('✅ Connected to DB');

    // பழைய Trains-ஐ அழிக்கிறது
    await Train.deleteMany({});
    console.log('🗑️ Cleared old trains');

    // புதிய Trains-ஐ Insert பண்கிறது
    await Train.insertMany(tamilNaduTrains);
    console.log(`✅ ${tamilNaduTrains.length} Real Tamil Nadu Trains Added!`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

seedDB();