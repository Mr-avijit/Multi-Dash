import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Calendar, Clock, CheckCircle2, AlertTriangle, FileText,
    Play, Pause, Edit3, Trash2, Search, Sliders, ChevronRight,
    ArrowUpRight, ArrowDownRight, Send, Mail, Download, RefreshCw,
    PieChart as PieIcon, BarChart2, TrendingUp, Activity, Bell, Settings
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
    ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';

/* ─── Types ─── */
type ScheduleFreq = 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly';
type ScheduleStatus = 'Active' | 'Paused' | 'Failed';

export interface ScheduledReport {
    id: string;
    name: string;
    module: string;
    frequency: ScheduleFreq;
    status: ScheduleStatus;
    nextRun: string;
    lastRun: string;
    lastRunStatus: 'Success' | 'Failed' | 'Partial';
    recipients: number;
    format: string;
}

/* ─── Static Data ─── */
const SCHEDULES: ScheduledReport[] = [
    { id: 'S01', name: 'Daily Cash Reserve & Liquidity', module: 'Treasury', frequency: 'Daily', status: 'Active', nextRun: 'Today, 18:00', lastRun: 'Yesterday, 18:00', lastRunStatus: 'Success', recipients: 4, format: 'PDF' },
    { id: 'S02', name: 'Weekly NPA & Defaulters List', module: 'Loans', frequency: 'Weekly', status: 'Active', nextRun: 'Mon, 08:00', lastRun: 'Last Mon, 08:00', lastRunStatus: 'Success', recipients: 12, format: 'Excel' },
    { id: 'S03', name: 'Monthly Regulatory Filing (RBI)', module: 'Compliance', frequency: 'Monthly', status: 'Active', nextRun: '01 Apr, 10:00', lastRun: '01 Mar, 10:00', lastRunStatus: 'Success', recipients: 2, format: 'XML' },
    { id: 'S04', name: 'Card Fraud Suspicious Patterns', module: 'Cards', frequency: 'Daily', status: 'Failed', nextRun: 'Today, 23:59', lastRun: 'Yesterday, 23:59', lastRunStatus: 'Failed', recipients: 8, format: 'CSV' },
    { id: 'S05', name: 'Branch Performance Scorecard', module: 'Branches', frequency: 'Monthly', status: 'Paused', nextRun: 'Paused', lastRun: '01 Feb, 09:00', lastRunStatus: 'Success', recipients: 45, format: 'PDF' },
    { id: 'S06', name: 'HNI Customer Transactions', module: 'Customers', frequency: 'Weekly', status: 'Active', nextRun: 'Fri, 17:00', lastRun: 'Last Fri, 17:00', lastRunStatus: 'Partial', recipients: 6, format: 'Excel' },
    { id: 'S07', name: 'Quarterly Risk Exposure Audit', module: 'Audit', frequency: 'Quarterly', status: 'Active', nextRun: '30 Jun, 12:00', lastRun: '31 Mar, 12:00', lastRunStatus: 'Success', recipients: 18, format: 'PDF' },
    { id: 'S08', name: 'Forex Position Summary', module: 'Treasury', frequency: 'Daily', status: 'Active', nextRun: 'Today, 20:00', lastRun: 'Yesterday, 20:00', lastRunStatus: 'Success', recipients: 5, format: 'JSON' },
];

const RUN_TRENDS = [
    { day: 'Mon', success: 42, failed: 2 }, { day: 'Tue', success: 44, failed: 0 },
    { day: 'Wed', success: 48, failed: 3 }, { day: 'Thu', success: 41, failed: 1 },
    { day: 'Fri', success: 52, failed: 0 }, { day: 'Sat', success: 38, failed: 5 },
    { day: 'Sun', success: 35, failed: 1 },
];

const FREQ_DIST = [
    { name: 'Daily', value: 45, fill: '#1d4ed8' },
    { name: 'Weekly', value: 30, fill: '#7c3aed' },
    { name: 'Monthly', value: 18, fill: '#059669' },
    { name: 'Quarterly', value: 7, fill: '#f59e0b' },
];

const FORMAT_DIST = [
    { format: 'PDF', count: 120 }, { format: 'Excel', count: 85 },
    { format: 'CSV', count: 42 }, { format: 'JSON/XML', count: 28 },
];

const ST_CFG: Record<ScheduleStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Paused: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    Failed: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500 animate-pulse' },
};

const RUN_ST: Record<string, string> = {
    Success: 'text-emerald-500 bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800',
    Failed: 'text-rose-500 bg-rose-50/50 dark:bg-rose-900/10 border-rose-100 dark:border-rose-800',
    Partial: 'text-amber-500 bg-amber-50/50 dark:bg-amber-900/10 border-amber-100 dark:border-amber-800',
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const Tip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

import ScheduledReportDetailView from './ScheduledReportDetailView';

export default function ScheduledReports() {
    const [pageView, setPageView] = useState<'list' | 'detail'>('list');
    const [selectedSchedule, setSelectedSchedule] = useState<ScheduledReport | null>(null);
    const [search, setSearch] = useState('');
    const [freqFilter, setFreqFilter] = useState<ScheduleFreq | 'All'>('All');
    const [data, setData] = useState(SCHEDULES);

    const filtered = useMemo(() => data.filter(s =>
        (freqFilter === 'All' || s.frequency === freqFilter) &&
        (!search || s.name.toLowerCase().includes(search.toLowerCase()) || s.module.toLowerCase().includes(search.toLowerCase()))
    ), [search, freqFilter, data]);

    const handleToggleStatus = (id: string, current: ScheduleStatus) => {
        setData(prev => prev.map(s => {
            if (s.id !== id) return s;
            if (current === 'Active') return { ...s, status: 'Paused', nextRun: 'Paused' };
            if (current === 'Paused' || current === 'Failed') return { ...s, status: 'Active', nextRun: 'Resumed' };
            return s;
        }));
    };

    const handleDelete = (id: string) => {
        setData(prev => prev.filter(s => s.id !== id));
    };

    const kpis = [
        { l: 'Total Schedules', v: data.length.toString(), delta: '+2 this week', up: true, grad: 'from-blue-600 to-indigo-700', icon: <Calendar size={14} /> },
        { l: 'Active Jobs', v: data.filter(s => s.status === 'Active').length.toString(), delta: 'Running normally', up: true, grad: 'from-emerald-500 to-teal-600', icon: <Activity size={14} /> },
        { l: 'Failed Runs', v: data.filter(s => s.status === 'Failed').length.toString(), delta: 'Needs attention', up: false, grad: 'from-rose-500 to-red-700', icon: <AlertTriangle size={14} /> },
        { l: 'Total Outputs (30d)', v: '1,428', delta: '+12% vs last month', up: true, grad: 'from-amber-500 to-orange-600', icon: <FileText size={14} /> },
    ];

    if (pageView === 'detail' && selectedSchedule) {
        return <ScheduledReportDetailView schedule={selectedSchedule} onBack={() => setPageView('list')} />;
    }

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <BarChart2 size={11} />
                        <span className="font-medium text-slate-500">Reports &amp; Analytics</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Scheduled Reports</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                            <Clock size={18} />
                        </div>
                        Scheduled Reports
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        Manage all automated reporting, frequencies, and delivery channels.
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <Settings size={13} /> Delivery Server
                    </motion.button>
                </div>
            </motion.div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {kpis.map((k, i) => (
                    <motion.div key={k.l} {...fd(0.05 + i * 0.05)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-5">
                        <div className="flex items-center justify-between mb-4">
                            <div className={cn('w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.grad)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600')}>
                                {k.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />} {k.delta}
                            </span>
                        </div>
                        <p className="text-2xl font-black text-slate-800 dark:text-white leading-tight">{k.v}</p>
                        <p className="text-xs text-slate-400 uppercase tracking-wide mt-1 font-semibold">{k.l}</p>
                    </motion.div>
                ))}
            </div>

            {/* Analytics Row */}
            <motion.div {...fd(0.16)} className="grid lg:grid-cols-3 gap-4">
                {/* Area Chart: Run Trends */}
                <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Run Execution Trends</p>
                            <p className="text-[11px] text-slate-400">Successful vs Failed deliveries (Last 7 Days)</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full border border-emerald-500 bg-emerald-100" /><span className="text-[10px] text-slate-400">Success</span></div>
                            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full border border-rose-500 bg-rose-100" /><span className="text-[10px] text-slate-400">Failed</span></div>
                        </div>
                    </div>
                    <div className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={RUN_TRENDS} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gSuccess" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gFailed" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <RechartsTooltip content={<Tip />} />
                                <Area dataKey="success" name="Success" stroke="#10b981" strokeWidth={2} fill="url(#gSuccess)" />
                                <Area dataKey="failed" name="Failed" stroke="#ef4444" strokeWidth={2} fill="url(#gFailed)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Donut & Bar Combo */}
                <div className="space-y-4">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 h-[140px] flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Frequency Distribution</p>
                            <p className="text-[11px] text-slate-400 mb-2">Active schedules</p>
                            <div className="space-y-1">
                                {FREQ_DIST.slice(0, 3).map(f => (
                                    <div key={f.name} className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: f.fill }} />
                                        <span className="text-[10px] text-slate-500">{f.name}</span>
                                        <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 ml-auto">{f.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="w-[100px] h-[100px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={FREQ_DIST} cx="50%" cy="50%" innerRadius={30} outerRadius={46} paddingAngle={2} dataKey="value">
                                        {FREQ_DIST.map((d, i) => <Cell key={i} fill={d.fill} />)}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 h-[146px]">
                        <p className="text-xs font-bold text-slate-800 dark:text-white mb-3">Output Format Volume (MTD)</p>
                        <div className="space-y-2.5">
                            {FORMAT_DIST.slice(0, 3).map((f, i) => (
                                <div key={f.format}>
                                    <div className="flex justify-between text-[10px] mb-1.5">
                                        <span className="font-semibold text-slate-600 dark:text-slate-400">{f.format}</span>
                                        <span className="text-slate-500">{f.count}</span>
                                    </div>
                                    <div className="w-full bg-slate-100 dark:bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                                        <div className={cn("h-full rounded-full bg-blue-500")}
                                            style={{ width: `${(f.count / 120) * 100}%`, background: i === 0 ? '#1d4ed8' : i === 1 ? '#059669' : '#0ea5e9' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Main Table */}
            <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Calendar size={16} className="text-violet-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Active Schedules</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-50 dark:bg-violet-900/20 text-violet-600 font-bold">{filtered.length}</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => setSearch(e.target.value)}
                            placeholder="Search schedules..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 w-44" />
                    </div>
                    <select value={freqFilter} onChange={e => setFreqFilter(e.target.value as any)}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer">
                        {['All', 'Daily', 'Weekly', 'Monthly', 'Quarterly'].map(o => <option key={o}>{o}</option>)}
                    </select>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Report Name', 'Module', 'Frequency', 'Status', 'Next Run', 'Last Run', 'Format', 'Recipients', 'Actions'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {filtered.map((s, i) => {
                                    const st = ST_CFG[s.status];
                                    const runStCls = RUN_ST[s.lastRunStatus];
                                    return (
                                        <motion.tr key={s.id}
                                            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04 }}
                                            onClick={() => { setSelectedSchedule(s); setPageView('detail'); }}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/60 dark:hover:bg-neutral-800/30 transition-colors group cursor-pointer">
                                            <td className="py-3.5 pl-4 pr-2">
                                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{s.name}</p>
                                                <p className="text-[10px] text-slate-400">ID: {s.id}</p>
                                            </td>
                                            <td className="py-3.5 px-2">
                                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-300">{s.module}</span>
                                            </td>
                                            <td className="py-3.5 px-2">
                                                <span className="text-[10px] text-slate-500 font-medium flex items-center gap-1.5"><Calendar size={10} className="text-slate-400" /> {s.frequency}</span>
                                            </td>
                                            <td className="py-3.5 px-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', st.dot)} />{s.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-2">
                                                <span className="text-[10px] font-semibold text-violet-600 dark:text-violet-400 flex items-center gap-1.5"><Clock size={10} /> {s.nextRun}</span>
                                            </td>
                                            <td className="py-3.5 px-2 flex flex-col items-start gap-1 justify-center min-h-[48px]">
                                                <span className="text-[10px] text-slate-500 flex items-center gap-1.5"><RefreshCw size={10} className="text-slate-400" /> {s.lastRun}</span>
                                                <span className={cn('text-[9px] font-semibold px-1.5 py-0.5 rounded border flex items-center gap-1', runStCls)}>
                                                    {s.lastRunStatus === 'Success' && <CheckCircle2 size={8} />}
                                                    {s.lastRunStatus === 'Failed' && <AlertTriangle size={8} />}
                                                    {s.lastRunStatus === 'Partial' && <AlertTriangle size={8} />}
                                                    {s.lastRunStatus}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn("w-6 h-6 rounded flex items-center justify-center text-[8px] font-black text-white shadow-sm",
                                                        s.format === 'PDF' ? 'bg-rose-500' : s.format === 'Excel' ? 'bg-emerald-500' : 'bg-blue-500')}>
                                                        {s.format}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="max-w-[80px] w-full h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full bg-slate-300 dark:bg-slate-600 rounded-full" style={{ width: `${Math.min(100, s.recipients * 5)}%` }} />
                                                    </div>
                                                    <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1"><Mail size={10} /> {s.recipients}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-2 pr-4">
                                                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={(e) => { e.stopPropagation(); handleToggleStatus(s.id, s.status); }} title={s.status === 'Active' ? 'Pause Schedule' : 'Resume Schedule'}
                                                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all">
                                                        {s.status === 'Active' ? <Pause size={12} /> : <Play size={12} />}
                                                    </button>
                                                    <button onClick={(e) => { e.stopPropagation(); setSelectedSchedule(s); setPageView('detail'); }} title="Edit Schedule Configuration"
                                                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-amber-50 hover:text-amber-600 transition-all">
                                                        <Edit3 size={12} />
                                                    </button>
                                                    <button onClick={(e) => { e.stopPropagation(); handleDelete(s.id); }} title="Delete Schedule"
                                                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-all">
                                                        <Trash2 size={12} />
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
                {filtered.length === 0 && (
                    <div className="py-16 text-center">
                        <Calendar size={28} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No schedules match your filters</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
