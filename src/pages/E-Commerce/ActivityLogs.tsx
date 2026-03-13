import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, Search, Filter, Download, User, ShoppingBag, 
  FileText, Settings, AlertCircle, CheckCircle, Clock, 
  MoreHorizontal, ChevronLeft, ChevronRight, Shield, Zap,
  AlertTriangle, Check, X, Calendar, Database, Server
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';
import { ActivityVolumeChart } from '@/components/ui/activity-volume-chart';
import { ActivityDistributionChart } from '@/components/ui/activity-distribution-chart';
import CountUp from '@/components/ui/count-up';

// Mock Data
const activityLogs = [
  { 
    id: 1, 
    user: { name: 'Alice Johnson', avatar: 'https://i.pravatar.cc/150?u=1', role: 'Admin' }, 
    action: 'created a new order', 
    target: '#ORD-7829', 
    type: 'order', 
    status: 'success', 
    timestamp: '2 mins ago',
    details: 'Order value: $129.99',
    ip: '192.168.1.12'
  },
  { 
    id: 2, 
    user: { name: 'Bob Smith', avatar: 'https://i.pravatar.cc/150?u=2', role: 'Editor' }, 
    action: 'updated product stock', 
    target: 'Wireless Headphones', 
    type: 'product', 
    status: 'warning', 
    timestamp: '15 mins ago',
    details: 'Stock changed from 45 to 12',
    ip: '192.168.1.15'
  },
  { 
    id: 3, 
    user: { name: 'System', avatar: null, role: 'Bot' }, 
    action: 'scheduled backup completed', 
    target: 'Database', 
    type: 'system', 
    status: 'success', 
    timestamp: '1 hour ago',
    details: 'Backup size: 2.4GB',
    ip: 'localhost'
  },
  { 
    id: 4, 
    user: { name: 'Charlie Brown', avatar: 'https://i.pravatar.cc/150?u=3', role: 'User' }, 
    action: 'failed login attempt', 
    target: 'Admin Panel', 
    type: 'security', 
    status: 'error', 
    timestamp: '2 hours ago',
    details: 'Invalid password provided 3 times',
    ip: '45.22.19.112'
  },
  { 
    id: 5, 
    user: { name: 'Diana Prince', avatar: 'https://i.pravatar.cc/150?u=4', role: 'Support' }, 
    action: 'refunded order', 
    target: '#ORD-7782', 
    type: 'order', 
    status: 'info', 
    timestamp: '3 hours ago',
    details: 'Reason: Customer request',
    ip: '192.168.1.20'
  },
  { 
    id: 6, 
    user: { name: 'Evan Wright', avatar: 'https://i.pravatar.cc/150?u=5', role: 'Admin' }, 
    action: 'changed site settings', 
    target: 'General Settings', 
    type: 'settings', 
    status: 'info', 
    timestamp: '5 hours ago',
    details: 'Updated site title and description',
    ip: '192.168.1.10'
  },
  { 
    id: 7, 
    user: { name: 'Alice Johnson', avatar: 'https://i.pravatar.cc/150?u=1', role: 'Admin' }, 
    action: 'added new category', 
    target: 'Smart Home', 
    type: 'product', 
    status: 'success', 
    timestamp: 'Yesterday',
    details: 'Parent: Electronics',
    ip: '192.168.1.12'
  },
   { 
    id: 8, 
    user: { name: 'Bob Smith', avatar: 'https://i.pravatar.cc/150?u=2', role: 'Editor' }, 
    action: 'deleted customer', 
    target: 'John Doe', 
    type: 'user', 
    status: 'error', 
    timestamp: 'Yesterday',
    details: 'Action cannot be undone',
    ip: '192.168.1.15'
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'order': return ShoppingBag;
    case 'product': return FileText;
    case 'system': return Server;
    case 'security': return Shield;
    case 'settings': return Settings;
    case 'user': return User;
    default: return Activity;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'success': return 'text-emerald-500 bg-emerald-100 dark:bg-emerald-500/20';
    case 'warning': return 'text-amber-500 bg-amber-100 dark:bg-amber-500/20';
    case 'error': return 'text-rose-500 bg-rose-100 dark:bg-rose-500/20';
    case 'info': return 'text-blue-500 bg-blue-100 dark:bg-blue-500/20';
    default: return 'text-slate-500 bg-slate-100 dark:bg-slate-500/20';
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15
    }
  }
};

const StatsCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <motion.div 
    variants={itemVariants}
    className="bg-white dark:bg-black p-5 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group"
  >
    <div className={cn("absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-5 rounded-bl-full transition-transform duration-500 group-hover:scale-110", color)} />
    <div className="flex justify-between items-start mb-2">
      <div className={cn("p-2.5 rounded-xl bg-gradient-to-br shadow-sm text-white", color)}>
        <Icon size={20} />
      </div>
       {trend && (
        <span className={cn(
          "text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5",
          trend > 0 ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30" : "text-rose-600 bg-rose-50 dark:bg-rose-900/30"
        )}>
          {trend > 0 ? '+' : ''}{trend}%
        </span>
      )}
    </div>
    <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-2">{value}</h3>
    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mt-1">{title}</p>
  </motion.div>
);

export function ActivityLogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch = 
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.target.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || log.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <motion.div 
      className="space-y-8 p-1 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">Live Monitoring</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">System Activity</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Real-time audit trails of all user actions, system events, and security alerts across your platform.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="hidden sm:flex gap-2 border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-xl h-10">
            <Download size={18} />
            <span>Export CSV</span>
          </Button>
          <Button variant="primary" className="gap-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-black dark:hover:bg-slate-200 shadow-lg shadow-slate-500/20 rounded-xl h-10 px-5">
            <Settings size={18} />
            <span>Configure</span>
          </Button>
        </div>
      </motion.div>

      {/* Stats Overview */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={containerVariants}
      >
        <StatsCard title="Total Events" value={<CountUp to={24.5} suffix="k" decimals={1} />} icon={Activity} color="from-blue-500 to-indigo-600" trend={12} />
        <StatsCard title="Critical Errors" value={<CountUp to={3} />} icon={AlertTriangle} color="from-rose-500 to-red-600" trend={-5} />
        <StatsCard title="Active Users" value={<CountUp to={142} />} icon={User} color="from-emerald-500 to-teal-600" trend={8} />
        <StatsCard title="System Uptime" value={<CountUp to={99.9} suffix="%" decimals={1} />} icon={Server} color="from-violet-500 to-purple-600" />
      </motion.div>

      {/* Charts Section */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300">
           <div className="flex items-center justify-between mb-6">
             <div>
               <h3 className="font-bold text-lg text-slate-900 dark:text-white">Activity Volume</h3>
               <p className="text-sm text-slate-500 dark:text-slate-400">Events recorded over the last 24 hours</p>
             </div>
             <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full"><MoreHorizontal size={16} /></Button>
           </div>
           <ActivityVolumeChart />
        </motion.div>
        <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
           <div className="mb-4">
             <h3 className="font-bold text-lg text-slate-900 dark:text-white">Event Distribution</h3>
             <p className="text-sm text-slate-500 dark:text-slate-400">Breakdown by event type</p>
           </div>
           <div className="flex-1 flex items-center justify-center">
             <ActivityDistributionChart />
           </div>
        </motion.div>
      </motion.div>

      {/* Main Content Area */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        variants={containerVariants}
      >
        {/* Filters Sidebar (Desktop) / Topbar (Mobile) */}
        <motion.div variants={itemVariants} className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-black p-5 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Filter size={16} /> Filters
            </h3>
            
            <div className="space-y-2">
              {['all', 'order', 'product', 'security', 'system', 'settings'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-between group",
                    filterType === type 
                      ? "bg-slate-100 dark:bg-neutral-800 text-slate-900 dark:text-white" 
                      : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-900 hover:text-slate-700 dark:hover:text-slate-200"
                  )}
                >
                  <span className="capitalize">{type}</span>
                  {filterType === type && <Check size={14} className="text-slate-900 dark:text-white" />}
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-neutral-800">
               <h3 className="font-semibold text-slate-900 dark:text-white mb-3 text-xs uppercase tracking-wider">Search</h3>
               <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                <input 
                  type="text" 
                  placeholder="Search logs..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-500/20 transition-all"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Timeline Feed */}
        <motion.div variants={itemVariants} className="lg:col-span-9">
          <div className="bg-white dark:bg-black rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden min-h-[600px] flex flex-col">
            <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/30 dark:bg-neutral-900/10 backdrop-blur-sm">
              <h2 className="font-bold text-lg text-slate-900 dark:text-white">Event Timeline</h2>
              <div className="flex gap-2">
                 <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full"><ChevronLeft size={16} /></Button>
                 <span className="text-sm font-medium text-slate-600 dark:text-slate-300 flex items-center">Page 1</span>
                 <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full"><ChevronRight size={16} /></Button>
              </div>
            </div>

            <div className="p-6 relative">
              {/* Vertical Timeline Line */}
              <div className="absolute left-10 top-6 bottom-6 w-px bg-slate-200 dark:bg-neutral-800 hidden sm:block" />

              <div className="space-y-6">
                <AnimatePresence mode="popLayout">
                  {filteredLogs.length > 0 ? (
                    filteredLogs.map((log, index) => {
                      const Icon = getIcon(log.type);
                      const statusStyle = getStatusColor(log.status);
                      const isExpanded = expandedId === log.id;
                      
                      return (
                        <motion.div 
                          key={log.id}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="relative sm:pl-12 group"
                        >
                          {/* Timeline Dot */}
                          <div className={cn(
                            "absolute left-0 top-1.5 w-8 h-8 rounded-full border-4 border-white dark:border-black flex items-center justify-center z-10 hidden sm:flex transition-colors duration-300",
                            statusStyle
                          )}>
                            <Icon size={14} />
                          </div>

                          {/* Card Content */}
                          <div 
                            onClick={() => toggleExpand(log.id)}
                            className={cn(
                              "bg-white dark:bg-neutral-900/50 border border-slate-100 dark:border-neutral-800 rounded-2xl p-4 transition-all duration-300 cursor-pointer hover:shadow-md hover:border-slate-200 dark:hover:border-neutral-700",
                              isExpanded ? "shadow-md ring-1 ring-slate-200 dark:ring-neutral-700 bg-slate-50/50 dark:bg-neutral-900" : ""
                            )}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-3">
                                <div className="relative">
                                  {log.user.avatar ? (
                                    <img src={log.user.avatar} alt={log.user.name} className="w-10 h-10 rounded-full object-cover border border-slate-100 dark:border-neutral-700" />
                                  ) : (
                                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-neutral-800 flex items-center justify-center border border-slate-100 dark:border-neutral-700">
                                      <Server size={18} className="text-slate-400" />
                                    </div>
                                  )}
                                  <div className={cn("absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-black flex items-center justify-center", statusStyle)}>
                                    {log.status === 'success' && <Check size={8} />}
                                    {log.status === 'error' && <X size={8} />}
                                    {log.status === 'warning' && <AlertTriangle size={8} />}
                                    {log.status === 'info' && <Zap size={8} />}
                                  </div>
                                </div>
                                
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-slate-900 dark:text-white text-sm">{log.user.name}</span>
                                    <Badge variant="outline" className="text-[10px] h-5 px-1.5 font-normal text-slate-500 border-slate-200 dark:border-neutral-700">{log.user.role}</Badge>
                                  </div>
                                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                                    {log.action} <span className="font-medium text-slate-900 dark:text-white bg-slate-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-xs">{log.target}</span>
                                  </p>
                                </div>
                              </div>
                              
                              <div className="text-right flex-shrink-0">
                                <span className="text-xs font-medium text-slate-400 flex items-center gap-1 justify-end">
                                  <Clock size={12} /> {log.timestamp}
                                </span>
                                <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity flex justify-end">
                                   <Button variant="ghost" size="sm" className="h-6 px-2 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20">Details</Button>
                                </div>
                              </div>
                            </div>

                            {/* Expanded Details */}
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Details</p>
                                      <p className="text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-neutral-800 p-2 rounded-lg border border-slate-100 dark:border-neutral-700">{log.details}</p>
                                    </div>
                                    <div>
                                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Metadata</p>
                                      <div className="bg-slate-50 dark:bg-neutral-800 p-2 rounded-lg border border-slate-100 dark:border-neutral-700 space-y-1">
                                        <div className="flex justify-between">
                                          <span className="text-slate-500">IP Address:</span>
                                          <span className="font-mono text-slate-700 dark:text-slate-300">{log.ip}</span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-slate-500">Log ID:</span>
                                          <span className="font-mono text-slate-700 dark:text-slate-300">#{log.id.toString().padStart(6, '0')}</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      );
                    })
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center py-20 text-center"
                    >
                      <div className="w-20 h-20 bg-slate-50 dark:bg-neutral-900 rounded-full flex items-center justify-center mb-4">
                        <Search size={32} className="text-slate-300 dark:text-slate-600" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">No logs found</h3>
                      <p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto mt-1">
                        We couldn't find any activity logs matching your current filters.
                      </p>
                      <Button 
                        variant="outline" 
                        className="mt-4"
                        onClick={() => { setSearchTerm(''); setFilterType('all'); }}
                      >
                        Clear Filters
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
