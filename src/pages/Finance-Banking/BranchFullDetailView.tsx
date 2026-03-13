import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, Building2, MapPin, Phone, Mail, Users, TrendingUp, TrendingDown,
    ChevronRight, Download, RefreshCw, Star, Wifi, WifiOff, AlertTriangle,
    CheckCircle2, Shield, Banknote, CreditCard, BarChart3, Activity,
    Clock, Zap, Info, FileText, UserCheck, Edit, Target, Eye
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line, RadarChart, Radar,
    PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

export interface BranchFull {
    id: string; name: string; city: string; region: string;
    manager: string; phone: string; email: string; area: string;
    staff: number; customers: number; newCustomers: number;
    deposits: number; loans: number; revenue: number;
    target: number; growth: number; npa: number;
    atmTotal: number; atmOnline: number;
    rating: number; status: string; established: string;
}

interface Props { branch: BranchFull; onBack: () => void; }
type Tab = 'overview' | 'performance' | 'operations' | 'compliance' | 'actions';

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const STATUS_COLOR: Record<string, string> = {
    excellent: '#10b981', good: '#0ea5e9', 'needs-attention': '#f59e0b', critical: '#ef4444',
};

const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40';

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

function Stars({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} size={12} className={s <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-neutral-700'} />
            ))}
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400 ml-1">{rating}/5</span>
        </div>
    );
}

export default function BranchFullDetailView({ branch, onBack }: Props) {
    const [tab, setTab] = useState<Tab>('overview');
    const [actionForm, setActionForm] = useState<'audit' | 'target' | 'message' | null>(null);
    const [submitted, setSubmitted] = useState(false);
    const [quarter, setQuarter] = useState('Q1 FY 2025-26');

    const color = STATUS_COLOR[branch.status] ?? '#6366f1';
    const isOnTarget = branch.revenue >= branch.target;

    const revData = [
        { m: 'Sep', rev: +(branch.revenue * 0.82).toFixed(1), dep: Math.round(branch.deposits * 0.84), loans: Math.round(branch.loans * 0.85) },
        { m: 'Oct', rev: +(branch.revenue * 0.87).toFixed(1), dep: Math.round(branch.deposits * 0.89), loans: Math.round(branch.loans * 0.88) },
        { m: 'Nov', rev: +(branch.revenue * 0.91).toFixed(1), dep: Math.round(branch.deposits * 0.93), loans: Math.round(branch.loans * 0.92) },
        { m: 'Dec', rev: +(branch.revenue * 0.94).toFixed(1), dep: Math.round(branch.deposits * 0.96), loans: Math.round(branch.loans * 0.95) },
        { m: 'Jan', rev: +(branch.revenue * 0.97).toFixed(1), dep: Math.round(branch.deposits * 0.98), loans: Math.round(branch.loans * 0.98) },
        { m: 'Feb', rev: branch.revenue, dep: branch.deposits, loans: branch.loans },
    ];

    const radarData = [
        { metric: 'Revenue', score: Math.min(100, Math.round((branch.revenue / 9.8) * 100)) },
        { metric: 'Deposits', score: Math.min(100, Math.round((branch.deposits / 482) * 100)) },
        { metric: 'Loans', score: Math.min(100, Math.round((branch.loans / 312) * 100)) },
        { metric: 'Growth', score: Math.min(100, Math.round((branch.growth / 15.6) * 100)) },
        { metric: 'NPA Perf', score: Math.max(0, 100 - Math.round(branch.npa * 15)) },
        { metric: 'Customers', score: Math.min(100, Math.round((branch.customers / 24800) * 100)) },
    ];

    const npaTrend = [
        { m: 'Sep', npa: +(branch.npa + 0.4).toFixed(1) }, { m: 'Oct', npa: +(branch.npa + 0.3).toFixed(1) },
        { m: 'Nov', npa: +(branch.npa + 0.2).toFixed(1) }, { m: 'Dec', npa: +(branch.npa + 0.1).toFixed(1) },
        { m: 'Jan', npa: +(branch.npa + 0.05).toFixed(2) }, { m: 'Feb', npa: branch.npa },
    ];

    const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
        { key: 'overview', label: 'Overview', icon: <Eye size={13} /> },
        { key: 'performance', label: 'Performance', icon: <BarChart3 size={13} /> },
        { key: 'operations', label: 'Operations', icon: <Activity size={13} /> },
        { key: 'compliance', label: 'Compliance', icon: <Shield size={13} /> },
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
                            <span className="cursor-pointer hover:text-indigo-600 transition-colors" onClick={onBack}>All Branches</span>
                            <ChevronRight size={11} />
                            <span className="font-semibold text-slate-700 dark:text-slate-300">Branch Detail</span>
                        </div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md flex-shrink-0"
                                style={{ background: `linear-gradient(135deg,${color},${color}99)` }}>
                                <Building2 size={16} />
                            </div>
                            {branch.name}
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white" style={{ background: color }}>
                        {branch.status.replace('-', ' ').toUpperCase()}
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600">{branch.region} Region</span>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                        <Download size={13} /> Export
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                        <RefreshCw size={13} /> Refresh
                    </button>
                </div>
            </motion.div>

            {/* ── Hero Banner ── */}
            <motion.div {...fd(0.04)} className="relative rounded-2xl overflow-hidden shadow-xl"
                style={{ background: `linear-gradient(135deg,${color}dd,${color}88)`, minHeight: 160 }}>
                <div className="absolute inset-0 opacity-10">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="absolute rounded-full border-2 border-white"
                            style={{ width: 80 + i * 90, height: 80 + i * 90, bottom: -40, right: -30 + i * 12, opacity: 0.6 }} />
                    ))}
                </div>
                <div className="relative p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-2">
                        <p className="text-white/70 text-xs mb-1"><MapPin size={10} className="inline mr-1" />{branch.area} · Est. {branch.established}</p>
                        <p className="text-white font-black text-2xl mb-1 leading-tight">{branch.name}</p>
                        <p className="text-white/80 text-sm font-semibold">{branch.city}, India</p>
                        <p className="text-white/70 text-xs mt-1.5">Manager: <span className="font-bold text-white">{branch.manager}</span> · ID: <span className="font-mono font-bold text-white">{branch.id}</span></p>
                        <Stars rating={branch.rating} />
                    </div>
                    {[
                        { l: 'Revenue', v: `₹${branch.revenue}Cr` },
                        { l: 'Deposits', v: `₹${branch.deposits}Cr` },
                        { l: 'Customers', v: branch.customers.toLocaleString('en-IN') },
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
                    { l: 'Revenue', v: `₹${branch.revenue}Cr`, c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                    { l: 'Deposits', v: `₹${branch.deposits}Cr`, c: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
                    { l: 'Loans', v: `₹${branch.loans}Cr`, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                    { l: 'Target Hit', v: `${((branch.revenue / branch.target) * 100).toFixed(0)}%`, c: isOnTarget ? 'text-emerald-600' : 'text-amber-600', bg: isOnTarget ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-amber-50 dark:bg-amber-900/20' },
                    { l: 'Growth', v: `+${branch.growth}%`, c: 'text-teal-600', bg: 'bg-teal-50 dark:bg-teal-900/20' },
                    { l: 'NPA Ratio', v: `${branch.npa}%`, c: branch.npa > 2 ? 'text-rose-600' : 'text-emerald-600', bg: branch.npa > 2 ? 'bg-rose-50 dark:bg-rose-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20' },
                    { l: 'ATMs', v: `${branch.atmOnline}/${branch.atmTotal}`, c: branch.atmOnline === branch.atmTotal ? 'text-emerald-600' : 'text-amber-600', bg: 'bg-slate-50 dark:bg-neutral-800' },
                    { l: 'Staff', v: `${branch.staff}`, c: 'text-slate-800 dark:text-white', bg: 'bg-slate-50 dark:bg-neutral-800' },
                ].map(k => (
                    <div key={k.l} className={cn('rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', k.bg)}>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{k.l}</p>
                        <p className={cn('text-base font-black', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* ── Tabs ── */}
            <motion.div {...fd(0.09)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit overflow-x-auto">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => { setTab(t.key); setActionForm(null); setSubmitted(false); }}
                        className={cn('flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            tab === t.key
                                ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm'
                                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300')}>
                        {t.icon}{t.label}
                    </button>
                ))}
            </motion.div>

            {/* ── OVERVIEW TAB ── */}
            {tab === 'overview' && (
                <motion.div {...fd(0.11)} className="space-y-5">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {/* Info Card */}
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Branch Information</p>
                            <div className="grid sm:grid-cols-2 gap-3">
                                {[
                                    { l: 'Branch ID', v: branch.id }, { l: 'Branch Name', v: branch.name },
                                    { l: 'City', v: branch.city }, { l: 'Region', v: branch.region },
                                    { l: 'Area / Locality', v: branch.area }, { l: 'Established', v: branch.established },
                                    { l: 'Branch Manager', v: branch.manager }, { l: 'Staff Count', v: `${branch.staff} members` },
                                    { l: 'Phone', v: branch.phone }, { l: 'Email', v: branch.email },
                                ].map(r => (
                                    <div key={r.l} className="flex flex-col gap-0.5 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                        <span className="text-[10px] text-slate-400 uppercase tracking-wide">{r.l}</span>
                                        <span className="font-semibold text-slate-800 dark:text-white text-xs truncate">{r.v}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Contact + ATM */}
                        <div className="space-y-4">
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-3">Contact Details</p>
                                {[
                                    { icon: <Phone size={14} className="text-indigo-500" />, label: 'Phone', val: branch.phone },
                                    { icon: <Mail size={14} className="text-indigo-500" />, label: 'Email', val: branch.email },
                                    { icon: <MapPin size={14} className="text-indigo-500" />, label: 'Address', val: `${branch.area}, ${branch.city}` },
                                ].map(c => (
                                    <div key={c.label} className="flex items-start gap-3 mb-3 last:mb-0">
                                        <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center flex-shrink-0">{c.icon}</div>
                                        <div><p className="text-[10px] text-slate-400">{c.label}</p><p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{c.val}</p></div>
                                    </div>
                                ))}
                            </div>
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-3">ATM Status</p>
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        {branch.atmOnline === branch.atmTotal
                                            ? <Wifi size={16} className="text-emerald-500" />
                                            : <WifiOff size={16} className="text-amber-500" />}
                                        <span className="text-sm font-black text-slate-800 dark:text-white">{branch.atmOnline}/{branch.atmTotal} Online</span>
                                    </div>
                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full',
                                        branch.atmOnline === branch.atmTotal ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700')}>
                                        {branch.atmOnline === branch.atmTotal ? 'All Online' : 'Some Offline'}
                                    </span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <motion.div className="h-full rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(branch.atmOnline / branch.atmTotal) * 100}%` }}
                                        transition={{ duration: 0.8 }}
                                        style={{ background: branch.atmOnline === branch.atmTotal ? '#10b981' : '#f59e0b' }} />
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1">{((branch.atmOnline / branch.atmTotal) * 100).toFixed(0)}% uptime</p>
                            </div>
                        </div>
                    </div>

                    {/* New Customers + NPA inline stats */}
                    <div className="grid sm:grid-cols-4 gap-4">
                        {[
                            { label: 'New Customers (Month)', value: `+${branch.newCustomers}`, sub: 'Feb 2025 acquisitions', color: 'border-l-emerald-500', text: 'text-emerald-600' },
                            { label: 'Revenue vs Target', value: `${((branch.revenue / branch.target) * 100).toFixed(1)}%`, sub: `Target ₹${branch.target}Cr · Actual ₹${branch.revenue}Cr`, color: isOnTarget ? 'border-l-emerald-500' : 'border-l-amber-500', text: isOnTarget ? 'text-emerald-600' : 'text-amber-600' },
                            { label: 'Deposit / Loan Ratio', value: `${(branch.deposits / branch.loans).toFixed(2)}x`, sub: 'Healthy > 1.2x', color: 'border-l-blue-500', text: 'text-blue-600' },
                            { label: 'Revenue / Customer', value: `₹${((branch.revenue * 10000000) / branch.customers).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`, sub: 'Annual per customer', color: 'border-l-indigo-500', text: 'text-indigo-600' },
                        ].map(s => (
                            <div key={s.label} className={cn('border-l-4 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', s.color)}>
                                <p className={cn('text-xl font-black', s.text)}>{s.value}</p>
                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{s.label}</p>
                                <p className="text-[10px] text-slate-400">{s.sub}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* ── PERFORMANCE TAB ── */}
            {tab === 'performance' && (
                <motion.div {...fd(0.11)} className="space-y-5">
                    {/* Revenue Area Chart */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Revenue Trend — Sep to Feb 2025</p>
                        <p className="text-[11px] text-slate-400 mb-4">Monthly revenue trajectory for {branch.name}</p>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revData} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={color} stopOpacity={0.25} />
                                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}`} />
                                    <Tooltip content={<ChartTip />} />
                                    <Area isAnimationActive dataKey="rev" name="Revenue ₹Cr" stroke={color} strokeWidth={2.5} fill="url(#gRev)" dot={{ fill: color, r: 3 }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Deposits vs Loans + Radar */}
                    <div className="grid lg:grid-cols-3 gap-5">
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Deposits vs Loans (₹Cr)</p>
                            <p className="text-[11px] text-slate-400 mb-4">6-month comparison — Sep to Feb</p>
                            <div className="h-[180px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={revData} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar isAnimationActive dataKey="dep" name="Deposits" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={16} />
                                        <Bar isAnimationActive dataKey="loans" name="Loans" fill="#10b981" radius={[4, 4, 0, 0]} barSize={16} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex gap-4 mt-2">
                                {[{ l: 'Deposits', c: '#6366f1' }, { l: 'Loans', c: '#10b981' }].map(x => (
                                    <div key={x.l} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: x.c }} /><span className="text-[10px] text-slate-400">{x.l}</span></div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Performance Radar</p>
                            <p className="text-[11px] text-slate-400 mb-2">Score vs best branch (out of 100)</p>
                            <div className="h-[200px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart data={radarData}>
                                        <PolarGrid stroke="rgba(0,0,0,0.06)" />
                                        <PolarAngleAxis dataKey="metric" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                                        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 8, fill: '#94a3b8' }} />
                                        <Radar name={branch.name} dataKey="score" stroke={color} fill={color} fillOpacity={0.18} strokeWidth={2} />
                                        <Tooltip />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* NPA Trend */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">NPA Ratio Trend</p>
                        <p className="text-[11px] text-slate-400 mb-4">Sep–Feb 2025 — Current: {branch.npa}%</p>
                        <div className="h-[160px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={npaTrend} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                                    <Tooltip content={<ChartTip />} />
                                    <Line isAnimationActive dataKey="npa" name="NPA %" stroke="#ef4444" strokeWidth={2.5} dot={{ fill: '#ef4444', r: 3 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── OPERATIONS TAB ── */}
            {tab === 'operations' && (
                <motion.div {...fd(0.11)} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                        {/* Staff breakdown */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Staff Breakdown</p>
                            <div className="space-y-3">
                                {[
                                    { role: 'Branch Manager', pct: 0, count: 1, icon: '👔' },
                                    { role: 'Assistant Managers', pct: 0.06, icon: '🧑‍💼' },
                                    { role: 'Loan Officers', pct: 0.18, icon: '📋' },
                                    { role: 'Tellers / Cashiers', pct: 0.22, icon: '💰' },
                                    { role: 'Customer Relations', pct: 0.14, icon: '🤝' },
                                    { role: 'Back Office / Ops', pct: 0.28, icon: '🖥️' },
                                    { role: 'Security / Support', pct: 0.12, icon: '🛡️' },
                                ].map(s => {
                                    const count = s.count ?? Math.max(1, Math.floor(branch.staff * s.pct));
                                    return (
                                        <div key={s.role} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                            <div className="flex items-center gap-2.5">
                                                <span className="text-base">{s.icon}</span>
                                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{s.role}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-slate-100 dark:bg-neutral-700 rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full" style={{ width: `${(count / branch.staff) * 100}%`, background: color }} />
                                                </div>
                                                <span className="text-xs font-black text-slate-700 dark:text-slate-300 w-5 text-right">{count}</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                        {/* Operational Metrics */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Operational Metrics</p>
                            <div className="space-y-3">
                                {[
                                    { l: 'Total Customers', v: branch.customers.toLocaleString('en-IN'), sub: 'Active accounts', c: 'text-indigo-600' },
                                    { l: 'New Customers (Feb)', v: `+${branch.newCustomers}`, sub: 'This month acquisitions', c: 'text-emerald-600' },
                                    { l: 'Revenue / Staff', v: `₹${(branch.revenue / branch.staff).toFixed(2)}Cr`, sub: 'Staff productivity', c: 'text-amber-600' },
                                    { l: 'Deposit/Loan Ratio', v: `${(branch.deposits / branch.loans).toFixed(2)}x`, sub: 'Healthy > 1.2x', c: (branch.deposits / branch.loans) >= 1.2 ? 'text-emerald-600' : 'text-rose-600' },
                                    { l: 'Loan Book', v: `₹${branch.loans}Cr`, sub: 'Outstanding loans', c: 'text-slate-800 dark:text-white' },
                                    { l: 'ATM Uptime', v: `${((branch.atmOnline / branch.atmTotal) * 100).toFixed(0)}%`, sub: `${branch.atmOnline} of ${branch.atmTotal} online`, c: branch.atmOnline === branch.atmTotal ? 'text-emerald-600' : 'text-amber-600' },
                                ].map(m => (
                                    <div key={m.l} className="flex justify-between items-start p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                        <div><p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{m.l}</p><p className="text-[10px] text-slate-400">{m.sub}</p></div>
                                        <span className={cn('text-sm font-black', m.c)}>{m.v}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── COMPLIANCE TAB ── */}
            {tab === 'compliance' && (
                <motion.div {...fd(0.11)} className="space-y-5">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-5">
                            <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center', branch.npa <= 2 ? 'bg-emerald-100' : 'bg-amber-100')}>
                                <Shield size={22} className={branch.npa <= 2 ? 'text-emerald-600' : 'text-amber-600'} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-slate-800 dark:text-white">Compliance Status — {branch.name}</h3>
                                <p className="text-xs text-slate-400">RBI & Internal compliance indicators as of Mar 2025</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {[
                                { msg: `Gross NPA: ${branch.npa}% — ${branch.npa <= 2 ? 'Within RBI threshold (5%)' : branch.npa <= 3 ? 'Monitor — approaching yellow zone' : 'Elevated — remediation required'}`, type: branch.npa <= 2 ? 'ok' : branch.npa <= 3 ? 'warn' : 'crit' },
                                { msg: 'KYC compliance: 98.4% of accounts fully compliant — within RBI KYC Master Directions 2016', type: 'ok' },
                                { msg: 'AML monitoring: No unresolved suspicious transactions flagged this quarter', type: 'ok' },
                                { msg: `NPA trend: Improved by ${(branch.npa * 0.12).toFixed(2)}% over 6 months — positive trajectory`, type: 'ok' },
                                { msg: 'CERSAI registration: All collateral registered — no defaults reported', type: 'ok' },
                                { msg: 'Branch insurance renewal due: Mar 31, 2025 — action pending', type: 'warn' },
                                { msg: `Last audit: ${branch.status === 'excellent' ? 'Satisfactory — No major findings (Jan 2025)' : 'Moderate findings — under review (Nov 2024)'}`, type: branch.status === 'excellent' ? 'ok' : 'info' },
                            ].map((a, i) => (
                                <div key={i} className={cn('flex items-start gap-3 p-3 rounded-xl',
                                    a.type === 'crit' ? 'bg-rose-50 border border-rose-200 dark:bg-rose-900/10 dark:border-rose-900/30' :
                                        a.type === 'warn' ? 'bg-amber-50 border border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/30' :
                                            a.type === 'ok' ? 'bg-emerald-50 border border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/30' :
                                                'bg-sky-50 border border-sky-100 dark:bg-sky-900/10 dark:border-sky-900/30')}>
                                    {a.type === 'crit' ? <AlertTriangle size={14} className="text-rose-600 flex-shrink-0 mt-0.5" />
                                        : a.type === 'warn' ? <AlertTriangle size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
                                            : a.type === 'ok' ? <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                                                : <Info size={14} className="text-sky-600 flex-shrink-0 mt-0.5" />}
                                    <p className="text-xs text-slate-600 dark:text-slate-400">{a.msg}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Audit History */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Audit History</p>
                        <div className="space-y-2">
                            {[
                                { date: 'Jan 2025', type: 'Routine Audit', auditor: 'Internal Audit Team A', result: 'Satisfactory', grade: 'ok' },
                                { date: 'Jul 2024', type: 'Concurrent Audit', auditor: 'M/s K.P. & Associates', result: 'Minor observations', grade: 'warn' },
                                { date: 'Mar 2024', type: 'RBI Inspection', auditor: 'RBI Regional Office', result: 'Satisfactory', grade: 'ok' },
                                { date: 'Oct 2023', type: 'Revenue Audit', auditor: 'Internal Audit Team B', result: 'Satisfactory', grade: 'ok' },
                            ].map((a, i) => (
                                <div key={i} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-mono bg-white dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 px-2 py-0.5 rounded font-semibold text-slate-500">{a.date}</span>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.type}</p>
                                            <p className="text-[10px] text-slate-400">{a.auditor}</p>
                                        </div>
                                    </div>
                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0',
                                        a.grade === 'ok' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700')}>
                                        {a.result}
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
                    {!actionForm && !submitted && (
                        <div className="grid sm:grid-cols-3 gap-4">
                            {[
                                { key: 'audit' as const, label: 'Schedule Audit', icon: <Shield size={20} />, desc: 'Initiate a routine, surprise, or RBI-directed audit for this branch.', color: 'indigo' },
                                { key: 'target' as const, label: 'Set Q-Targets', icon: <Target size={20} />, desc: 'Define quarterly deposit, loan and revenue targets for this branch.', color: 'emerald' },
                                { key: 'message' as const, label: 'Send Notice', icon: <FileText size={20} />, desc: 'Send an official notice or memo to the branch manager.', color: 'amber' },
                            ].map(a => (
                                <motion.button key={a.key} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}
                                    onClick={() => setActionForm(a.key)}
                                    className="flex flex-col items-start gap-3 p-5 rounded-2xl border-2 border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 text-left hover:border-indigo-200 hover:shadow-md transition-all">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-${a.color}-50 dark:bg-${a.color}-900/20`}>
                                        <span className={`text-${a.color}-600`}>{a.icon}</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 dark:text-white">{a.label}</p>
                                        <p className="text-xs text-slate-500 mt-0.5">{a.desc}</p>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    )}

                    <AnimatePresence mode="wait">
                        {actionForm && !submitted && (
                            <motion.div key={actionForm} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                                {actionForm === 'audit' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                                        <div className="flex items-center gap-3 mb-1">
                                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center"><Shield size={18} className="text-indigo-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Schedule Branch Audit</h3><p className="text-xs text-slate-400">{branch.name} · {branch.city}</p></div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Audit Type</label>
                                                <select className={inputCls}>{['Routine Audit', 'Surprise Audit', 'RBI-Directed Audit', 'Internal Audit', 'Concurrent Audit', 'Revenue Audit'].map(r => <option key={r}>{r}</option>)}</select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Scheduled Date</label>
                                                <input type="date" required className={inputCls} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Auditor Team</label>
                                                <select className={inputCls}>{['Internal Audit Team A', 'Internal Audit Team B', 'External Auditor — Deloitte', 'RBI Inspection Team'].map(r => <option key={r}>{r}</option>)}</select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Duration</label>
                                                <select className={inputCls}>{['1 Day', '2-3 Days', '1 Week', '2 Weeks'].map(r => <option key={r}>{r}</option>)}</select></div>
                                        </div>
                                        <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Scope Notes</label>
                                            <textarea rows={3} className={inputCls + ' resize-none'} placeholder="Areas to focus on — credit, operations, compliance..." /></div>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setActionForm(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"><Shield size={13} />Schedule Audit</button>
                                        </div>
                                    </form>
                                )}
                                {actionForm === 'target' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                                        <div className="flex items-center gap-3 mb-1">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center"><Target size={18} className="text-emerald-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Set Quarterly Targets</h3><p className="text-xs text-slate-400">{branch.name}</p></div>
                                        </div>
                                        <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Quarter</label>
                                            <div className="flex flex-wrap gap-2">
                                                {['Q1 FY 2025-26', 'Q2 FY 2025-26', 'Q3 FY 2025-26', 'Q4 FY 2025-26'].map(q => (
                                                    <button key={q} type="button" onClick={() => setQuarter(q)}
                                                        className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', quarter === q ? 'text-white border-transparent bg-emerald-600' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>
                                                        {q}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="grid sm:grid-cols-3 gap-4">
                                            {[
                                                { l: 'Deposit Target (₹Cr)', ph: `e.g. ${Math.round(branch.deposits * 1.1)}` },
                                                { l: 'Loan Target (₹Cr)', ph: `e.g. ${Math.round(branch.loans * 1.08)}` },
                                                { l: 'Revenue Target (₹Cr)', ph: `e.g. ${(branch.revenue * 1.12).toFixed(1)}` },
                                                { l: 'Collection Target (%)', ph: 'e.g. 96' },
                                                { l: 'NPA Target (%)', ph: `e.g. ${Math.max(1.0, branch.npa - 0.3).toFixed(1)}` },
                                                { l: 'New Customers Target', ph: `e.g. ${branch.newCustomers + 50}` },
                                            ].map(f => (
                                                <div key={f.l}><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">{f.l}</label>
                                                    <input className={inputCls} placeholder={f.ph} /></div>
                                            ))}
                                        </div>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setActionForm(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"><Target size={13} />Save Targets</button>
                                        </div>
                                    </form>
                                )}
                                {actionForm === 'message' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-1">
                                            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center"><FileText size={18} className="text-amber-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Send Official Notice</h3><p className="text-xs text-slate-400">To: {branch.manager} · {branch.name}</p></div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Notice Type</label>
                                                <select className={inputCls}>{['Performance Review', 'Compliance Alert', 'Policy Update', 'Operational Directive', 'Urgent Notice'].map(r => <option key={r}>{r}</option>)}</select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Priority</label>
                                                <select className={inputCls}>{['Normal', 'High', 'Urgent'].map(r => <option key={r}>{r}</option>)}</select></div>
                                        </div>
                                        <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Subject</label>
                                            <input required className={inputCls} placeholder="Notice subject..." /></div>
                                        <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Message</label>
                                            <textarea rows={4} required className={inputCls + ' resize-none'} placeholder="Compose official notice..." /></div>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setActionForm(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-sm"><FileText size={13} />Send Notice</button>
                                        </div>
                                    </form>
                                )}
                            </motion.div>
                        )}
                        {submitted && (
                            <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-12 flex flex-col items-center gap-4 text-center">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                                    <CheckCircle2 size={28} className="text-emerald-600" />
                                </div>
                                <div>
                                    <h3 className="text-base font-black text-slate-900 dark:text-white">Submitted Successfully</h3>
                                    <p className="text-sm text-slate-500 mt-1">{actionForm === 'audit' ? 'Audit scheduled' : actionForm === 'target' ? 'Targets saved' : 'Notice sent'} for {branch.name}.</p>
                                    <p className="text-xs text-slate-400 mt-1 font-mono">Ref: BRN-{Date.now().toString().slice(-8)}</p>
                                </div>
                                <button onClick={() => { setSubmitted(false); setActionForm(null); }}
                                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md"
                                    style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
                                    Back to Actions
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
        </div>
    );
}
