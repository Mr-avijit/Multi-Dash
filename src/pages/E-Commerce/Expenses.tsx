import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building, CreditCard, Laptop, ArrowDownRight, Filter, Download,
  Calendar, PieChart as PieChartIcon, Search, User, Briefcase, TrendingDown,
  ArrowUpRight
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';
import CountUp from '@/components/ui/count-up';

const expenseDataByRange: Record<string, any[]> = {
  'This Month': [
    { name: 'Week 1', marketing: 3000, operations: 4000, payroll: 6000 },
    { name: 'Week 2', marketing: 3500, operations: 4200, payroll: 6000 },
    { name: 'Week 3', marketing: 4000, operations: 4500, payroll: 6500 },
    { name: 'Week 4', marketing: 3200, operations: 4100, payroll: 6200 },
  ],
  'This Quarter': [
    { name: 'Month 1', marketing: 15000, operations: 18000, payroll: 25000 },
    { name: 'Month 2', marketing: 16500, operations: 19000, payroll: 26000 },
    { name: 'Month 3', marketing: 18000, operations: 18500, payroll: 26500 },
  ],
  'This Year': [
    { name: 'Jan', marketing: 12000, operations: 15000, payroll: 25000 },
    { name: 'Feb', marketing: 15000, operations: 16000, payroll: 26000 },
    { name: 'Mar', marketing: 18000, operations: 15500, payroll: 26000 },
    { name: 'Apr', marketing: 16000, operations: 17000, payroll: 27000 },
    { name: 'May', marketing: 21000, operations: 18000, payroll: 28000 },
    { name: 'Jun', marketing: 25000, operations: 19000, payroll: 29000 },
    { name: 'Jul', marketing: 23000, operations: 18500, payroll: 29500 },
    { name: 'Aug', marketing: 22000, operations: 19500, payroll: 30000 },
    { name: 'Sep', marketing: 26000, operations: 20000, payroll: 30500 },
    { name: 'Oct', marketing: 28000, operations: 21000, payroll: 31000 },
    { name: 'Nov', marketing: 32000, operations: 22500, payroll: 32000 },
    { name: 'Dec', marketing: 35000, operations: 24000, payroll: 33000 },
  ]
};

const categoryData = [
  { name: 'Payroll', value: 45, color: '#3b82f6' },
  { name: 'Marketing', value: 25, color: '#f43f5e' },
  { name: 'Operations', value: 20, color: '#10b981' },
  { name: 'Software', value: 10, color: '#8b5cf6' },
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
            <span className="text-sm text-slate-500 dark:text-slate-400 capitalize font-medium">{entry.name}:</span>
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

export function Expenses() {
  const [dateRange, setDateRange] = useState('This Year');
  const expenseData = expenseDataByRange[dateRange];

  const totalExpense = expenseData.reduce((acc, curr) => acc + curr.marketing + curr.operations + curr.payroll, 0);
  const totalMarketing = expenseData.reduce((acc, curr) => acc + curr.marketing, 0);

  return (
    <motion.div
      className="space-y-6 pb-10 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/50 dark:bg-neutral-900/10 p-4 sm:p-6 rounded-3xl border border-slate-100 dark:border-neutral-800/50 backdrop-blur-sm shadow-sm">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 tracking-tight">Operating Expenses</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">Track and manage business outflows, payroll, and category breakdowns.</p>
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
                  <motion.div layoutId="activeExpenseTab" className="absolute inset-0 border-b-2 border-blue-500 rounded-lg pointer-events-none" style={{ borderRadius: '8px' }}></motion.div>
                )}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Primary KPI Widgets */}
      <AnimatePresence mode="wait">
        <motion.div
          key={dateRange}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-rose-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Total Expenses</p>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                  $<CountUp to={totalExpense} />
                </h3>
              </div>
              <div className="p-3 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 rounded-2xl border border-rose-100 dark:border-rose-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <TrendingDown size={20} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm z-10 relative">
              <Badge variant="outline" className="bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-900/50 flex items-center gap-1 font-bold shadow-sm">
                <ArrowUpRight size={14} /> 6.4%
              </Badge>
              <span className="text-slate-400 ml-2 font-medium">vs previous period</span>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-blue-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Marketing Spend</p>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                  $<CountUp to={totalMarketing} />
                </h3>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl border border-blue-100 dark:border-blue-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <Briefcase size={20} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm z-10 relative">
              <div className="w-full bg-slate-100 dark:bg-neutral-800 rounded-full h-2 shadow-inner overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '65%' }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="bg-blue-500 h-2 rounded-full relative"
                >
                  <div className="absolute inset-0 bg-white/20 w-full h-full" style={{ transform: 'skewX(-45deg) translateX(-150%)', animation: 'shimmer 2s infinite' }}></div>
                </motion.div>
              </div>
              <span className="text-slate-500 ml-3 whitespace-nowrap text-xs font-bold">65% of Budget</span>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-emerald-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Est. Burn Rate</p>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                  $<CountUp to={Math.floor(totalExpense / (dateRange === 'This Year' ? 12 : dateRange === 'This Quarter' ? 3 : 1))} /><span className="text-lg text-slate-400 ml-1">/mo</span>
                </h3>
              </div>
              <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <Building size={20} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-5 flex items-center text-sm z-10 relative">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/50 flex items-center gap-1 font-bold shadow-sm">
                Healthy
              </Badge>
              <span className="text-slate-400 ml-2 font-medium">Runway: 18 months</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Growth Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Main Expense Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] relative overflow-hidden group">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 z-10 relative gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Expense Breakdown Over Time</h3>
              <p className="text-sm text-slate-500 font-medium mt-1">Stacked view of top fixed and variable costs.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 bg-slate-50 dark:bg-neutral-900/50 px-4 py-2 rounded-xl border border-slate-100 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Payroll</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]"></div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Marketing</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Operations</span>
              </div>
            </div>
          </div>

          <div className="h-[350px] w-full z-10 relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={expenseData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPayroll" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorMarketing" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorOps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="var(--chart-grid)" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--chart-text)', fontSize: 13, fontWeight: 600 }} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--chart-text)', fontSize: 13, fontWeight: 600 }} tickFormatter={(value) => `$${value >= 1000 ? value / 1000 + 'k' : value}`} dx={-10} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'var(--chart-grid)', opacity: 0.2 }} />
                <Area type="monotone" dataKey="payroll" stackId="1" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorPayroll)" activeDot={{ r: 6, strokeWidth: 0 }} />
                <Area type="monotone" dataKey="marketing" stackId="1" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorMarketing)" activeDot={{ r: 6, strokeWidth: 0 }} />
                <Area type="monotone" dataKey="operations" stackId="1" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorOps)" activeDot={{ r: 6, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Categories Pie Chart */}
        <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Cost Distribution</h3>
            </div>
            <div className="p-2 bg-slate-50 dark:bg-neutral-900 rounded-lg">
              <PieChartIcon size={20} className="text-slate-400" />
            </div>
          </div>

          <div className="flex-1 w-full flex items-center justify-center relative min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={6}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} style={{ filter: `drop-shadow(0px 6px 8px ${entry.color}40)` }} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{ borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', backgroundColor: 'var(--tooltip-bg)', backdropFilter: 'blur(8px)' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tight drop-shadow-sm">100%</span>
              <span className="text-xs uppercase font-bold tracking-widest text-slate-500 mt-1">Allocated</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {categoryData.map((category, index) => (
              <div key={index} className="flex items-center gap-2 bg-slate-50 dark:bg-neutral-900/50 px-3 py-2 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="w-3 h-3 rounded-full shadow-inner" style={{ backgroundColor: category.color }}></div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{category.name}</span>
                <span className="text-xs font-black text-slate-900 dark:text-white bg-white dark:bg-neutral-800 px-1.5 py-0.5 rounded-md shadow-sm">{category.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
