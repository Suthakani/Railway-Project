import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages Import
import Home from './pages/Home';
import Auth from './pages/Auth';
import TrainResults from './pages/TrainResults';
import SeatSelection from './pages/SeatSelection'; 
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

// ⭐ NEW PAGES IMPORT ⭐
import Settings from './pages/Settings';
import Schedule from './pages/Schedule';
import TrainsList from './pages/TrainsList';

// Components Import
import Navbar from './components/Navbar';

import './App.css';

function App() {
  return (
    <Router>
      <div className="w-full min-h-screen relative overflow-x-hidden bg-slate-950">
        
        {/* Navbar */}
        <Navbar />

        {/* Video Background */}
        <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="object-cover w-full h-full opacity-40"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-high-speed-train-moving-on-a-viaduct-34533-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-slate-900/50 to-slate-950"></div>
        </div>

        {/* Routes mapping */}
        <div className="relative z-10">
          <Routes>
            {/* Public Routes - யார் வேண்டுமானாலும் பார்க்கலாம் */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/results" element={<TrainResults />} />
            
            {/* ⭐ User Protected Routes - Login செய்தவர்கள் மட்டும் பார்க்கலாம் */}
            <Route path="/seat-selection" element={
              <ProtectedRoute><SeatSelection /></ProtectedRoute>
            } />
            <Route path="/booking" element={
              <ProtectedRoute><Booking /></ProtectedRoute>
            } />
            <Route path="/my-bookings" element={
              <ProtectedRoute><MyBookings /></ProtectedRoute>
            } />
            
            {/* ⭐ NEW ADVANCED PAGES (Protected) ⭐ */}
            <Route path="/settings" element={
              <ProtectedRoute><Settings /></ProtectedRoute>
            } />
            <Route path="/schedule" element={
              <ProtectedRoute><Schedule /></ProtectedRoute>
            } />
            <Route path="/trains" element={
              <ProtectedRoute><TrainsList /></ProtectedRoute>
            } />
            
            {/* ⭐⭐ ADMIN ONLY Route - adminOnly={true} இது மிக முக்கியம்! ⭐⭐ */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;