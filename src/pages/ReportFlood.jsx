import { useState } from 'react';
import { Camera, MapPin, AlertTriangle, Send, CheckCircle, Navigation, Info, Shield, Users, Clock, UploadCloud } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ReportFlood = () => {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [waterLevel, setWaterLevel] = useState(null);
    const [dragging, setDragging] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

    const levels = [
        { value: 'ankle', label: 'Ankle Deep', desc: 'Safe for trucks', color: 'bg-yellow-400', border: 'border-yellow-400', ring: 'ring-yellow-400' },
        { value: 'knee', label: 'Knee Deep', desc: 'Risky for cars', color: 'bg-orange-500', border: 'border-orange-500', ring: 'ring-orange-500' },
        { value: 'waist', label: 'Waist Deep', desc: 'No vehicles', color: 'bg-red-600', border: 'border-red-600', ring: 'ring-red-600' },
        { value: 'danger', label: 'Over Head', desc: 'Life Threatening', color: 'bg-slate-900', border: 'border-slate-900', ring: 'ring-slate-900' },
    ];

    if (submitted) {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center bg-slate-50">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-24 h-24 bg-green-100/50 rounded-full flex items-center justify-center mb-6 text-green-600 shadow-xl shadow-green-100"
                >
                    <CheckCircle size={48} />
                </motion.div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Report Submitted!</h2>
                <p className="text-slate-600 max-w-md mb-8">
                    Thank you for being a hero. Your live update will help thousands of people navigate safely.
                </p>
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                    <button
                        onClick={() => { setSubmitted(false); setWaterLevel(null); }}
                        className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-lg shadow-blue-600/20"
                    >
                        Report Another Incident
                    </button>
                    <a href="/map" className="px-8 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl transition shadow-sm">
                        View Live Map
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-64px)] bg-slate-50/50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-100/50 to-transparent -z-10"></div>
            <div className="absolute top-20 right-20 w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-30 -z-10 animate-pulse"></div>
            <div className="absolute top-40 left-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>

            <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
                {/* Main Form Area */}
                <div className="lg:col-span-2">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
                    >
                        <div className="p-8 md:p-10 border-b border-slate-50">
                            <div className="flex items-center space-x-4 mb-2">
                                <span className="bg-red-100 text-red-600 p-3 rounded-2xl">
                                    <AlertTriangle size={24} />
                                </span>
                                <div>
                                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Report Flood Incident</h1>
                                    <p className="text-slate-500 text-sm">Help your community by reporting real-time conditions.</p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-8">
                            {/* Location Section */}
                            <div className="space-y-4">
                                <label className="flex justify-between text-sm font-bold text-slate-700">
                                    <span>Incident Location</span>
                                    <span className="text-blue-600 font-normal cursor-pointer hover:underline flex items-center">
                                        <Navigation size={14} className="mr-1" />  Auto-detect location
                                    </span>
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <MapPin className="text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition font-medium"
                                        placeholder="Search street, junction, or landmark..."
                                    />
                                </div>
                            </div>

                            {/* Water Level Selection */}
                            <div className="space-y-4">
                                <label className="block text-sm font-bold text-slate-700">Approximate Water Level</label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {levels.map((level) => (
                                        <motion.button
                                            key={level.value}
                                            type="button"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => setWaterLevel(level.value)}
                                            className={`relative p-4 rounded-2xl border-2 text-left transition-all duration-200 overflow-hidden ${waterLevel === level.value
                                                ? `${level.border} bg-white shadow-xl shadow-slate-200`
                                                : 'border-transparent bg-slate-50 hover:bg-slate-100'
                                                }`}
                                        >
                                            <div className={`w-12 h-12 ${level.color} rounded-xl mb-3 flex items-center justify-center text-white/90 shadow-sm`}>
                                                <Users size={20} className={waterLevel === level.value ? 'animate-bounce' : ''} />
                                            </div>
                                            <div className="relative z-10">
                                                <div className={`font-bold text-sm ${waterLevel === level.value ? 'text-slate-900' : 'text-slate-600'}`}>{level.label}</div>
                                                <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wide mt-1">{level.desc}</div>
                                            </div>

                                            {/* Visual Selection Ring */}
                                            {waterLevel === level.value && (
                                                <div className={`absolute top-3 right-3 w-4 h-4 rounded-full ${level.color} flex items-center justify-center`}>
                                                    <CheckCircle size={10} className="text-white" />
                                                </div>
                                            )}
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            {/* Drag and Drop Photo Upload */}
                            <div className="space-y-4">
                                <label className="block text-sm font-bold text-slate-700">Evidence Photo (Optional)</label>
                                <div
                                    className={`border-3 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer relative group overflow-hidden ${dragging ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/30'}`}
                                    onDragEnter={() => setDragging(true)}
                                    onDragLeave={() => setDragging(false)}
                                >
                                    <div className="relative z-10 flex flex-col items-center">
                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                            <Camera className="text-blue-500" size={28} />
                                        </div>
                                        <p className="text-sm font-bold text-slate-700 mb-1">Click to upload or drag & drop</p>
                                        <p className="text-xs text-slate-400">SVG, PNG, JPG or GIF (max. 5MB)</p>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading || !waterLevel}
                                className={`w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center transition-all duration-300 ${loading || !waterLevel
                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white shadow-xl shadow-red-600/20 hover:-translate-y-1'
                                    }`}
                            >
                                {loading ? (
                                    <span className="flex items-center">
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Broadcasting Alert...
                                    </span>
                                ) : (
                                    <>
                                        Submit Report <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>

                {/* Sidebar Info - Community & Guidelines */}
                <div className="space-y-6">
                    {/* Live Stats Card */}
                    <div className="bg-white rounded-3xl p-6 shadow-xl shadow-blue-100/50 border border-blue-50">
                        <h3 className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-4 flex items-center">
                            <Users size={14} className="mr-2" /> Live Community Activity
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                                <div className="flex items-center space-x-3">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                    <span className="text-sm font-bold text-slate-700">Active Reporters</span>
                                </div>
                                <span className="text-lg font-bold text-slate-900">1,204</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                                <div className="flex items-center space-x-3">
                                    <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                    <span className="text-sm font-bold text-slate-700">New Alerts (1h)</span>
                                </div>
                                <span className="text-lg font-bold text-slate-900">42</span>
                            </div>
                        </div>
                    </div>

                    {/* Guidelines Card */}
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>

                        <Shield className="text-blue-400 mb-4" size={32} />
                        <h3 className="text-xl font-bold mb-2">Posting Guidelines</h3>
                        <ul className="space-y-3 text-sm text-slate-300 mb-6">
                            <li className="flex items-start">
                                <CheckCircle size={16} className="mr-2 mt-0.5 text-green-400 flex-shrink-0" />
                                <span>Ensure photos clearly show water level against a landmark.</span>
                            </li>
                            <li className="flex items-start">
                                <CheckCircle size={16} className="mr-2 mt-0.5 text-green-400 flex-shrink-0" />
                                <span>Don't endanger yourself to take photos. Use zoom.</span>
                            </li>
                            <li className="flex items-start">
                                <CheckCircle size={16} className="mr-2 mt-0.5 text-green-400 flex-shrink-0" />
                                <span>Report cleared roads to help update safe routes.</span>
                            </li>
                        </ul>
                        <div className="text-xs text-slate-400 bg-white/10 p-3 rounded-xl">
                            <Info size={14} className="inline mr-1 mb-0.5" /> False reports will result in account suspension.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReportFlood;
