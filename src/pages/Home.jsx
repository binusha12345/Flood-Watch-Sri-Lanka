import { Link } from 'react-router-dom';
import { ArrowRight, Map, Shield, Users, Radio, AlertCircle, Home as HomeIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="bg-slate-50">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-slate-900 to-blue-900 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548596662-7f287340da92?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="md:w-2/3"
                    >
                        <div className="inline-flex items-center space-x-2 bg-blue-600/30 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                            </span>
                            <span className="text-sm font-medium text-blue-100">Live Monsoon Monitoring Active</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                            Navigate Floods <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                                Safely & Quickly
                            </span>
                        </h1>

                        <p className="text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
                            Real-time crowd-sourced flood map and safe route finder for Sri Lanka.
                            Join thousands of community reporters helping their neighbors stay safe.
                        </p>

                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                            <Link to="/map" className="inline-flex justify-center items-center px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-1">
                                View Live Map
                                <Map className="ml-2" size={20} />
                            </Link>
                            <Link to="/report" className="inline-flex justify-center items-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl backdrop-blur-md border border-white/20 transition-all hover:-translate-y-1">
                                Report Incident
                                <ArrowRight className="ml-2" size={20} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats / Status Bar */}
            <div className="relative -mt-16 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-red-100 text-red-600 rounded-lg">
                            <AlertCircle size={28} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Critical Areas</p>
                            <h4 className="text-2xl font-bold text-slate-900">12 Reported</h4>
                        </div>
                    </div>
                    <div className="md:pl-8 flex items-center space-x-4 pt-4 md:pt-0">
                        <div className="p-3 bg-amber-100 text-amber-600 rounded-lg">
                            <Radio size={28} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Active Reporters</p>
                            <h4 className="text-2xl font-bold text-slate-900">1,240 Online</h4>
                        </div>
                    </div>
                    <div className="md:pl-8 flex items-center space-x-4 pt-4 md:pt-0">
                        <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                            <Shield size={28} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Safe Shelters</p>
                            <h4 className="text-2xl font-bold text-slate-900">45 Open</h4>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything You Need to Stay Safe</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                        From real-time water levels to verified safe routes, FloodWatch provides essential tools for emergency situations.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            icon: Map,
                            title: "Interactive Live Map",
                            desc: "See water levels with color-coded severity. Green for safe, Red for danger zones.",
                            color: "blue"
                        },
                        {
                            icon: ArrowRight,
                            title: "Smart Route Finder",
                            desc: "Get turn-by-turn directions that automatically avoid flooded roads and danger zones.",
                            color: "indigo"
                        },
                        {
                            icon: Users,
                            title: "Community Reporting",
                            desc: "Help others by reporting floods in your area. Verify reports from trusted sources.",
                            color: "emerald"
                        },
                        {
                            icon: Shield,
                            title: "Emergency Resources",
                            desc: "Locate nearby shelters, medical camps, and access emergency contact numbers instantly.",
                            color: "rose"
                        },
                        {
                            icon: Radio,
                            title: "Real-time Alerts",
                            desc: "Receive SMS and push notifications for rising water levels in your monitored areas.",
                            color: "amber"
                        },
                        {
                            icon: HomeIcon,
                            title: "Offline Support",
                            desc: "Access saved maps and critical info even when internet connectivity drops.",
                            color: "cyan"
                        }
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-gradient-to-br from-slate-50 to-white rounded-full opacity-50 blur-2xl group-hover:opacity-100 transition-opacity"></div>

                            <div className={`w-14 h-14 rounded-xl bg-${feature.color}-50 text-${feature.color}-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-sm relative z-10`}>
                                <feature.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed relative z-10">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
