import { useState } from 'react';
import { MapPin, Navigation, Clock, Shield, AlertTriangle, ChevronRight, Truck, Car, Bike, Footprints, Search, Crosshair } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SafeRoutes = () => {
    const [routeFound, setRouteFound] = useState(false);
    const [finding, setFinding] = useState(false);
    const [vehicle, setVehicle] = useState('car');
    const [destination, setDestination] = useState('');
    const [startLocation, setStartLocation] = useState('Current Location');

    const handleSearch = (e) => {
        e.preventDefault();
        if (!destination) return;

        setFinding(true);
        setTimeout(() => {
            setFinding(false);
            setRouteFound(true);
        }, 2000);
    };

    const handleSafePlaceClick = (placeName) => {
        setDestination(placeName);
        // Optional: Auto-scroll to form or highlight input
    };

    return (
        <div className="flex flex-col md:flex-row h-[calc(100vh-64px)] overflow-hidden">
            {/* Sidebar Controls */}
            <div className="w-full md:w-96 flex-shrink-0 bg-white border-r border-slate-200 z-20 flex flex-col shadow-xl">
                <div className="p-6 overflow-y-auto custom-scrollbar flex-grow">
                    <h1 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                        <Navigation className="mr-2 text-blue-600" />
                        Safe Route Finder
                    </h1>

                    <form onSubmit={handleSearch} className="space-y-6">
                        <div className="space-y-4">
                            <div className="relative group">
                                <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Start</label>
                                <div className="absolute inset-y-0 left-0 pl-3 pt-6 flex items-center pointer-events-none">
                                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm ring-2 ring-white"></div>
                                </div>
                                <input
                                    type="text"
                                    value={startLocation}
                                    onChange={(e) => setStartLocation(e.target.value)}
                                    className="block w-full pl-9 pr-3 py-3 bg-slate-50 border-0 border-b-2 border-slate-200 focus:border-blue-500 focus:bg-blue-50/30 rounded-t-lg transition-colors text-sm font-medium focus:ring-0"
                                />
                                <button type="button" className="absolute bottom-3 right-3 text-slate-400 hover:text-blue-600" title="Use GPS">
                                    <Crosshair size={18} />
                                </button>
                            </div>

                            <div className="relative group">
                                <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Destination</label>
                                <div className="absolute inset-y-0 left-0 pl-3 pt-6 flex items-center pointer-events-none">
                                    <MapPin size={18} className="text-red-500" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search location..."
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                    className="block w-full pl-9 pr-3 py-3 bg-slate-50 border-0 border-b-2 border-slate-200 focus:border-blue-500 focus:bg-blue-50/30 rounded-t-lg transition-colors text-sm font-medium focus:ring-0"
                                />
                                <div className="absolute bottom-3 right-3 text-slate-400 pointer-events-none">
                                    <Search size={18} />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-slate-500 uppercase mb-3 block">Transport Mode</label>
                            <div className="grid grid-cols-4 gap-2">
                                {[
                                    { id: 'walk', icon: Footprints, label: 'Walk' },
                                    { id: 'bike', icon: Bike, label: 'Bike' },
                                    { id: 'car', icon: Car, label: 'Car' },
                                    { id: 'truck', icon: Truck, label: 'Truck' },
                                ].map((mode) => (
                                    <button
                                        key={mode.id}
                                        type="button"
                                        onClick={() => setVehicle(mode.id)}
                                        className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-200 ${vehicle === mode.id
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105 border-transparent'
                                            : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:border-blue-200'
                                            }`}
                                    >
                                        <mode.icon size={20} className="mb-1.5" />
                                        <span className="text-[10px] font-bold">{mode.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={finding || !destination}
                            className={`w-full py-4 font-bold rounded-xl flex items-center justify-center transition-all duration-300 ${finding || !destination
                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-600/30 hover:-translate-y-1'
                                }`}
                        >
                            {finding ? (
                                <span className="flex items-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Reviewing Flood Data...
                                </span>
                            ) : 'Find Safest Route'}
                        </button>
                    </form>

                    <AnimatePresence>
                        {routeFound && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-8 space-y-4 overflow-hidden"
                            >
                                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b pb-2">Top Suggestions</h3>
                                <div className="bg-green-50 border border-green-100 rounded-2xl p-4 relative overflow-hidden cursor-pointer hover:shadow-md transition">
                                    <div className="absolute top-0 right-0 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg uppercase">
                                        Safest Selection
                                    </div>
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <span className="text-lg font-bold text-slate-900">24 min</span>
                                            <span className="text-xs text-slate-500 ml-2">(8.4 km)</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3 text-xs font-medium text-green-700 mb-3 bg-green-100/50 p-2 rounded-lg">
                                        <span className="flex items-center"><Shield size={14} className="mr-1" /> 100% Flood Free</span>
                                    </div>
                                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                                        Route via Base Line Rd. Completely avoids the flooded Nawala Junction sector.
                                    </p>
                                    <button className="w-full py-2.5 bg-green-600 text-white text-xs font-bold rounded-lg hover:bg-green-700 shadow-sm flex items-center justify-center">
                                        <Navigation size={14} className="mr-2" /> Start Navigation
                                    </button>
                                </div>

                                <div className="bg-white border border-slate-200 rounded-2xl p-4 cursor-pointer hover:border-amber-300 hover:bg-amber-50/30 transition">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <span className="text-lg font-bold text-slate-900">18 min</span>
                                            <span className="text-xs text-slate-500 ml-2">(6.2 km)</span>
                                        </div>
                                        <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-1 rounded">FASTEST</span>
                                    </div>
                                    <div className="flex items-center space-x-3 text-xs font-medium text-amber-600 mb-2">
                                        <span className="flex items-center"><AlertTriangle size={14} className="mr-1" /> Moderate Risk</span>
                                    </div>
                                    <p className="text-xs text-slate-500">Crosses 1 ankle-deep water point.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Map Area */}
            <div className="flex-grow relative bg-slate-100 overflow-hidden">
                {/* Google Maps Embed Background */}
                <iframe
                    title="Map"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    src={`https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d63320.43002237062!2d79.861243!3d6.9270786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2slk!4v1703402400000!5m2!1sen!2slk`}
                    className="absolute inset-0 z-0 grayscale-[20%] opacity-90"
                ></iframe>

                {/* Map Overlay Loading State */}
                <AnimatePresence>
                    {!routeFound && !finding && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-white/80 via-transparent to-transparent md:hidden"
                        ></motion.div>
                    )}
                </AnimatePresence>

                {/* Safe Places Right Sidebar (Floating) */}
                <div className="absolute top-4 right-4 z-20 w-80 max-w-[calc(100vw-2rem)]">
                    <motion.div
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-1 border border-white/50"
                    >
                        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl mb-1">
                            <h3 className="text-sm font-bold text-blue-900 uppercase tracking-wider flex items-center">
                                <Shield size={16} className="mr-2 text-blue-600" />
                                Verified Safe Zones
                            </h3>
                        </div>

                        <div className="p-2 space-y-2 max-h-[60vh] overflow-y-auto">
                            {[
                                { id: 1, name: "City Center Hub", dist: "1.2 km", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=300" },
                                { id: 2, name: "Highland School", dist: "2.5 km", img: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=300" },
                                { id: 3, name: "Unity Mall Safe Zone", dist: "3.8 km", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=300" },
                                { id: 4, name: "Kelaniya Temple", dist: "5.1 km", img: "https://images.unsplash.com/photo-1578508494883-fa492572c3d5?auto=format&fit=crop&q=80&w=300" },
                            ].map(place => (
                                <div
                                    key={place.id}
                                    onClick={() => handleSafePlaceClick(place.name)}
                                    className="flex items-center space-x-3 group cursor-pointer p-2 hover:bg-white rounded-xl transition-all hover:shadow-md border border-transparent hover:border-slate-100"
                                >
                                    <div className="relative">
                                        <img src={place.img} alt={place.name} className="w-12 h-12 rounded-lg object-cover" />
                                        <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-0.5 border-2 border-white">
                                            <Shield size={8} className="text-white" />
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors truncate">{place.name}</h4>
                                        <p className="text-xs text-slate-500 flex items-center">
                                            <Clock size={10} className="mr-1" /> Open 24/7
                                            <span className="mx-1">•</span>
                                            <Navigation size={10} className="mr-1" /> {place.dist}
                                        </p>
                                    </div>
                                    <button className="p-2 bg-slate-50 hover:bg-blue-600 text-slate-400 hover:text-white rounded-full transition-colors">
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="p-2">
                            <button className="w-full py-2.5 text-xs font-bold text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors border border-dashed border-slate-300 hover:border-blue-300">
                                View All 12 Safe Zones
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Central Status Overlay */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <AnimatePresence>
                        {finding && (
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                className="bg-slate-900/90 text-white p-6 rounded-2xl backdrop-blur-md shadow-2xl flex flex-col items-center"
                            >
                                <div className="w-12 h-12 border-4 border-blue-500 border-t-white rounded-full animate-spin mb-4"></div>
                                <h3 className="text-lg font-bold">Analyzing Flood Patterns...</h3>
                                <p className="text-sm text-slate-400">Checking 152 data points in real-time</p>
                            </motion.div>
                        )}
                        {!finding && !routeFound && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl text-center max-w-sm mx-4"
                            >
                                <MapPin className="mx-auto text-blue-500 mb-4 drop-shadow-lg" size={48} />
                                <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to Navigate</h3>
                                <p className="text-slate-600 text-sm">
                                    Select a destination from the list or search to find the safest dry route.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default SafeRoutes;
