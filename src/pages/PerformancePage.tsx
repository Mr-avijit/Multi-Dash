import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Activity, Cpu, HardDrive, Network, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';
import { userPrefs } from '@/lib/userPrefs';

const performanceData = [
    { time: '00:00', cpu: 45, memory: 30, network: 20 },
    { time: '04:00', cpu: 55, memory: 40, network: 35 },
    { time: '08:00', cpu: 85, memory: 60, network: 80 },
    { time: '12:00', cpu: 70, memory: 55, network: 60 },
    { time: '16:00', cpu: 90, memory: 85, network: 95 },
    { time: '20:00', cpu: 60, memory: 45, network: 40 },
    { time: '24:00', cpu: 50, memory: 35, network: 25 },
];

export default function PerformancePage() {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const id = searchParams.get('dashId');
    const navigate = useNavigate();
    const isDarkMode = userPrefs.getDarkMode();

    const rawId = id || 'Unknown Dashboard';
    const nameParts = rawId.split('-');
    const displayName = nameParts.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

    return (
        <div className="h-full w-full bg-slate-50 dark:bg-black text-slate-900 dark:text-slate-50 font-sans p-4 sm:p-6 lg:p-8 transition-colors duration-300 overflow-y-auto no-scrollbar pb-24">
            <div className="max-w-[1200px] mx-auto flex flex-col h-full">

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div>
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-4 group"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left group-hover:-translate-x-1 transition-transform"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
                            Back to Home
                        </button>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                            {displayName} <span className="text-amber-500">Performance</span>
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Real-time system metrics and health analytics.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg text-sm font-semibold border border-emerald-500/20 shadow-sm">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            System Healthy
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'CPU Usage', value: '42%', trend: '+2.4%', icon: Cpu, color: 'text-blue-500', bg: 'bg-blue-500/10 border-blue-500/20' },
                        { label: 'Memory Allocation', value: '1.4 GB', trend: '-0.8%', icon: HardDrive, color: 'text-purple-500', bg: 'bg-purple-500/10 border-purple-500/20' },
                        { label: 'Active Connections', value: '842', trend: '+12%', icon: Network, color: 'text-emerald-500', bg: 'bg-emerald-500/10 border-emerald-500/20' },
                        { label: 'Avg Latency', value: '45ms', trend: '-5ms', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-500/10 border-amber-500/20' },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white dark:bg-[#1C1917]/70 backdrop-blur-md p-5 rounded-3xl border border-slate-200 dark:border-white/[0.08] shadow-[0_0_40px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden group"
                        >
                            <div className="flex justify-between items-start mb-4 relative z-10">
                                <div className={cn("p-3 rounded-2xl border", stat.bg)}>
                                    <stat.icon className={cn("w-5 h-5", stat.color)} />
                                </div>
                                <span className={cn("text-xs font-bold px-2 py-1 rounded-full", stat.trend.includes('+') ? 'text-emerald-600 bg-emerald-500/10' : 'text-blue-600 bg-blue-500/10')}>
                                    {stat.trend}
                                </span>
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-slate-500 dark:text-slate-400 text-sm font-semibold tracking-wide uppercase">{stat.label}</h3>
                                <p className="text-3xl font-bold mt-1 text-slate-800 dark:text-white drop-shadow-sm">{stat.value}</p>
                            </div>

                            {/* Background Glow */}
                            <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-10 group-hover:opacity-20 transition-opacity blur-2xl z-0" style={{ backgroundColor: 'currentColor', color: stat.color.replace('text-', 'bg-') }} />
                        </motion.div>
                    ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[300px]">
                    {/* CPU Chart */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white dark:bg-[#1C1917]/70 backdrop-blur-md p-6 sm:p-8 rounded-[2rem] border border-slate-200 dark:border-white/[0.08] shadow-[0_0_40px_-15px_rgba(0,0,0,0.05)] flex flex-col h-full"
                    >
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-blue-500" /> Processor Load Timeline
                        </h3>
                        <div className="flex-1 w-full min-h-[300px]">
                            <ResponsiveContainer width="100%" height="100%" debounce={100}>
                                <AreaChart data={performanceData}>
                                    <defs>
                                        <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? 'rgba(255,255,255,0.05)' : '#e2e8f0'} />
                                    <XAxis dataKey="time" stroke={isDarkMode ? '#888' : '#64748b'} fontSize={12} tickLine={false} axisLine={false} dy={10} />
                                    <YAxis stroke={isDarkMode ? '#888' : '#64748b'} fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: isDarkMode ? '#1C1917' : '#fff', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
                                        itemStyle={{ color: isDarkMode ? '#fff' : '#000', fontWeight: 'bold' }}
                                        cursor={{ stroke: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)', strokeWidth: 2, strokeDasharray: '4 4' }}
                                    />
                                    <Area type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#cpuGradient)" activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Network Chart */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="bg-white dark:bg-[#1C1917]/70 backdrop-blur-md p-6 sm:p-8 rounded-[2rem] border border-slate-200 dark:border-white/[0.08] shadow-[0_0_40px_-15px_rgba(0,0,0,0.05)] flex flex-col h-full"
                    >
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Network className="w-5 h-5 text-emerald-500" /> Network Traffic Load
                        </h3>
                        <div className="flex-1 w-full min-h-[300px]">
                            <ResponsiveContainer width="100%" height="100%" debounce={100}>
                                <AreaChart data={performanceData}>
                                    <defs>
                                        <linearGradient id="netGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? 'rgba(255,255,255,0.05)' : '#e2e8f0'} />
                                    <XAxis dataKey="time" stroke={isDarkMode ? '#888' : '#64748b'} fontSize={12} tickLine={false} axisLine={false} dy={10} />
                                    <YAxis stroke={isDarkMode ? '#888' : '#64748b'} fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: isDarkMode ? '#1C1917' : '#fff', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
                                        itemStyle={{ color: isDarkMode ? '#fff' : '#000', fontWeight: 'bold' }}
                                        cursor={{ stroke: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)', strokeWidth: 2, strokeDasharray: '4 4' }}
                                    />
                                    <Area type="monotone" dataKey="network" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#netGradient)" activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
