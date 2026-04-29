import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Lock, ArrowRight, KeyRound } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  
  // ⭐ OTP States
  const [showOtpBox, setShowOtpBox] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  
  const navigate = useNavigate();

  // ⭐ 1. LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://127.0.0.1:5000/api/auth/login', { 
        email: formData.email, 
        password: formData.password 
      });
      
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      if (res.data.user.role === 'admin') {
        navigate('/admin');
      } else {
        alert("வெற்றிகரமாக உள்நுழைந்துவிட்டீர்கள்! 🚂");
        navigate('/');
      }
    } catch (err) {
      alert("பிழை: " + (err.response?.data?.message || "Login Failed"));
    }
  };

  // ⭐ 2. OTP அனுப்கும் Function
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      return alert("அனைத்து விவரங்களையும் போடுங்கள்!");
    }

    try {
      setOtpLoading(true);
      const res = await axios.post('http://127.0.0.1:5000/api/auth/register-send-otp', formData);
      alert("OTP உங்கள் Email-க்கு அனுப்பப்பட்டது! (Terminal-ல பாருங்கள்)");
      setShowOtpBox(true);
    } catch (err) {
      alert("பிழை: " + (err.response?.data?.message || "OTP Sending Failed"));
    } finally {
      setOtpLoading(false);
    }
  };

  // ⭐ 3. OTP Verify செய்யும் Function
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.length < 4) return alert("4 இலக்கங்கள் OTP போடுங்கள்!");

    try {
      setOtpLoading(true);
      const res = await axios.post('http://127.0.0.1:5000/api/auth/verify-otp-register', {
        email: formData.email,
        otp: otp
      });
      
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      alert("Account Created Successfully! 🎉");
      navigate('/');
    } catch (err) {
      alert("பிழை: " + (err.response?.data?.message || "Invalid OTP"));
    } finally {
      setOtpLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6 text-white pt-20">
      <div className="max-w-md w-full bg-slate-900 border border-white/10 p-10 rounded-[3rem] shadow-2xl">
        
        <div className="flex gap-6 mb-10 border-b border-white/10 pb-4">
          <button onClick={() => { setIsLogin(true); setShowOtpBox(false); }} className={`text-sm font-black uppercase ${isLogin ? 'text-orange-500' : 'text-gray-500'}`}>Login</button>
          <button onClick={() => { setIsLogin(false); setShowOtpBox(false); }} className={`text-sm font-black uppercase ${!isLogin ? 'text-orange-500' : 'text-gray-500'}`}>Register</button>
        </div>

        {/* ⭐⭐ OTP VERIFY BOX ⭐⭐ */}
        {showOtpBox ? (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-4 border border-orange-500/20 shadow-inner">
                <KeyRound size={30} />
              </div>
              <p className="text-gray-400 text-sm">உங்கள் Email-க்கு OTP அனுப்பப்பட்டது</p>
              <p className="text-orange-500 font-bold">{formData.email}</p>
            </div>
            
            <input 
              type="number" 
              placeholder="Enter 4-digit OTP" 
              className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-orange-500 font-bold text-center text-2xl tracking-[1em]" 
              value={otp} 
              maxLength={4}
              onChange={(e) => setOtp(e.target.value)} 
              required 
            />
            
            <button type="submit" disabled={otpLoading} className="w-full bg-green-600 py-5 rounded-2xl font-black flex items-center justify-center gap-2 uppercase tracking-tighter hover:bg-green-500 disabled:opacity-50">
              {otpLoading ? 'Verifying...' : 'VERIFY & REGISTER'}
            </button>
            
            <button type="button" onClick={() => setShowOtpBox(false)} className="w-full text-gray-500 text-xs hover:text-white">
              ← Back to Register
            </button>
          </form>
        ) : isLogin ? (
          /* ⭐ LOGIN FORM ⭐ */
          <form onSubmit={handleLogin} className="space-y-6">
            <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-orange-500 font-bold" onChange={(e)=>setFormData({...formData, email:e.target.value})} required />
            <input type="password" placeholder="Password" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-orange-500 font-bold" onChange={(e)=>setFormData({...formData, password:e.target.value})} required />
            <button type="submit" className="w-full bg-orange-600 py-5 rounded-2xl font-black flex items-center justify-center gap-2 uppercase tracking-tighter">
              SIGN IN <ArrowRight size={20} />
            </button>
          </form>
        ) : (
          /* ⭐ REGISTER FORM ⭐ */
          <form onSubmit={handleSendOtp} className="space-y-6">
            <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-orange-500 font-bold" onChange={(e)=>setFormData({...formData, name:e.target.value})} required />
            <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-orange-500 font-bold" onChange={(e)=>setFormData({...formData, email:e.target.value})} required />
            <input type="password" placeholder="Password" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-orange-500 font-bold" onChange={(e)=>setFormData({...formData, password:e.target.value})} required />
            <button type="submit" disabled={otpLoading} className="w-full bg-orange-600 py-5 rounded-2xl font-black flex items-center justify-center gap-2 uppercase tracking-tighter disabled:opacity-50">
              {otpLoading ? 'Sending OTP...' : 'GET OTP'} <ArrowRight size={20} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Auth;