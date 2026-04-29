import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Users, Train, Ticket, Plus, Trash2, LayoutDashboard, LogOut, Eye, Search } from 'lucide-react';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [trains, setTrains] = useState([]);
  const [activeTab, setActiveTab] = useState('bookings');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newTrain, setNewTrain] = useState({
    trainName: '', trainNumber: '', source: '', destination: '', departureTime: '', arrivalTime: '', price: ''
  });
  
  const navigate = useNavigate();

  const getAuthConfig = () => ({
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const bookingRes = await axios.get('http://localhost:5000/api/admin/all-bookings', getAuthConfig());
      const trainRes = await axios.get('http://localhost:5000/api/admin/all-trains', getAuthConfig()); 
      setBookings(bookingRes.data);
      setTrains(trainRes.data);
    } catch (err) {
      console.error("Error fetching admin data", err);
      if (err.response?.status === 401 || err.response?.status === 403) {
        alert("Access Denied! Please login as Admin.");
        navigate('/login');
      }
    }
  };

  const handleAddTrain = async (e) => {
    e.preventDefault();
    try {
      // Backend controller 'source'/'destination'-a 'from'/'to' ku convert pannidum
      await axios.post('http://localhost:5000/api/admin/add-train', newTrain, getAuthConfig());
      alert("New Train Added! ✅");
      setIsModalOpen(false);
      setNewTrain({ trainName: '', trainNumber: '', source: '', destination: '', departureTime: '', arrivalTime: '', price: '' });
      fetchData(); 
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || "Train add failed"));
    }
  };

  const handleDeleteTrain = async (id) => {
    if (!confirm("Delete this train?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/delete-train/${id}`, getAuthConfig());
      alert("Train Deleted! ✅");
      fetchData();
    } catch (err) {
      alert("Error deleting train");
    }
  };

  const handleDeleteBooking = async (id) => {
    if (!confirm("Cancel this booking?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/delete-booking/${id}`, getAuthConfig());
      alert("Booking Cancelled! ✅");
      fetchData();
    } catch (err) {
      alert("Error cancelling booking");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login'); 
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans pt-32 pb-20 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter flex items-center gap-3">
              <LayoutDashboard className="text-orange-500" size={36} /> Admin <span className="text-orange-500">Panel</span>
            </h2>
            <p className="text-gray-400 font-bold mt-2">Manage trains and view live bookings</p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button onClick={() => navigate('/')} className="bg-white/10 border border-white/10 text-white px-6 py-4 rounded-2xl font-black flex items-center gap-2 hover:bg-white/20 transition-all">
              <Eye size={20} /> USER VIEW
            </button>
            <button onClick={() => setIsModalOpen(true)} className="bg-orange-500 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2 shadow-xl hover:scale-105 transition-all">
              <Plus size={20} /> ADD TRAIN
            </button>
            <button onClick={handleLogout} className="bg-red-600 text-white px-6 py-4 rounded-2xl font-black flex items-center gap-2 hover:bg-red-500 transition-all">
              <LogOut size={20} /> LOGOUT
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <StatCard icon={<Ticket />} label="Total Bookings" value={bookings.length} color="bg-blue-500" />
          <StatCard icon={<Train />} label="Active Trains" value={trains.length} color="bg-green-500" />
          <StatCard 
            icon={<span className="text-2xl">💰</span>} 
            label="Total Revenue" 
            value={`₹${bookings.reduce((acc, curr) => acc + Number(curr.price || 0), 0)}`} // Schema 'price' field-a use pannu
            color="bg-purple-500" 
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button onClick={() => setActiveTab('bookings')} className={`px-6 py-3 rounded-2xl font-black transition-all ${activeTab === 'bookings' ? 'bg-white text-slate-900' : 'bg-white/5 text-gray-400 border border-white/10'}`}>
            RECENT BOOKINGS
          </button>
          <button onClick={() => setActiveTab('trains')} className={`px-6 py-3 rounded-2xl font-black transition-all ${activeTab === 'trains' ? 'bg-white text-slate-900' : 'bg-white/5 text-gray-400 border border-white/10'}`}>
            MANAGE TRAINS
          </button>
        </div>

        {/* Table Content */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead className="bg-white/5 border-b border-white/10">
              <tr>
                <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest">User / PNR</th>
                <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest">Passenger Details</th>
                <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest">Train / Route</th>
                <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest">Class / Price</th>
                <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {activeTab === 'bookings' ? (
                bookings.length > 0 ? bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-white/5 transition-colors">
                    <td className="p-6 text-white">
                      <p className="font-bold text-sm">{b.user?.name || 'Unknown User'}</p> {/* Populated user name */}
                      <p className="text-xs text-orange-500 font-mono">PNR: {b.pnr}</p>
                    </td>
                    <td className="p-6 text-white">
                      <p className="font-bold">{b.passengers[0]?.name || '-'}</p> {/* First passenger name */}
                      <p className="text-xs text-gray-400">{b.passengers.length} Passenger(s)</p>
                    </td>
                    <td className="p-6 text-white">
                      <p className="font-bold">{b.trainName} <span className="text-gray-500 text-xs">#{b.trainNumber}</span></p>
                      <p className="text-xs text-gray-400 uppercase">{b.from} → {b.to}</p>
                    </td>
                    <td className="p-6">
                      <span className="bg-white/10 border border-white/20 px-3 py-1 rounded-lg text-xs font-black mr-2">{b.travelClass || 'SL'}</span>
                      <span className="text-green-400 font-bold">₹{b.price}</span>
                    </td>
                    <td className="p-6">
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${b.status === 'Confirmed' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="p-6 text-right">
                      <button onClick={() => handleDeleteBooking(b._id)} className="text-red-400 hover:text-red-300 p-2" title="Cancel Booking">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                )) : <tr><td colSpan="6" className="p-8 text-center text-gray-500">No bookings found.</td></tr>
              ) : (
                trains.map((t) => (
                  <tr key={t._id} className="hover:bg-white/5 transition-colors">
                    <td className="p-6 text-white font-bold">{t.trainName}</td>
                    <td className="p-6 text-white">#{t.trainNumber}</td>
                    <td className="p-6 text-white">{t.from} → {t.to}</td>
                    <td className="p-6 text-orange-500 font-bold">₹{t.price}</td>
                    <td className="p-6 text-right">
                      <button onClick={() => handleDeleteTrain(t._id)} className="text-red-400 hover:text-red-300 p-2" title="Delete Train">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </motion.div>
      </div>
      
      {/* Add Train Modal - Unchanged */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-white/10 p-10 rounded-[3rem] w-full max-w-lg relative z-10 shadow-2xl">
            <h3 className="text-2xl font-black text-white mb-6 italic uppercase">Add New <span className="text-orange-500">Train</span></h3>
            <form onSubmit={handleAddTrain} className="space-y-4">
              <input type="text" placeholder="Train Name" required className="w-full bg-white/10 border border-white/20 p-4 rounded-2xl text-white outline-none focus:border-orange-500 font-bold" value={newTrain.trainName} onChange={(e) => setNewTrain({...newTrain, trainName: e.target.value})} />              
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Train No" required className="w-full bg-white/10 border border-white/20 p-4 rounded-2xl text-white outline-none focus:border-orange-500 font-bold" value={newTrain.trainNumber} onChange={(e) => setNewTrain({...newTrain, trainNumber: e.target.value})} />
                <input type="number" placeholder="Base Price" required className="w-full bg-white/10 border border-white/20 p-4 rounded-2xl text-white outline-none focus:border-orange-500 font-bold" value={newTrain.price} onChange={(e) => setNewTrain({...newTrain, price: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Source (From)" required className="w-full bg-white/10 border border-white/20 p-4 rounded-2xl text-white outline-none focus:border-orange-500 font-bold" value={newTrain.source} onChange={(e) => setNewTrain({...newTrain, source: e.target.value})} />
                <input type="text" placeholder="Destination (To)" required className="w-full bg-white/10 border border-white/20 p-4 rounded-2xl text-white outline-none focus:border-orange-500 font-bold" value={newTrain.destination} onChange={(e) => setNewTrain({...newTrain, destination: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="time" placeholder="Departure" required className="w-full bg-white/10 border border-white/20 p-4 rounded-2xl text-white outline-none focus:border-orange-500 font-bold" value={newTrain.departureTime} onChange={(e) => setNewTrain({...newTrain, departureTime: e.target.value})} />
                <input type="time" placeholder="Arrival" required className="w-full bg-white/10 border border-white/20 p-4 rounded-2xl text-white outline-none focus:border-orange-500 font-bold" value={newTrain.arrivalTime} onChange={(e) => setNewTrain({...newTrain, arrivalTime: e.target.value})} />
              </div>
              <div className="flex gap-4 pt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="w-1/2 bg-gray-700 text-white py-4 rounded-2xl font-black hover:bg-gray-600 transition-all uppercase">CANCEL</button>
                <button type="submit" className="w-1/2 bg-orange-500 py-4 rounded-2xl font-black text-white shadow-lg hover:brightness-110 transition-all uppercase">SAVE TRAIN</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => (
  <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] flex items-center gap-6">
    <div className={`${color} p-4 rounded-2xl text-white shadow-lg`}>{icon}</div>
    <div>
      <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{label}</p>
      <p className="text-3xl font-black text-white">{value}</p>
    </div>
  </div>
);

export default AdminDashboard;