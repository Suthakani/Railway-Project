import React, { useState } from 'react';
import { User, Bell, Lock, Shield, LogOut, ChevronRight, Save, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : {};

  const handleSave = () => {
    alert('Profile Updated Successfully!');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans pt-20 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* SIDEBAR */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 h-fit backdrop-blur-md">
          <h2 className="text-2xl font-black italic uppercase mb-8 border-b border-white/10 pb-4">Settings</h2>
          
          <div className="space-y-2">
            {[
              { id: 'profile', icon: User, label: 'My Profile' },
              { id: 'notifications', icon: Bell, label: 'Notifications' },
              { id: 'security', icon: Shield, label: 'Security' },
              { id: 'logout', icon: LogOut, label: 'Logout' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if(item.id === 'logout') {
                    localStorage.clear();
                    navigate('/login');
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all font-bold text-sm uppercase tracking-wider
                  ${activeTab === item.id 
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} />
                  {item.label}
                </div>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="md:col-span-3">
          
          {/* PROFILE SECTION */}
          {activeTab === 'profile' && (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
              <h3 className="text-xl font-black uppercase mb-6 flex items-center gap-2">
                <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
                My Profile
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Username</label>
                  <input type="text" defaultValue={user.username || 'Suthakani'} className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Email Address</label>
                  <input type="email" defaultValue={user.email || 'suthakani@gmail.com'} className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Phone Number</label>
                  <input type="text" defaultValue="+91 98765 43210" className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none font-bold" />
                </div>
              </div>
              <button onClick={handleSave} className="mt-8 bg-orange-600 hover:bg-orange-500 px-8 py-3 rounded-xl font-bold uppercase flex items-center gap-2 transition-all">
                <Save size={18} /> Save Changes
              </button>
            </div>
          )}

          {/* NOTIFICATIONS SECTION */}
          {activeTab === 'notifications' && (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
              <h3 className="text-xl font-black uppercase mb-6 flex items-center gap-2">
                <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
                Preferences
              </h3>
              
              <div className="space-y-4">
                {['Email Alerts', 'SMS Notifications', 'Push Notifications', 'Promotional Offers'].map((pref, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                    <span className="font-bold">{pref}</span>
                    <div className="w-14 h-8 bg-orange-500 rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-6 h-6 bg-white rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECURITY SECTION */}
          {activeTab === 'security' && (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
              <h3 className="text-xl font-black uppercase mb-6 flex items-center gap-2">
                <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
                Change Password
              </h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Current Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Confirm New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-slate-900 border border-white/10 p-4 rounded-xl focus:border-orange-500 outline-none" />
                </div>
              </div>
              <button className="mt-8 bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-xl font-bold uppercase flex items-center gap-2 transition-all">
                <Lock size={18} /> Update Password
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;