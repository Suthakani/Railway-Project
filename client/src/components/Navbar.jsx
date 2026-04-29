import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Train, User, LogOut, Ticket, ChevronDown, Calendar, Settings as SettingsIcon, List } from 'lucide-react'; // Added icons for new links

const Navbar = () => {
  const navigate = useNavigate();
  
  const [profileMenu, setProfileMenu] = useState(false);
  const menuRef = useRef(null);

  const userStr = localStorage.getItem('user');
  const user = (userStr && userStr !== "undefined") ? JSON.parse(userStr) : null;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setProfileMenu(false);
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] px-8 py-4 flex items-center justify-between shadow-2xl">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-orange-500 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <Train className="text-white" size={24} />
          </div>
          <span className="text-white text-2xl font-black italic tracking-tighter uppercase">
            BHARAT<span className="text-orange-500">YATRI</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          
          {/* 1. Always Visible: Home */}
          <Link to="/" className="text-white font-bold hover:text-orange-500 transition-colors">Home</Link>

          {/* 2. CONDITIONAL LINKS: Only visible if user is logged in */}
          {user && (
            <>
              <Link to="/schedule" className="text-white font-bold hover:text-orange-500 transition-colors flex items-center gap-1">
                <Calendar size={16} /> Schedule
              </Link>
              <Link to="/trains" className="text-white font-bold hover:text-orange-500 transition-colors flex items-center gap-1">
                <List size={16} /> Train Details
              </Link>
              <Link to="/settings" className="text-white font-bold hover:text-orange-500 transition-colors flex items-center gap-1">
                <SettingsIcon size={16} /> Settings
              </Link>
            </>
          )}

          <div className="h-6 w-[1px] bg-white/20 mx-2"></div>

          {/* PROFILE DROPDOWN / LOGIN BUTTON */}
          <div 
            ref={menuRef}
            className="relative"
            onMouseEnter={() => setProfileMenu(true)} 
            onMouseLeave={() => setProfileMenu(false)}
          >
            {user ? (
              /* Logged In User Button */
              <button 
                onClick={() => setProfileMenu(!profileMenu)}
                className="flex items-center gap-2 text-orange-500 font-black uppercase text-sm hover:bg-white/10 px-4 py-2.5 rounded-xl transition-all"
              >
                Hi, {user.username || user.name} 
                <ChevronDown size={16} className={`transition-transform duration-300 ${profileMenu ? 'rotate-180' : ''}`} />
              </button>
            ) : (
              /* Guest Login Button */
              <button 
                onClick={() => navigate('/login')}
                className="flex items-center gap-3 bg-white text-blue-900 px-6 py-2.5 rounded-xl font-black hover:bg-orange-500 hover:text-white transition-all shadow-lg"
              >
                <User size={20} /> LOGIN
              </button>
            )}

            {user && (
              <div 
                className={`absolute right-0 top-full mt-2 p-2 w-56 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 origin-top-right
                  ${profileMenu ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
              >
                <button 
                  onClick={() => { navigate('/my-bookings'); setProfileMenu(false); }}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm font-bold text-gray-300 hover:bg-white/10 hover:text-white transition-all flex items-center gap-3"
                >
                  <Ticket size={16} className="text-orange-500" /> My Bookings
                </button>

                {user.role === 'admin' && (
                  <button 
                    onClick={() => { navigate('/admin'); setProfileMenu(false); }}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-bold text-gray-300 hover:bg-white/10 hover:text-white transition-all flex items-center gap-3"
                  >
                    <Train size={16} className="text-orange-500" /> Admin Panel
                  </button>
                )}

                <div className="border-t border-white/10 mt-2 pt-2">
                  <button 
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all flex items-center gap-3"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;