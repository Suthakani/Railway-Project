import React, { useEffect, useState } from 'react';
import { Search, Train as TrainIcon, Clock, MapPin, ArrowRight } from 'lucide-react';
import axios from 'axios';

const TrainsList = () => {
  const [trains, setTrains] = useState([]); // Database la irukura ella trains
  const [searchTerm, setSearchTerm] = useState(''); // Search box-la type panna text

  // 1. Initial Load - Fetch all trains
  // ADD console.log HERE
  useEffect(() => {
    axios.get('http://localhost:5000/api/trains')
      .then(res => {
        console.log("Trains from DB:", res.data); // <--- CHECK BROWSER CONSOLE
        setTrains(res.data);
      })
      .catch(err => console.error("Error fetching trains:", err));
  }, []);

  // 2. Filter Logic - Search term ku match aana train-ah mattum kaattum
  const filteredTrains = trains.filter(train => 
    train.trainName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    train.trainNumber.includes(searchTerm) ||
    train.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
    train.to.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans pt-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h1 className="text-4xl font-black italic uppercase">Train Directory</h1>
          
          {/* 3. Search Bar - Connected to State */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
            {/* Added value and onChange */}
            <input 
              type="text" 
              placeholder="Search by Name, Number or City..." 
              className="w-full bg-white/10 border border-white/20 p-3 pl-12 rounded-xl outline-none focus:border-orange-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* 4. Table - Rendering Filtered Trains */}
        <div className="overflow-hidden rounded-3xl border border-white/10">
          {filteredTrains.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              No trains found matching "{searchTerm}"
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                  <th className="p-6">Train Name</th>
                  <th className="p-6">Route</th>
                  <th className="p-6">Type</th>
                  <th className="p-6">Days</th>
                  <th className="p-6">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredTrains.map((train) => (
                  <tr key={train._id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <div className="bg-orange-500/20 p-2 rounded-lg group-hover:bg-orange-500 group-hover:text-white transition-colors text-orange-500">
                          <TrainIcon size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-sm">{train.trainName}</p>
                          <p className="text-xs text-gray-500">#{train.trainNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-orange-400 font-bold">{train.from}</span>
                        <ArrowRight size={14} className="text-gray-600" />
                        <span className="text-blue-400 font-bold">{train.to}</span>
                      </div>
                    </td>
                    <td className="p-6 text-sm font-bold text-gray-300">{train.type}</td>
                    <td className="p-6 text-sm text-gray-400">{train.daysRun}</td>
                    <td className="p-6 font-bold text-green-400">₹{train.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrainsList;