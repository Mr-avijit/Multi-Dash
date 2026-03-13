import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Users, Smartphone, Mail, MessageSquare, ArrowUpRight, ArrowDownRight,
    Search, Filter, Send, Clock, AlertTriangle, CheckCircle2, MoreHorizontal,
    Globe
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
    ResponsiveContainer, BarChart, Bar, Cell, ComposedChart, Line
} from 'recharts';

const METRICS = [
    { label: 'Total Messages Sent', value: '428,192', delta: '+12.4% vs last week', up: true, icon: Send, color: 'blue' },
    { label: 'Avg Delivery Time', value: '1.2s', delta: 'Optimal', up: true, icon: Clock, color: 'emerald' },
    { label: 'Delivery Failures', value: '0.4%', delta: '+0.1% vs yesterday', up: false, icon: AlertTriangle, color: 'rose' },
    { label: 'Active Channels', value: '3', delta: 'Email, SMS, Push', up: true, icon: Smartphone, color: 'indigo' },
];

const TRAFFIC_DATA = [
    { date: 'Mon', email: 45000, sms: 22000, push: 85000 },
    { date: 'Tue', email: 48000, sms: 24000, push: 88000 },
    { date: 'Wed', email: 42000, sms: 21000, push: 82000 },
    { date: 'Thu', email: 51000, sms: 26000, push: 94000 },
    { date: 'Fri', email: 55000, sms: 28000, push: 102000 },
    { date: 'Sat', email: 35000, sms: 18000, push: 65000 },
    { date: 'Sun', email: 32000, sms: 15000, push: 58000 },
];

const ENGAGEMENT_DATA = [
    { name: 'Opened', value: 68, fill: '#3b82f6' },
    { name: 'Clicked', value: 24, fill: '#10b981' },
    { name: 'Ignored', value: 8, fill: '#64748b' },
];

const CUSTOMER_LOGS = [
    { id: 'LOG-9921', customer: 'Aarav Patel', custId: 'C-8821', type: 'Statement', channel: 'Email', status: 'Delivered', time: '10:45 AM', open: true },
    { id: 'LOG-9920', customer: 'Neha Sharma', custId: 'C-1092', type: 'OTP', channel: 'SMS', status: 'Delivered', time: '10:42 AM', open: false },
    { id: 'LOG-9919', customer: 'Rohan Gupta', custId: 'C-7743', type: 'Promo', channel: 'Push', status: 'Failed', time: '10:30 AM', open: false },
    { id: 'LOG-9918', customer: 'Meera Iyer', custId: 'C-5521', type: 'Security Alert', channel: 'SMS', status: 'Delivered', time: '09:15 AM', open: true },
    { id: 'LOG-9917', customer: 'Vikram Singh', custId: 'C-3829', type: 'Txn Alert', channel: 'Push', status: 'Delivered', time: '08:45 AM', open: true },
];

const fd = (d = 0) => ({ initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const Tip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs z-50">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400 capitalize">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value.toLocaleString()}</span>
                </div>
            ))}
        </div>
    );
};

export default function CustomerAlerts() {
    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Users size={11} />
                        <span className="font-medium text-slate-500">Notifications &amp; Alerts</span>
                        <span className="text-slate-300">/</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Customer Alerts</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
                            <MessageSquare size={18} />
                        </div>
                        Customer Communication Logs
                    </h1>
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
                            <h4 className="text-sm font-bold text-slate-800 dark:text-white">Channel Volume Trend</h4>
                            <p className="text-[11px] text-slate-400 font-semibold line-clamp-1">Messages dispatched across all channels (7 days).</p>
                        </div>
                    </div>
                    <div className="h-[240px]">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                            <AreaChart data={TRAFFIC_DATA} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="cEmail" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} /><stop offset="95%" stopColor="#3b82f6" stopOpacity={0} /></linearGradient>
                                    <linearGradient id="cPush" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} /><stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} /></linearGradient>
                                    <linearGradient id="cSMS" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.2} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <RechartsTooltip content={<Tip />} />
                                <Area dataKey="push" name="Push Notifications" stroke="#8b5cf6" strokeWidth={2} fill="url(#cPush)" stackId="1" />
                                <Area dataKey="email" name="Emails" stroke="#3b82f6" strokeWidth={2} fill="url(#cEmail)" stackId="1" />
                                <Area dataKey="sms" name="SMS" stroke="#10b981" strokeWidth={2} fill="url(#cSMS)" stackId="1" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm p-6 flex flex-col">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-1">Email Engagement</h4>
                    <p className="text-[11px] text-slate-400 font-semibold mb-6 line-clamp-1">Aggregate open/click rate funnel.</p>
                    <div className="flex-1 min-h-[160px]">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                            <BarChart data={ENGAGEMENT_DATA} layout="vertical" margin={{ top: 0, right: 30, left: 10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.04)" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} width={60} />
                                <RechartsTooltip cursor={{ fill: 'transparent' }} content={<Tip />} />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                                    {ENGAGEMENT_DATA.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </motion.div>

            {/* Customer Logs Table */}
            <motion.div {...fd(0.25)} className="bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-4">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">Recent Dispatches</h3>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input type="text" placeholder="Search Customer Name or ID..." className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64 transition-all" />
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
                                <th className="px-5 py-3 font-semibold">User & ID</th>
                                <th className="px-5 py-3 font-semibold">Template Type</th>
                                <th className="px-5 py-3 font-semibold">Channel</th>
                                <th className="px-5 py-3 font-semibold">Status / Metrics</th>
                                <th className="px-5 py-3 font-semibold text-right">Time</th>
                                <th className="px-5 py-3 font-semibold"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 text-sm">
                            {CUSTOMER_LOGS.map((log) => (
                                <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors group cursor-pointer">
                                    <td className="px-5 py-4 align-middle">
                                        <div className="font-bold text-slate-800 dark:text-slate-200">{log.customer}</div>
                                        <div className="text-[10px] text-slate-400 font-bold tracking-wider">{log.custId}</div>
                                    </td>
                                    <td className="px-5 py-4 align-middle">
                                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-neutral-700 px-2 py-1 rounded-md bg-white dark:bg-neutral-900 shadow-sm">{log.type}</span>
                                    </td>
                                    <td className="px-5 py-4 align-middle">
                                        <div className="flex items-center gap-1.5">
                                            {log.channel === 'Email' && <Mail size={14} className="text-blue-500" />}
                                            {log.channel === 'SMS' && <MessageSquare size={14} className="text-emerald-500" />}
                                            {log.channel === 'Push' && <Smartphone size={14} className="text-purple-500" />}
                                            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{log.channel}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 align-middle">
                                        <span className={cn(
                                            "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mb-1",
                                            log.status === 'Delivered' ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400" :
                                                "bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400"
                                        )}>
                                            {log.status}
                                        </span>
                                        {/* Meta tag for opened/clicked */}
                                        {log.status === 'Delivered' && (
                                            <div className="text-[10px] font-semibold text-slate-400 flex items-center gap-1 mt-1">
                                                {log.open ? <><CheckCircle2 size={10} className="text-emerald-500" /> Read/Opened</> : "Unread"}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-5 py-4 align-middle text-right text-xs font-semibold text-slate-500">
                                        {log.time}
                                    </td>
                                    <td className="px-5 py-4 align-middle text-right">
                                        <button className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors">
                                            <MoreHorizontal size={14} />
                                        </button>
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
