import React from 'react';
import { Calendar, Clock, Train as TrainIcon, MapPin, ArrowRight } from 'lucide-react';

const Schedule = () => {
  const myTrips = [
    { id: 1, train: 'Chennai Egmore - Madurai SF Express', date: '2026-04-20', from: 'Chennai', to: 'Madurai', status: 'Confirmed' },
    { id: 2, train: 'Chennai - Bangalore Brindavan', date: '2026-05-15', from: 'Chennai', to: 'Bangalore', status: 'Pending' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans pt-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-black italic uppercase mb-10">My Schedule</h1>
        
        <div className="space-y-6">
          {myTrips.map((trip) => (
            <div key={trip.id} className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:bg-white/10 transition-all">
              <div className="flex flex-col md:flex-row justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-500/20 p-4 rounded-2xl">
                    <TrainIcon className="text-orange-500" size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black uppercase">{trip.train}</h3>
                    <div className="flex items-center gap-2 text-gray-400 mt-2">
                      <Calendar size={14} /> {trip.date}
                    </div>
                  </div>
                </div>
                <div className="bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-2 rounded-full font-bold uppercase text-sm">
                  {trip.status}
                </div>
              </div>

              <div className="flex items-center justify-between bg-black/30 p-4 rounded-xl">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <MapPin size={20} className="text-orange-500" />
                    <div>
                      <p className="text-xs text-gray-400 uppercase">Departs</p>
                      <p className="font-bold">{trip.from}</p>
                    </div>
                  </div>
                  <ArrowRight className="text-gray-600" />
                  <div className="flex items-center gap-2">
                    <MapPin size={20} className="text-blue-500" />
                    <div>
                      <p className="text-xs text-gray-400 uppercase">Arrives</p>
                      <p className="font-bold">{trip.to}</p>
                    </div>
                  </div>
                </div>
                <div className="hidden md:block text-gray-400">
                  <p className="text-xs uppercase">Departure Time</p>
                  <p className="font-bold">22:30</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;