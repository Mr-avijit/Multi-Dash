import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  DollarSign, ArrowUpRight, ArrowDownRight, Filter, Download, 
  Calendar, TrendingUp, CreditCard, Wallet, Activity, Target
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  BarChart, Bar, Cell
} from 'recharts';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';
import CountUp from '@/components/ui/count-up';

const revenueDataByRange: Record<string, any[]> = {
  'This Month': [
    { name: 'Week 1', current: 15400, previous: 12000 },
    { name: 'Week 2', current: 18200, previous: 14500 },
    { name: 'Week 3', current: 22000, previous: 18000 },
    { name: 'Week 4', current: 28000, previous: 21000 },
  ],
  'This Quarter': [
    { name: 'Month 1', current: 95000, previous: 70000 },
    { name: 'Month 2', current: 105000, previous: 81000 },
    { name: 'Month 3', current: 125000, previous: 95000 },
  ],
  'This Year': [
    { name: 'Jan', current: 42000, previous: 38000 },
    { name: 'Feb', current: 51000, previous: 35000 },
    { name: 'Mar', current: 65000, previous: 45000 },
    { name: 'Apr', current: 58000, previous: 48000 },
    { name: 'May', current: 72000, previous: 55000 },
    { name: 'Jun', current: 89000, previous: 62000 },
    { name: 'Jul', current: 95000, previous: 70000 },
    { name: 'Aug', current: 84000, previous: 68000 },
    { name: 'Sep', current: 92000, previous: 75000 },
    { name: 'Oct', current: 105000, previous: 81000 },
    { name: 'Nov', current: 125000, previous: 95000 },
    { name: 'Dec', current: 145000, previous: 110000 },
  ]
};

const sourceData = [
  { name: 'Credit Cards', value: 65, color: '#3b82f6' },
  { name: 'PayPal', value: 20, color: '#10b981' },
  { name: 'Bank Transfer', value: 10, color: '#8b5cf6' },
  { name: 'Crypto', value: 5, color: '#f59e0b' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 dark:bg-neutral-900/95 p-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 dark:border-neutral-800 backdrop-blur-md">
        <p className="font-bold text-slate-900 dark:text-white mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full shadow-sm" style={{ backgroundColor: entry.color }} />
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">{entry.name}:</span>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              ${entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function RevenueSummary() {
  const [dateRange, setDateRange] = useState('This Year');
  const revenueData = revenueDataByRange[dateRange];
  
  // Calculate dynamic totals based on range
  const totalCurrent = revenueData.reduce((acc, curr) => acc + curr.current, 0);
  const totalPrevious = revenueData.reduce((acc, curr) => acc + curr.previous, 0);
  const growth = ((totalCurrent - totalPrevious) / totalPrevious) * 100;

  return (
    <motion.div 
      className="space-y-6 pb-10 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/50 dark:bg-neutral-900/10 p-4 sm:p-6 rounded-3xl border border-slate-100 dark:border-neutral-800/50 backdrop-blur-sm shadow-sm">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 tracking-tight">Revenue Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">Holistic view of your business income, growth, and payment sources.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" className="gap-2 border-slate-200 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800 rounded-xl h-11 shadow-sm font-semibold text-slate-700 dark:text-slate-300 transition-all hover:shadow-md">
            <Download size={16} /> Export
          </Button>
          <div className="bg-slate-100/80 dark:bg-neutral-900/80 p-1.5 rounded-xl flex shadow-inner backdrop-blur-md">
             {['This Month', 'This Quarter', 'This Year'].map(range => (
               <button 
                 key={range}
                 onClick={() => setDateRange(range)}
                 className={cn(
                   "px-4 py-2 text-sm font-bold rounded-lg transition-all duration-300 relative",
                   dateRange === range 
                     ? "bg-white dark:bg-neutral-800 text-blue-600 dark:text-blue-400 shadow-[0_2px_10px_rgb(0,0,0,0.08)] dark:shadow-[0_2px_10px_rgb(0,0,0,0.4)]" 
                     : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-white/50 dark:hover:bg-neutral-800/50"
                 )}
               >
                 {range}
                 {dateRange === range && (
                   <motion.div layoutId="activeTab" className="absolute inset-0 border-b-2 border-blue-500 rounded-lg pointer-events-none" style={{ borderRadius: '8px' }}></motion.div>
                 )}
               </button>
             ))}
          </div>
        </div>
      </motion.div>

      {/* KPI Widgets with Dynamic Rendering */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={dateRange}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-blue-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Gross Revenue</p>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                   $<CountUp to={totalCurrent} />
                </h3>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl border border-blue-100 dark:border-blue-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <DollarSign size={20} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm z-10 relative">
              <Badge variant="outline" className={cn(
                "flex items-center gap-1 font-bold shadow-sm",
                growth >= 0 ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/50" : "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-900/50"
              )}>
                 {growth >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} 
                 {Math.abs(growth).toFixed(1)}%
              </Badge>
              <span className="text-slate-400 ml-2 font-medium">vs previous period</span>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-emerald-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Net Revenue</p>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                  $<CountUp to={totalCurrent * 0.75} />
                </h3>
              </div>
              <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <Activity size={20} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm z-10 relative">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/50 flex items-center gap-1 font-bold shadow-sm">
                 <ArrowUpRight size={14} /> {(Math.abs(growth) * 0.8).toFixed(1)}%
              </Badge>
              <span className="text-slate-400 ml-2 font-medium">margin improved</span>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-indigo-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Est. MRR</p>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                   $<CountUp to={Math.floor(totalCurrent / (dateRange === 'This Year' ? 12 : dateRange === 'This Quarter' ? 3 : 1))} />
                </h3>
              </div>
              <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-2xl border border-indigo-100 dark:border-indigo-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <TrendingUp size={20} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm z-10 relative">
              <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-900/50 flex items-center gap-1 font-bold shadow-sm">
                 Active Run Rate
              </Badge>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-rose-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Refunds</p>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                  $<CountUp to={totalCurrent * 0.042} />
                </h3>
              </div>
              <div className="p-3 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 rounded-2xl border border-rose-100 dark:border-rose-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <Target size={20} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm z-10 relative">
              <Badge variant="outline" className="bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-900/50 flex items-center gap-1 font-bold shadow-sm">
                 <ArrowDownRight size={14} /> 4.2% Rate
              </Badge>
              <span className="text-slate-400 ml-2 font-medium">healthy</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Main Revenue Chart */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] relative overflow-hidden group">
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 z-10 relative">
           <div>
             <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Revenue Trajectory</h3>
             <p className="text-sm text-slate-500 font-medium mt-1">Comparing {dateRange.toLowerCase()} performance against historical data.</p>
           </div>
           <div className="flex items-center gap-5 bg-slate-50 dark:bg-neutral-900/50 px-4 py-2 rounded-xl border border-slate-100 dark:border-neutral-800">
             <div className="flex items-center gap-2">
               <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
               <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Current</span>
             </div>
             <div className="flex items-center gap-2">
               <div className="w-3 h-3 rounded-full bg-slate-300 dark:bg-neutral-700"></div>
               <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Previous</span>
             </div>
           </div>
         </div>
         <div className="h-[400px] w-full z-10 relative">
           <ResponsiveContainer width="100%" height="100%">
             <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
               <defs>
                 <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                   <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                 </linearGradient>
                 <linearGradient id="colorPrevious" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2}/>
                   <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                 </linearGradient>
               </defs>
               <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="var(--chart-grid)" opacity={0.5} />
               <XAxis 
                 dataKey="name" 
                 axisLine={false} 
                 tickLine={false} 
                 tick={{ fill: 'var(--chart-text)', fontSize: 13, fontWeight: 600 }}
                 dy={15}
               />
               <YAxis 
                 axisLine={false} 
                 tickLine={false} 
                 tick={{ fill: 'var(--chart-text)', fontSize: 13, fontWeight: 600 }}
                 tickFormatter={(value) => `$${value >= 1000 ? value / 1000 + 'k' : value}`}
                 dx={-10}
               />
               <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: '#3b82f6', strokeWidth: 2, strokeDasharray: '4 4' }} />
               <Area type="monotone" dataKey="previous" stroke="#94a3b8" strokeWidth={2.5} fillOpacity={1} fill="url(#colorPrevious)" activeDot={false} />
               <Area type="monotone" dataKey="current" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorCurrent)" activeDot={{ r: 6, strokeWidth: 0, fill: '#3b82f6', style: { filter: 'drop-shadow(0px 4px 6px rgba(59,130,246,0.5))' } }} />
             </AreaChart>
           </ResponsiveContainer>
         </div>
      </motion.div>

      {/* Grid for split secondary metrics */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Payment Methods */}
        <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="flex justify-between items-center mb-8">
             <div>
               <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Payment Gateways</h3>
               <p className="text-sm text-slate-500 font-medium mt-1">Distribution of revenue by source</p>
             </div>
             <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-bold rounded-xl h-10 px-4">See Details</Button>
          </div>

          <div className="space-y-6">
            {sourceData.map((source, index) => (
              <div key={index} className="space-y-2.5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2 rounded-xl shadow-inner", 
                      source.name === 'Credit Cards' ? "bg-blue-50 dark:bg-blue-900/20 text-blue-500" :
                      source.name === 'PayPal' ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500" :
                      "bg-violet-50 dark:bg-violet-900/20 text-violet-500"
                    )}>
                      {source.name === 'Credit Cards' ? <CreditCard size={18} className="stroke-[2.5]" /> : 
                       source.name === 'PayPal' ? <Target size={18} className="stroke-[2.5]"/> : 
                       <Wallet size={18} className="stroke-[2.5]"/>}
                    </div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-base">{source.name}</span>
                  </div>
                  <span className="font-black text-slate-900 dark:text-white text-lg">{source.value}%</span>
                </div>
                <div className="h-3 w-full bg-slate-100 dark:bg-neutral-800/80 rounded-full overflow-hidden shadow-inner">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${source.value}%` }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.1 }}
                    className="h-full rounded-full relative overflow-hidden" 
                    style={{ backgroundColor: source.color }}
                  >
                    <div className="absolute inset-0 bg-white/20 w-full h-full" style={{ transform: 'skewX(-45deg) translateX(-150%)', animation: 'shimmer 2s infinite' }}></div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ARR Projections Bar */}
        <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="flex justify-between items-center mb-8">
             <div>
               <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Run Rate Projections</h3>
               <p className="text-sm text-slate-500 font-medium mt-1">Estimated ARR based on {dateRange.toLowerCase()}</p>
             </div>
             <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 tracking-widest uppercase font-black px-3 py-1.5 shadow-sm">Target</Badge>
          </div>
          
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Q1', arr: totalCurrent * 0.12 },
                { name: 'Q2', arr: totalCurrent * 0.16 },
                { name: 'Q3', arr: totalCurrent * 0.22 },
                { name: 'Q4', arr: totalCurrent * 0.28 },
              ]} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="var(--chart-grid)" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--chart-text)', fontSize: 13, fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--chart-text)', fontSize: 13, fontWeight: 600 }} tickFormatter={(val) => `$${val >= 1000 ? (val / 1000).toFixed(0) + 'k' : val}`} />
                <RechartsTooltip cursor={{ fill: 'var(--chart-grid)', opacity: 0.5 }} content={<CustomTooltip />} />
                <Bar dataKey="arr" radius={[8, 8, 8, 8]} maxBarSize={60}>
                  {
                    [0,1,2,3].map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 3 ? '#3b82f6' : '#93c5fd'} style={{ filter: index===3 ? 'drop-shadow(0px 4px 8px rgba(59,130,246,0.3))' : 'none' }} />
                    ))
                  }
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
