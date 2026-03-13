import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LifeBuoy, Ticket, Clock, CheckCircle2, AlertCircle,
  MessageSquare, Users, PhoneCall, TrendingUp, TrendingDown,
  ArrowUpRight, Target, ShieldCheck, Mail
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';
import CountUp from '@/components/ui/count-up';

const ticketVolumeData = [
  { name: 'Mon', tickets: 120, resolved: 95 },
  { name: 'Tue', tickets: 145, resolved: 110 },
  { name: 'Wed', tickets: 130, resolved: 125 },
  { name: 'Thu', tickets: 160, resolved: 140 },
  { name: 'Fri', tickets: 185, resolved: 160 },
  { name: 'Sat', tickets: 90, resolved: 85 },
  { name: 'Sun', tickets: 75, resolved: 70 },
];

const categoryData = [
  { name: 'Billing', value: 35, color: '#3b82f6' },
  { name: 'Technical', value: 45, color: '#8b5cf6' },
  { name: 'Account', value: 15, color: '#10b981' },
  { name: 'Other', value: 5, color: '#f59e0b' },
];

const resentTickets = [
  { id: 'TKT-8902', subject: 'Unable to process payment gateway', user: 'Sarah Jenkins', priority: 'High', status: 'Open', time: '10m ago' },
  { id: 'TKT-8901', subject: 'API Rate limit exceeded on production', user: 'TechFlow Inc.', priority: 'Critical', status: 'In Progress', time: '45m ago' },
  { id: 'TKT-8900', subject: 'Account locked after multiple attempts', user: 'Marcus Wright', priority: 'Medium', status: 'Resolved', time: '2h ago' },
  { id: 'TKT-8899', subject: 'Requesting invoice for last quarter', user: 'Global Logistics', priority: 'Low', status: 'Open', time: '3h ago' },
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
            <div className="w-2 h-2 rounded-full shadow-sm" style={{ backgroundColor: entry.color || entry.fill }} />
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium capitalize">{entry.name}:</span>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function SupportOverview() {
  const [timeRange, setTimeRange] = useState('7 Days');

  return (
    <motion.div
      className="space-y-6 pb-10 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/50 dark:bg-neutral-900/10 p-4 sm:p-6 rounded-3xl border border-slate-100 dark:border-neutral-800/50 backdrop-blur-sm shadow-sm">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 tracking-tight">Support Command Center</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">Enterprise-grade overview of support metrics, ticket volumes, and agent performance.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-slate-100/80 dark:bg-neutral-900/80 p-1.5 rounded-xl flex shadow-inner backdrop-blur-md">
            {['24 Hours', '7 Days', '30 Days'].map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={cn(
                  "px-4 py-2 text-sm font-bold rounded-lg transition-all duration-300 relative whitespace-nowrap",
                  timeRange === range
                    ? "bg-white dark:bg-neutral-800 text-blue-600 dark:text-blue-400 shadow-[0_2px_10px_rgb(0,0,0,0.08)] dark:shadow-[0_2px_10px_rgb(0,0,0,0.4)]"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-white/50 dark:hover:bg-neutral-800/50"
                )}
              >
                {range}
                {timeRange === range && (
                  <motion.div layoutId="activeSupportTab" className="absolute inset-0 border-b-2 border-blue-500 rounded-lg pointer-events-none" style={{ borderRadius: '8px' }}></motion.div>
                )}
              </button>
            ))}
          </div>
          <Button variant="primary" className="gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-11 px-6 shadow-lg shadow-blue-600/20 font-bold transition-all hover:scale-105">
            <Ticket size={18} /> New Ticket
          </Button>
        </div>
      </motion.div>

      {/* KPI Stats */}
      <AnimatePresence mode="wait">
        <motion.div
          key={timeRange}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {/* Active Tickets */}
          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-amber-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Open Tickets</p>
                <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                  <CountUp to={142} />
                </h3>
              </div>
              <div className="p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-2xl border border-amber-100 dark:border-amber-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <AlertCircle size={24} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-6 flex items-center text-sm z-10 relative">
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-900/50 flex items-center gap-1 font-black shadow-sm px-2.5">
                <ArrowUpRight size={14} /> 12%
              </Badge>
              <span className="text-slate-400 ml-2 font-bold text-xs uppercase tracking-wider">vs last {timeRange}</span>
            </div>
          </div>

          {/* Average Resolution Time */}
          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-blue-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Avg Resolution Time</p>
                <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight flex items-baseline gap-1">
                  <CountUp to={2} /><span className="text-2xl font-bold text-slate-400">h</span>
                  <CountUp to={45} /><span className="text-2xl font-bold text-slate-400">m</span>
                </h3>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl border border-blue-100 dark:border-blue-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <Clock size={24} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-6 flex items-center text-sm z-10 relative">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/50 flex items-center gap-1 font-black shadow-sm px-2.5">
                <TrendingDown size={14} /> 15m faster
              </Badge>
            </div>
          </div>

          {/* Satisfaction Score */}
          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-emerald-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">CSAT Score</p>
                <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                  <CountUp to={94} /><span className="text-2xl text-slate-400">%</span>
                </h3>
              </div>
              <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck size={24} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-6 flex items-center text-sm z-10 relative">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/50 flex items-center gap-1 font-black shadow-sm px-2.5">
                <ArrowUpRight size={14} /> 2%
              </Badge>
              <span className="text-slate-400 ml-2 font-bold text-xs uppercase tracking-wider">Top Tier</span>
            </div>
          </div>

          {/* Resolution Rate */}
          <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-violet-500/20 transition-colors duration-500"></div>
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Resolution Rate</p>
                <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                  <CountUp to={88} /><span className="text-2xl text-slate-400">%</span>
                </h3>
              </div>
              <div className="p-3 bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 rounded-2xl border border-violet-100 dark:border-violet-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
                <Target size={24} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="mt-6 flex items-center text-sm z-10 relative">
              <div className="w-full bg-slate-100 dark:bg-neutral-800 rounded-full h-2.5 shadow-inner overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '88%' }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="bg-violet-500 h-full rounded-full relative"
                >
                  <div className="absolute inset-0 bg-white/30 w-full h-full" style={{ transform: 'skewX(-45deg) translateX(-150%)', animation: 'shimmer 2s infinite' }}></div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ticket Volume Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] relative overflow-hidden group">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 z-10 relative">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Ticket Volume vs Completion</h3>
              <p className="text-sm text-slate-500 font-medium mt-1">Comparing incoming requests against agent resolutions.</p>
            </div>
            <div className="flex items-center gap-5 bg-slate-50 dark:bg-neutral-900/50 px-4 py-2 flex-wrap rounded-xl border border-slate-100 dark:border-neutral-800 shadow-inner">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-300 dark:bg-neutral-700 shadow-sm"></div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Created</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]"></div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Resolved</span>
              </div>
            </div>
          </div>

          <div className="h-[320px] w-full z-10 relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ticketVolumeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="var(--chart-grid)" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--chart-text)', fontSize: 13, fontWeight: 600 }} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--chart-text)', fontSize: 13, fontWeight: 600 }} dx={-10} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: '#3b82f6', strokeWidth: 2, strokeDasharray: '4 4' }} />
                <Area type="monotone" dataKey="tickets" name="Created" stroke="#94a3b8" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCreated)" activeDot={false} />
                <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorResolved)" activeDot={{ r: 6, strokeWidth: 0, fill: '#3b82f6', style: { filter: 'drop-shadow(0px 4px 6px rgba(59,130,246,0.5))' } }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Categories Pie Chart */}
        <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Issue Breakdown</h3>
            </div>
          </div>

          <div className="flex-1 w-full flex items-center justify-center relative min-h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={90}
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
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tight drop-shadow-sm">4</span>
              <span className="text-xs uppercase font-bold tracking-widest text-slate-500 mt-1">Categories</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {categoryData.map((category, index) => (
              <div key={index} className="flex items-center gap-2 bg-slate-50 dark:bg-neutral-900/50 px-3 py-2 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="w-3 h-3 rounded-full shadow-inner" style={{ backgroundColor: category.color }}></div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex-1">{category.name}</span>
                <span className="text-xs font-black text-slate-900 dark:text-white">{category.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Ticket List Area */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] overflow-hidden flex flex-col relative group">
        <div className="p-6 sm:p-8 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/20">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Active Pulse</h3>
            <p className="text-sm font-medium text-slate-500 mt-1">Latest tickets across the platform.</p>
          </div>
          <Button variant="outline" className="font-bold border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm rounded-xl px-4 py-2 hover:bg-slate-50 dark:hover:bg-neutral-800">
            View All Needs
          </Button>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-neutral-800">
          {resentTickets.map((ticket, idx) => (
            <div key={ticket.id} className="p-4 sm:p-6 hover:bg-slate-50/80 dark:hover:bg-neutral-900/50 transition-colors flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className={cn("p-3 rounded-2xl shadow-inner border border-slate-100 dark:border-neutral-800 shrink-0",
                ticket.status === 'Resolved' ? "bg-emerald-50 text-emerald-500 dark:bg-emerald-900/20" :
                  ticket.priority === 'Critical' ? "bg-rose-50 text-rose-500 dark:bg-rose-900/20" :
                    "bg-blue-50 text-blue-500 dark:bg-blue-900/20")}>
                {ticket.status === 'Resolved' ? <CheckCircle2 size={24} /> : ticket.priority === 'Critical' ? <AlertCircle size={24} /> : <MessageSquare size={24} />}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold font-mono text-sm text-slate-500 dark:text-slate-400">{ticket.id}</span>
                  <Badge variant="outline" className={cn(
                    "text-[10px] uppercase font-black tracking-widest px-2 py-0.5",
                    ticket.priority === 'Critical' ? "bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-900/50" :
                      ticket.priority === 'High' ? "bg-orange-50 border-orange-200 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-900/50" :
                        "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-900/50"
                  )}>
                    {ticket.priority}
                  </Badge>
                  <Badge variant="outline" className={cn(
                    "text-[10px] uppercase font-black tracking-widest px-2 py-0.5",
                    ticket.status === 'Resolved' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-900/50 dark:text-emerald-400" :
                      ticket.status === 'In Progress' ? "bg-indigo-50 text-indigo-600 border-indigo-200 dark:bg-indigo-500/10 dark:border-indigo-900/50 dark:text-indigo-400" :
                        "bg-slate-100 text-slate-600 border-slate-200 dark:bg-neutral-800 dark:border-neutral-700 dark:text-slate-400"
                  )}>
                    {ticket.status}
                  </Badge>
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">{ticket.subject}</h4>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                  <span className="flex items-center gap-1"><Users size={12} /> {ticket.user}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {ticket.time}</span>
                </div>
              </div>

              <div className="shrink-0 w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto font-bold border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-800 shadow-sm rounded-xl">
                  Review
                </Button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
