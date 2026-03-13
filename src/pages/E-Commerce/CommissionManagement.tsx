import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Gift, Target, ArrowUpRight, Award, ChevronRight,
  Filter, Search, Clock, FileText, CheckCircle2, TrendingUp, DollarSign,
  TrendingDown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';
import CountUp from '@/components/ui/count-up';

const commissionsDataAll = [
  { id: 'COM-001', name: 'Eleanor Pena', role: 'Affiliate', sales: 45, volume: 12500, commission: 1250, status: 'Paid', metric: '+12%' },
  { id: 'COM-002', name: 'Ralph Edwards', role: 'Sales Rep', sales: 32, volume: 9800, commission: 980, status: 'Pending', metric: '+5%' },
  { id: 'COM-003', name: 'Darrell Steward', role: 'Affiliate', sales: 28, volume: 8400, commission: 840, status: 'Pending', metric: '+2%' },
  { id: 'COM-004', name: 'Courtney Henry', role: 'Partner', sales: 65, volume: 24000, commission: 3600, status: 'Paid', metric: '+24%' },
  { id: 'COM-005', name: 'Wade Warren', role: 'Sales Rep', sales: 15, volume: 4200, commission: 420, status: 'Processing', metric: '-4%' },
  { id: 'COM-006', name: 'Jane Doe', role: 'Affiliate', sales: 55, volume: 18000, commission: 1800, status: 'Processing', metric: '+15%' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function CommissionManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All Reps');

  const filteredData = commissionsDataAll.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.role.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;
    if (activeTab === 'Pending') return r.status === 'Pending' || r.status === 'Processing';
    if (activeTab === 'Paid') return r.status === 'Paid';
    return true; // 'All Reps'
  });

  return (
    <motion.div 
      className="space-y-6 pb-10 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/50 dark:bg-neutral-900/10 p-4 sm:p-6 rounded-3xl border border-slate-100 dark:border-neutral-800/50 backdrop-blur-sm shadow-sm">
        <div>
           <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 tracking-tight">Commission Payouts</h1>
           <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">Manage affiliate payouts, sales partner commissions, and reward structures.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-slate-200 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800 rounded-xl h-11 shadow-sm font-semibold text-slate-700 dark:text-slate-300 transition-all hover:shadow-md px-6">
             Manage Tiers
          </Button>
          <Button variant="primary" className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-11 shadow-lg shadow-indigo-500/30 font-bold px-6 hover:-translate-y-0.5 transition-transform duration-300">
             <DollarSign size={18} /> Batch Payout (12)
          </Button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-indigo-500/20 transition-colors duration-500"></div>
          <div className="flex justify-between items-start z-10 relative">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Total Paid (MTD)</p>
              <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                $<CountUp to={24580} />
              </h3>
            </div>
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-2xl border border-indigo-100 dark:border-indigo-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
              <Gift size={24} className="stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-8 flex items-center gap-2">
            <span className="text-sm font-black text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400 px-2.5 py-1 rounded-lg border border-emerald-100 dark:border-emerald-900/50 shadow-sm">+15.2%</span>
            <span className="text-sm text-slate-400 font-bold">vs last month</span>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-amber-500/20 transition-colors duration-500"></div>
          <div className="flex justify-between items-start z-10 relative">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Pending Payouts</p>
              <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                $<CountUp to={8420} />
              </h3>
            </div>
            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-2xl border border-amber-100 dark:border-amber-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
              <Clock size={24} className="stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-8 flex items-center gap-2">
            <div className="flex -space-x-2">
               {[1,2,3].map(i => (
                 <img key={i} className="w-7 h-7 rounded-full border-2 border-white dark:border-neutral-950 shadow-sm" src={`https://i.pravatar.cc/100?u=${i+10}`} alt=""/>
               ))}
              <div className="w-7 h-7 rounded-full border-2 border-white dark:border-neutral-950 bg-slate-100 dark:bg-neutral-800 text-[10px] font-black text-slate-500 flex items-center justify-center shadow-sm">+9</div>
            </div>
            <span className="text-xs text-slate-400 font-bold ml-1">waiting recipients</span>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-emerald-500/20 transition-colors duration-500"></div>
          <div className="flex justify-between items-start z-10 relative">
            <div>
               <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Active Partners</p>
              <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                <CountUp to={186} />
              </h3>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
               <Users size={24} className="stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-8 flex items-center gap-2">
            <span className="text-sm font-black text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400 px-2.5 py-1 rounded-lg border border-emerald-100 dark:border-emerald-900/50 shadow-sm">+12</span>
            <span className="text-sm text-slate-400 font-bold">new this week</span>
          </div>
        </div>
      </motion.div>

      {/* Main Table Layer */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] overflow-hidden flex flex-col relative group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-500"></div>
          <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20">
            <div className="flex items-center gap-4">
               <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Rep Performance & Ledger</h3>
               <div className="hidden sm:flex items-center bg-slate-200/50 dark:bg-neutral-800/50 p-1 rounded-xl shadow-inner">
                 {['All Reps', 'Pending', 'Paid'].map(tab => (
                   <button
                     key={tab}
                     onClick={() => setActiveTab(tab)}
                     className={cn(
                       "px-4 py-1.5 text-sm font-bold rounded-lg transition-all",
                       activeTab === tab ? "bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                     )}
                   >
                     {tab}
                   </button>
                 ))}
               </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search Reps..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2.5 flex-1 w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all font-semibold shadow-sm"
                />
              </div>
              <Button variant="outline" className="border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl w-11 h-11 p-0 text-slate-500 shadow-sm hover:shadow-md transition-shadow">
                <Filter size={18} />
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto min-h-[400px]">
             <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-white dark:bg-neutral-950 text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-neutral-800">
                  <tr>
                    <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Representative</th>
                    <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Sales / Volume</th>
                    <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Commission</th>
                    <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Status</th>
                    <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                   <AnimatePresence>
                     {filteredData.map((row, index) => (
                       <motion.tr 
                         key={row.id}
                         initial={{ opacity: 0, y: 10 }}
                         animate={{ opacity: 1, y: 0 }}
                         exit={{ opacity: 0, scale: 0.95 }}
                         transition={{ delay: index * 0.05 }}
                         className="hover:bg-slate-50/80 dark:hover:bg-neutral-900/50 transition-colors group cursor-pointer"
                       >
                         <td className="px-6 py-5">
                           <div className="flex items-center gap-4">
                             <div className="relative">
                               <img src={`https://i.pravatar.cc/100?u=${row.id}`} alt={row.name} className="w-12 h-12 rounded-2xl border-2 border-white dark:border-neutral-800 shadow-sm" />
                               <div className={cn("absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-neutral-950", row.sales > 40 ? "bg-emerald-500" : "bg-amber-500")}></div>
                             </div>
                             <div>
                               <div className="font-bold text-slate-900 dark:text-white text-base group-hover:text-indigo-600 transition-colors tracking-tight">{row.name}</div>
                               <div className="text-xs text-slate-500 font-bold mt-0.5">{row.role}</div>
                             </div>
                           </div>
                         </td>
                         <td className="px-6 py-5">
                            <div className="flex items-center gap-2">
                               <span className="font-black text-slate-900 dark:text-white drop-shadow-sm text-base">{row.sales} tx</span>
                               <span className="text-xs text-slate-400">•</span>
                               <span className="font-bold text-emerald-600 dark:text-emerald-400">${row.volume.toLocaleString()}</span>
                            </div>
                            <div className="text-[10px] uppercase font-bold text-slate-400 mt-1.5 flex items-center gap-1">
                               {row.metric.startsWith('+') ? <TrendingUp size={12} className="text-emerald-500"/> : <TrendingDown size={12} className="text-rose-500"/>}
                               <span className={row.metric.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}>{row.metric} this month</span>
                            </div>
                         </td>
                         <td className="px-6 py-5">
                            <span className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-1 font-mono tracking-tight drop-shadow-sm">
                               ${row.commission.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                         </td>
                         <td className="px-6 py-5">
                            <Badge variant="outline" className={cn(
                              "font-black uppercase tracking-wider text-[10px] px-3 py-1 shadow-sm",
                              row.status === 'Paid' ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/50" :
                              row.status === 'Pending' ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-900/50" :
                              "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-900/50"
                            )}>
                              {row.status}
                            </Badge>
                         </td>
                         <td className="px-6 py-5 text-right">
                            <Button variant="ghost" size="sm" className={cn(
                              "h-10 rounded-xl font-bold px-4 shadow-sm transition-all",
                              row.status === 'Pending' ? "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 dark:hover:bg-indigo-500/30" : "bg-white dark:bg-neutral-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 dark:hover:bg-neutral-800"
                            )}>
                              {row.status === 'Pending' ? 'Pay Now' : 'Details'} <ChevronRight size={16} className="ml-1" />
                            </Button>
                         </td>
                       </motion.tr>
                     ))}
                   </AnimatePresence>
                </tbody>
             </table>
             
             {filteredData.length === 0 && (
                 <div className="flex flex-col items-center justify-center py-16 text-slate-500">
                    <Search size={48} className="text-slate-300 dark:text-neutral-700 mb-4" />
                    <p className="font-bold text-lg">No representatives found</p>
                    <p className="text-sm font-medium mt-1">Try adjusting your filters or search terms.</p>
                 </div>
              )}
          </div>
      </motion.div>
    </motion.div>
  );
}
