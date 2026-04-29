import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Search, MapPin, Calendar, Train, ShieldCheck, Zap, ArrowRight, Loader2, Star, Clock, CreditCard, Menu, Settings, Calendar as CalendarIcon, TrendingUp, Phone, Mail, Facebook, Twitter, Instagram, X, User, Bell, LogOut, ChevronRight, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from "../components/Navbar";
const Home = () => {
  const [search, setSearch] = useState({ from: 'Chennai', to: 'Madurai', date: '' });
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const navigate = useNavigate();

  // ... (Keep your data and functions same as before) ...
  const liveTrains = [
    { id: 1, name: "12663 - Howrah Exp", station: "Chennai Central", status: "On Time", statusColor: "text-green-400", badgeColor: "bg-green-500/20 border-green-500/30", progress: 75, arr: "22:00", dep: "22:30" },
    { id: 2, name: "12245 - Duronto Exp", station: "Bangalore City", status: "Delayed 15m", statusColor: "text-red-400", badgeColor: "bg-red-500/20 border-red-500/30", progress: 40, arr: "06:00", dep: "06:15" },
    { id: 3, name: "12028 - Shatabdi Exp", station: "Coimbatore Jn", status: "On Time", statusColor: "text-green-400", badgeColor: "bg-green-500/20 border-green-500/30", progress: 90, arr: "14:00", dep: "14:05" },
  ];

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setSearch(prev => ({ ...prev, date: today }));
    axios.get(`http://localhost:5000/api/trains/search?from=Chennai&to=Madurai`)
      .then(res => setTrains(res.data))
      .catch(err => console.log("Initial load silent fail", err));
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.from || !search.to) return alert("Please enter cities!");
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5000/api/trains/search?from=${search.from}&to=${search.to}`);
      setTrains(response.data);
      if (response.data.length === 0) alert("No trains found!");
    } catch (error) {
      console.error("Search Error:", error);
      alert("Server error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full font-sans text-white bg-[#050505] overflow-x-hidden">
      
      {/* 1. Background Video */}
      <div className="fixed inset-0 z-0 w-full h-full">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-80">
          <source src="/train.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#050505]"></div>
      </div>

      {/* 2. PLACE THE NEW NAVBAR HERE (Remove the old one!) */}
      <Navbar />

      {/* 3. Content Layer (Increased top padding because Navbar is now fixed outside) */}
      <div className="relative z-10 w-full flex flex-col items-center pt-32 px-4"> 
        <div className="w-full max-w-6xl mx-auto">
          
          {/* Hero Section */}
          <div className="text-center mb-10 mt-4">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full mb-6">
              <Zap size={16} className="text-orange-500 animate-pulse" />
              <span className="text-orange-500 text-xs font-black uppercase tracking-widest">India's Premier Rail Network</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black italic uppercase leading-none tracking-tighter mb-6 text-shadow-2xl">
              JOURNEY <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">REDEFINED</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Experience 5000+ routes with real-time precision and zero hassle.</p>
          </div>

          {/* 4. Search Bar */}
          <div id="search-section" className="bg-white/15 backdrop-blur-xl border border-white/30 p-6 rounded-[2rem] shadow-2xl mb-16">
            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1"><MapPin size={12}/> From</label>
                <input type="text" placeholder="Chennai" className="w-full bg-slate-900/60 border border-slate-700 p-4 rounded-xl outline-none focus:border-orange-500 focus:bg-slate-900 font-bold transition-all text-lg" value={search.from} onChange={(e) => setSearch({...search, from: e.target.value})} />
              </div>

              <div className="md:col-span-1 flex items-end justify-center pb-1">
                <div className="w-12 h-12 rounded-full border-2 border-slate-600 bg-slate-900/50 flex items-center justify-center text-slate-500 hover:border-orange-500 hover:text-orange-500 cursor-pointer transition-all hover:rotate-180 duration-500">
                  <ArrowRight size={20} />
                </div>
              </div>

              <div className="md:col-span-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1"><Train size={12}/> To</label>
                <input type="text" placeholder="Madurai" className="w-full bg-slate-900/60 border border-slate-700 p-4 rounded-xl outline-none focus:border-orange-500 focus:bg-slate-900 font-bold transition-all text-lg" value={search.to} onChange={(e) => setSearch({...search, to: e.target.value})} />
              </div>

              <div className="md:col-span-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1"><Calendar size={12}/> Date</label>
                <input type="date" className="w-full bg-slate-900/60 border border-slate-700 p-4 rounded-xl outline-none focus:border-orange-500 focus:bg-slate-900 font-bold transition-all text-lg [color-scheme:dark]" value={search.date} onChange={(e) => setSearch({...search, date: e.target.value})} />
              </div>

              <div className="md:col-span-2">
                <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 h-14 rounded-xl font-black text-lg flex items-center justify-center gap-2 uppercase tracking-tighter transition-all active:scale-95 disabled:opacity-50 shadow-lg shadow-orange-600/40">
                  {loading ? <Loader2 className="animate-spin" /> : <Search size={22} />}
                </button>
              </div>
            </form>
          </div>

          {/* 5. Live Train Status */}
          <div id="live-status" className="mb-20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black italic uppercase flex items-center gap-2">
                <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
                Live Train Status
              </h2>
              <a href="#" className="text-orange-400 text-xs font-bold uppercase hover:text-white">View All</a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {liveTrains.map((train) => (
                <div key={train.id} className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{train.name}</h3>
                      <p className="text-xs text-gray-400">{train.station}</p>
                    </div>
                    <div className={`${train.badgeColor} ${train.statusColor} px-2 py-1 rounded text-[10px] font-bold uppercase`}>
                      {train.status}
                    </div>
                  </div>
                  <div className="w-full bg-gray-700 h-1.5 rounded-full mb-2 overflow-hidden">
                    <div className="bg-orange-500 h-full" style={{ width: `${train.progress}%` }}></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-400 font-bold uppercase">
                    <span>Arr: {train.arr}</span>
                    <span>Dep: {train.dep}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6. ADVANCED TRAIN RESULTS */}
          <div className="mb-32">
            <h2 className="text-3xl font-black italic uppercase mb-8 flex items-center gap-3">
              Available Trains <span className="text-sm not-italic font-normal text-gray-400 bg-white/10 px-3 py-1 rounded-full">{trains.length} Found</span>
            </h2>

            {loading ? (
               <div className="flex justify-center py-20"><Loader2 className="animate-spin text-orange-500 w-12 h-12"/></div>
            ) : (
              <div className="space-y-6">
                {trains.map((train, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ delay: idx * 0.1 }}
                    key={train._id} 
                    className="group bg-[#111] border border-white/10 overflow-hidden rounded-3xl shadow-2xl hover:shadow-orange-900/20 hover:border-orange-500/50 transition-all"
                  >
                    <div className="bg-white/5 p-4 px-6 flex flex-col md:flex-row justify-between items-center border-b border-white/5">
                      <div className="flex items-center gap-4 w-full md:w-auto mb-4 md:mb-0">
                        <div className="bg-orange-600/20 p-3 rounded-xl">
                          <Train className="text-orange-500" size={24} />
                        </div>
                        <div>
                          <h3 className="text-xl font-black uppercase leading-none">{train.trainName}</h3>
                          <p className="text-xs text-gray-500 font-mono mt-1">#{train.trainNumber} • {train.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 bg-green-900/30 border border-green-500/30 px-4 py-1.5 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-green-400 text-xs font-bold uppercase">On Time</span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col md:flex-row items-center gap-8">
                      <div className="flex-1 w-full flex items-center justify-between md:justify-start gap-8 md:gap-16">
                        <div className="text-center md:text-left">
                          <p className="text-3xl font-black text-white">{train.departureTime}</p>
                          <p className="text-sm font-bold text-orange-500 uppercase mt-1">{train.from}</p>
                        </div>
                        <div className="flex-1 flex flex-col items-center max-w-[150px]">
                          <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">{train.duration}</p>
                          <div className="w-full h-1 bg-gray-700 rounded-full relative">
                            <div className="absolute top-0 left-0 h-full w-2/3 bg-gray-500 rounded-full"></div>
                            <div className="absolute top-1/2 left-2/3 transform -translate-y-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <p className="text-[10px] text-orange-400 mt-1 font-bold uppercase">Direct</p>
                        </div>
                        <div className="text-center md:text-left">
                          <p className="text-3xl font-black text-white">{train.arrivalTime}</p>
                          <p className="text-sm font-bold text-orange-500 uppercase mt-1">{train.to}</p>
                        </div>
                      </div>
                      <div className="hidden md:block w-px h-20 bg-white/10"></div>
                      <div className="flex flex-col gap-2 w-full md:w-auto">
                        <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/5 hover:border-orange-500/30 transition-colors cursor-pointer">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Sleeper (SL)</span>
                            <span className="text-xs text-green-400 font-bold">AVL 45</span>
                          </div>
                          <span className="font-black text-lg">₹{train.price}</span>
                        </div>
                        <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/5 hover:border-orange-500/30 transition-colors cursor-pointer">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-bold uppercase">3A (AC 3 Tier)</span>
                            <span className="text-xs text-green-400 font-bold">AVL 12</span>
                          </div>
                          <span className="font-black text-lg">₹{Math.floor(train.price * 2.5)}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => navigate('/seat-selection', { state: { train } })}
                        className="w-full md:w-auto bg-white text-black px-8 py-4 rounded-xl font-black uppercase hover:bg-orange-500 hover:text-white transition-all shadow-lg hover:shadow-orange-500/25 min-w-[140px]"
                      >
                        Book
                      </button>
                    </div>
                    <div className="bg-[#0a0a0a] px-6 py-3 border-t border-white/5 flex gap-4 text-[10px] text-gray-500 font-bold uppercase">
                      <span className="flex items-center gap-1">Wi-Fi</span>
                      <span className="flex items-center gap-1">Food</span>
                      <span>Runs: {train.daysRun}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* 7. Services Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { icon: <Clock className="text-blue-400"/>, title: "Instant Confirmation", desc: "E-tickets sent to your email in seconds." },
              { icon: <ShieldCheck className="text-green-400"/>, title: "100% Secure", desc: "PCI-DSS compliant payment gateways." },
              { icon: <Star className="text-purple-400"/>, title: "Top Rated", desc: "Trusted by millions of travellers." }
            ].map((service, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-orange-500/30 transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-black mb-3 uppercase">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>

          {/* Reviews Section */}
          <div className="mt-20 mb-32">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black italic uppercase"><span className="text-orange-500 text-sm block tracking-widest not-italic font-bold mb-2">PASSENGER VOICES</span> Trusted Reviews</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {["Sutha", "Arun", "Meena"].map((name, i) => (
                <div key={i} className="bg-white/10 border border-white/10 p-8 rounded-[2rem] backdrop-blur-md shadow-lg">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, index) => (
                      <Star key={index} size={14} fill="#f97316" className="text-orange-500" />
                    ))}
                  </div>
                  <p className="text-gray-200 italic text-sm mb-6 leading-relaxed">"Excellent service and very smooth booking process. Highly recommended!"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center font-black uppercase text-xs shadow-md">
                      {name[0]}
                    </div>
                    <span className="font-black uppercase italic text-xs tracking-widest">{name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 8. Footer */}
      <footer className="relative z-10 w-full bg-[#050505] border-t border-white/10 pt-20 pb-10">
        <div className="w-full max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <Train className="text-orange-500" size={28} />
                <span className="text-2xl font-black italic tracking-tighter">BHARAT<span className="text-orange-500">YATRI</span></span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                India's most trusted railway booking platform. We connect millions of passengers to their destinations with speed, safety, and comfort.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Facebook size={18} />
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Twitter size={18} />
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Instagram size={18} />
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-black uppercase mb-6 tracking-wider">Company</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black uppercase mb-6 tracking-wider">Support</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Cancellation</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Refund Policy</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Report an Issue</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black uppercase mb-6 tracking-wider">Contact Us</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <Phone className="text-orange-500 shrink-0" size={18} />
                  <div>
                    <p className="text-white font-bold">24/7 Helpline</p>
                    <p>139 (Toll Free)</p>
                    <p>+91 98765 43210</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="text-orange-500 shrink-0" size={18} />
                  <div>
                    <p className="text-white font-bold">Email Support</p>
                    <p>support@bharatyatri.in</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="text-orange-500 shrink-0" size={18} />
                  <div>
                    <p className="text-white font-bold">Head Office</p>
                    <p>Railway Complex, Chennai, TN - 600001</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© 2026 BharatYatri. All rights reserved.</p>
            <div className="flex gap-6 font-bold uppercase">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Security</a>
            </div>
          </div>
        </div>
      </footer>

      {/* 9. SETTINGS MODAL */}
      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={() => setShowSettings(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111] border border-white/10 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden relative"
            >
              <div className="bg-white/5 p-6 border-b border-white/10 flex justify-between items-center">
                <h2 className="text-xl font-black uppercase">Settings</h2>
                <button onClick={() => setShowSettings(false)} className="text-gray-400 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center font-black text-lg">S</div>
                  <div>
                    <p className="font-bold text-lg">Suthakani</p>
                    <p className="text-xs text-gray-400">Premium Member</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <button className="w-full flex justify-between items-center p-4 rounded-xl hover:bg-white/5 transition-colors text-left group">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-orange-500/20 group-hover:text-orange-500 transition-colors">
                        <User size={18} />
                      </div>
                      <span className="font-bold">Account Details</span>
                    </div>
                    <ChevronRight size={18} className="text-gray-500" />
                  </button>
                  <button className="w-full flex justify-between items-center p-4 rounded-xl hover:bg-white/5 transition-colors text-left group">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-orange-500/20 group-hover:text-orange-500 transition-colors">
                        <Bell size={18} />
                      </div>
                      <span className="font-bold">Notifications</span>
                    </div>
                    <div className="w-10 h-6 bg-orange-500 rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </button>
                  <button className="w-full flex justify-between items-center p-4 rounded-xl hover:bg-white/5 transition-colors text-left group">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-orange-500/20 group-hover:text-orange-500 transition-colors">
                        <Globe size={18} />
                      </div>
                      <span className="font-bold">Language</span>
                    </div>
                    <span className="text-xs text-gray-400 font-bold">English</span>
                  </button>
                </div>
              </div>
              <div className="p-6 border-t border-white/10 bg-[#0a0a0a]">
                <button onClick={() => { setShowSettings(false); alert("Logged out successfully!"); }} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all font-bold uppercase text-sm border border-red-500/20">
                  <LogOut size={18} />
                  Log Out
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Home;