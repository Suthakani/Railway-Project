import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, Loader2, CreditCard, Printer, Train as TrainIcon, Lock, Smartphone, Building2, Wallet } from 'lucide-react';

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { train, selectedSeats = [] } = location.state || {};

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedClass, setSelectedClass] = useState('SL');
  const [ticketDetails, setTicketDetails] = useState(null);

  const [payMethod, setPayMethod] = useState('upi');
  const [upiApp, setUpiApp] = useState('gpay');
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [paymentData, setPaymentData] = useState({ card: '', expiry: '', cvv: '' });

  const [passengers, setPassengers] = useState([
    { name: '', age: '', gender: 'Male' }
  ]);

  const upiApps = [
    { id: 'gpay', name: 'Google Pay', color: 'bg-white text-black' },
    { id: 'phonepe', name: 'PhonePe', color: 'bg-purple-600 text-white' },
    { id: 'paytm', name: 'Paytm', color: 'bg-blue-600 text-white' },
    { id: 'bhim', name: 'BHIM UPI', color: 'bg-green-600 text-white' },
  ];

  const banks = [
    "State Bank of India (SBI)", "HDFC Bank", "ICICI Bank", "Axis Bank", 
    "Punjab National Bank", "Bank of Baroda", "Kotak Mahindra Bank", "Canara Bank"
  ];

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData || (!userData._id && !userData.id)) {
      alert("Please login to continue booking!");
      navigate('/login');
    }
    if (!train) navigate('/');
  }, [navigate, train]);

  const classes = train ? [
    { id: '1A', name: 'First AC', price: (train.price * 2.5).toFixed(0) },
    { id: '2A', name: 'Second AC', price: (train.price * 1.8).toFixed(0) },
    { id: '3A', name: 'Third AC', price: (train.price * 1.3).toFixed(0) },
    { id: 'SL', name: 'Sleeper', price: train.price },
  ] : [];

  const handleInputChange = (index, field, value) => {
    const newPassengers = [...passengers];
    newPassengers[index][field] = value;
    setPassengers(newPassengers);
  };

  const addPassenger = () => {
    if (passengers.length < (selectedSeats.length || 1)) {
      setPassengers([...passengers, { name: '', age: '', gender: 'Male' }]);
    } else {
      alert(`You only selected ${selectedSeats.length} seats!`);
    }
  };

  const goToPayment = () => {
    if (passengers.some(p => !p.name || !p.age)) {
      alert("Please fill all passenger details!");
      return;
    }
    setStep(3);
  };

  const handleFinalBooking = async () => {
    if (payMethod === 'upi' && upiApp === 'custom' && !upiId.includes('@')) {
      return alert("Please enter a valid UPI ID (example@upi)");
    }
    if (payMethod === 'card' && (paymentData.card.length < 16 || !paymentData.cvv)) {
      return alert("Please enter valid card details!");
    }
    if (payMethod === 'bank' && !selectedBank) {
      return alert("Please select a bank!");
    }

    // ⭐⭐ 1. USER DATA எடுக்கிறது ⭐⭐
    const userData = JSON.parse(localStorage.getItem('user'));
    const selectedClassData = classes.find(c => c.id === selectedClass);

    try {
      setLoading(true);
      
      const bookingData = {
        // ⭐⭐ 2. USER ID அனுப்புகிறது ⭐⭐
        user: userData?._id || userData?.id, 
        
        passengers: passengers.map(p => ({
          name: p.name,
          age: Number(p.age),
          gender: p.gender || "Male"
        })),
        trainName: train?.trainName || train?.name || "Express Train",
        trainNumber: String(train?.trainNumber || train?.number || "06032"), 
        from: train?.from || train?.source || "Source",
        to: train?.to || train?.destination || "Destination",
        travelClass: selectedClass,
        seats: selectedSeats.length > 0 ? selectedSeats : ["S1"],
        price: Number(selectedClassData?.price || 0) * (selectedSeats.length || 1)
      };

      const config = {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      };

      const response = await axios.post('http://localhost:5000/api/bookings/new', bookingData, config);
      
      if (response.data) {
        setTicketDetails(response.data);
        setStep(4);
      }
    } catch (error) {
      console.error(error);
      // ⭐⭐ 3. சரியான ERROR MESSAGE காட்டுகிறது ⭐⭐
      alert("Booking failed: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-slate-950 text-white flex flex-col items-center font-sans">
      <div className="max-w-xl w-full">
        {/* Progress Stepper */}
        <div className="flex justify-between mb-10 relative">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center border-2 z-10 transition-colors ${step >= s ? 'bg-orange-600 border-orange-600' : 'bg-slate-900 border-slate-700'}`}>
              {step > s ? <CheckCircle size={20} /> : s}
            </div>
          ))}
          <div className="absolute top-5 left-0 w-full h-0.5 bg-slate-800 -z-0"></div>
        </div>

        <AnimatePresence mode="wait">
          {/* STEP 1: CLASS SELECTION */}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="text-2xl font-bold mb-6 italic uppercase">Select Class</h2>
              {classes.map((c) => (
                <div key={c.id} onClick={() => setSelectedClass(c.id)} className={`p-5 rounded-2xl mb-4 border-2 cursor-pointer transition-all ${selectedClass === c.id ? 'border-orange-500 bg-orange-500/10' : 'border-slate-800 bg-slate-900'}`}>
                  <div className="flex justify-between font-bold">
                    <span>{c.name}</span>
                    <span className="text-orange-500">₹{c.price}</span>
                  </div>
                </div>
              ))}
              <button onClick={() => setStep(2)} className="w-full bg-white text-black font-black py-4 rounded-xl mt-4 uppercase italic hover:bg-orange-500 hover:text-white transition-all">Continue</button>
            </motion.div>
          )}

          {/* STEP 2: PASSENGER DETAILS */}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="text-2xl font-bold mb-6 italic uppercase text-orange-500">Passengers</h2>
              {passengers.map((p, idx) => (
                <div key={idx} className="p-6 bg-slate-900 rounded-3xl mb-4 border border-slate-800">
                   <input className="w-full bg-slate-800 p-3 rounded-lg mb-3 outline-none focus:border-orange-500 border border-transparent transition-all" placeholder="Name" value={p.name} onChange={(e) => handleInputChange(idx, 'name', e.target.value)} />
                   <div className="flex gap-3">
                     <input type="number" className="flex-1 bg-slate-800 p-3 rounded-lg outline-none focus:border-orange-500 border border-transparent transition-all" placeholder="Age" value={p.age} onChange={(e) => handleInputChange(idx, 'age', e.target.value)} />
                     <select className="flex-1 bg-slate-800 p-3 rounded-lg outline-none focus:border-orange-500 border border-transparent transition-all" value={p.gender} onChange={(e) => handleInputChange(idx, 'gender', e.target.value)}>
                       <option value="Male">Male</option>
                       <option value="Female">Female</option>
                     </select>
                   </div>
                </div>
              ))}
              <button onClick={addPassenger} className="w-full border-2 border-dashed border-slate-800 p-3 rounded-xl mb-6 text-slate-600 font-bold hover:border-orange-500/50 transition-all">+ Add Passenger</button>
              <button onClick={goToPayment} className="w-full bg-orange-600 font-black py-4 rounded-xl uppercase italic">Review & Pay</button>
            </motion.div>
          )}

          {/* STEP 3: FULL INDIAN PAYMENT GATEWAY */}
          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
              <h2 className="text-2xl font-bold mb-2 italic uppercase text-orange-500">Secure Payment</h2>
              <div className="flex items-center gap-2 text-slate-400 mb-6 bg-slate-900/50 p-2 px-4 rounded-lg border border-slate-800 w-fit">
                 <Lock size={14}/> <span className="text-[10px] font-bold uppercase tracking-widest">100% Secured by SSL</span>
              </div>

              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-6">
                
                <div className="flex bg-slate-800/50 p-1 rounded-xl border border-slate-700">
                  <button onClick={() => setPayMethod('upi')} className={`flex-1 py-3 rounded-lg text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${payMethod === 'upi' ? 'bg-orange-600 text-white shadow-lg' : 'text-gray-400'}`}>
                    <Smartphone size={16}/> UPI
                  </button>
                  <button onClick={() => setPayMethod('card')} className={`flex-1 py-3 rounded-lg text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${payMethod === 'card' ? 'bg-orange-600 text-white shadow-lg' : 'text-gray-400'}`}>
                    <CreditCard size={16}/> Card
                  </button>
                  <button onClick={() => setPayMethod('bank')} className={`flex-1 py-3 rounded-lg text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${payMethod === 'bank' ? 'bg-orange-600 text-white shadow-lg' : 'text-gray-400'}`}>
                    <Building2 size={16}/> Banks
                  </button>
                </div>

                {payMethod === 'upi' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {upiApps.map((app) => (
                        <div key={app.id} onClick={() => setUpiApp(app.id)} className={`p-4 rounded-2xl border-2 cursor-pointer flex items-center gap-3 transition-all ${upiApp === app.id ? 'border-orange-500 bg-orange-500/10' : 'border-slate-700 hover:border-slate-600'}`}>
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shadow-inner ${app.color}`}>{app.name.substring(0,2)}</div>
                          <span className="font-bold text-sm">{app.name}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div onClick={() => setUpiApp('custom')} className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${upiApp === 'custom' ? 'border-orange-500 bg-orange-500/5' : 'border-slate-700'}`}>
                      <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Enter UPI ID</p>
                      <div className="flex items-center bg-slate-800 rounded-xl p-3">
                        <Wallet size={18} className="text-slate-500 mr-3" />
                        <input type="text" placeholder="yourname@upi" className="bg-transparent w-full outline-none text-sm font-bold" value={upiId} onChange={(e) => { setUpiApp('custom'); setUpiId(e.target.value); }} />
                      </div>
                    </div>
                  </div>
                )}

                {payMethod === 'card' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Card Number</label>
                      <input className="w-full bg-slate-800 p-4 rounded-xl outline-none border border-transparent focus:border-orange-500 tracking-widest transition-all text-sm" placeholder="1234 5678 9012 3456" maxLength="16" onChange={(e) => setPaymentData({...paymentData, card: e.target.value})} />
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-1 space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Expiry</label>
                        <input className="w-full bg-slate-800 p-4 rounded-xl outline-none border border-transparent focus:border-orange-500 transition-all text-sm" placeholder="MM/YY" maxLength="5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">CVV</label>
                        <input type="password" className="w-full bg-slate-800 p-4 rounded-xl outline-none border border-transparent focus:border-orange-500 transition-all text-sm" placeholder="•••" maxLength="3" onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})} />
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2 opacity-50">
                      <CreditCard size={20} className="text-blue-500" /><span className="text-xs font-bold text-slate-500">Visa</span>
                      <CreditCard size={20} className="text-red-500" /><span className="text-xs font-bold text-slate-500">MasterCard</span>
                      <CreditCard size={20} className="text-blue-400" /><span className="text-xs font-bold text-slate-500">RuPay</span>
                    </div>
                  </div>
                )}

                {payMethod === 'bank' && (
                  <div className="space-y-3 max-h-[250px] overflow-y-auto pr-2">
                    <p className="text-[10px] font-bold text-slate-500 uppercase ml-1">Popular Banks</p>
                    {banks.map((bank) => (
                      <div key={bank} onClick={() => setSelectedBank(bank)} className={`p-4 rounded-xl border-2 cursor-pointer flex items-center justify-between transition-all ${selectedBank === bank ? 'border-orange-500 bg-orange-500/10' : 'border-slate-700 hover:border-slate-600'}`}>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-[10px] font-black text-orange-500 border border-slate-700">{bank.substring(0,3).toUpperCase()}</div>
                          <span className="font-bold text-sm">{bank}</span>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedBank === bank ? 'border-orange-500 bg-orange-500' : 'border-slate-600'}`}>
                          {selectedBank === bank && <div className="w-2 h-2 bg-white rounded-full"></div>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>

              <button onClick={handleFinalBooking} disabled={loading} className="w-full bg-orange-600 font-black py-4 rounded-xl uppercase mt-6 flex items-center justify-center gap-2 italic hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20">
                {loading ? <Loader2 className="animate-spin" /> : `PAY ₹${Number(classes.find(c => c.id === selectedClass)?.price || 0) * (selectedSeats.length || 1)}`}
              </button>
              <button onClick={() => setStep(2)} className="w-full mt-4 text-slate-500 font-bold uppercase text-xs italic hover:text-slate-300 transition-all">Back to details</button>
            </motion.div>
          )}

          {/* STEP 4: FINAL TICKET */}
          {step === 4 && ticketDetails && (
            <motion.div key="s4" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center">
              <div className="bg-white text-slate-900 w-full max-w-[380px] rounded-[2.5rem] overflow-hidden shadow-2xl border-t-8 border-orange-600">
                <div className="bg-orange-50 p-6 text-center border-b-2 border-dashed border-slate-200">
                  <h3 className="text-2xl font-black italic uppercase tracking-tighter">Elite Express</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Electronic Reservation Slip</p>
                </div>
                <div className="p-6 space-y-5">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[10px] uppercase text-slate-400 font-black">Train Name</p>
                      <p className="font-black text-sm uppercase leading-tight">{ticketDetails.trainName}</p>
                      <p className="text-xs font-bold text-orange-600">#{ticketDetails.trainNumber}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase text-slate-400 font-black">PNR Number</p>
                      <p className="font-black text-lg text-slate-900 tracking-tighter">{ticketDetails.pnr}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center py-4 border-y border-slate-100">
                    <div className="text-center">
                      <p className="text-2xl font-black">{ticketDetails.from.substring(0, 3).toUpperCase()}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{ticketDetails.from}</p>
                    </div>
                    <div className="flex flex-col items-center justify-center flex-1 px-4">
                      <TrainIcon size={16} className="text-orange-500 mb-1" />
                      <div className="w-full h-[2px] bg-slate-200 relative">
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-orange-600"></div>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-black">{ticketDetails.to.substring(0, 3).toUpperCase()}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{ticketDetails.to}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase text-slate-400 font-black text-center mb-1">Passenger Details</p>
                    {ticketDetails.passengers?.map((p, i) => (
                      <div key={i} className="flex justify-between text-xs font-bold bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <span>{p.name} ({p.age} • {p.gender[0]})</span>
                        <span className="text-orange-600 uppercase">{ticketDetails.travelClass} • {ticketDetails.seats[i] || 'GEN'}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-end pt-2 border-t border-dashed border-slate-100 mt-4">
                    <div>
                       <p className="text-[10px] uppercase text-slate-400 font-black">Status</p>
                       <p className="text-xs font-black text-green-600 uppercase italic">● Confirmed</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase text-slate-400 font-black">Total Fare</p>
                      <p className="font-black text-2xl text-slate-900">₹{ticketDetails.price}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-50 p-6 border-t-2 border-dashed border-slate-200 flex flex-col items-center">
                   <div className="w-16 h-16 border-2 border-slate-200 rounded-lg mb-3 flex items-center justify-center shadow-inner opacity-40">
                      <div className="grid grid-cols-4 gap-1">
                         {[...Array(16)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-black"></div>)}
                      </div>
                   </div>
                   <p className="text-[9px] text-slate-400 font-bold italic">Wishing you a happy and safe journey!</p>
                </div>
              </div>
              <div className="flex gap-4 mt-8 w-full max-w-[380px]">
                <button onClick={() => window.print()} className="flex-1 bg-white text-black py-4 rounded-2xl flex items-center justify-center gap-2 font-black uppercase italic shadow-xl hover:bg-orange-600 hover:text-white transition-all">
                  <Printer size={18}/> Print
                </button>
                <button onClick={() => navigate('/my-bookings')} className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black uppercase italic shadow-xl hover:bg-slate-800 transition-all">
                  My Bookings
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;