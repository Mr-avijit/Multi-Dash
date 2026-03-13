import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ShieldCheck, Scale, FileWarning, Fingerprint, ArrowUpRight, ArrowDownRight,
    Search, Filter, Globe, BookOpen, AlertTriangle, ShieldAlert
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
    ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';

const METRICS = [
    { label: 'Pending KYC Reviews', value: '342', delta: '+12 since yesterday', up: false, icon: Fingerprint, color: 'blue' },
    { label: 'AML Flags', value: '18', delta: 'Requires immediate action', up: false, icon: ShieldAlert, color: 'rose' },
    { label: 'Policy Breaches', value: '4', delta: 'Critical alerts', up: false, icon: AlertTriangle, color: 'amber' },
    { label: 'Compliance Index', value: '98.5%', delta: 'Target: 99%', up: true, icon: ShieldCheck, color: 'emerald' },
];

const COMPLIANCE_TREND = [
    { date: '10th', flagged: 12, resolved: 8 },
    { date: '11th', flagged: 15, resolved: 14 },
    { date: '12th', flagged: 18, resolved: 12 },
    { date: '13th', flagged: 25, resolved: 18 },
    { date: '14th', flagged: 20, resolved: 24 },
    { date: '15th', flagged: 14, resolved: 20 },
    { date: '16th', flagged: 18, resolved: 25 },
];

const REVIEW_DATA = [
    { name: 'Under 24h', value: 65, fill: '#10b981' },
    { name: '24h - 48h', value: 25, fill: '#f59e0b' },
    { name: 'Over 48h', value: 10, fill: '#ef4444' },
];

const COMPLIANCE_LOGS = [
    { id: 'CPL-092', user: 'Zane Holdings LLC', rule: 'AML-04: High Velocity Txns', severity: 'Critical', status: 'Pending Review', time: '10 mins ago' },
    { id: 'CPL-091', user: 'Sophia Lin', rule: 'KYC-01: Expiring Passport', severity: 'Warning', status: 'Pending Review', time: '1 hr ago' },
    { id: 'CPL-090', user: 'Acme Corp', rule: 'PEP-Match-02', severity: 'Info', status: 'Resolved', time: '2 hrs ago' },
    { id: 'CPL-089', user: 'Liam O\'Connor', rule: 'SAR-09: Suspicious Login Location', severity: 'Critical', status: 'Resolved', time: '5 hrs ago' },
    { id: 'CPL-088', user: 'Vanguard Traders', rule: 'LIMIT-03: Daily TX Limit Exceeded', severity: 'Warning', status: 'Investigating', time: '1 day ago' },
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
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

export default function ComplianceAlerts() {
    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Scale size={11} />
                        <span className="font-medium text-slate-500">Notifications &amp; Alerts</span>
                        <span className="text-slate-300">/</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Compliance Alerts</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' }}>
                            <Scale size={18} />
                        </div>
                        Compliance &amp; Policy Monitor
                    </h1>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 shadow-sm transition-all">
                        <BookOpen size={14} /> Rule Policies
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
                            <h4 className="text-sm font-bold text-slate-800 dark:text-white">Flagged vs Resolved Tickets</h4>
                            <p className="text-[11px] text-slate-400 font-semibold line-clamp-1">Compliance team backlog resolution speed (7-day trend).</p>
                        </div>
                    </div>
                    <div className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                            <AreaChart data={COMPLIANCE_TREND} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="cFlagged" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} /><stop offset="95%" stopColor="#ef4444" stopOpacity={0} /></linearGradient>
                                    <linearGradient id="cRes" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.2} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <RechartsTooltip content={<Tip />} />
                                <Area dataKey="flagged" name="Alerts Flagged" stroke="#ef4444" strokeWidth={2} fill="url(#cFlagged)" />
                                <Area dataKey="resolved" name="Alerts Resolved" stroke="#10b981" strokeWidth={2} fill="url(#cRes)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm p-6 flex flex-col">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-1">Time to Resolution</h4>
                    <p className="text-[11px] text-slate-400 font-semibold mb-6 line-clamp-1">SLA tracking for compliance review.</p>
                    <div className="flex-1 min-h-[160px]">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                            <BarChart data={REVIEW_DATA} layout="vertical" margin={{ top: 0, right: 30, left: 10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.04)" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} width={80} />
                                <RechartsTooltip cursor={{ fill: 'transparent' }} content={<Tip />} />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                                    {REVIEW_DATA.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </motion.div>

            {/* Compliance Queue Table */}
            <motion.div {...fd(0.25)} className="bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-4">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">Active Compliance Queue</h3>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input type="text" placeholder="Search by ID or Policy..." className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64 transition-all" />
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
                                <th className="px-5 py-3 font-semibold">Alert ID & Customer</th>
                                <th className="px-5 py-3 font-semibold">Triggered Policy</th>
                                <th className="px-5 py-3 font-semibold text-right">Status / SLA Time</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 text-sm">
                            {COMPLIANCE_LOGS.map((alert) => (
                                <tr key={alert.id} className="hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors group cursor-pointer">
                                    <td className="px-5 py-4 align-top">
                                        <div className="font-bold text-slate-800 dark:text-slate-200">{alert.user}</div>
                                        <div className="text-[11px] text-slate-400 font-bold tracking-wider mt-0.5">{alert.id}</div>
                                    </td>
                                    <td className="px-5 py-4 align-top">
                                        <div className="flex items-center gap-2 mb-1">
                                            {alert.severity === 'Critical' && <ShieldAlert size={14} className="text-rose-500" />}
                                            {alert.severity === 'Warning' && <AlertTriangle size={14} className="text-amber-500" />}
                                            {alert.severity === 'Info' && <FileWarning size={14} className="text-blue-500" />}
                                            <span className={cn(
                                                "text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded",
                                                alert.severity === 'Critical' ? "bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400" :
                                                    alert.severity === 'Warning' ? "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400" :
                                                        "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                            )}>{alert.severity}</span>
                                        </div>
                                        <span className="font-semibold text-slate-700 dark:text-slate-300 text-[11px] leading-snug">{alert.rule}</span>
                                    </td>
                                    <td className="px-5 py-4 text-right align-middle">
                                        <span className={cn(
                                            "inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold mb-1",
                                            alert.status === 'Resolved' ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400" :
                                                alert.status === 'Investigating' ? "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400" :
                                                    "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400"
                                        )}>
                                            {alert.status === 'Pending Review' && <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-1.5 animate-pulse" />}
                                            {alert.status}
                                        </span>
                                        <div className="text-[11px] text-slate-400 font-bold">{alert.time}</div>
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
