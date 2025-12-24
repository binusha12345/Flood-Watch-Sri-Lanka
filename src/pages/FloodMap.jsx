import { useState } from 'react';
import { Info, Layers, Search, Crosshair, Map as MapIcon, Calendar } from 'lucide-react';
import { floodReports } from '../data/mockData';

const FloodMap = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [filter, setFilter] = useState('all');

    // Filter reports for sidebar display ONLY (Map is just a visual embed)
    const filteredReports = filter === 'all'
        ? floodReports
        : floodReports.filter(r => r.severity === filter || (filter === 'safe' && r.severity === 'green'));

    return (
        <div className="relative h-[calc(100vh-64px)] w-full overflow-hidden flex bg-slate-100">

            {/* Sidebar Overlay */}
            <div
                className={`absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl transition-all duration-300 flex flex-col border border-slate-200
        ${isSidebarOpen ? 'w-80 max-h-[85vh]' : 'w-12 h-12 overflow-hidden rounded-xl items-center justify-center cursor-pointer hover:bg-white hover:scale-105 active:scale-95'}
        `}
            >
                {/* Toggle Button for closed state */}
                {!isSidebarOpen && (
                    <div onClick={() => setIsSidebarOpen(true)} className="p-3 text-blue-600">
                        <Info size={24} />
                    </div>
                )}

                {isSidebarOpen && (
                    <div className="flex flex-col h-full">
                        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl">
                            <h2 className="text-lg font-bold text-slate-900 flex items-center">
                                <Info size={18} className="mr-2 text-blue-600" />
                                Live Updates
                            </h2>
                            <button onClick={() => setIsSidebarOpen(false)} className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1 rounded-full transition">
                                ×
                            </button>
                        </div>

                        <div className="p-4 overflow-y-auto flex-grow space-y-6 custom-scrollbar">
                            {/* Legend */}
                            <div>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Severity Legend</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="flex items-center text-xs p-1.5 bg-slate-50 rounded border border-slate-100">
                                        <span className="w-2 h-2 rounded-full bg-slate-900 mr-2"></span> Danger
                                    </div>
                                    <div className="flex items-center text-xs p-1.5 bg-slate-50 rounded border border-slate-100">
                                        <span className="w-2 h-2 rounded-full bg-red-600 mr-2"></span> High
                                    </div>
                                    <div className="flex items-center text-xs p-1.5 bg-slate-50 rounded border border-slate-100">
                                        <span className="w-2 h-2 rounded-full bg-orange-500 mr-2"></span> Moderate
                                    </div>
                                    <div className="flex items-center text-xs p-1.5 bg-slate-50 rounded border border-slate-100">
                                        <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span> Safe
                                    </div>
                                </div>
                            </div>

                            {/* Recent Reports List */}
                            <div>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between">
                                    Recent Reports
                                    <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full">{filteredReports.length}</span>
                                </h3>
                                <div className="space-y-3">
                                    {filteredReports.map(report => (
                                        <div key={report.id} className="group p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition cursor-pointer">
                                            <div className="flex justify-between items-start mb-1">
                                                <h4 className="text-sm font-bold text-slate-800">{report.location}</h4>
                                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded capitalize 
                                                    ${report.severity === 'black' ? 'bg-slate-900 text-white' :
                                                        report.severity === 'green' ? 'bg-green-100 text-green-700' :
                                                            `bg-${report.severity}-100 text-${report.severity}-700`}`}>
                                                    {report.status}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-500 mb-2 line-clamp-2">{report.description}</p>
                                            <div className="flex items-center text-[10px] text-slate-400">
                                                <Calendar size={10} className="mr-1" /> {report.timestamp}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Floating Controls */}
            <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
                <button className="bg-white p-3 rounded-xl shadow-lg border border-slate-100 hover:bg-slate-50 text-slate-700 transition" title="Locate Me">
                    <Crosshair size={20} />
                </button>
            </div>

            {/* Google Maps Embed iframe */}
            <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d63320.43002237062!2d79.861243!3d6.9270786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2slk!4v1703402400000!5m2!1sen!2slk`}
            ></iframe>

            {/* Overlay Notice */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-slate-900/80 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-medium pointer-events-none">
                Live Traffic & Report Visualization
            </div>
        </div>
    )
}

export default FloodMap;
