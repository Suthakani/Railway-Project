// client/src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const user = JSON.parse(localStorage.getItem('user'));

  // 1. Login செய்யவில்லை என்றால் Login பக்கத்திற்கு அனுப்பு
  if (!user) {
    return <Navigate to="/login" />;
  }

  // 2. Admin Page-க்கு மட்டும் Admin Role சரிபார்க்கும் 
  // (adminOnly=true என வந்தால் மட்டுமே இந்த பகுதி வேலை செய்யும்)
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/" />; 
  }

  // 3. எல்லாம் சரியாக இருந்தால் Page-ஐ காட்டு
  return children;
};

export default ProtectedRoute;