import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'motion/react';
import { 
  Laptop, Smartphone, Globe, ShieldAlert, CheckCircle2, 
  XCircle, Clock, Search, Filter, MonitorPlay, AlertTriangle,
  ChevronLeft, ChevronRight, Download, MoreHorizontal, UserX, MapPin
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';
import CountUp from '@/components/ui/count-up';

// Expanded mock data
const allLoginHistory = [
  { id: 'LOG-001', user: 'Eleanor Pena', role: 'Administrator', avatar: 'https://i.pravatar.cc/150?u=eleanor', device: 'MacBook Pro 16"', os: 'macOS Sonoma', browser: 'Chrome 120.0', ip: '192.168.1.105', location: 'New York, USA', status: 'Success', timestamp: 'Today, 09:41 AM', deviceType: 'desktop' },
  { id: 'LOG-002', user: 'Eleanor Pena', role: 'Administrator', avatar: 'https://i.pravatar.cc/150?u=eleanor', device: 'iPhone 15 Pro', os: 'iOS 17.2', browser: 'Safari Mobile', ip: '172.56.21.89', location: 'New York, USA', status: 'Success', timestamp: 'Today, 08:15 AM', deviceType: 'mobile' },
  { id: 'LOG-003', user: 'Ralph Edwards', role: 'Store Manager', avatar: 'https://i.pravatar.cc/150?u=ralph', device: 'Windows PC', os: 'Windows 11', browser: 'Edge 119.0', ip: '10.0.0.42', location: 'Chicago, USA', status: 'Failed', timestamp: 'Yesterday, 14:22 PM', deviceType: 'desktop', failReason: 'Invalid Password' },
  { id: 'LOG-004', user: 'Courtney Henry', role: 'Customer Support', avatar: 'https://i.pravatar.cc/150?u=courtney', device: 'iPad Air', os: 'iPadOS 17.1', browser: 'Chrome iOS', ip: '192.168.1.112', location: 'Austin, USA', status: 'Success', timestamp: 'Yesterday, 09:00 AM', deviceType: 'tablet' },
  { id: 'LOG-005', user: 'Unknown Access', role: 'None', avatar: null, device: 'Linux Workstation', os: 'Ubuntu 22.04', browser: 'Firefox 121.0', ip: '45.212.19.8', location: 'Moscow, Russia', status: 'Blocked', timestamp: 'Oct 24, 23:15 PM', deviceType: 'desktop', failReason: 'Suspicious IP Address' },
  { id: 'LOG-006', user: 'Wade Warren', role: 'Store Manager', avatar: 'https://i.pravatar.cc/150?u=wade', device: 'MacBook Air', os: 'macOS Ventura', browser: 'Safari 17.0', ip: '192.168.1.55', location: 'London, UK', status: 'Success', timestamp: 'Oct 24, 11:20 AM', deviceType: 'desktop' },
  { id: 'LOG-007', user: 'Jane Cooper', role: 'Content Editor', avatar: 'https://i.pravatar.cc/150?u=jane', device: 'Samsung Galaxy S22', os: 'Android 14', browser: 'Chrome Mobile', ip: '10.11.23.4', location: 'Sydney, AU', status: 'Failed', timestamp: 'Oct 23, 10:11 AM', deviceType: 'mobile', failReason: '2FA Timeout' },
  { id: 'LOG-008', user: 'Theresa Webb', role: 'Financial Analyst', avatar: 'https://i.pravatar.cc/150?u=theresa', device: 'Windows PC', os: 'Windows 10', browser: 'Chrome 118.0', ip: '10.0.2.22', location: 'Denver, USA', status: 'Success', timestamp: 'Oct 22, 08:30 AM', deviceType: 'desktop' },
  { id: 'LOG-009', user: 'System Bot', role: 'Automated', avatar: null, device: 'AWS Server', os: 'Amazon Linux', browser: 'Node Script', ip: '54.212.12.11', location: 'Virginia, USA', status: 'Blocked', timestamp: 'Oct 21, 04:00 AM', deviceType: 'desktop', failReason: 'Invalid API Key' },
  { id: 'LOG-010', user: 'Ronald Richards', role: 'Customer Support', avatar: 'https://i.pravatar.cc/150?u=ronald', device: 'iPad Pro', os: 'iPadOS 16.5', browser: 'Safari iOS', ip: '192.168.1.189', location: 'Austin, USA', status: 'Success', timestamp: 'Oct 20, 09:12 AM', deviceType: 'tablet' },
  { id: 'LOG-011', user: 'Albert Flores', role: 'Administrator', avatar: 'https://i.pravatar.cc/150?u=albert', device: 'Windows PC', os: 'Windows 11', browser: 'Edge 119.0', ip: '172.16.0.4', location: 'Berlin, DE', status: 'Success', timestamp: 'Oct 20, 08:45 AM', deviceType: 'desktop' },
  { id: 'LOG-012', user: 'Unknown Protocol', role: 'None', avatar: null, device: 'Unknown', os: 'Unknown', browser: 'Curl/7.68.0', ip: '89.11.22.33', location: 'Unknown', status: 'Blocked', timestamp: 'Oct 19, 02:11 AM', deviceType: 'desktop', failReason: 'DDoS Mitigation' }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
};

const getDeviceIcon = (type: string) => {
  switch(type) {
    case 'desktop': return <Laptop size={16} />;
    case 'mobile': return <Smartphone size={16} />;
    case 'tablet': return <MonitorPlay size={16} />;
    default: return <Globe size={16} />;
  }
};

const getStatusBadge = (status: string, reason?: string) => {
  if (status === 'Success') {
    return (
      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 shadow-sm whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Success
      </span>
    );
  }
  if (status === 'Failed') {
    return (
      <div className="flex flex-col gap-1 items-start">
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border border-amber-200 dark:border-amber-900 shadow-sm whitespace-nowrap">
          <XCircle size={14} /> Failed
        </span>
        {reason && <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider">{reason}</span>}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-1 items-start">
      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400 border border-rose-200 dark:border-rose-900 shadow-sm whitespace-nowrap">
        <ShieldAlert size={14} /> Blocked
      </span>
      {reason && <span className="text-[10px] text-rose-600 font-bold uppercase tracking-wider">{reason}</span>}
    </div>
  );
};

export function LoginHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Reset pagination when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const filteredHistory = allLoginHistory.filter(log => 
    log.user.toLowerCase().includes(searchTerm.toLowerCase()) || 
    log.ip.includes(searchTerm) ||
    log.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalItems = filteredHistory.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentLogs = filteredHistory.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <motion.div 
      className="space-y-6 pb-10 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            Authentication History 
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 font-bold flex items-center gap-1.5">
               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Live System
            </Badge>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Real-time monitoring of all sign-ins, device fingerprints, and security alerts.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-xl shadow-sm text-slate-700 font-medium">
            <Download size={16} className="mr-2" /> Export Logs
          </Button>
          <Button variant="primary" className="gap-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-black dark:hover:bg-slate-200 shadow-lg shadow-slate-500/20 rounded-xl px-5 transform hover:-translate-y-0.5 transition-all">
            <ShieldAlert size={16} />
            <span>Firewall Rules</span>
          </Button>
        </div>
      </motion.div>

      {/* KPI Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
        <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm flex items-center gap-4 group hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-emerald-500/10 transition-colors"></div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 flex items-center justify-center border border-emerald-100 dark:border-emerald-900/50 group-hover:scale-110 transition-transform">
            <CheckCircle2 size={26} />
          </div>
          <div className="z-10">
            <h4 className="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Approved Logins</h4>
            <span className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight"><CountUp to={1248} /></span>
          </div>
        </div>
        <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm flex items-center gap-4 group hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-amber-500/10 transition-colors"></div>
          <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 flex items-center justify-center border border-amber-100 dark:border-amber-900/50 group-hover:scale-110 transition-transform">
            <AlertTriangle size={26} />
          </div>
          <div className="z-10">
            <h4 className="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Failed Attempts</h4>
            <span className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight"><CountUp to={32} /></span>
          </div>
        </div>
        <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm flex items-center gap-4 group hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-rose-500/10 transition-colors"></div>
          <div className="w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-900/20 text-rose-600 flex items-center justify-center border border-rose-100 dark:border-rose-900/50 group-hover:scale-110 transition-transform">
            <ShieldAlert size={26} />
          </div>
          <div className="z-10">
            <h4 className="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Blocked Networks</h4>
            <span className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight"><CountUp to={14} /></span>
          </div>
        </div>
      </motion.div>

      {/* Main Table Interface */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
        <div className="p-5 sm:px-6 border-b border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20 backdrop-blur-sm">
          <div className="flex items-center gap-3 w-full max-w-md">
             <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search IPs, Locations, Users..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2.5 w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="h-10 border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm">
              <Filter size={16} className="mr-2" /> Filters
            </Button>
            <Button variant="outline" className="h-10 border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm w-10 px-0 flex items-center justify-center">
              <MoreHorizontal size={16} />
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          {filteredHistory.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-20 text-center">
                 <div className="w-16 h-16 bg-slate-50 dark:bg-neutral-900 rounded-full flex items-center justify-center mb-4 border border-slate-100 dark:border-neutral-800">
                    <UserX size={24} className="text-slate-400" />
                 </div>
                 <h3 className="text-lg font-bold text-slate-900 dark:text-white">No login records found</h3>
                 <p className="text-slate-500 mt-1">Try adjusting your search query.</p>
             </div>
          ) : (
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-neutral-800">
                <tr>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[11px] w-64">User / Staff Info</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[11px]">Device Fingerprint</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[11px]">Geolocation</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[11px]">Status</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[11px] text-right">Event Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                <AnimatePresence mode="wait">
                  {currentLogs.map((log, idx) => (
                    <motion.tr 
                      key={log.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: idx * 0.05, duration: 0.2 }}
                      className="hover:bg-slate-50/80 dark:hover:bg-neutral-900/50 transition-colors group cursor-pointer"
                    >
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                           {log.avatar ? (
                             <img src={log.avatar} alt={log.user} className="w-11 h-11 rounded-full object-cover border-[2.5px] border-white dark:border-neutral-900 shadow-sm" />
                           ) : (
                             <div className="w-11 h-11 rounded-full bg-slate-100 dark:bg-neutral-800 flex items-center justify-center border-[2.5px] border-white dark:border-neutral-900 shadow-sm">
                               {log.status === 'Blocked' ? <ShieldAlert size={18} className="text-rose-500" /> : <Globe size={18} className="text-slate-400" />}
                             </div>
                           )}
                           <div className="flex flex-col gap-0.5">
                             <div className="font-bold text-[13px] text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors uppercase tracking-tight">{log.user}</div>
                             <div className="text-[11px] font-semibold text-slate-500">{log.role}</div>
                           </div>
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                         <div className="flex flex-col gap-1.5">
                            <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-medium text-xs">
                              <span className="text-slate-400">{getDeviceIcon(log.deviceType)}</span>
                              {log.device} <span className="text-slate-300 dark:text-slate-600 px-1">•</span> {log.browser}
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-[10px] h-5 px-1.5 font-mono font-semibold text-slate-600 dark:text-slate-400 bg-white dark:bg-neutral-950 border-slate-200 dark:border-neutral-800 shadow-sm">{log.ip}</Badge>
                              <span className="text-[11px] font-medium text-slate-400">{log.os}</span>
                            </div>
                         </div>
                      </td>
                      <td className="px-6 py-3.5">
                         <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium text-xs">
                           <MapPin size={14} className="text-slate-400" /> {log.location}
                         </div>
                      </td>
                      <td className="px-6 py-3.5">
                        {getStatusBadge(log.status, log.failReason)}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5 text-slate-500 font-semibold text-xs">
                          <Clock size={12} className="text-slate-400" /> {log.timestamp}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          )}
        </div>

        {/* Premium Pagination Footer */}
        {totalItems > itemsPerPage && (
          <div className="p-4 sm:p-5 bg-slate-50/50 dark:bg-neutral-900/30 border-t border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-sm">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Showing <span className="text-slate-900 dark:text-white font-bold">{indexOfFirstItem + 1}</span> to <span className="text-slate-900 dark:text-white font-bold">{Math.min(indexOfLastItem, totalItems)}</span> of <span className="text-slate-900 dark:text-white font-bold">{totalItems}</span> authenticated sessions
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="h-9 px-3 border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors text-slate-600 dark:text-slate-300 font-semibold"
              >
                <ChevronLeft size={16} className="mr-1" /> Prev
              </Button>
              <div className="hidden sm:flex items-center gap-1.5 px-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={cn(
                      "w-9 h-9 rounded-xl text-sm font-bold transition-all flex items-center justify-center border",
                      currentPage === i + 1 
                        ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-md transform scale-105"
                        : "text-slate-500 dark:text-slate-400 border-transparent hover:border-slate-200 dark:hover:border-neutral-700 hover:bg-white dark:hover:bg-neutral-800 hover:shadow-sm"
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <Button 
                variant="outline" 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="h-9 px-3 border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors text-slate-600 dark:text-slate-300 font-semibold"
              >
                Next <ChevronRight size={16} className="ml-1" />
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
