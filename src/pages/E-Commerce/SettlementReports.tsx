import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, Download, Clock, CheckCircle2,
  Calendar, CreditCard, PieChart, Activity, AlertTriangle, Search, Filter,
  ArrowUpRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';
import CountUp from '@/components/ui/count-up';

const payoutsDataAll = [
  { id: 'SET-99120', account: 'Chase Business ending in 9402', amount: 124500.50, date: 'Oct 25, 2023', status: 'Completed', type: 'Wire Transfer' },
  { id: 'SET-99121', account: 'PayPal Merchant Account', amount: 48500.00, date: 'Oct 24, 2023', status: 'Processing', type: 'EFT' },
  { id: 'SET-99122', account: 'Stripe Escrow Connect', amount: 72100.25, date: 'Oct 22, 2023', status: 'Completed', type: 'Gateway Transfer' },
  { id: 'SET-99123', account: 'Silicon Valley Bank x8123', amount: 154000.00, date: 'Oct 18, 2023', status: 'Failed', type: 'ACH Transfers' },
  { id: 'SET-99124', account: 'Wise Corporate Account', amount: 9400.00, date: 'Oct 15, 2023', status: 'Completed', type: 'Cross-border' },
  { id: 'SET-99125', account: 'Mercury Business Checking', amount: 185000.00, date: 'Oct 28, 2023', status: 'Scheduled', type: 'ACH Transfers' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function SettlementReports() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All Transfers');
  
  const filteredData = payoutsDataAll.filter(r => {
    const matchesSearch = r.id.toLowerCase().includes(searchTerm.toLowerCase()) || r.account.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;
    if (activeFilter === 'Completed') return r.status === 'Completed';
    if (activeFilter === 'Pending') return r.status === 'Processing' || r.status === 'Scheduled';
    if (activeFilter === 'Failed') return r.status === 'Failed';
    return true; // 'All Transfers'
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
           <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 tracking-tight">Settlements & Payouts</h1>
           <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">Review ledger transfers, scheduled payouts, and failed merchant deposits.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-slate-200 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800 rounded-xl h-11 shadow-sm font-semibold text-slate-700 dark:text-slate-300 transition-all hover:shadow-md px-6">
             Linked Banks
          </Button>
          <Button variant="primary" className="gap-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-black dark:hover:bg-slate-200 shadow-lg shadow-slate-500/30 dark:shadow-white/10 rounded-xl h-11 px-6 transform hover:-translate-y-0.5 transition-all font-bold">
             <Download size={18} /> Ledger Export
          </Button>
        </div>
      </motion.div>

      {/* Hero Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 sm:p-8 rounded-3xl border border-blue-500/50 shadow-[0_8px_30px_rgb(59,130,246,0.3)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-white/20 transition-colors duration-500"></div>
           <div className="flex justify-between items-start z-10 relative">
             <div>
               <p className="text-blue-100 text-sm font-bold uppercase tracking-widest mb-2 drop-shadow-sm">Next Scheduled Payout</p>
               <h3 className="text-4xl font-black text-white tracking-tight flex items-center drop-shadow-md">
                 $<CountUp to={185000} />
               </h3>
               <div className="mt-8 inline-flex items-center gap-2 bg-blue-900/40 border border-blue-400/30 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-inner">
                 <Clock size={16} className="text-blue-300"/> 
                 <span className="text-blue-100 text-sm font-bold tracking-wide">Arriving in 2 days</span>
               </div>
             </div>
             <div className="p-3 bg-white/20 text-white rounded-2xl border border-white/20 backdrop-blur-md shadow-inner">
               <Activity size={24} className="stroke-[2.5]" />
             </div>
           </div>
         </div>
         
         <div className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
           <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-emerald-500/20 transition-colors duration-500"></div>
           <div className="flex justify-between items-start z-10 relative">
             <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Total Settled (MTD)</p>
               <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                 $<CountUp to={2045600} />
               </h3>
             </div>
             <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 size={24} className="stroke-[2.5]" />
             </div>
           </div>
           <div className="mt-8 flex items-center text-sm z-10 relative">
             <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/50 flex items-center gap-1 font-black uppercase tracking-wider px-3 py-1 shadow-sm">
                <ArrowUpRight size={14} className="mr-0.5" /> 100% Success
             </Badge>
           </div>
         </div>

         <div className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
           <div className="absolute top-0 right-0 w-32 h-32 bg-slate-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-slate-500/20 transition-colors duration-500"></div>
           <div className="flex justify-between items-start z-10 relative">
             <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Escrow Held</p>
               <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                 $<CountUp to={122500} />
               </h3>
             </div>
             <div className="p-3 bg-slate-50 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <Wallet size={24} className="stroke-[2.5]" />
             </div>
           </div>
           <div className="mt-8 flex items-center text-sm z-10 relative text-slate-500 font-bold bg-slate-50 dark:bg-neutral-900/50 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-neutral-800 shadow-sm w-full truncate">
             Clearing reserves via Stripe
           </div>
         </div>
      </motion.div>

      {/* Main Table Content */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] overflow-hidden flex flex-col relative group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-indigo-500"></div>
          <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20">
            <div className="flex items-center gap-4">
               <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Recent Settlements Ledger</h3>
               <div className="hidden lg:flex items-center bg-slate-200/50 dark:bg-neutral-800/50 p-1 rounded-xl shadow-inner">
                 {['All Transfers', 'Completed', 'Pending', 'Failed'].map(tab => (
                   <button
                     key={tab}
                     onClick={() => setActiveFilter(tab)}
                     className={cn(
                       "px-4 py-1.5 text-sm font-bold rounded-lg transition-all",
                       activeFilter === tab ? "bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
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
                  placeholder="Search ID or Account..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2.5 flex-1 w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all font-semibold shadow-sm"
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
                    <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Transfer ID / Date</th>
                    <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Destination</th>
                    <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Type</th>
                    <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Transacted Amount</th>
                    <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Status</th>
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
                              <div className={cn("p-2 rounded-xl shadow-inner border border-slate-100 dark:border-neutral-800", row.status === 'Completed' ? "bg-emerald-50 dark:bg-emerald-900/20" : row.status === 'Failed' ? "bg-rose-50 dark:bg-rose-900/20" : "bg-blue-50 dark:bg-blue-900/20")}>
                                <Activity size={20} className={cn("", row.status === 'Completed' ? "text-emerald-500" : row.status === 'Failed' ? "text-rose-500" : "text-blue-500")} />
                              </div>
                              <div>
                                <div className="font-bold text-slate-900 dark:text-white uppercase font-mono tracking-tight text-base group-hover:text-blue-600 transition-colors mb-0.5">{row.id}</div>
                                <div className="text-xs text-slate-500 font-bold flex items-center gap-1.5"><Calendar size={12} className="text-slate-400"/> {row.date}</div>
                              </div>
                           </div>
                         </td>
                         <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                               <div className="p-2 bg-white dark:bg-neutral-900 rounded-lg border border-slate-200 dark:border-neutral-700 shadow-sm">
                                  {row.account.includes('Chase') || row.account.includes('Bank') ? <BuildingLibraryIcon size={16} className="text-slate-600 dark:text-slate-400 stroke-[2.5]"/> : <CreditCard size={16} className="text-slate-600 dark:text-slate-400 stroke-[2.5]"/>}
                               </div>
                               <span className="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-tight">{row.account}</span>
                            </div>
                         </td>
                         <td className="px-6 py-5">
                            <Badge variant="outline" className="font-bold text-slate-600 dark:text-slate-400 bg-white dark:bg-neutral-950 px-2.5 py-1 shadow-sm text-[10px] uppercase tracking-wider border-slate-200 dark:border-neutral-700">
                               {row.type}
                            </Badge>
                         </td>
                         <td className="px-6 py-5">
                            <span className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-1 font-mono tracking-tight drop-shadow-sm">
                               ${row.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                         </td>
                         <td className="px-6 py-5">
                            <Badge variant="outline" className={cn(
                              "font-black uppercase tracking-wider text-[10px] px-3 py-1 shadow-sm",
                              row.status === 'Completed' ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/50" :
                              (row.status === 'Processing' || row.status === 'Scheduled') ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-900/50" :
                              "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-900/50"
                            )}>
                              {row.status === 'Failed' && <AlertTriangle size={12} className="mr-1.5 inline stroke-[3]"/>}
                              {row.status}
                            </Badge>
                         </td>
                       </motion.tr>
                     ))}
                  </AnimatePresence>
                </tbody>
             </table>
             
             {filteredData.length === 0 && (
                 <div className="flex flex-col items-center justify-center py-16 text-slate-500">
                    <Search size={48} className="text-slate-300 dark:text-neutral-700 mb-4" />
                    <p className="font-bold text-lg">No transfers found</p>
                    <p className="text-sm font-medium mt-1">Try adjusting your filters or search terms.</p>
                 </div>
              )}
          </div>
      </motion.div>
    </motion.div>
  );
}

// Internal SVG Component to avoid import collision with identical name in other parts if any
function BuildingLibraryIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="12" y1="2" x2="12" y2="2"/><path d="M4 22h16"/><path d="M4 18h16"/><path d="M22 18v-4H2v4"/><path d="M4 14V6l8-4 8 4v8"/><path d="M8 14V8"/><path d="M12 14V8"/><path d="M16 14V8"/>
    </svg>
  );
}
