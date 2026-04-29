import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Train, ChevronRight, Calendar, Download, Trash2, Loader2 } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        
        // ⭐⭐ 1. Token Config ⭐⭐
        const config = {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        };

        // ⭐⭐ 2. New API URL (userId URL-ல் தேவையில்லை) ⭐⭐
        const res = await axios.get('http://localhost:5000/api/bookings/my-bookings', config);
        
        setBookings(res.data);
        
      } catch (err) {
        console.error("Error fetching bookings", err);
        // Token இல்லை அல்லது Expire ஆயிடுந்தா Login பக்கத்திற்கு அனுப்பு
        if (err.response?.status === 401) {
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [navigate]); // user?._id dependency இப்போது தேவையில்லை

  const handleCancel = async (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        // ⭐ Delete பண்றப்போடயும் Token அனுப்றது நல்லது
        const config = {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        };
        
        await axios.delete(`http://localhost:5000/api/bookings/${id}`, config);
        setBookings(bookings.filter(b => b._id !== id));
        alert("Booking Cancelled Successfully!");
      } catch (err) {
        alert("Failed to cancel booking");
      }
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter">My <span className="text-orange-500">Journeys</span></h2>
          <p className="text-gray-500 font-bold mt-2 uppercase tracking-[0.3em] text-[10px]">Manage your travel history</p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center py-32 bg-white/[0.02] rounded-[3rem] border border-white/5">
            <Loader2 className="animate-spin text-orange-500 mb-4" size={40} />
            <p className="text-white font-black uppercase tracking-widest text-xs italic">Syncing Tickets...</p>
          </div>
        ) : bookings.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {bookings.map((booking, index) => (
              <motion.div key={booking._id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}
                className="group bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 flex flex-col lg:flex-row items-center justify-between hover:bg-white/[0.06] transition-all">
                
                <div className="flex items-center gap-6 w-full lg:w-1/3 mb-6 lg:mb-0">
                  <div className="p-5 bg-orange-600 rounded-2xl text-white group-hover:scale-110 transition-transform"><Train size={28} /></div>
                  <div>
                    <h3 className="text-2xl font-black text-white italic uppercase leading-none">{booking.trainName}</h3>
                    <p className="text-orange-500 font-black tracking-widest text-[10px] mt-2 uppercase">PNR: {booking.pnr || booking._id?.slice(-8).toUpperCase()}</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-10 w-full lg:w-1/3 mb-6 lg:mb-0 bg-white/5 py-4 rounded-3xl">
                  <div className="text-center">
                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1 italic">Origin</p>
                    <p className="text-white font-black uppercase italic">{booking.from}</p>
                  </div>
                  <ChevronRight className="text-orange-500" />
                  <div className="text-center">
                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1 italic">Destination</p>
                    <p className="text-white font-black uppercase italic">{booking.to}</p>
                  </div>
                </div>

                <div className="flex gap-3 justify-center">
                  <button onClick={() => window.print()} className="p-4 bg-white/5 rounded-2xl text-white hover:bg-orange-500 transition-all border border-white/5"><Download size={20} /></button>
                  <button onClick={() => handleCancel(booking._id)} className="p-4 bg-red-500/5 rounded-2xl text-red-500 hover:bg-red-500 hover:text-white transition-all border border-red-500/10"><Trash2 size={20} /></button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white/[0.02] border border-white/5 rounded-[3.5rem]">
            <p className="text-xl font-black text-white italic uppercase">No Active Journeys</p>
            <button onClick={() => navigate('/')} className="mt-8 bg-white text-black px-10 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-orange-500 hover:text-white transition-all italic">Book Now</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;