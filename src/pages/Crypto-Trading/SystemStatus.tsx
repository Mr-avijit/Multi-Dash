import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Server, Activity, Cpu, Database, Globe,
    Wifi, CheckCircle2, AlertTriangle, ShieldCheck,
    Terminal, ArrowRight, Expand, RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from 'recharts';

// Mock performance data
const generatePerformanceData = () => {
    return Array.from({ length: 30 }).map((_, i) => ({
        time: `${i}m ago`,
        apiLatency: Math.floor(Math.random() * 20) + 15, // 15-35ms
        websocketLatency: Math.floor(Math.random() * 10) + 5, // 5-15ms
        dbLoad: Math.floor(Math.random() * 30) + 40, // 40-70%
    })).reverse();
};

// Mock nodes status
const cryptoNodes = [
    { name: 'Bitcoin Core', network: 'Mainnet', height: '835,214', sync: 100, latency: '45ms', status: 'operational', icon: '₿' },
    { name: 'Ethereum Geth', network: 'Mainnet', height: '19,451,201', sync: 100, latency: '12ms', status: 'operational', icon: 'Ξ' },
    { name: 'Solana Validator', network: 'Mainnet-beta', height: '241,501,992', sync: 99.8, latency: '8ms', status: 'degraded', icon: '◎' },
    { name: 'Binance Smart Chain', network: 'Mainnet', height: '36,210,145', sync: 100, latency: '18ms', status: 'operational', icon: '◈' },
    { name: 'Avalanche C-Chain', network: 'Mainnet', height: '42,110,876', sync: 95.5, latency: '110ms', status: 'maintenance', icon: '△' },
];

// Mock recent incidents
const incidents = [
    { id: 1, type: 'warning', component: 'Matching Engine', message: 'High load detected on BTC/USDT pair. Auto-scaling triggered.', time: '2 mins ago', active: true },
    { id: 2, type: 'critical', component: 'Solana RPC', message: 'Node sync fell behind by 400 blocks. Failover initiated.', time: '14 mins ago', active: false },
    { id: 3, type: 'info', component: 'Database Cluster', message: 'Routine automated backup completed successfully.', time: '2 hours ago', active: false },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function SystemStatus() {
    const [performanceData, setPerformanceData] = useState(generatePerformanceData());
    const [activeTab, setActiveTab] = useState<'latency' | 'load'>('latency');
    const [uptime, setUptime] = useState('99.998%');

    // Simulate live data updates
    useEffect(() => {
        const interval = setInterval(() => {
            setPerformanceData(prev => {
                const newData = [...prev.slice(1)];
                newData.push({
                    time: 'Now',
                    apiLatency: Math.floor(Math.random() * 20) + 15,
                    websocketLatency: Math.floor(Math.random() * 10) + 5,
                    dbLoad: Math.floor(Math.random() * 30) + 40,
                });
                return newData;
            });
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            className="space-y-6 pb-10 pt-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                        System Status
                        <span className="flex h-3 w-3 relative ml-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Real-time infrastructure health, node sync, and API latency.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex items-center justify-center gap-2 bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 px-4 py-2 rounded-xl font-bold shadow-sm transition-all text-sm group">
                        <RefreshCw size={16} className="text-slate-400 group-hover:text-slate-600 transition-colors" /> Reload
                    </button>
                    <button className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 px-5 py-2.5 rounded-xl font-bold transition-all text-sm shadow-md">
                        <Terminal size={16} /> Server Shell
                    </button>
                </div>
            </div>

            {/* Primary Global Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: "System Uptime", value: uptime, status: "All Systems Operational", icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
                    { title: "Avg. Response Time", value: "24ms", status: "Global routing optimized", icon: Activity, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-500/10" },
                    { title: "Active WS Conns", value: "142,850", status: "Load balancer capacity: 42%", icon: Wifi, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-500/10" },
                    { title: "Database Load", value: "48%", status: "Master DB stable", icon: Database, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-500/10" }
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2xl] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between h-full"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={cn("p-3 rounded-2xl", stat.bg)}>
                                <stat.icon size={24} className={stat.color} />
                            </div>
                            <span className="flex items-center gap-1 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                {stat.title}
                            </span>
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-1">
                                {stat.value}
                            </h3>
                            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                                {stat.status}
                            </p>
                        </div>
                        <div className={cn("absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-20 pointer-events-none transition-opacity group-hover:opacity-40", stat.bg.split(' ')[0])}></div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Main Performance Chart */}
                <motion.div variants={itemVariants} className="xl:col-span-2 bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden">
                    {/* Background blur */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Server className="text-blue-500" size={20} /> Metric Telemetry
                            </h3>
                        </div>
                        <div className="flex bg-slate-100 dark:bg-neutral-900 p-1 rounded-xl w-full sm:w-auto">
                            <button
                                onClick={() => setActiveTab('latency')}
                                className={cn(
                                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all flex-1 sm:flex-none",
                                    activeTab === 'latency'
                                        ? "bg-white dark:bg-[#0c0c0c] text-slate-900 dark:text-white shadow-sm"
                                        : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                                )}
                            >
                                Latency (ms)
                            </button>
                            <button
                                onClick={() => setActiveTab('load')}
                                className={cn(
                                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all flex-1 sm:flex-none",
                                    activeTab === 'load'
                                        ? "bg-white dark:bg-[#0c0c0c] text-slate-900 dark:text-white shadow-sm"
                                        : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                                )}
                            >
                                CPU / DB Load (%)
                            </button>
                        </div>
                    </div>

                    <div className="h-[300px] w-full relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            {activeTab === 'latency' ? (
                                <AreaChart data={performanceData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="apiGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="wsGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="stroke-slate-200 dark:stroke-neutral-800/50" />
                                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} minTickGap={30} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => `${val}ms`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#171717', border: 'none', borderRadius: '12px', color: '#fff' }}
                                        itemStyle={{ fontWeight: 'bold' }}
                                    />
                                    <Area type="monotone" dataKey="apiLatency" name="API Server" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#apiGrad)" />
                                    <Area type="monotone" dataKey="websocketLatency" name="WebSocket" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#wsGrad)" />
                                </AreaChart>
                            ) : (
                                <BarChart data={performanceData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="stroke-slate-200 dark:stroke-neutral-800/50" />
                                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} minTickGap={30} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => `${val}%`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#171717', border: 'none', borderRadius: '12px', color: '#fff' }}
                                        cursor={{ fill: 'rgba(148, 163, 184, 0.05)' }}
                                    />
                                    <Bar dataKey="dbLoad" name="Primary DB Load" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                </BarChart>
                            )}
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Global Cluster Status */}
                <motion.div variants={itemVariants} className="xl:col-span-1 bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden flex flex-col">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-6">
                        <Globe className="text-blue-500" size={20} /> Cluster Locations
                    </h3>

                    <div className="flex-1 space-y-4">
                        {[
                            { region: 'US East (N. Virginia)', load: 82, latency: '12ms', status: 'operational' },
                            { region: 'EU Central (Frankfurt)', load: 45, latency: '45ms', status: 'operational' },
                            { region: 'AP Northeast (Tokyo)', load: 68, latency: '110ms', status: 'operational' },
                            { region: 'US West (Oregon)', load: 92, latency: '18ms', status: 'warning' },
                        ].map((cluster, i) => (
                            <div key={i} className="group">
                                <div className="flex justify-between items-center mb-1.5">
                                    <span className="font-bold text-slate-700 dark:text-slate-300 text-sm flex items-center gap-2">
                                        <div className={cn(
                                            "w-2 h-2 rounded-full",
                                            cluster.status === 'operational' ? "bg-emerald-500" : cluster.status === 'warning' ? "bg-amber-500" : "bg-red-500"
                                        )}></div>
                                        {cluster.region}
                                    </span>
                                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500">{cluster.latency}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 h-2 bg-slate-100 dark:bg-neutral-900 rounded-full overflow-hidden flex relative">
                                        <motion.div
                                            className={cn(
                                                "absolute left-0 top-0 bottom-0 rounded-full",
                                                cluster.load > 90 ? "bg-red-500" : cluster.load > 70 ? "bg-amber-500" : "bg-emerald-500"
                                            )}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${cluster.load}%` }}
                                            transition={{ duration: 1, ease: "easeOut", delay: i * 0.1 }}
                                        />
                                    </div>
                                    <span className="text-xs font-black text-slate-900 dark:text-white w-8 text-right">{cluster.load}%</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-100 dark:border-neutral-800">
                        <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-neutral-900 transition-colors group border border-transparent hover:border-slate-200 dark:hover:border-neutral-800">
                            <div className="flex items-center gap-3">
                                <Expand className="text-blue-500" size={18} />
                                <span className="font-bold text-slate-700 dark:text-slate-300 text-sm">Expand Geo-Map</span>
                            </div>
                            <ArrowRight size={16} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-white transition-colors" />
                        </button>
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Blockchain Nodes Sync Status */}
                <motion.div variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] overflow-hidden flex flex-col relative h-[400px]">
                    <div className="p-6 border-b border-slate-100 dark:border-neutral-800/80 flex justify-between items-center bg-slate-50/50 dark:bg-[#0c0c0c]">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <Database size={20} className="text-blue-500" />
                            Ledger Node Sync
                        </h3>
                        <span className="hidden sm:inline-flex px-2 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/20">
                            <CheckCircle2 size={12} className="mr-1" /> Majority Sycned
                        </span>
                    </div>

                    <div className="overflow-y-auto flex-1 p-2">
                        <table className="w-full text-left">
                            <thead className="sticky top-0 bg-white/90 dark:bg-[#0c0c0c]/90 backdrop-blur-md z-10">
                                <tr>
                                    <th className="px-4 py-3 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Node</th>
                                    <th className="px-4 py-3 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest hidden sm:table-cell">Height</th>
                                    <th className="px-4 py-3 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">Sync %</th>
                                    <th className="px-4 py-3 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800/60">
                                {cryptoNodes.map((node, i) => (
                                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-neutral-900/40 transition-colors group">
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-neutral-900 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-neutral-800">
                                                    {node.icon}
                                                </div>
                                                <div>
                                                    <span className="font-bold text-slate-900 dark:text-white block text-sm">{node.name}</span>
                                                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{node.network}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 hidden sm:table-cell">
                                            <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">{node.height}</span>
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            <span className={cn(
                                                "font-bold text-sm",
                                                node.sync === 100 ? "text-emerald-500" : "text-amber-500"
                                            )}>{node.sync}%</span>
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            <span className={cn(
                                                "inline-flex items-center justify-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest border",
                                                node.status === 'operational' ? "bg-emerald-50 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400" :
                                                    node.status === 'degraded' ? "bg-amber-50 text-amber-600 border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400" :
                                                        "bg-neutral-100 text-neutral-600 border-neutral-300 dark:bg-neutral-800 dark:text-neutral-400 dark:border-neutral-700"
                                            )}>
                                                {node.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* System Logs / Incidents */}
                <motion.div variants={itemVariants} className="bg-[#0f172a] text-slate-300 border border-slate-800 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col relative h-[400px]">
                    {/* Subtle scanline effect overlay */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay"></div>

                    <div className="p-4 bg-slate-950/50 border-b border-slate-800 flex justify-between items-center z-10 w-full relative">
                        <div className="flex space-x-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <div className="font-mono text-xs font-bold text-slate-500 tracking-wider">
                            systemctl ~ journalctl -f
                        </div>
                        <Expand size={14} className="text-slate-500 cursor-pointer hover:text-white transition-colors" />
                    </div>

                    <div className="flex-1 p-5 overflow-y-auto font-mono text-xs space-y-4">
                        <div className="text-slate-500">Last login: {new Date().toLocaleDateString()} on ttys001</div>
                        {incidents.map((incident, i) => (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + (i * 0.1) }}
                                key={i}
                                className="flex gap-3 leading-relaxed"
                            >
                                <span className="text-slate-500 whitespace-nowrap">[{incident.time}]</span>
                                <span className={cn(
                                    "px-1.5 rounded font-black uppercase text-[10px] my-0.5",
                                    incident.type === 'critical' ? "bg-red-500/20 text-red-400" :
                                        incident.type === 'warning' ? "bg-amber-500/20 text-amber-400" :
                                            "bg-blue-500/20 text-blue-400"
                                )}>{incident.type}</span>
                                <div className="flex-1">
                                    <span className="text-white font-semibold mr-2">{incident.component}:</span>
                                    {incident.message}
                                    {incident.active && <span className="ml-2 inline-block w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </motion.div>
    );
}
