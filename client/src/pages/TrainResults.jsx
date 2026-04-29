import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, ArrowRight, Printer, Loader2, CreditCard, Train } from 'lucide-react';

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { train, selectedSeats = [] } = location.state || {};

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedClass, setSelectedClass] = useState('SL');
  const [passenger, setPassenger] = useState({ name: '', age: '', gender: 'Male' });
  const [ticketDetails, setTicketDetails] = useState(null);

// 1. இமேஜ் லாஜிக்: முன்னால் ஒரு '/' கண்டிப்பாக இருக்க வேண்டும். 
  // அப்போதுதான் அது public folder-ஐ நேரடியாகத் தேடும்.
  const trainImgName = train?.image || "nellaiexp.jpg";
  const currentTrainImg = trainImgName.startsWith('/') ? trainImgName : `/${trainImgName}`;

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      alert("Please login to continue booking!");
      navigate('/login');
    }
    if (!train || !selectedSeats || selectedSeats.length === 0) {
      navigate('/');
    }
  }, [navigate, train, selectedSeats]);

  // கட்டண விவரங்கள் (Class selection logic)
  const classes = train ? [
    { id: '1A', name: 'First AC', price: (train.price * 2.5).toFixed(0), seats: '4 Left' },
    { id: '2A', name: 'Second AC', price: (train.price * 1.8).toFixed(0), seats: '12 Left' },
    { id: '3A', name: 'Third AC', price: (train.price * 1.3).toFixed(0), seats: '45 Left' },
    { id: 'SL', name: 'Sleeper', price: train.price, seats: 'Available' },
  ] : [];

  const handleFinalBooking = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const selectedClassData = classes.find(c => c.id === selectedClass);
    if (!selectedClassData) return;

    try {
      setLoading(true);
      const bookingData = {
        userId: user._id || user.id,
        passengerName: passenger.name,
        age: passenger.age,
        gender: passenger.gender,
        trainName: train.trainName,
        trainNumber: train.trainNumber,
        from: train.from,
        to: train.to,
        travelClass: selectedClass,
        seats: selectedSeats,
        price: Number(selectedClassData.price) * selectedSeats.length
      };

      const response = await axios.post('http://localhost:5000/api/bookings/new', bookingData);
      if (response.data) {
        setTicketDetails(response.data);
        setStep(3); 
      }
    } catch (error) {
      console.error("Booking Error:", error);
      alert("Booking failed!");
    } finally {
      setLoading(false);
    }
  };

  const currentPrice = classes.find(c => c.id === selectedClass)?.price || 0;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 relative z-10 flex flex-col items-center bg-[#0a0a0a]">
      <div className="max-w-4xl w-full">
        
        {/* Step Indicator */}
        <div className="flex justify-between mb-16 relative max-w-md mx-auto">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -z-10 -translate-y-1/2"></div>
          {[1, 2, 3].map((s) => (
            <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-black transition-all duration-500 ${step >= s ? 'bg-orange-600 text-white scale-110 shadow-[0_0_20px_rgba(255,107,0,0.4)]' : 'bg-slate-800 text-gray-500 border border-white/10'}`}>
              {step > s ? <CheckCircle size={20} /> : s}
            </div>
          ))}
        </div>

        {/* ரயில் கார்டு - இமேஜ் மற்றும் விபரங்கள் */}
        {train && step < 3 && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 p-4 bg-white/5 rounded-[2.5rem] border border-white/10 flex flex-col md:flex-row gap-8 items-center backdrop-blur-sm shadow-2xl"
          >
            <div className="w-full md:w-56 h-36 rounded-3xl overflow-hidden border border-white/10 bg-slate-800">
              <img 
                src={currentTrainImg} 
                alt={train.trainName} 
                className="w-full h-full object-cover transition-transform hover:scale-110 duration-500"
                onError={(e) => { e.target.src = "/nellaiexp.jpg"; }} 
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter">{train.trainName}</h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-5 mt-3 text-gray-400 font-bold uppercase text-xs tracking-[0.2em]">
                <span className="flex items-center gap-2 bg-orange-500/10 px-3 py-1 rounded-full text-orange-500 border border-orange-500/20">
                  <Train size={14} /> {train.trainNumber}
                </span>
                <span className="py-1">{train.from} → {train.to}</span>
              </div>
            </div>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <h2 className="text-3xl font-black text-white italic uppercase mb-8">Select <span className="text-orange-500">Class</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {classes.map((c) => (
                  <div key={c.id} onClick={() => setSelectedClass(c.id)} className={`p-8 rounded-[2.5rem] cursor-pointer border-2 transition-all duration-300 ${selectedClass === c.id ? 'border-orange-500 bg-orange-500/10 shadow-[0_0_30px_rgba(255,107,0,0.1)]' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}>
                    <div className="flex justify-between items-center text-white">
                      <div>
                        <h4 className="text-xl font-black italic">{c.name}</h4>
                        <p className={`text-[10px] font-bold mt-1 uppercase tracking-widest ${c.id === '1A' ? 'text-red-400' : 'text-green-400'}`}>{c.seats}</p>
                      </div>
                      <p className="text-3xl font-black text-orange-500 tracking-tighter">₹{c.price}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => setStep(2)} className="mt-10 w-full bg-white py-5 rounded-[1.5rem] font-black text-black text-xl shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 italic hover:bg-orange-500 hover:text-white">
                PROCEED TO DETAILS <ArrowRight size={24} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <h2 className="text-3xl font-black text-white italic uppercase mb-8">Passenger <span className="text-orange-500">Details</span></h2>
              <div className="bg-white/10 backdrop-blur-3xl p-10 rounded-[3rem] border border-white/20 shadow-2xl">
                <div className="space-y-8">
                  <div className="p-4 bg-orange-500/10 rounded-2xl border border-orange-500/20 text-center">
                    <p className="text-white font-black uppercase text-xs tracking-widest">Selected Seats: <span className="text-orange-500">{selectedSeats.join(', ')}</span></p>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-orange-500 mb-3 tracking-[0.3em] uppercase ml-1">Full Passenger Name</label>
                    <input type="text" placeholder="Enter name" value={passenger.name} onChange={(e) => setPassenger({...passenger, name: e.target.value})} className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white outline-none focus:border-orange-500 font-bold text-lg" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black text-orange-500 mb-3 uppercase tracking-widest ml-1">Age</label>
                      <input type="number" placeholder="Age" value={passenger.age} onChange={(e) => setPassenger({...passenger, age: e.target.value})} className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white outline-none focus:border-orange-500 font-bold text-lg" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-orange-500 mb-3 uppercase tracking-widest ml-1">Gender</label>
                      <select value={passenger.gender} onChange={(e) => setPassenger({...passenger, gender: e.target.value})} className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white outline-none font-bold text-lg">
                        <option value="Male" className="bg-slate-900 text-white">Male</option>
                        <option value="Female" className="bg-slate-900 text-white">Female</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-10">
                <button onClick={() => setStep(1)} className="flex-1 bg-white/5 py-5 rounded-2xl font-bold text-white border border-white/10 hover:bg-white/10 transition-all">BACK</button>
                <button onClick={handleFinalBooking} disabled={loading || !passenger.name} className="flex-[2] bg-orange-600 py-5 rounded-2xl font-black text-white shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all">
                  {loading ? <Loader2 className="animate-spin" /> : <><CreditCard size={22} /> CONFIRM & PAY ₹{Number(currentPrice) * selectedSeats.length}</>}
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && ticketDetails && (
            <motion.div key="step3" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center">
              <div className="w-full max-w-md bg-white text-slate-900 rounded-[3rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.6)]">
                <div className="bg-slate-900 p-8 text-white text-center">
                  <div className="bg-orange-500/20 text-orange-500 text-[10px] font-black px-4 py-1 rounded-full inline-block mb-3 uppercase tracking-widest border border-orange-500/30">CONFIRMED</div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tighter">BHARAT <span className="text-orange-500">YATRI</span></h3>
                </div>
                <div className="p-10 relative">
                  <div className="flex justify-between items-start mb-10">
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Passenger</p>
                      <p className="text-2xl font-black uppercase text-slate-800">{ticketDetails.passengerName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Class</p>
                      <p className="text-2xl font-black text-orange-500">{ticketDetails.travelClass}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 p-6 rounded-3xl mb-8 border border-slate-100 text-center">
                    <div><p className="text-[9px] font-black text-gray-400 uppercase">Seats</p><p className="font-black text-lg text-blue-900">{selectedSeats.join(', ')}</p></div>
                    <div><p className="text-[9px] font-black text-gray-400 uppercase">PNR</p><p className="font-black text-lg text-orange-500">{ticketDetails.pnr || ticketDetails._id?.slice(-8).toUpperCase()}</p></div>
                  </div>
                  <div className="py-8 border-4 border-dotted border-slate-100 rounded-[2.5rem] flex flex-col items-center bg-slate-50/50">
                    <div className="w-48 h-12 bg-slate-800 flex items-center justify-around px-2 gap-1 rounded-sm">
                        {[...Array(20)].map((_, i) => (
                          <div key={i} className={`h-8 bg-white ${i % 3 === 0 ? 'w-1' : 'w-[2px]'}`}></div>
                        ))}
                    </div>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.3em] mt-4">Boarding Pass Generated</p>
                  </div>
                </div>
              </div>
              <button onClick={() => window.print()} className="mt-10 bg-white text-slate-900 px-12 py-5 rounded-2xl font-black flex items-center gap-3 shadow-2xl hover:bg-orange-500 hover:text-white transition-all uppercase text-sm">
                <Printer size={20} /> PRINT E-TICKET
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;