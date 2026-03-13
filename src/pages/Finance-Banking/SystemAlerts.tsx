import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Server, Activity, Cpu, HardDrive, Wifi, ArrowUpRight, ArrowDownRight,
    AlertTriangle, ShieldAlert, CheckCircle2, Clock, Terminal, Globe,
    RefreshCw, Filter, Search
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
    ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';

const METRICS = [
    { label: 'System Uptime', value: '99.98%', delta: 'Optimal', up: true, icon: Activity, color: 'blue' },
    { label: 'Avg API Latency', value: '42ms', delta: '-12ms vs yesterday', up: true, icon: Wifi, color: 'emerald' },
    { label: 'Critical Errors', value: '3', delta: 'Requires attention', up: false, icon: AlertTriangle, color: 'rose' },
    { label: 'Active Nodes', value: '24/24', delta: 'All nodes healthy', up: true, icon: Server, color: 'indigo' },
];

const LOAD_DATA = [
    { time: '00:00', cpu: 45, memory: 60 }, { time: '04:00', cpu: 32, memory: 55 },
    { time: '08:00', cpu: 78, memory: 82 }, { time: '12:00', cpu: 85, memory: 88 },
    { time: '16:00', cpu: 65, memory: 72 }, { time: '20:00', cpu: 48, memory: 65 },
    { time: '23:59', cpu: 40, memory: 58 },
];

const ERROR_DIST = [
    { name: 'Gateway Timeout', value: 45, fill: '#f43f5e' }, // rose-500
    { name: 'DB Lock', value: 25, fill: '#f59e0b' },     // amber-500
    { name: 'Auth Failure', value: 20, fill: '#3b82f6' },  // blue-500
    { name: 'Rate Limit', value: 10, fill: '#8b5cf6' },    // violet-500
];

const ALERTS = [
    { id: 'SYS-1092', sev: 'Critical', module: 'Database', msg: 'Deadlock detected in TRANSACTION_MASTER table.', time: '2 mins ago', status: 'Unresolved' },
    { id: 'SYS-1091', sev: 'Warning', module: 'API Gateway', msg: 'Elevated latency (>200ms) on /api/v1/payments endpoint.', time: '15 mins ago', status: 'Investigating' },
    { id: 'SYS-1090', sev: 'Info', module: 'Storage', msg: 'Automated backup completed successfully. Total size: 4.2TB.', time: '1 hr ago', status: 'Resolved' },
    { id: 'SYS-1089', sev: 'Critical', module: 'Network', msg: 'Connection to primary HSM module lost. Falling back to secondary.', time: '3 hrs ago', status: 'Resolved' },
    { id: 'SYS-1088', sev: 'Warning', module: 'Compute', msg: 'Node-14 CPU utilization exceeded 90% for 5 minutes.', time: '5 hrs ago', status: 'Resolved' },
];

const fd = (d = 0) => ({ initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const Tip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400 capitalize">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}%</span>
                </div>
            ))}
        </div>
    );
};

export default function SystemAlerts() {
    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Terminal size={11} />
                        <span className="font-medium text-slate-500">Notifications &amp; Alerts</span>
                        <span className="text-slate-300">/</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">System Alerts</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#0ea5e9,#2563eb)' }}>
                            <Server size={18} />
                        </div>
                        Infrastructure Health &amp; Logs
                    </h1>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 shadow-sm transition-all">
                        <RefreshCw size={14} /> Refresh Logs
                    </button>
                </div>
            </motion.div>

            {/* Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {METRICS.map((m, i) => {
                    const Ic = m.icon;
                    return (
                        <motion.div key={m.label} {...fd(0.05 + i * 0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 p-5 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-9 h-9 rounded-xl bg-${m.color}-50 dark:bg-${m.color}-900/20 text-${m.color}-600 dark:text-${m.color}-400 flex items-center justify-center border border-${m.color}-100 dark:border-${m.color}-900/50`}>
                                    <Ic size={16} />
                                </div>
                                <span className={cn('text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-0.5', m.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400')}>
                                    {m.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />} {m.delta}
                                </span>
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 dark:text-white leading-tight">{m.value}</h3>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">{m.label}</p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Charts */}
            <motion.div {...fd(0.15)} className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h4 className="text-sm font-bold text-slate-800 dark:text-white">Resource Utilization</h4>
                            <p className="text-[11px] text-slate-400 font-semibold line-clamp-1">Max CPU & Memory across all availability zones.</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded border border-blue-500 bg-blue-100" /><span className="text-[10px] font-bold text-slate-500 uppercase">CPU Load</span></div>
                            <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded border border-indigo-500 bg-indigo-100" /><span className="text-[10px] font-bold text-slate-500 uppercase">RAM Usage</span></div>
                        </div>
                    </div>
                    <div className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                            <AreaChart data={LOAD_DATA} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="cCPU" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} /><stop offset="95%" stopColor="#3b82f6" stopOpacity={0} /></linearGradient>
                                    <linearGradient id="cRAM" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <RechartsTooltip content={<Tip />} />
                                <Area dataKey="cpu" name="CPU" stroke="#3b82f6" strokeWidth={2} fill="url(#cCPU)" type="monotone" />
                                <Area dataKey="memory" name="Memory" stroke="#6366f1" strokeWidth={2} fill="url(#cRAM)" type="monotone" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm p-6 flex flex-col">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-1">Error Distribution</h4>
                    <p className="text-[11px] text-slate-400 font-semibold mb-6 line-clamp-1">System errors by class (24h).</p>
                    <div className="flex-1 min-h-[160px]">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                            <BarChart data={ERROR_DIST} layout="vertical" margin={{ top: 0, right: 30, left: 10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.04)" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} width={80} />
                                <RechartsTooltip cursor={{ fill: 'transparent' }} content={<Tip />} />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                                    {ERROR_DIST.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </motion.div>

            {/* Alerts Table */}
            <motion.div {...fd(0.25)} className="bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-4">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">Active System Alerts</h3>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input type="text" placeholder="Search by ID or Message..." className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64 transition-all" />
                        </div>
                        <button className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                            <Filter size={14} />
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 dark:bg-neutral-900/50 border-b border-slate-100 dark:border-neutral-800/80 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                                <th className="px-5 py-3 font-semibold">Alert ID / Time</th>
                                <th className="px-5 py-3 font-semibold">Severity & Module</th>
                                <th className="px-5 py-3 font-semibold">Message</th>
                                <th className="px-5 py-3 font-semibold text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 text-sm">
                            {ALERTS.map((alert) => (
                                <tr key={alert.id} className="hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors group cursor-pointer">
                                    <td className="px-5 py-4 align-top">
                                        <div className="font-bold text-slate-800 dark:text-slate-200">{alert.id}</div>
                                        <div className="text-[11px] text-slate-400 font-medium">{alert.time}</div>
                                    </td>
                                    <td className="px-5 py-4 align-top">
                                        <div className="flex items-center gap-2 mb-1">
                                            {alert.sev === 'Critical' && <ShieldAlert size={14} className="text-rose-500" />}
                                            {alert.sev === 'Warning' && <AlertTriangle size={14} className="text-amber-500" />}
                                            {alert.sev === 'Info' && <Info size={14} className="text-blue-500" />}
                                            <span className={cn(
                                                "text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded",
                                                alert.sev === 'Critical' ? "bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400" :
                                                    alert.sev === 'Warning' ? "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400" :
                                                        "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                            )}>{alert.sev}</span>
                                        </div>
                                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-neutral-700 px-1.5 py-0.5 rounded-md bg-white dark:bg-neutral-900">{alert.module}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <p className="font-medium text-slate-700 dark:text-slate-300 leading-snug max-w-lg">{alert.msg}</p>
                                    </td>
                                    <td className="px-5 py-4 text-right align-middle">
                                        <span className={cn(
                                            "inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold",
                                            alert.status === 'Resolved' ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400" :
                                                alert.status === 'Investigating' ? "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400" :
                                                    "bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400"
                                        )}>
                                            {alert.status === 'Unresolved' && <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mr-1.5 animate-pulse" />}
                                            {alert.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}
