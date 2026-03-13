import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'motion/react';
import { 
  User, Search, Filter, Calendar, Clock, Download, 
  MapPin, Globe, Laptop, Smartphone, Activity, 
  FileText, Settings, Key, Shield, AlertTriangle, CheckCircle2, ShoppingBag, XCircle, CreditCard, Box,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';
import CountUp from '@/components/ui/count-up';

// Expanded Mock Data for Pagination
const userActivities = [
  {
    id: 'ACT-001', userType: 'staff',
    user: { name: 'Eleanor Pena', avatar: 'https://i.pravatar.cc/150?u=eleanor', email: 'eleanor.p@acme.com', role: 'System Admin' },
    action: 'Changed global timezone settings', module: 'Settings', timestamp: '10:45 AM', date: 'Today',
    ip: '192.168.1.105', device: 'MacBook Pro', location: 'New York, USA', severity: 'high', status: 'success'
  },
  {
    id: 'ACT-002', userType: 'customer',
    user: { name: 'Wade Warren', avatar: 'https://i.pravatar.cc/150?u=wade', email: 'wade@example.com', role: 'Premium Member' },
    action: 'Placed a new order #ORD-9932', module: 'Orders', timestamp: '09:20 AM', date: 'Today',
    ip: '10.2.44.12', device: 'iPhone 14 Pro', location: 'Los Angeles, USA', severity: 'low', status: 'success'
  },
  {
    id: 'ACT-003', userType: 'staff',
    user: { name: 'Ralph Edwards', avatar: 'https://i.pravatar.cc/150?u=ralph', email: 'ralph.e@acme.com', role: 'Store Manager' },
    action: 'Exported quarterly financial report', module: 'Analytics', timestamp: '08:15 AM', date: 'Today',
    ip: '10.0.0.42', device: 'Windows PC', location: 'Chicago, USA', severity: 'low', status: 'success'
  },
  {
    id: 'ACT-004', userType: 'system',
    user: { name: 'System Automator', avatar: null, email: 'system@acme.core', role: 'Automated' },
    action: 'Failed payment sync gateway (Stripe)', module: 'Payments', timestamp: '05:30 AM', date: 'Today',
    ip: 'AWS EC2 - East', device: 'Server', location: 'Virginia, USA', severity: 'high', status: 'error'
  },
  {
    id: 'ACT-005', userType: 'customer',
    user: { name: 'Jenny Wilson', avatar: 'https://i.pravatar.cc/150?u=jenny', email: 'jenny@example.com', role: 'Registered User' },
    action: 'Failed login attempt (3x)', module: 'Security', timestamp: '02:10 AM', date: 'Today',
    ip: '45.122.99.1', device: 'Samsung Galaxy S22', location: 'London, UK', severity: 'medium', status: 'warning'
  },
  {
    id: 'ACT-006', userType: 'staff',
    user: { name: 'Courtney Henry', avatar: 'https://i.pravatar.cc/150?u=courtney', email: 'courtney.h@acme.com', role: 'Customer Support' },
    action: 'Processed full refund for Order #ORD-8921', module: 'Orders', timestamp: '04:55 PM', date: 'Yesterday',
    ip: '192.168.1.112', device: 'iPad Air', location: 'Austin, USA', severity: 'medium', status: 'success'
  },
  {
    id: 'ACT-007', userType: 'staff',
    user: { name: 'Darrell Steward', avatar: 'https://i.pravatar.cc/150?u=darrell', email: 'darrell.s@acme.com', role: 'Content Editor' },
    action: 'Published new promotional banner "Summer Sale"', module: 'CMS', timestamp: '02:20 PM', date: 'Yesterday',
    ip: '172.16.2.89', device: 'Mac Studio', location: 'Seattle, USA', severity: 'low', status: 'success'
  },
  {
    id: 'ACT-008', userType: 'customer',
    user: { name: 'Kathryn Murphy', avatar: 'https://i.pravatar.cc/150?u=kathryn', email: 'kathryn@example.com', role: 'New Member' },
    action: 'Updated billing address', module: 'Settings', timestamp: '11:10 AM', date: 'Yesterday',
    ip: '82.112.9.44', device: 'Pixel 7', location: 'Toronto, Canada', severity: 'low', status: 'success'
  },
  {
    id: 'ACT-009', userType: 'system',
    user: { name: 'Cron Worker', avatar: null, email: 'cron@acme.core', role: 'Automated' },
    action: 'Database backup completed successfully', module: 'Settings', timestamp: '01:00 AM', date: 'Yesterday',
    ip: 'Internal', device: 'Database Cluster', location: 'AWS US-East', severity: 'low', status: 'success'
  },
  {
    id: 'ACT-010', userType: 'staff',
    user: { name: 'Theresa Webb', avatar: 'https://i.pravatar.cc/150?u=theresa', email: 'theresa.w@acme.com', role: 'Financial Analyst' },
    action: 'Approved payout for Affiliate #AFF-0912', module: 'Payments', timestamp: '05:40 PM', date: 'Oct 23, 2023',
    ip: '10.0.1.22', device: 'Windows PC', location: 'Denver, USA', severity: 'medium', status: 'success'
  },
  {
    id: 'ACT-011', userType: 'staff',
    user: { name: 'Ronald Richards', avatar: 'https://i.pravatar.cc/150?u=ronald', email: 'ronald.r@acme.com', role: 'System Admin' },
    action: 'Revoked access for former employee', module: 'Security', timestamp: '03:15 PM', date: 'Oct 23, 2023',
    ip: '192.168.1.108', device: 'MacBook Air', location: 'New York, USA', severity: 'high', status: 'success'
  }
];

const getModuleIcon = (module: string) => {
  switch(module) {
    case 'Settings': return <Settings size={16} />;
    case 'Analytics': return <Activity size={16} />;
    case 'Orders': return <ShoppingBag size={16} />;
    case 'Payments': return <CreditCard size={16} />;
    case 'CMS': return <FileText size={16} />;
    case 'Security': return <Shield size={16} />;
    default: return <Box size={16} />;
  }
};

const getSeverityBadge = (severity: string) => {
  switch(severity) {
    case 'high': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-900 shadow-sm"><AlertTriangle size={12} /> High Impact</span>;
    case 'medium': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-900 shadow-sm">Medium</span>;
    case 'low': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-50 text-slate-700 border border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-800 shadow-sm">Routine</span>;
    default: return null;
  }
};

const getStatusIcon = (status: string) => {
  switch(status) {
    case 'success': return <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white dark:border-neutral-950 flex items-center justify-center shadow-sm"><CheckCircle2 size={10} className="text-white" /></div>;
    case 'warning': return <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-amber-500 rounded-full border-2 border-white dark:border-neutral-950 flex items-center justify-center shadow-sm"><AlertTriangle size={10} className="text-white" /></div>;
    case 'error': return <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-rose-500 rounded-full border-2 border-white dark:border-neutral-950 flex items-center justify-center shadow-sm"><XCircle size={10} className="text-white" /></div>;
    default: return null;
  }
}

const tabs = [
  { id: 'all', label: 'All Activity' },
  { id: 'staff', label: 'Staff Log' },
  { id: 'customer', label: 'Customer Log' },
  { id: 'system', label: 'System Events' }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
};

export function UserActivity() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeTab]);

  const filteredActivities = userActivities.filter(activity => {
    const matchesSearch = activity.action.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          activity.user.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || activity.userType === activeTab;
    return matchesSearch && matchesTab;
  });

  // Calculate Pagination
  const totalItems = filteredActivities.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentActivities = filteredActivities.slice(indexOfFirstItem, indexOfLastItem);

  // Group by Date for timeline structure based on CURRENT PAGE items
  const groupedActivities = currentActivities.reduce((acc, activity) => {
    if (!acc[activity.date]) acc[activity.date] = [];
    acc[activity.date].push(activity);
    return acc;
  }, {} as Record<string, typeof userActivities>);

  return (
    <motion.div 
      className="space-y-6 pb-10 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header section */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            Platform Activity Logs
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Comprehensive audit trail for staff, customers, and automated system events.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-xl h-10 shadow-sm font-medium text-slate-700 dark:text-slate-300">
            <Download size={16} /> Export CSV
          </Button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm flex flex-col gap-2 relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl -mr-10 -mt-10 group-hover:bg-blue-500/10 transition-colors"></div>
          <div className="flex items-center justify-between z-10">
            <h4 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Actions</h4>
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50"><Activity size={18} /></div>
          </div>
          <span className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight z-10"><CountUp to={12845} /></span>
        </div>
        <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm flex flex-col gap-2 relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl -mr-10 -mt-10 group-hover:bg-indigo-500/10 transition-colors"></div>
          <div className="flex items-center justify-between z-10">
            <h4 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Staff Activity</h4>
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50"><User size={18} /></div>
          </div>
          <span className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight z-10"><CountUp to={328} /></span>
        </div>
        <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm flex flex-col gap-2 relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl -mr-10 -mt-10 group-hover:bg-emerald-500/10 transition-colors"></div>
          <div className="flex items-center justify-between z-10">
            <h4 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Customer Actions</h4>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50"><UsersIcon size={18} /></div>
          </div>
          <span className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight z-10"><CountUp to={1221} /></span>
        </div>
        <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm flex flex-col gap-2 relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-xl -mr-10 -mt-10 group-hover:bg-rose-500/10 transition-colors"></div>
          <div className="flex items-center justify-between z-10">
            <h4 className="text-slate-500 dark:text-slate-400 text-sm font-medium">System Alerts</h4>
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50"><Shield size={18} /></div>
          </div>
          <span className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight z-10"><CountUp to={14} /></span>
        </div>
      </motion.div>

      {/* Main Content Area */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col transition-shadow">
        
        {/* Advanced Toolbar */}
        <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex flex-col gap-4 bg-slate-50/50 dark:bg-neutral-900/20 backdrop-blur-sm">
          
          {/* Tabs & Search Row */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            
            <div className="flex items-center space-x-1 overflow-x-auto pb-1 xl:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
               {tabs.map((tab) => (
                 <button
                   key={tab.id}
                   onClick={() => setActiveTab(tab.id)}
                   className={cn(
                     "px-4 py-2 font-semibold text-sm rounded-xl transition-all whitespace-nowrap",
                     activeTab === tab.id 
                       ? "bg-white dark:bg-neutral-900 text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-neutral-800" 
                       : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-neutral-800/50 border border-transparent"
                   )}
                 >
                   {tab.label}
                 </button>
               ))}
            </div>

            <div className="flex items-center gap-3 w-full xl:w-auto">
               <div className="relative flex-1 xl:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search actions, emails..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2.5 w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all shadow-sm font-medium"
                />
              </div>
              <Button variant="outline" className="h-10 border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 shadow-sm">
                <Filter size={16} className="sm:mr-2" /> <span className="hidden sm:inline">Filters</span>
              </Button>
              <Button variant="outline" className="h-10 border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 shadow-sm">
                <Calendar size={16} className="sm:mr-2" /> <span className="hidden sm:inline">Date</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Premium Timeline Feed */}
        <div className="p-5 sm:p-8 bg-white dark:bg-neutral-950 min-h-[400px]">
          
          {Object.keys(groupedActivities).length === 0 ? (
            <div className="text-center py-12">
               <div className="w-16 h-16 bg-slate-50 dark:bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100 dark:border-neutral-800">
                  <Search size={24} className="text-slate-400" />
               </div>
               <h3 className="text-lg font-bold text-slate-900 dark:text-white">No activity found</h3>
               <p className="text-slate-500 mt-1">Try adjusting your search criteria or changing tabs.</p>
            </div>
          ) : (
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-neutral-800 before:to-transparent">
              
              {Object.entries(groupedActivities).map(([date, dailyActivities]) => (
                <div key={date} className="relative z-10 pb-8 last:pb-0">
                  <div className="flex items-center justify-center mb-8 sticky top-0 z-20">
                     <span className="bg-slate-100/90 dark:bg-neutral-900/90 backdrop-blur-md text-slate-700 dark:text-slate-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm border border-slate-200/50 dark:border-neutral-800/50 relative">
                       {date}
                       {/* Glowing dot effect */}
                       <span className="absolute -inset-1 rounded-full bg-slate-200/20 dark:bg-neutral-800/20 blur-sm -z-10"></span>
                     </span>
                  </div>

                  <div className="space-y-6">
                    {dailyActivities.map((activity, idx) => (
                      <motion.div 
                        key={activity.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={cn(
                          "relative flex items-start flex-col md:flex-row group",
                          idx % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
                        )}
                      >
                         {/* Timeline Dot */}
                         <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white dark:bg-neutral-950 border-4 border-slate-300 dark:border-neutral-700 group-hover:border-blue-500 transition-colors z-10 mt-6 md:mt-8 shadow-sm"></div>
                         
                         {/* Connecting Line active pulse */}
                         <div className={cn(
                            "absolute top-8 left-5 md:left-1/2 w-[2px] h-full -z-10 bg-transparent group-hover:bg-gradient-to-b from-blue-500/50 to-transparent transition-all duration-700",
                            idx === dailyActivities.length - 1 ? "hidden" : ""
                         )}></div>

                         {/* Spacer for alternating layout */}
                         <div className="hidden md:block w-1/2"></div>
                         
                         {/* Card Content */}
                         <div className={cn(
                           "pl-12 md:pl-0 w-full md:w-1/2",
                           idx % 2 === 0 ? "md:pr-12" : "md:pl-12"
                         )}>
                           <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-300 w-full relative group-hover:border-blue-200 dark:group-hover:border-blue-900/50">
                             
                             <div className="flex justify-between items-start mb-4">
                               <div className="flex items-center gap-4">
                                 <div className="relative">
                                    {activity.user.avatar ? (
                                      <img src={activity.user.avatar} alt={activity.user.name} className="w-11 h-11 rounded-full object-cover border-2 border-slate-100 dark:border-neutral-800 shadow-sm" />
                                    ) : (
                                      <div className="w-11 h-11 rounded-full bg-slate-100 dark:bg-neutral-900 flex items-center justify-center border-2 border-slate-100 dark:border-neutral-800 shadow-sm">
                                        <AlertTriangle size={18} className="text-slate-500" />
                                      </div>
                                    )}
                                    {getStatusIcon(activity.status)}
                                 </div>
                                 <div className="flex flex-col gap-1">
                                   <div className="flex flex-wrap items-center gap-2 leading-none">
                                     <h4 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-blue-600 transition-colors">{activity.user.name}</h4>
                                     <Badge variant="outline" className={cn(
                                       "text-[10px] h-5 px-1.5 uppercase font-bold",
                                       activity.userType === 'staff' ? "bg-indigo-50 text-indigo-700 border-indigo-200" :
                                       activity.userType === 'customer' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                                       "bg-slate-100 text-slate-700 border-slate-200"
                                     )}>
                                       {activity.userType}
                                     </Badge>
                                   </div>
                                   <p className="text-xs font-medium text-slate-500">{activity.user.email} • {activity.user.role}</p>
                                 </div>
                               </div>
                               <div className="text-xs font-bold text-slate-400 bg-slate-50 dark:bg-neutral-900 px-2 py-1.5 rounded-md border border-slate-100 dark:border-neutral-800 text-right flex items-center gap-1.5">
                                  <Clock size={12}/> {activity.timestamp}
                               </div>
                             </div>

                             <div className="mb-4">
                               <p className="text-[15px] font-semibold text-slate-800 dark:text-slate-200 leading-relaxed group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                                 {activity.action}
                               </p>
                             </div>
                             
                             <div className="pt-4 border-t border-slate-100 dark:border-neutral-800/80 flex flex-wrap gap-2 text-xs font-medium text-slate-500 items-center justify-between">
                                <div className="flex gap-2.5 flex-wrap items-center">
                                   <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-semibold bg-slate-50 dark:bg-neutral-900 px-2 py-1 rounded-md border border-slate-200 dark:border-neutral-700 shadow-sm transition-colors group-hover:border-slate-300 dark:group-hover:border-neutral-600">
                                     {getModuleIcon(activity.module)} {activity.module}
                                   </span>
                                   <span className="flex items-center gap-1.5">
                                     <Laptop size={14} className="text-slate-400" /> {activity.device}
                                   </span>
                                   <span className="flex items-center gap-1.5 px-1.5 border-l border-slate-200 dark:border-neutral-800">
                                     <Globe size={14} className="text-slate-400" /> <span className="font-mono">{activity.ip}</span>
                                   </span>
                                </div>
                                <div>
                                   {getSeverityBadge(activity.severity)}
                                </div>
                             </div>
                             
                           </div>
                         </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Premium Pagination Footer */}
        {totalItems > itemsPerPage && (
          <div className="p-5 sm:p-6 bg-slate-50/50 dark:bg-neutral-900/30 border-t border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-sm">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Showing <span className="text-slate-900 dark:text-white font-bold">{indexOfFirstItem + 1}</span> to <span className="text-slate-900 dark:text-white font-bold">{Math.min(indexOfLastItem, totalItems)}</span> of <span className="text-slate-900 dark:text-white font-bold">{totalItems}</span> activities
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="h-9 px-3 border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors text-slate-600 dark:text-slate-300"
              >
                <ChevronLeft size={16} className="mr-1" /> Previous
              </Button>
              <div className="hidden sm:flex items-center gap-1.5 px-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={cn(
                      "w-9 h-9 rounded-xl text-sm font-bold transition-all flex items-center justify-center",
                      currentPage === i + 1 
                        ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md transform scale-105"
                        : "text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-neutral-800 hover:shadow-sm hover:text-slate-900 dark:hover:text-white"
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
                className="h-9 px-3 border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors text-slate-600 dark:text-slate-300"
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

// Missing UsersIcon component created locally since it's used above
function UsersIcon(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
