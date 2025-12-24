import { Phone, MapPin, Shield, Search, ArrowRight, ExternalLink } from 'lucide-react';
import { useState } from 'react';

const Resources = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const resources = [
        { id: 1, name: 'Viharamahadevi Park Shelter', type: 'Shelter', phone: '011-2000000', location: 'Cinnamon Gardens', status: 'Open', capacity: 'High' },
        { id: 2, name: 'Colombo National Hospital', type: 'Medical', phone: '011-2691111', location: 'Colombo 10', status: 'Active', capacity: 'Critical' },
        { id: 3, name: 'Disaster Management Center', type: 'Government', phone: '117', location: 'Colombo 07', status: 'Active', capacity: 'N/A' },
        { id: 4, name: 'Kelaniya Raja Maha Vihara', type: 'Shelter', phone: '011-2911511', location: 'Kelaniya', status: 'Open', capacity: 'Medium' },
        { id: 5, name: 'Red Cross Society', type: 'NGO', phone: '011-2691095', location: 'Colombo 07', status: 'Active', capacity: 'High' },
        { id: 6, name: 'Police Emergency', type: 'Government', phone: '119', location: 'Island-wide', status: 'Active', capacity: 'N/A' },
    ];

    const filteredResources = resources.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
            {/* Emergency Banner */}
            <div className="bg-red-600 rounded-2xl shadow-lg p-6 md:p-8 text-white mb-10 flex flex-col md:flex-row items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold mb-2 flex items-center">
                        <Phone className="mr-3" /> Emergency Contacts
                    </h1>
                    <p className="text-red-100 max-w-xl">
                        In case of life-threatening situations, contact these numbers immediately.
                        Lines are open 24/7.
                    </p>
                </div>
                <div className="flex space-x-4 mt-6 md:mt-0">
                    <a href="tel:117" className="flex flex-col items-center bg-white/10 hover:bg-white/20 p-4 rounded-xl backdrop-blur-sm transition">
                        <span className="text-2xl font-bold">117</span>
                        <span className="text-xs uppercase opacity-80">Disaster Mgmt</span>
                    </a>
                    <a href="tel:119" className="flex flex-col items-center bg-white/10 hover:bg-white/20 p-4 rounded-xl backdrop-blur-sm transition">
                        <span className="text-2xl font-bold">119</span>
                        <span className="text-xs uppercase opacity-80">Police</span>
                    </a>
                    <a href="tel:1990" className="flex flex-col items-center bg-white/10 hover:bg-white/20 p-4 rounded-xl backdrop-blur-sm transition">
                        <span className="text-2xl font-bold">1990</span>
                        <span className="text-xs uppercase opacity-80">Ambulance</span>
                    </a>
                </div>
            </div>

            {/* Directory & Search */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 md:mb-0">Resources Directory</h2>
                <div className="relative w-full md:w-96">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="text-slate-400" size={20} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search shelters, hospitals, help..."
                        className="block w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition group">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`
                 px-3 py-1 rounded-full text-xs font-bold uppercase
                 ${item.type === 'Shelter' ? 'bg-green-100 text-green-700' :
                                    item.type === 'Medical' ? 'bg-blue-100 text-blue-700' :
                                        'bg-slate-100 text-slate-700'}
               `}>
                                {item.type}
                            </div>
                            <span className={`text-xs font-semibold flex items-center ${item.status === 'Open' || item.status === 'Active' ? 'text-green-600' : 'text-slate-500'}`}>
                                <span className={`w-2 h-2 rounded-full mr-1 ${item.status === 'Open' || item.status === 'Active' ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`}></span>
                                {item.status}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{item.name}</h3>

                        <div className="space-y-2 text-sm text-slate-600 mb-6">
                            <div className="flex items-start">
                                <MapPin size={16} className="mt-0.5 mr-2 text-slate-400" />
                                {item.location}
                            </div>
                            <div className="flex items-center">
                                <Phone size={16} className="mr-2 text-slate-400" />
                                {item.phone}
                            </div>
                            {item.capacity && (
                                <div className="flex items-center">
                                    <Shield size={16} className="mr-2 text-slate-400" />
                                    Capacity: <span className="ml-1 font-semibold">{item.capacity}</span>
                                </div>
                            )}
                        </div>

                        <div className="flex space-x-3">
                            <a href={`tel:${item.phone}`} className="flex-1 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-lg flex items-center justify-center transition">
                                Call Now
                            </a>
                            <button className="flex-1 py-2.5 bg-blue-50 text-blue-600 hover:bg-blue-100 font-bold rounded-lg flex items-center justify-center transition">
                                Directions
                                <ArrowRight size={16} className="ml-1" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Resources;
