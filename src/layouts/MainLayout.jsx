import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, AlertTriangle, Phone, Home as HomeIcon } from 'lucide-react';
import { useState } from 'react';

const MainLayout = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { name: 'Home', path: '/', icon: HomeIcon },
        { name: 'Live Map', path: '/map', icon: MapPin },
        { name: 'Report Flood', path: '/report', icon: AlertTriangle },
        { name: 'Safe Routes', path: '/routes', icon: MapPin },
        { name: 'Resources', path: '/resources', icon: Phone },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold transform group-hover:scale-110 transition-transform">
                                FW
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">
                                FloodWatch.lk
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex space-x-8">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center space-x-1 text-sm font-medium transition-colors hover:text-blue-600 ${location.pathname === item.path ? 'text-blue-600' : 'text-slate-600'
                                        }`}
                                >
                                    <item.icon size={16} />
                                    <span>{item.name}</span>
                                </Link>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-slate-600 hover:text-blue-600 focus:outline-none"
                            >
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white border-b border-slate-200">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium ${location.pathname === item.path
                                            ? 'bg-blue-50 text-blue-600'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                                        }`}
                                >
                                    {/* <item.icon size={18} /> */}
                                    <span>{item.name}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-300 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-white text-lg font-bold mb-4">FloodWatch.lk</h3>
                            <p className="text-sm leading-relaxed">
                                Community-driven flood monitoring and safe route tracking for Sri Lanka. Stay safe, stay informed.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/map" className="hover:text-blue-400 transition-colors">Live Map</Link></li>
                                <li><Link to="/report" className="hover:text-blue-400 transition-colors">Report Incident</Link></li>
                                <li><Link to="/resources" className="hover:text-blue-400 transition-colors">Emergency Contacts</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-white text-lg font-bold mb-4">Emergency</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-center space-x-2">
                                    <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded">117</span>
                                    <span>Disaster Management Center</span>
                                </li>
                                <li className="flex items-center space-x-2">
                                    <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded">119</span>
                                    <span>Police Emergency</span>
                                </li>
                                <li className="flex items-center space-x-2">
                                    <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded">1990</span>
                                    <span>Suwa Seriya Ambulance</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
                        &copy; {new Date().getFullYear()} FloodWatch.lk. Built for community safety.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
