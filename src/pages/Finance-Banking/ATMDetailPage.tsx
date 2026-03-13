import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    CreditCard, ArrowLeft, ChevronRight, MapPin, Building2,
    Wifi, WifiOff, AlertTriangle, CheckCircle2, RefreshCw,
    Download, Clock, Shield, Zap, Bell, Wrench, Activity,
    FileText, Settings, BarChart3, TrendingUp, Calendar, X
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

export interface ATMFull {
    id: string; branchId: string; branchName: string; city: string; region: string;
    location: string; model: string; status: 'online' | 'offline' | 'maintenance' | 'low-cash';
    cashLevel: number; dailyTx: number; weeklyTx: number;
    lastRefill: string; nextRefill: string; uptime: number;
    errorCode: string | null; lastMaintenance: string; installedYear: number;
}

interface Props { atm: ATMFull; onBack: () => void; }
type Tab = 'overview' | 'transactions' | 'maintenance' | 'actions';

const STATUS_CFG: Record<string, { label: string; dot: string; badge: string; color: string }> = {
    online: { label: 'Online', dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400', color: '#10b981' },
    offline: { label: 'Offline', dot: 'bg-rose-500 animate-pulse', badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-900/20 dark:text-rose-400', color: '#ef4444' },
    maintenance: { label: 'Maintenance', dot: 'bg-indigo-500 animate-pulse', badge: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400', color: '#6366f1' },
    'low-cash': { label: 'Low Cash', dot: 'bg-amber-500 animate-pulse', badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400', color: '#f59e0b' },
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const ChartTip = ({ active, payload, label }: any) => {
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

function CashBar({ level }: { level: number }) {
    const color = level > 50 ? '#10b981' : level > 20 ? '#f59e0b' : '#ef4444';
    return (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-2.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full" initial={{ width: 0 }}
                    animate={{ width: `${level}%` }} transition={{ duration: 0.9 }}
                    style={{ background: color }} />
            </div>
            <span className="text-sm font-black w-10 text-right" style={{ color }}>{level}%</span>
        </div>
    );
}

const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 transition-all';

export default function ATMDetailPage({ atm, onBack }: Props) {
    const [tab, setTab] = useState<Tab>('overview');
    const [actionDone, setActionDone] = useState<string | null>(null);

    const sc = STATUS_CFG[atm.status];
    const color = sc.color;

    // Generate realistic hourly tx data
    const hourlyTx = Array.from({ length: 24 }, (_, h) => ({
        h: `${h.toString().padStart(2, '0')}:00`,
        tx: h < 6 ? Math.round(Math.random() * 5 + 2) :
            h < 9 ? Math.round(Math.random() * 20 + 10) :
                h < 13 ? Math.round(Math.random() * 30 + 20) :
                    h < 17 ? Math.round(Math.random() * 25 + 15) :
                        h < 21 ? Math.round(Math.random() * 35 + 25) :
                            Math.round(Math.random() * 10 + 5),
    }));

    const weeklyTx = [
        { d: 'Mon', tx: Math.round(atm.weeklyTx * 0.13) },
        { d: 'Tue', tx: Math.round(atm.weeklyTx * 0.14) },
        { d: 'Wed', tx: Math.round(atm.weeklyTx * 0.16) },
        { d: 'Thu', tx: Math.round(atm.weeklyTx * 0.14) },
        { d: 'Fri', tx: Math.round(atm.weeklyTx * 0.18) },
        { d: 'Sat', tx: Math.round(atm.weeklyTx * 0.15) },
        { d: 'Sun', tx: Math.round(atm.weeklyTx * 0.1) },
    ];

    const uptimeTrend = [
        { m: 'Sep', uptime: +(atm.uptime - 3.2).toFixed(1) },
        { m: 'Oct', uptime: +(atm.uptime - 2.4).toFixed(1) },
        { m: 'Nov', uptime: +(atm.uptime - 1.8).toFixed(1) },
        { m: 'Dec', uptime: +(atm.uptime - 1.2).toFixed(1) },
        { m: 'Jan', uptime: +(atm.uptime - 0.5).toFixed(1) },
        { m: 'Feb', uptime: atm.uptime },
    ];

    const maintenanceHistory = [
        { date: atm.lastMaintenance, type: 'Routine Maintenance', tech: 'NCR Field Tech – Team A', result: 'Completed', status: 'ok' },
        { date: '2024-11-15', type: 'Cash Refill + Mini-Service', tech: 'Branch Staff', result: 'Completed', status: 'ok' },
        { date: '2024-09-08', type: 'Card Reader Replacement', tech: 'Vendor – CashTech Ltd', result: 'Completed', status: 'ok' },
        { date: '2024-07-02', type: 'Software Upgrade (v4.2)', tech: 'IT Team', result: 'Completed', status: 'ok' },
    ];

    const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
        { key: 'overview', label: 'Overview', icon: <Activity size={13} /> },
        { key: 'transactions', label: 'Transactions', icon: <BarChart3 size={13} /> },
        { key: 'maintenance', label: 'Maintenance', icon: <Wrench size={13} /> },
        { key: 'actions', label: 'Actions', icon: <Zap size={13} /> },
    ];

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        onClick={onBack}
                        className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 shadow-sm transition-all">
                        <ArrowLeft size={16} />
                    </motion.button>
                    <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                            <span className="cursor-pointer hover:text-indigo-600 transition-colors" onClick={onBack}>ATM Management</span>
                            <ChevronRight size={11} /><span className="font-semibold text-slate-700 dark:text-slate-300">ATM Detail</span>
                        </div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md"
                                style={{ background: `linear-gradient(135deg,${color},${color}99)` }}>
                                <CreditCard size={15} />
                            </div>
                            {atm.id}
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1', sc.badge)}>
                        <div className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{sc.label}
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600">{atm.region} Region</span>
                    {[{ l: 'Export', i: <Download size={12} /> }, { l: 'Refresh', i: <RefreshCw size={12} /> }].map(b => (
                        <button key={b.l} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                            {b.i} {b.l}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* ── Hero Banner ── */}
            <motion.div {...fd(0.04)} className="relative rounded-2xl overflow-hidden shadow-xl"
                style={{ background: `linear-gradient(135deg,${color}dd,${color}88)`, minHeight: 140 }}>
                <div className="absolute inset-0 opacity-10">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="absolute rounded-full border-2 border-white"
                            style={{ width: 70 + i * 80, height: 70 + i * 80, bottom: -30, right: -20 + i * 10, opacity: 0.6 }} />
                    ))}
                </div>
                <div className="relative p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="lg:col-span-2">
                        <p className="text-white/70 text-xs mb-1"><MapPin size={10} className="inline mr-1" />{atm.location}</p>
                        <p className="text-white font-black text-2xl mb-0.5">{atm.id}</p>
                        <p className="text-white/80 text-sm font-semibold">{atm.branchName} · {atm.city}</p>
                        <p className="text-white/70 text-xs mt-1">Model: <span className="font-bold text-white">{atm.model}</span> · Installed: <span className="font-bold text-white">{atm.installedYear}</span></p>
                    </div>
                    {[
                        { l: 'Uptime', v: `${atm.uptime}%` },
                        { l: 'Daily Txns', v: atm.dailyTx.toLocaleString('en-IN') },
                        { l: 'Cash Level', v: atm.cashLevel > 0 ? `${atm.cashLevel}%` : 'N/A' },
                    ].map(k => (
                        <div key={k.l} className="text-right sm:text-left lg:text-right">
                            <p className="text-white/70 text-xs">{k.l}</p>
                            <p className="text-white font-black text-2xl">{k.v}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* ── KPI Strip ── */}
            <motion.div {...fd(0.07)} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {[
                    { l: 'Status', v: sc.label, c: 'text-slate-800 dark:text-white', bg: 'bg-slate-50 dark:bg-neutral-800' },
                    { l: 'Cash Level', v: `${atm.cashLevel}%`, c: atm.cashLevel > 50 ? 'text-emerald-600' : atm.cashLevel > 20 ? 'text-amber-600' : 'text-rose-600', bg: 'bg-slate-50 dark:bg-neutral-800' },
                    { l: 'Uptime', v: `${atm.uptime}%`, c: atm.uptime > 95 ? 'text-emerald-600' : atm.uptime > 90 ? 'text-amber-600' : 'text-rose-600', bg: 'bg-slate-50 dark:bg-neutral-800' },
                    { l: 'Daily Txns', v: atm.dailyTx.toLocaleString(), c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                    { l: 'Weekly Txns', v: atm.weeklyTx.toLocaleString(), c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20' },
                    { l: 'Last Refill', v: atm.lastRefill, c: 'text-slate-700 dark:text-slate-300', bg: 'bg-slate-50 dark:bg-neutral-800' },
                    { l: 'Next Refill', v: atm.nextRefill, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                    { l: 'Last Maint.', v: atm.lastMaintenance, c: 'text-slate-600 dark:text-slate-400', bg: 'bg-slate-50 dark:bg-neutral-800' },
                ].map(k => (
                    <div key={k.l} className={cn('rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-3', k.bg)}>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{k.l}</p>
                        <p className={cn('text-xs font-black', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* ── Error Banner ── */}
            {atm.errorCode && (
                <motion.div {...fd(0.09)} className="flex items-start gap-3 p-4 rounded-2xl bg-rose-50 dark:bg-rose-900/10 border border-rose-200 dark:border-rose-900/30">
                    <AlertTriangle size={16} className="text-rose-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-xs font-bold text-rose-700 dark:text-rose-400 mb-0.5">Active Error: <span className="font-mono">{atm.errorCode}</span></p>
                        <p className="text-[11px] text-rose-500">
                            {atm.errorCode.startsWith('LOW_CASH') ? 'Cash level critically low — immediate cash replenishment required.' :
                                atm.errorCode.startsWith('CARD_JAM') ? 'Card jam detected — engineering team must inspect card reader mechanism.' :
                                    atm.errorCode.startsWith('NETWORK') ? 'Network connectivity lost — check leased line and router status.' :
                                        atm.errorCode.startsWith('MAINT') ? 'ATM temporarily taken offline for scheduled preventive maintenance.' :
                                            'Hardware fault detected — raise ticket with vendor support immediately.'}
                        </p>
                    </div>
                </motion.div>
            )}

            {/* ── Tabs ── */}
            <motion.div {...fd(0.1)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit overflow-x-auto">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => setTab(t.key)}
                        className={cn('flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            tab === t.key ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300')}>
                        {t.icon}{t.label}
                    </button>
                ))}
            </motion.div>

            {/* ── OVERVIEW TAB ── */}
            {tab === 'overview' && (
                <motion.div {...fd(0.11)} className="space-y-5">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {/* ATM Info */}
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">ATM Information</p>
                            <div className="grid sm:grid-cols-2 gap-3">
                                {[
                                    { l: 'ATM ID', v: atm.id }, { l: 'Machine Model', v: atm.model },
                                    { l: 'Branch', v: atm.branchName }, { l: 'City', v: atm.city },
                                    { l: 'Region', v: atm.region }, { l: 'Location', v: atm.location },
                                    { l: 'Installed Year', v: atm.installedYear.toString() }, { l: 'Machine Age', v: `${new Date().getFullYear() - atm.installedYear} years` },
                                    { l: 'Last Refill', v: atm.lastRefill }, { l: 'Next Refill', v: atm.nextRefill },
                                ].map(r => (
                                    <div key={r.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                        <p className="text-[9px] text-slate-400 uppercase tracking-wide mb-0.5">{r.l}</p>
                                        <p className="text-xs font-semibold text-slate-800 dark:text-white truncate">{r.v}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Cash + Uptime */}
                        <div className="space-y-4">
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-3">Cash Status</p>
                                <CashBar level={atm.cashLevel} />
                                <div className="mt-2 grid grid-cols-2 gap-2">
                                    {[
                                        { l: 'Current Level', v: `${atm.cashLevel}%`, c: atm.cashLevel > 50 ? 'text-emerald-600' : atm.cashLevel > 20 ? 'text-amber-600' : 'text-rose-600' },
                                        { l: 'Alert Threshold', v: '20%', c: 'text-rose-600' },
                                    ].map(s => (
                                        <div key={s.l} className="text-center p-2 rounded-xl bg-slate-50 dark:bg-neutral-800/50">
                                            <p className="text-[10px] text-slate-400">{s.l}</p>
                                            <p className={cn('text-sm font-black', s.c)}>{s.v}</p>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-[10px] text-slate-400 mt-2">Next scheduled refill: <span className="font-semibold text-amber-600">{atm.nextRefill}</span></p>
                            </div>
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-3">Uptime</p>
                                <div className="flex items-center gap-3">
                                    <div className="relative w-16 h-16 flex-shrink-0">
                                        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                                            <circle cx="32" cy="32" r="26" fill="none" strokeWidth="7" stroke="#f1f5f9" />
                                            <circle cx="32" cy="32" r="26" fill="none" strokeWidth="7"
                                                stroke={color}
                                                strokeDasharray={`${2 * Math.PI * 26 * atm.uptime / 100} ${2 * Math.PI * 26}`}
                                                strokeLinecap="round" />
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-[10px] font-black text-slate-800 dark:text-white">{atm.uptime}%</span>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Network Uptime</p>
                                        <p className="text-[10px] text-slate-400">Month of Feb 2025</p>
                                        <p className={cn('text-[10px] font-semibold mt-1', atm.uptime > 95 ? 'text-emerald-600' : atm.uptime > 90 ? 'text-amber-600' : 'text-rose-600')}>
                                            {atm.uptime > 95 ? '✅ Excellent' : atm.uptime > 90 ? '⚠️ Moderate' : '🔴 Poor'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Uptime Trend */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Uptime Trend — Sep to Feb 2025</p>
                        <p className="text-[11px] text-slate-400 mb-4">Monthly uptime % for {atm.id}</p>
                        <div className="h-[160px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={uptimeTrend} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[80, 100]} unit="%" />
                                    <Tooltip content={<ChartTip />} formatter={(v: any) => [`${v}%`, 'Uptime']} />
                                    <Line isAnimationActive dataKey="uptime" name="Uptime" stroke={color} strokeWidth={2.5} dot={{ fill: color, r: 3 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── TRANSACTIONS TAB ── */}
            {tab === 'transactions' && (
                <motion.div {...fd(0.11)} className="space-y-5">
                    <div className="grid sm:grid-cols-3 gap-4">
                        {[
                            { l: 'Today', v: atm.dailyTx.toLocaleString('en-IN'), c: 'text-indigo-600', sub: 'ATM transactions' },
                            { l: 'This Week', v: atm.weeklyTx.toLocaleString('en-IN'), c: 'text-emerald-600', sub: 'Feb 1 – 7, 2025' },
                            { l: 'Avg / Day', v: Math.round(atm.weeklyTx / 7).toLocaleString('en-IN'), c: 'text-sky-600', sub: 'Weekly average' },
                        ].map(s => (
                            <div key={s.l} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 text-center">
                                <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">{s.l}</p>
                                <p className={cn('text-3xl font-black', s.c)}>{s.v}</p>
                                <p className="text-[10px] text-slate-400 mt-1">{s.sub}</p>
                            </div>
                        ))}
                    </div>

                    {/* Hourly chart */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Hourly Transaction Pattern — Today</p>
                        <p className="text-[11px] text-slate-400 mb-4">Number of transactions per hour across 24 hours</p>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={hourlyTx} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="h" tick={{ fontSize: 8, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={3} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <Tooltip content={<ChartTip />} />
                                    <Bar isAnimationActive dataKey="tx" name="Txns" radius={[3, 3, 0, 0]} barSize={10} fill={color} fillOpacity={0.85} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Weekly bar */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Daily Transaction Volume — This Week</p>
                        <p className="text-[11px] text-slate-400 mb-4">Feb 1 – 7, 2025</p>
                        <div className="h-[160px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={weeklyTx} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <Tooltip content={<ChartTip />} />
                                    <Bar isAnimationActive dataKey="tx" name="Txns" radius={[4, 4, 0, 0]} barSize={24}>
                                        {weeklyTx.map((_, i) => <Cell key={i} fill={i === 6 ? '#10b981' : '#6366f1'} fillOpacity={0.85} />)}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── MAINTENANCE TAB ── */}
            {tab === 'maintenance' && (
                <motion.div {...fd(0.11)} className="space-y-5">
                    {/* Summary */}
                    <div className="grid sm:grid-cols-3 gap-4">
                        {[
                            { l: 'Last Maintenance', v: atm.lastMaintenance, c: 'text-slate-800 dark:text-white', icon: <Calendar size={14} className="text-indigo-600" /> },
                            { l: 'Machine Age', v: `${new Date().getFullYear() - atm.installedYear} Years`, c: 'text-amber-600', icon: <Clock size={14} className="text-amber-600" /> },
                            { l: 'Total Audits', v: `${maintenanceHistory.length} completed`, c: 'text-emerald-600', icon: <CheckCircle2 size={14} className="text-emerald-600" /> },
                        ].map(s => (
                            <div key={s.l} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0">{s.icon}</div>
                                <div><p className="text-[10px] text-slate-400">{s.l}</p><p className={cn('text-sm font-black', s.c)}>{s.v}</p></div>
                            </div>
                        ))}
                    </div>

                    {/* History */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Maintenance History</p>
                        <div className="space-y-2">
                            {maintenanceHistory.map((h, i) => (
                                <div key={i} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0" />
                                    <span className="text-[10px] font-mono bg-white dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 px-2 py-0.5 rounded font-semibold text-slate-500 flex-shrink-0">{h.date}</span>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{h.type}</p>
                                        <p className="text-[10px] text-slate-400">{h.tech}</p>
                                    </div>
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 flex-shrink-0">{h.result}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Component Status */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Component Health Status</p>
                        <div className="grid sm:grid-cols-2 gap-2">
                            {[
                                { part: 'Card Reader', health: atm.errorCode?.includes('CARD') ? 'critical' : 'ok' },
                                { part: 'Cash Dispenser', health: atm.cashLevel < 20 ? 'warn' : 'ok' },
                                { part: 'Receipt Printer', health: 'ok' },
                                { part: 'PIN Pad (EPP)', health: 'ok' },
                                { part: 'LCD Display', health: 'ok' },
                                { part: 'Network Module', health: atm.errorCode?.includes('NETWORK') ? 'critical' : 'ok' },
                                { part: 'UPS / Power', health: 'ok' },
                                { part: 'Camera (Anti-Skimming)', health: atm.installedYear < 2018 ? 'warn' : 'ok' },
                            ].map(c => (
                                <div key={c.part} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{c.part}</span>
                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full',
                                        c.health === 'ok' ? 'bg-emerald-50 text-emerald-700' :
                                            c.health === 'warn' ? 'bg-amber-50 text-amber-700' :
                                                'bg-rose-50 text-rose-700')}>
                                        {c.health === 'ok' ? '✅ Good' : c.health === 'warn' ? '⚠️ Monitor' : '🔴 Fault'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── ACTIONS TAB ── */}
            {tab === 'actions' && (
                <motion.div {...fd(0.11)} className="space-y-5">
                    <AnimatePresence mode="wait">
                        {actionDone ? (
                            <motion.div key="done" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-12 flex flex-col items-center gap-4 text-center">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                                    <CheckCircle2 size={28} className="text-emerald-600" />
                                </div>
                                <div>
                                    <h3 className="text-base font-black text-slate-900 dark:text-white">Action Submitted</h3>
                                    <p className="text-sm text-slate-500 mt-1">{actionDone} for <span className="font-bold text-slate-700 dark:text-slate-300">{atm.id}</span></p>
                                    <p className="text-xs font-mono text-slate-400 mt-1">Ref: ATM-{Date.now().toString().slice(-8)}</p>
                                </div>
                                <button onClick={() => setActionDone(null)}
                                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md"
                                    style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>
                                    Back to Actions
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div key="actions" {...fd(0)} className="grid sm:grid-cols-2 gap-4">
                                {[
                                    { label: 'Schedule Cash Refill', desc: `Current level: ${atm.cashLevel}% — request immediate or scheduled refill.`, icon: <Zap size={20} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', btn: 'bg-indigo-600 hover:bg-indigo-700' },
                                    { label: 'Schedule Maintenance', desc: 'Book routine, preventive, or emergency maintenance with vendor team.', icon: <Wrench size={20} />, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', btn: 'bg-amber-500 hover:bg-amber-600' },
                                    { label: 'Remote Restart', desc: 'Initiate a soft remote restart of the ATM services & network module.', icon: <RefreshCw size={20} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', btn: 'bg-emerald-600 hover:bg-emerald-700' },
                                    { label: 'Raise Support Ticket', desc: 'Create an incident ticket for engineering or vendor support team.', icon: <Bell size={20} />, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', btn: 'bg-rose-600 hover:bg-rose-700' },
                                    { label: 'Update Configuration', desc: 'Modify cash denominations, daily limit, language, and display settings.', icon: <Settings size={20} />, color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', btn: 'bg-sky-600 hover:bg-sky-700' },
                                    { label: 'Download Logs', desc: 'Export transaction logs, error codes, and system event history.', icon: <Download size={20} />, color: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20', btn: 'bg-violet-600 hover:bg-violet-700' },
                                ].map(a => (
                                    <div key={a.label} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex flex-col gap-3">
                                        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', a.bg)}>
                                            <span className={a.color}>{a.icon}</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-bold text-slate-800 dark:text-white">{a.label}</p>
                                            <p className="text-xs text-slate-500 mt-0.5">{a.desc}</p>
                                        </div>
                                        <button onClick={() => setActionDone(a.label)}
                                            className={cn('flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl text-white transition-all', a.btn)}>
                                            {a.icon} Execute
                                        </button>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
        </div>
    );
}
