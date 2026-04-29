import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Armchair, ChevronRight, User, Loader2 } from 'lucide-react';
import axios from 'axios';

const SeatSelection = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { train } = location.state || {};
  
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]); 
  const [loading, setLoading] = useState(true);

  const seats = Array.from({ length: 40 }, (_, i) => i + 1);

  
  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId)) return;

    setSelectedSeats(prev => 
      prev.includes(seatId) ? prev.filter(s => s !== seatId) : [...prev, seatId]
    );
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) return;

    // 🚀 அடுத்த பேஜிற்கு செல்லும்போது தேவையான அனைத்து டேட்டாவையும் அனுப்புகிறோம்
    const transferData = {
      train: {
        ...train,
        trainNumber: train.trainNumber || train.number || "06032",
        from: train.from || train.source,
        to: train.to || train.destination
      },
      selectedSeats: selectedSeats.sort((a, b) => a - b)
    };

    console.log("📤 Passing to Booking Page:", transferData);
    navigate('/booking', { state: transferData });
  };

  if (!train) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <p className="font-black uppercase tracking-widest mb-4">No Train Selected!</p>
          <button onClick={() => navigate('/')} className="text-orange-500 underline uppercase text-xs font-bold">Go Back to Search</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-black italic uppercase text-white leading-none">
              Choose Your <span className="text-orange-500">Spot</span>
            </h2>
            <div className="flex items-center gap-3 mt-4">
              <span className="bg-white/10 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter border border-white/10">
                {train.trainName}
              </span>
              <span className="text-gray-600 font-bold text-[10px] uppercase tracking-widest">
                #{train.trainNumber || train.number}
              </span>
            </div>
          </div>
          {loading && <div className="text-orange-500 text-[10px] font-bold flex items-center gap-2">
            <Loader2 size={14} className="animate-spin" /> SYNCING...
          </div>}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Coach Layout */}
          <div className="lg:col-span-2">
            <div className="bg-white/[0.02] border border-white/10 p-10 rounded-[3rem] backdrop-blur-3xl relative overflow-hidden">
              
              {/* Legend */}
              <div className="flex gap-6 mb-10 justify-center border-b border-white/5 pb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-white/10 rounded-sm"></div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-sm"></div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase">Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500/30 rounded-sm"></div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase">Booked</span>
                </div>
              </div>

              {/* Seats Grid */}
              <div className="grid grid-cols-4 gap-x-12 gap-y-4 max-w-sm mx-auto">
                {seats.map((seat) => {
                  const isBooked = bookedSeats.includes(seat);
                  const isSelected = selectedSeats.includes(seat);

                  return (
                    <motion.button
                      whileTap={!isBooked ? { scale: 0.9 } : {}}
                      key={seat}
                      disabled={isBooked}
                      onClick={() => toggleSeat(seat)}
                      className={`h-14 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 border ${
                        isBooked
                        ? 'bg-red-500/10 border-red-500/20 text-red-900/40 cursor-not-allowed'
                        : isSelected 
                        ? 'bg-orange-500 border-orange-400 text-white shadow-[0_0_20px_rgba(249,115,22,0.4)]' 
                        : 'bg-white/5 border-white/5 text-gray-500 hover:border-orange-500/50'
                      }`}
                    >
                      <Armchair size={16} className={isSelected ? 'text-white' : isBooked ? 'text-red-900/10' : 'text-gray-700'} />
                      <span className="text-[10px] font-black mt-1">{seat}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] sticky top-32">
              <h4 className="text-white font-black uppercase text-xs tracking-[0.2em] mb-8 flex items-center gap-2">
                <User size={14} className="text-orange-500" /> Booking Details
              </h4>
              
              <div className="space-y-5">
                <div className="flex justify-between items-end">
                  <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Seats</span>
                  <span className="text-white font-black text-lg tracking-tighter">
                    {selectedSeats.length > 0 ? selectedSeats.sort((a,b)=>a-b).join(', ') : '--'}
                  </span>
                </div>
                
                <div className="flex justify-between items-end">
                  <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Base Rate</span>
                  <span className="text-white font-black">₹{train.price}</span>
                </div>

                <div className="pt-6 border-t border-white/10 mt-6">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-white font-black uppercase text-xs">Total</span>
                    <span className="text-3xl font-black text-orange-500 tracking-tighter">
                      ₹{selectedSeats.length * (train.price || 0)}
                    </span>
                  </div>

                  <motion.button 
                    whileHover={selectedSeats.length > 0 ? { scale: 1.02 } : {}}
                    whileTap={selectedSeats.length > 0 ? { scale: 0.98 } : {}}
                    disabled={selectedSeats.length === 0}
                    onClick={handleProceed}
                    className={`w-full py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-3 transition-all ${
                      selectedSeats.length > 0 
                      ? 'bg-white text-black hover:bg-orange-500 hover:text-white shadow-xl' 
                      : 'bg-white/5 text-gray-700 cursor-not-allowed border border-white/5'
                    }`}
                  >
                    Confirm & Proceed <ChevronRight size={16} />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;