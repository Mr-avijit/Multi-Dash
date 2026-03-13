import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, Calendar, Clock, CheckCircle2, AlertTriangle, FileText,
    Play, Pause, Edit3, Trash2, Mail, Download, RefreshCw,
    BarChart2, Activity, Settings, Users, Server, FileJson,
    Check, X, Shield, Lock
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
    ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';
import { ScheduledReport } from './ScheduledReports';

/* ─── Mock Data for Detail View ─── */
const RUN_HISTORY = [
    { date: 'Today, 18:00', status: 'Success', duration: '45s', rows: 1240 },
    { date: 'Yesterday, 18:00', status: 'Success', duration: '42s', rows: 1235 },
    { date: '04 Mar, 18:00', status: 'Failed', duration: '12s', rows: 0, error: 'DB Connection Timeout' },
    { date: '03 Mar, 18:00', status: 'Success', duration: '48s', rows: 1210 },
    { date: '02 Mar, 18:00', status: 'Partial', duration: '55s', rows: 1190, error: 'Missing KYC data for 3 rows' },
    { date: '01 Mar, 18:00', status: 'Success', duration: '41s', rows: 1185 },
];

const PERFORMANCE_DATA = [
    { run: 'Run 1', duration: 41 }, { run: 'Run 2', duration: 55 },
    { run: 'Run 3', duration: 48 }, { run: 'Run 4', duration: 12 },
    { run: 'Run 5', duration: 42 }, { run: 'Run 6', duration: 45 },
];

const RECIPIENTS = [
    { name: 'Sarah Connor', email: 'sarah.c@bank.com', role: 'Treasury Head', type: 'To' },
    { name: 'John Smith', email: 'jsmith@bank.com', role: 'Risk Analyst', type: 'To' },
    { name: 'Compliance Team', email: 'compliance.dl@bank.com', role: 'Group', type: 'Cc' },
    { name: 'Audit Logging', email: 'audit.sys@bank.com', role: 'System API', type: 'Bcc' },
];

const ST_CFG: Record<string, { badge: string; dot: string; icon: any }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', icon: CheckCircle2 },
    Paused: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400', icon: Pause },
    Failed: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]', icon: AlertTriangle },
};

const RUN_ST: Record<string, string> = {
    Success: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800',
    Failed: 'text-rose-600 bg-rose-50 dark:bg-rose-900/10 border-rose-200 dark:border-rose-800',
    Partial: 'text-amber-600 bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800',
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

export default function ScheduledReportDetailView({ schedule, onBack }: { schedule: ScheduledReport, onBack: () => void }) {
    const [tab, setTab] = useState<'overview' | 'configuration' | 'delivery'>('overview');
    const stConfig = ST_CFG[schedule.status];
    const StIcon = stConfig.icon;

    return (
        <div className="space-y-6 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header / Hero */}
            <motion.div {...fd(0)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden relative">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-violet-500/10 via-blue-500/5 to-transparent rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
                <div className="p-6 relative z-10">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                        <div>
                            <button onClick={onBack}
                                className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors mb-3">
                                <ArrowLeft size={14} /> Back to Schedules
                            </button>
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-2xl font-black text-slate-900 dark:text-white">{schedule.name}</h1>
                                <span className={cn('text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', stConfig.badge)}>
                                    <div className={cn('w-1.5 h-1.5 rounded-full', stConfig.dot)} />
                                    {schedule.status}
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-xs">
                                <span className="text-slate-500 flex items-center gap-1.5"><FileText size={13} className="text-slate-400" /> ID: {schedule.id}</span>
                                <span className="text-slate-300 dark:text-neutral-700">|</span>
                                <span className="text-slate-500 flex items-center gap-1.5"><Server size={13} className="text-slate-400" /> Module: <span className="font-semibold text-slate-700 dark:text-slate-300">{schedule.module}</span></span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="h-9 px-4 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all font-semibold text-xs flex items-center gap-2">
                                <Edit3 size={14} /> Edit Schedule
                            </button>
                            <button className="h-9 px-4 rounded-xl text-white font-semibold text-xs flex items-center gap-2 shadow-md transition-all hover:scale-105"
                                style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>
                                <Play size={14} className="fill-white" /> Force Run Now
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                        {[
                            { l: 'Frequency', v: schedule.frequency, icon: <Calendar size={14} className="text-blue-500" /> },
                            { l: 'Next Run', v: schedule.nextRun, icon: <Clock size={14} className="text-violet-500" /> },
                            { l: 'Last Run', v: schedule.lastRun, icon: <RefreshCw size={14} className="text-emerald-500" /> },
                            { l: 'Format', v: schedule.format, icon: <FileJson size={14} className="text-orange-500" /> },
                        ].map((k, i) => (
                            <div key={i} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-3 border border-slate-100 dark:border-neutral-800">
                                <div className="flex items-center gap-2 mb-1">
                                    {k.icon}
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{k.l}</span>
                                </div>
                                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{k.v}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-t border-slate-100 dark:border-neutral-800 px-6">
                    {(['overview', 'configuration', 'delivery'] as const).map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn("px-4 py-3 text-xs font-bold capitalize transition-all border-b-2",
                                tab === t ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300")}>
                            {t}
                        </button>
                    ))}
                </div>
            </motion.div>

            {tab === 'overview' && (
                <div className="grid lg:grid-cols-3 gap-6">
                    <motion.div {...fd(0.1)} className="lg:col-span-2 space-y-6">
                        {/* Performance Chart */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <div className="flex items-center gap-2 mb-6">
                                <Activity size={16} className="text-violet-500" />
                                <h3 className="text-sm font-bold text-slate-800 dark:text-white">Execution Performance (Seconds)</h3>
                            </div>
                            <div className="h-[220px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={PERFORMANCE_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="gDur" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="run" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <RechartsTooltip content={<Tip />} />
                                        <Area dataKey="duration" name="Duration (s)" type="monotone" stroke="#8b5cf6" strokeWidth={3} fill="url(#gDur)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Recent History Table */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-0 overflow-hidden">
                            <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <Clock size={16} className="text-blue-500" />
                                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">Recent Run History</h3>
                                </div>
                                <button className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">View Complete Logs</button>
                            </div>
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 dark:bg-neutral-800/50">
                                    <tr>
                                        {['Date / Time', 'Status', 'Duration', 'Rows Processed', 'Message'].map(h => (
                                            <th key={h} className="text-[10px] uppercase font-bold text-slate-400 py-3 px-5 tracking-wider">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {RUN_HISTORY.map((h, i) => (
                                        <tr key={i} className="border-b border-slate-100 dark:border-neutral-800 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/20 transition-colors">
                                            <td className="py-3 px-5 text-xs font-semibold text-slate-700 dark:text-slate-300">{h.date}</td>
                                            <td className="py-3 px-5">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded border inline-flex items-center gap-1', RUN_ST[h.status])}>
                                                    {h.status === 'Success' ? <CheckCircle2 size={10} /> : <AlertTriangle size={10} />}
                                                    {h.status}
                                                </span>
                                            </td>
                                            <td className="py-3 px-5 text-xs text-slate-500 font-medium">{h.duration}</td>
                                            <td className="py-3 px-5 text-xs font-semibold text-slate-600 dark:text-slate-400">{h.rows.toLocaleString()}</td>
                                            <td className="py-3 px-5 text-xs text-rose-500">{h.error || '-'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>

                    {/* Sidebar */}
                    <motion.div {...fd(0.2)} className="space-y-6">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                                <Settings size={16} className="text-slate-400" /> Quick Diagnostics
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-xs">
                                    <span className="text-slate-500">Database Connection</span>
                                    <span className="flex items-center gap-1 font-bold text-emerald-600"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Healthy</span>
                                </div>
                                <div className="flex justify-between items-center text-xs">
                                    <span className="text-slate-500">SMTP Server</span>
                                    <span className="flex items-center gap-1 font-bold text-emerald-600"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Online</span>
                                </div>
                                <div className="flex justify-between items-center text-xs">
                                    <span className="text-slate-500">Last Target Table Sync</span>
                                    <span className="font-semibold text-slate-700 dark:text-slate-300">2 mins ago</span>
                                </div>
                                <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800 mt-2">
                                    <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">All systems operational for scheduled run.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl shadow-md p-5 text-white relative overflow-hidden">
                            <div className="absolute -right-6 -top-6 text-white/10">
                                <Shield size={100} />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-sm font-bold mb-1">Security & Access</h3>
                                <p className="text-xs text-indigo-100 mb-4 leading-relaxed">This report contains sensitive PII data and is encrypted at rest.</p>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-xs font-medium text-white">
                                        <Check size={14} className="text-emerald-300" /> Row-Level Security Enforeced
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-medium text-white">
                                        <Check size={14} className="text-emerald-300" /> Password Protected Output
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}

            {tab === 'configuration' && (
                <motion.div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6 max-w-3xl">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Report Parameters</h3>
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Data Source Base</label>
                                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 dark:bg-neutral-800 dark:border-neutral-700 text-sm font-semibold text-slate-700 dark:text-slate-300">
                                    VIEW_MASTER_LOAN_PORTFOLIO_V2
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Time Window Filter</label>
                                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 dark:bg-neutral-800 dark:border-neutral-700 text-sm font-semibold text-slate-700 dark:text-slate-300">
                                    Trailing 30 Days (Dynamic)
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Applied Static Filters (3)</label>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-neutral-800">
                                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">ACCOUNT_STATUS</span>
                                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">EQUALS 'Active'</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-neutral-800">
                                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">RISK_RATING</span>
                                    <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded-md">IN ('High', 'Critical')</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-neutral-800">
                                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">BRANCH_REGION</span>
                                    <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded-md">NOT NULL</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-neutral-800">
                            <button className="h-9 px-4 rounded-xl text-white font-semibold text-xs flex items-center gap-2 shadow-md hover:bg-slate-800 dark:hover:bg-slate-700 bg-slate-900 transition-all">
                                <Edit3 size={14} /> Edit Parameters
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}

            {tab === 'delivery' && (
                <div className="grid lg:grid-cols-2 gap-6">
                    <motion.div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <Users size={16} className="text-blue-500" /> Recipient List ({schedule.recipients})
                            </h3>
                            <button className="text-xs font-bold text-blue-600 hover:underline">Manage List</button>
                        </div>
                        <div className="space-y-3">
                            {RECIPIENTS.map((r, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center font-bold text-xs uppercase">
                                            {r.name.slice(0, 2)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{r.name}</p>
                                            <p className="text-[11px] text-slate-400 font-medium tracking-wide">{r.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 text-slate-500 uppercase tracking-widest">{r.type}</span>
                                        <span className="text-[10px] text-slate-400">{r.role}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-4 py-2 border-2 border-dashed border-slate-200 dark:border-neutral-700 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                            + Add New Recipient
                        </button>
                    </motion.div>

                    <motion.div {...fd(0.2)} className="space-y-6">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                                <FileJson size={16} className="text-orange-500" /> Output Format
                            </h3>
                            <div className="flex items-center p-4 rounded-xl border-2 border-blue-500 bg-blue-50/50 dark:bg-blue-900/10 mb-4 cursor-pointer">
                                <div className="w-10 h-10 rounded-lg bg-blue-500 text-white flex items-center justify-center font-black mr-4 shadow-md">
                                    {schedule.format}
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold text-blue-800 dark:text-blue-300">{schedule.format} Export</p>
                                    <p className="text-[11px] text-blue-600/70 font-medium">Standard formatted report table with charts.</p>
                                </div>
                                <CheckCircle2 size={18} className="text-blue-500" />
                            </div>
                            <div className="grid grid-cols-2 gap-3 opacity-50">
                                <div className="p-3 rounded-xl border border-slate-200 dark:border-neutral-700 text-center cursor-not-allowed hidden"></div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                                <Mail size={16} className="text-emerald-500" /> Delivery Method
                            </h3>
                            <div className="space-y-1 mt-2">
                                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800/50 cursor-pointer">
                                    <input type="radio" name="del" checked readOnly className="text-blue-600 focus:ring-blue-500 disabled" />
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Email Attachment</p>
                                        <p className="text-[10px] text-slate-500">Sends directly to recipient inbox</p>
                                    </div>
                                </label>
                                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-neutral-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors">
                                    <input type="radio" name="del" className="text-blue-600 focus:ring-blue-500 disabled" />
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">SFTP Transfer</p>
                                        <p className="text-[10px] text-slate-500">Push to secure location</p>
                                    </div>
                                    <Lock size={12} className="text-slate-400 ml-auto" />
                                </label>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
