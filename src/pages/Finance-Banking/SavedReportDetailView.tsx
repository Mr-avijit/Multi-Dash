import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, ChevronRight, Play, Download, Copy, Trash2, Eye,
    Star, CheckCircle2, Clock, Layers, Activity, Calendar,
    Share2, Settings, RefreshCw, FileText, BarChart2, TrendingUp,
    AlertTriangle, Bell, Send, Edit3, Shield
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, LineChart, Line
} from 'recharts';

export interface SavedReport {
    id: string; name: string; category: string; status: string;
    lastRun: string; schedule: string; rows: number; createdBy: string; starred: boolean;
}

interface Props { report: SavedReport; onBack: () => void; }
type TabKey = 'overview' | 'preview' | 'schedule' | 'share';

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const CAT_COLOR: Record<string, string> = {
    Loans: '#1d4ed8', Cards: '#7c3aed', Compliance: '#059669',
    Branches: '#f59e0b', Customers: '#0ea5e9', AML: '#ef4444', Custom: '#64748b',
};
const ST_CFG: Record<string, { badge: string; dot: string }> = {
    Ready: { badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
    Scheduled: { badge: 'bg-blue-50 text-blue-700 border-blue-200', dot: 'bg-blue-500' },
    Draft: { badge: 'bg-slate-100 text-slate-500 border-slate-200', dot: 'bg-slate-400' },
    Running: { badge: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500 animate-pulse' },
};

const PREVIEW_TREND = [
    { m: 'Sep', v: 4820 }, { m: 'Oct', v: 5340 }, { m: 'Nov', v: 4980 },
    { m: 'Dec', v: 6120 }, { m: 'Jan', v: 5720 }, { m: 'Feb', v: 6480 },
];
const PREVIEW_BAR = [
    { branch: 'Mumbai', val: 2840 }, { branch: 'Delhi', val: 2190 },
    { branch: 'Blore', val: 1890 }, { branch: 'Hyd', val: 1240 },
    { branch: 'Chennai', val: 980 }, { branch: 'Pune', val: 720 },
];

const MOCK_RUNS = [
    { date: '05 Mar 2025 08:30', status: 'Success', rows: 12480, duration: '4.2s', by: 'Scheduled' },
    { date: '01 Mar 2025 08:30', status: 'Success', rows: 12210, duration: '3.9s', by: 'Scheduled' },
    { date: '22 Feb 2025 10:14', status: 'Success', rows: 11980, duration: '4.1s', by: 'Manual' },
    { date: '15 Feb 2025 08:30', status: 'Failed', rows: 0, duration: '—', by: 'Scheduled' },
    { date: '01 Feb 2025 08:30', status: 'Success', rows: 11740, duration: '3.8s', by: 'Scheduled' },
];

const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40';

export default function SavedReportDetailView({ report, onBack }: Props) {
    const [tab, setTab] = useState<TabKey>('overview');
    const [starred, setStarred] = useState(report.starred);
    const [running, setRunning] = useState(false);
    const [runDone, setRunDone] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [scheduleFreq, setScheduleFreq] = useState(report.schedule === 'None' ? 'On-demand' : report.schedule);
    const [emailTo, setEmailTo] = useState('');
    const [notifySaved, setNotifySaved] = useState(false);
    const [copied, setCopied] = useState(false);

    const color = CAT_COLOR[report.category] ?? '#1d4ed8';
    const st = ST_CFG[report.status] ?? ST_CFG['Draft'];

    const TABS: { key: TabKey; label: string }[] = [
        { key: 'overview', label: 'Overview' },
        { key: 'preview', label: 'Data Preview' },
        { key: 'schedule', label: 'Schedule' },
        { key: 'share', label: 'Share & Export' },
    ];

    const handleRun = () => {
        setRunning(true); setRunDone(false);
        setTimeout(() => { setRunning(false); setRunDone(true); }, 2400);
    };
    const handleCopy = () => { setCopied(true); setTimeout(() => setCopied(false), 2000); };
    const handleSaveSchedule = () => { setNotifySaved(true); setTimeout(() => setNotifySaved(false), 2000); };

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-300 shadow-sm transition-all">
                        <ArrowLeft size={16} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                            <span className="hover:text-blue-600 cursor-pointer" onClick={onBack}>Custom Report Builder</span>
                            <ChevronRight size={11} /><span className="font-semibold text-slate-700 dark:text-slate-300">Report Detail</span>
                        </div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: color }}><FileText size={13} /></div>
                            {report.name}
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={() => setStarred(v => !v)} className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 flex items-center justify-center hover:border-amber-300 transition-all">
                        <Star size={14} className={cn(starred ? 'fill-amber-400 text-amber-400' : 'text-slate-300')} />
                    </button>
                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1', st.badge)}>
                        <div className={cn('w-1 h-1 rounded-full', st.dot)} />{report.status}
                    </span>
                    <span className="text-[10px] font-black px-2.5 py-1 rounded-full text-white" style={{ background: color }}>{report.category}</span>
                    <button onClick={handleCopy} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                        {copied ? <><CheckCircle2 size={12} className="text-emerald-500" /> Copied!</> : <><Copy size={12} /> Clone</>}
                    </button>
                    <button onClick={handleRun} disabled={running}
                        className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md transition-all disabled:opacity-60"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>
                        {running ? <RefreshCw size={12} className="animate-spin" /> : <Play size={12} />}
                        {running ? 'Running…' : 'Run Now'}
                    </button>
                </div>
            </motion.div>

            {/* Run success banner */}
            <AnimatePresence>
                {runDone && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-emerald-200 bg-emerald-50 dark:bg-emerald-900/10">
                        <CheckCircle2 size={15} className="text-emerald-600" />
                        <p className="text-xs font-semibold text-emerald-700">Report ran successfully — {report.rows.toLocaleString()} rows processed in 4.2s</p>
                        <button className="ml-auto flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700"><Download size={12} />Download</button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hero Banner */}
            <motion.div {...fd(0.05)} className="relative rounded-2xl overflow-hidden shadow-xl p-6"
                style={{ background: `linear-gradient(135deg, ${color}, ${color}bb)`, minHeight: 120 }}>
                <div className="grid sm:grid-cols-4 gap-4 relative z-10">
                    <div className="sm:col-span-2">
                        <p className="text-white/70 text-xs mb-1">{report.category} Module · {report.schedule} run</p>
                        <p className="text-white font-black text-lg leading-tight">{report.name}</p>
                        <p className="text-white/70 text-xs mt-2">Created by <span className="font-semibold text-white">{report.createdBy}</span></p>
                    </div>
                    {[
                        { l: 'Last Run', v: report.lastRun !== '—' ? report.lastRun : 'Never' },
                        { l: 'Data Rows', v: report.rows > 0 ? report.rows.toLocaleString() : 'N/A' },
                        { l: 'Schedule', v: report.schedule },
                    ].map(k => (
                        <div key={k.l} className="text-right">
                            <p className="text-white/70 text-xs">{k.l}</p>
                            <p className="text-white font-black text-base">{k.v}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* KPI Strip */}
            <motion.div {...fd(0.08)} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Total Runs', v: '18', c: 'text-slate-800 dark:text-white' },
                    { l: 'Success Rate', v: '94.4%', c: 'text-emerald-600' },
                    { l: 'Avg Duration', v: '4.0s', c: 'text-blue-600' },
                    { l: 'Next Run', v: report.schedule !== 'None' ? '01 Apr 2025' : 'On-demand', c: 'text-violet-600' },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">{k.l}</p>
                        <p className={cn('text-lg font-black', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* Tabs */}
            <motion.div {...fd(0.1)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit overflow-x-auto">
                {TABS.map(t => (
                    <button key={t.key} onClick={() => setTab(t.key)}
                        className={cn('px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            tab === t.key ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {t.label}
                    </button>
                ))}
            </motion.div>

            {/* OVERVIEW */}
            {tab === 'overview' && (
                <motion.div {...fd(0.12)} className="space-y-5">
                    <div className="grid lg:grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Output Trend — Last 6 Months</p>
                            <div className="h-[180px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={PREVIEW_TREND} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor={color} stopOpacity={0.18} />
                                                <stop offset="95%" stopColor={color} stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip />
                                        <Area dataKey="v" name="Rows" stroke={color} strokeWidth={2.5} fill="url(#gArea)" dot={{ fill: color, r: 3 }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Branch Distribution</p>
                            <div className="h-[180px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={PREVIEW_BAR} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="branch" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip />
                                        <Bar dataKey="val" name="Value" fill={color} radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Report Configuration</p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {[
                                { l: 'Report Name', v: report.name }, { l: 'Module', v: report.category },
                                { l: 'Status', v: report.status }, { l: 'Schedule', v: report.schedule },
                                { l: 'Created By', v: report.createdBy }, { l: 'Last Run', v: report.lastRun || 'Never' },
                                { l: 'Total Rows', v: report.rows > 0 ? report.rows.toLocaleString() : 'N/A' },
                                { l: 'Columns', v: '14 fields' }, { l: 'Output Format', v: 'PDF, Excel' },
                            ].map(r => (
                                <div key={r.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{r.l}</p>
                                    <p className="text-xs font-bold text-slate-800 dark:text-white">{r.v}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* Run History */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Run History</p>
                        <div className="space-y-2">
                            {MOCK_RUNS.map((r, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <div className={cn('w-2 h-2 rounded-full flex-shrink-0', r.status === 'Success' ? 'bg-emerald-500' : 'bg-rose-500')} />
                                    <span className="text-[10px] font-mono text-slate-500 flex-shrink-0">{r.date}</span>
                                    <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded', r.status === 'Success' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600')}>{r.status}</span>
                                    <span className="text-[10px] text-slate-500">{r.rows > 0 ? r.rows.toLocaleString() + ' rows' : '—'}</span>
                                    <span className="text-[10px] text-slate-400">Duration: {r.duration}</span>
                                    <span className="ml-auto text-[10px] text-slate-400">{r.by}</span>
                                    {r.status === 'Success' && <button className="w-5 h-5 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500 hover:bg-blue-100 transition-all"><Download size={10} /></button>}
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* Danger Zone */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-rose-100 dark:border-rose-900/30 shadow-sm p-5">
                        <p className="text-sm font-bold text-rose-600 mb-3 flex items-center gap-2"><AlertTriangle size={14} /> Danger Zone</p>
                        <div className="flex flex-wrap gap-3">
                            <button onClick={() => setDeleting(true)}
                                className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition-all">
                                <Trash2 size={13} /> Delete Report
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">
                                <Edit3 size={13} /> Edit Configuration
                            </button>
                        </div>
                        <AnimatePresence>
                            {deleting && (
                                <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                    className="mt-4 p-4 rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-900/10">
                                    <p className="text-xs font-bold text-rose-700 mb-3">Are you sure you want to delete <strong>"{report.name}"</strong>? This action cannot be undone.</p>
                                    <div className="flex gap-2">
                                        <button onClick={onBack} className="px-4 py-2 text-xs font-black rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition-all">Yes, Delete</button>
                                        <button onClick={() => setDeleting(false)} className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            )}

            {/* DATA PREVIEW */}
            {tab === 'preview' && (
                <motion.div {...fd(0.1)} className="space-y-4">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-neutral-800">
                            <div>
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Data Preview</p>
                                <p className="text-[11px] text-slate-400">Showing first 10 rows of {report.rows > 0 ? report.rows.toLocaleString() : '0'} total — last run {report.lastRun}</p>
                            </div>
                            <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl text-white" style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>
                                <Download size={12} /> Export Full Dataset
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-max">
                                <thead>
                                    <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                        {['#', 'ID', 'Name', 'Category', 'Status', 'Value', 'Branch', 'Date', 'Rate %', 'Flag'].map(h => (
                                            <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 px-4 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {[...Array(10)].map((_, i) => (
                                        <tr key={i} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/40 dark:hover:bg-neutral-800/20 transition-colors">
                                            <td className="py-3 px-4 text-[10px] text-slate-400">{i + 1}</td>
                                            <td className="py-3 px-4"><span className="font-mono text-[10px] bg-slate-50 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-slate-500">{report.category.slice(0, 1)}{String(1000 + i).padStart(5, '0')}</span></td>
                                            <td className="py-3 px-4"><div className="h-2.5 w-24 rounded bg-slate-100 dark:bg-neutral-700 animate-pulse" /></td>
                                            <td className="py-3 px-4"><span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: color + '18', color }}>{report.category}</span></td>
                                            <td className="py-3 px-4"><div className="h-2.5 w-14 rounded bg-emerald-100 dark:bg-emerald-900/20 animate-pulse" /></td>
                                            <td className="py-3 px-4"><div className="h-2.5 w-16 rounded bg-slate-100 dark:bg-neutral-700 animate-pulse" /></td>
                                            <td className="py-3 px-4"><div className="h-2.5 w-20 rounded bg-slate-100 dark:bg-neutral-700 animate-pulse" /></td>
                                            <td className="py-3 px-4"><div className="h-2.5 w-18 rounded bg-slate-100 dark:bg-neutral-700 animate-pulse" /></td>
                                            <td className="py-3 px-4"><div className="h-2.5 w-10 rounded bg-slate-100 dark:bg-neutral-700 animate-pulse" /></td>
                                            <td className="py-3 px-4"><div className={cn('w-2 h-2 rounded-full', i % 5 === 0 ? 'bg-rose-400' : 'bg-emerald-400')} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="p-4 border-t border-slate-100 dark:border-neutral-800 text-[11px] text-slate-400 text-center">
                            Showing 10 of {report.rows > 0 ? report.rows.toLocaleString() : 'N/A'} rows · Run report to refresh data
                        </div>
                    </div>
                </motion.div>
            )}

            {/* SCHEDULE */}
            {tab === 'schedule' && (
                <motion.div {...fd(0.1)} className="space-y-4">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-5">Schedule Configuration</p>
                        <div className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Run Frequency</label>
                                    <select className={inputCls} value={scheduleFreq} onChange={e => setScheduleFreq(e.target.value)}>
                                        {['On-demand', 'Daily', 'Weekly', 'Monthly', 'Quarterly'].map(o => <option key={o}>{o}</option>)}
                                    </select></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Run Time</label>
                                    <input type="time" className={inputCls} defaultValue="08:30" /></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Start From</label>
                                    <input type="date" className={inputCls} defaultValue="2025-04-01" /></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Output Format</label>
                                    <select className={inputCls}>{['PDF', 'Excel', 'CSV', 'JSON'].map(o => <option key={o}>{o}</option>)}</select></div>
                            </div>
                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Notify Recipients</label>
                                <input className={inputCls} placeholder="email@bank.com, email2@bank.com" /></div>
                            <div className="flex justify-end gap-3">
                                <button onClick={handleSaveSchedule} className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>
                                    <Bell size={13} /> Save Schedule
                                </button>
                            </div>
                            <AnimatePresence>
                                {notifySaved && (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                        className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                                        <CheckCircle2 size={13} /> Schedule saved — next run: {scheduleFreq === 'On-demand' ? 'Manual only' : '01 Apr 2025 08:30'}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* SHARE & EXPORT */}
            {tab === 'share' && (
                <motion.div {...fd(0.1)} className="space-y-4">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-5">Export Options</p>
                        <div className="grid sm:grid-cols-2 gap-3 mb-5">
                            {[
                                { fmt: 'PDF Report', icon: <FileText size={18} />, desc: 'Charts + tables, print-ready', c: '#ef4444' },
                                { fmt: 'Excel Workbook', icon: <BarChart2 size={18} />, desc: 'Multiple sheets, formulas', c: '#059669' },
                                { fmt: 'CSV Data', icon: <TrendingUp size={18} />, desc: 'Raw data, UTF-8 encoded', c: '#0ea5e9' },
                                { fmt: 'JSON', icon: <Activity size={18} />, desc: 'Structured, API-ready', c: '#7c3aed' },
                            ].map(f => (
                                <button key={f.fmt} className="flex items-center gap-3 p-4 rounded-2xl border border-slate-100 dark:border-neutral-800 hover:border-slate-200 hover:shadow-md text-left transition-all group">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: f.c }}>{f.icon}</div>
                                    <div className="flex-1">
                                        <p className="text-xs font-bold text-slate-800 dark:text-white">{f.fmt}</p>
                                        <p className="text-[10px] text-slate-400">{f.desc}</p>
                                    </div>
                                    <Download size={14} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                                </button>
                            ))}
                        </div>
                        <div className="border-t border-slate-100 dark:border-neutral-800 pt-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Share via Email</p>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="sm:col-span-2"><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Recipients</label>
                                    <input className={inputCls} value={emailTo} onChange={e => setEmailTo(e.target.value)} placeholder="email@bank.com, manager@bank.com" /></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Format</label>
                                    <select className={inputCls}>{['PDF', 'Excel', 'CSV'].map(o => <option key={o}>{o}</option>)}</select></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Message (Optional)</label>
                                    <input className={inputCls} placeholder="Custom message..." /></div>
                            </div>
                            <div className="flex justify-end mt-4">
                                <button className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>
                                    <Send size={13} /> Send Report
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
