import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    TrendingUp, Building2, MapPin, ChevronRight,
    Download, RefreshCw, Trophy, Star, AlertTriangle, Target,
    BarChart3, Banknote, Users, Shield, ArrowUpRight, ArrowDownRight, Medal, Eye
} from 'lucide-react';
import {
    BarChart, Bar, AreaChart, Area, LineChart, Line,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import BranchFullDetailView, { type BranchFull } from './BranchFullDetailView';

/* ─── Data ─── */
const BRANCHES = [
    { rank: 1, id: 'BR-001', name: 'Head Office – Main Branch', city: 'Mumbai', region: 'West', manager: 'Amit Shah', revenue: 9.8, target: 9.2, growth: 14.2, npa: 1.2, deposits: 482, loans: 312, collection: 97.4, customers: 24800, staff: 84, rating: 4.9, status: 'excellent' },
    { rank: 2, id: 'BR-002', name: 'Connaught Place Branch', city: 'New Delhi', region: 'North', manager: 'Priya Nair', revenue: 7.4, target: 7.0, growth: 11.8, npa: 1.4, deposits: 364, loans: 241, collection: 96.1, customers: 19400, staff: 62, rating: 4.7, status: 'excellent' },
    { rank: 3, id: 'BR-008', name: 'Airport Road Branch', city: 'Pune', region: 'West', manager: 'Sanjay Desai', revenue: 3.5, target: 3.3, growth: 15.6, npa: 1.1, deposits: 162, loans: 104, collection: 97.8, customers: 10400, staff: 38, rating: 4.8, status: 'excellent' },
    { rank: 4, id: 'BR-005', name: 'Banjara Hills Branch', city: 'Hyderabad', region: 'South', manager: 'Sunita Rao', revenue: 4.8, target: 4.5, growth: 12.4, npa: 1.6, deposits: 218, loans: 138, collection: 95.3, customers: 13600, staff: 47, rating: 4.6, status: 'excellent' },
    { rank: 5, id: 'BR-010', name: 'Navrangpura Branch', city: 'Ahmedabad', region: 'West', manager: 'Rohan Shah', revenue: 2.9, target: 2.8, growth: 10.4, npa: 1.5, deposits: 132, loans: 84, collection: 95.9, customers: 8900, staff: 34, rating: 4.4, status: 'good' },
    { rank: 6, id: 'BR-003', name: 'Koramangala Branch', city: 'Bengaluru', region: 'South', manager: 'Rajan Pillai', revenue: 6.2, target: 6.5, growth: 9.3, npa: 1.9, deposits: 298, loans: 196, collection: 94.2, customers: 17200, staff: 58, rating: 4.3, status: 'good' },
    { rank: 7, id: 'BR-006', name: 'SG Highway Branch', city: 'Ahmedabad', region: 'West', manager: 'Viral Mehta', revenue: 4.2, target: 4.4, growth: 8.9, npa: 1.8, deposits: 196, loans: 124, collection: 94.7, customers: 12200, staff: 44, rating: 4.2, status: 'good' },
    { rank: 8, id: 'BR-004', name: 'Salt Lake Branch', city: 'Kolkata', region: 'East', manager: 'Debashis Roy', revenue: 5.1, target: 5.8, growth: 7.1, npa: 2.3, deposits: 241, loans: 158, collection: 91.4, customers: 14100, staff: 51, rating: 3.9, status: 'needs-attention' },
    { rank: 9, id: 'BR-007', name: 'Alwarpet Branch', city: 'Chennai', region: 'South', manager: 'Karthik Iyer', revenue: 3.9, target: 4.1, growth: 6.4, npa: 2.1, deposits: 184, loans: 119, collection: 91.8, customers: 11800, staff: 41, rating: 3.7, status: 'needs-attention' },
    { rank: 10, id: 'BR-009', name: 'Jubilee Hills Branch', city: 'Hyderabad', region: 'South', manager: 'Meera Krishnan', revenue: 3.2, target: 3.0, growth: 5.2, npa: 2.6, deposits: 148, loans: 96, collection: 89.3, customers: 9800, staff: 36, rating: 3.5, status: 'critical' },
];

const MONTHLY = [
    { m: 'Sep', BR001: 8.2, BR002: 6.4, BR008: 2.8, BR005: 4.1, network: 38.6 },
    { m: 'Oct', BR001: 8.7, BR002: 6.7, BR008: 3.0, BR005: 4.3, network: 40.2 },
    { m: 'Nov', BR001: 9.1, BR002: 7.0, BR008: 3.1, BR005: 4.5, network: 42.1 },
    { m: 'Dec', BR001: 9.4, BR002: 7.2, BR008: 3.3, BR005: 4.6, network: 44.0 },
    { m: 'Jan', BR001: 9.6, BR002: 7.3, BR008: 3.4, BR005: 4.7, network: 45.5 },
    { m: 'Feb', BR001: 9.8, BR002: 7.4, BR008: 3.5, BR005: 4.8, network: 47.0 },
];

const REGION_PERF = [
    { region: 'West', revenue: 17.5, target: 16.5, npa: 1.5, branches: 3, color: '#6366f1' },
    { region: 'South', revenue: 14.9, target: 15.2, npa: 2.0, branches: 3, color: '#10b981' },
    { region: 'North', revenue: 7.4, target: 7.0, npa: 1.4, branches: 1, color: '#f59e0b' },
    { region: 'East', revenue: 5.1, target: 5.8, npa: 2.3, branches: 1, color: '#3b82f6' },
    { region: 'Central', revenue: 7.1, target: 6.8, npa: 1.7, branches: 2, color: '#ec4899' },
];

const NPA_TREND = [
    { m: 'Sep', avg: 1.96, best: 1.1, worst: 2.8 },
    { m: 'Oct', avg: 1.88, best: 1.1, worst: 2.7 },
    { m: 'Nov', avg: 1.82, best: 1.1, worst: 2.7 },
    { m: 'Dec', avg: 1.76, best: 1.1, worst: 2.6 },
    { m: 'Jan', avg: 1.71, best: 1.1, worst: 2.6 },
    { m: 'Feb', avg: 1.68, best: 1.1, worst: 2.6 },
];

const COLLECTION_DATA = BRANCHES.slice(0, 7).map(b => ({ name: b.city, collection: b.collection, target: 95 }));

const fd = (d = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay: d, ease: [0.22, 1, 0.36, 1] as any },
});

const ST: Record<string, { badge: string; dot: string; label: string }> = {
    excellent: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', label: 'Excellent' },
    good: { badge: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-500', label: 'Good' },
    'needs-attention': { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500 animate-pulse', label: 'Needs Attention' },
    critical: { badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500 animate-pulse', label: 'Critical' },
};

const RANK_COLORS = ['#f59e0b', '#94a3b8', '#cd7c2f', '#6366f1', '#6366f1'];
const RANK_ICONS = ['🥇', '🥈', '🥉'];

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{typeof p.value === 'number' ? p.value : p.value}</span>
                </div>
            ))}
        </div>
    );
};

function Stars({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} size={9} className={s <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-neutral-700'} />
            ))}
        </div>
    );
}

type SortKey = 'revenue' | 'growth' | 'npa' | 'collection';

// Map leaderboard row → BranchFull shape for detail page
const CONTACT: Record<string, { phone: string; email: string; area: string; newCustomers: number; atmTotal: number; atmOnline: number; established: string }> = {
    'BR-001': { phone: '+91 22 6700 0001', email: 'headoffice@financecore.in', area: 'Fort, Nariman Point', newCustomers: 312, atmTotal: 6, atmOnline: 6, established: '2001-04-12' },
    'BR-002': { phone: '+91 11 6700 0002', email: 'connaughtplace@financecore.in', area: 'Connaught Place, New Delhi', newCustomers: 198, atmTotal: 4, atmOnline: 4, established: '2005-08-01' },
    'BR-008': { phone: '+91 20 6700 0008', email: 'airportroad@financecore.in', area: 'Airport Road, Yerwada', newCustomers: 142, atmTotal: 3, atmOnline: 3, established: '2012-03-15' },
    'BR-005': { phone: '+91 40 6700 0005', email: 'banjarahills@financecore.in', area: 'Road No. 12, Banjara Hills', newCustomers: 184, atmTotal: 3, atmOnline: 3, established: '2008-11-20' },
    'BR-010': { phone: '+91 79 6700 0010', email: 'navrangpura@financecore.in', area: 'Navrangpura, Ahmedabad', newCustomers: 96, atmTotal: 2, atmOnline: 2, established: '2015-06-01' },
    'BR-003': { phone: '+91 80 6700 0003', email: 'koramangala@financecore.in', area: '5th Block, Koramangala', newCustomers: 164, atmTotal: 4, atmOnline: 3, established: '2006-02-14' },
    'BR-006': { phone: '+91 79 6700 0006', email: 'sghighway@financecore.in', area: 'SG Highway, Prahlad Nagar', newCustomers: 128, atmTotal: 2, atmOnline: 2, established: '2013-09-10' },
    'BR-004': { phone: '+91 33 6700 0004', email: 'saltlake@financecore.in', area: 'Sector V, Salt Lake City', newCustomers: 121, atmTotal: 3, atmOnline: 2, established: '2007-07-07' },
    'BR-007': { phone: '+91 44 6700 0007', email: 'alwarpet@financecore.in', area: 'Alwarpet, Chennai 600018', newCustomers: 98, atmTotal: 2, atmOnline: 1, established: '2010-01-25' },
    'BR-009': { phone: '+91 40 6700 0009', email: 'jubileehills@financecore.in', area: 'Road No. 45, Jubilee Hills', newCustomers: 82, atmTotal: 2, atmOnline: 1, established: '2016-04-01' },
};

function toFull(b: typeof BRANCHES[0]): BranchFull {
    const c = CONTACT[b.id] ?? { phone: '+91 00 0000 0000', email: 'branch@financecore.in', area: b.city, newCustomers: 100, atmTotal: 2, atmOnline: 2, established: '2010-01-01' };
    return { ...b, ...c };
}

export default function BranchPerformance() {
    const [period, setPeriod] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
    const [sortKey, setSortKey] = useState<SortKey>('revenue');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [selectedBranch, setSelectedBranch] = useState<BranchFull | null>(null);

    const sorted = [...BRANCHES].sort((a, b) =>
        sortDir === 'desc' ? b[sortKey] - a[sortKey] : a[sortKey] - b[sortKey]
    );

    const totalRevenue = BRANCHES.reduce((s, b) => s + b.revenue, 0);
    const avgGrowth = (BRANCHES.reduce((s, b) => s + b.growth, 0) / BRANCHES.length).toFixed(1);
    const avgNpa = (BRANCHES.reduce((s, b) => s + b.npa, 0) / BRANCHES.length).toFixed(2);
    const avgCollection = (BRANCHES.reduce((s, b) => s + b.collection, 0) / BRANCHES.length).toFixed(1);
    const onTarget = BRANCHES.filter(b => b.revenue >= b.target).length;
    const topBranch = BRANCHES[0];
    const bottomBranch = BRANCHES[BRANCHES.length - 1];

    const handleSort = (key: SortKey) => {
        if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortKey(key); setSortDir('desc'); }
    };

    // ── Early return AFTER all hooks ──
    if (selectedBranch) return <BranchFullDetailView branch={selectedBranch} onBack={() => setSelectedBranch(null)} />;

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Building2 size={11} />
                        <span className="font-medium text-slate-500">Branch Management</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Branch Performance</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
                            <Trophy size={18} />
                        </div>
                        Branch Performance
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        <span className="font-semibold text-emerald-600">{onTarget} of {BRANCHES.length} branches</span> on target ·
                        <span className="text-indigo-600 font-bold"> Avg growth: +{avgGrowth}%</span>
                        <span className="ml-2 text-[10px] bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 px-2 py-0.5 rounded-full font-semibold">
                            Live · Feb 2025
                        </span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap items-center">
                    <div className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-xl">
                        {(['monthly', 'quarterly', 'yearly'] as const).map(p => (
                            <button key={p} onClick={() => setPeriod(p)}
                                className={cn('px-3 py-1.5 text-[10px] font-bold rounded-lg capitalize transition-all',
                                    period === p ? 'bg-white dark:bg-neutral-900 text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                                {p}
                            </button>
                        ))}
                    </div>
                    {[{ l: 'Export', i: <Download size={12} /> }, { l: 'Refresh', i: <RefreshCw size={12} /> }].map(b => (
                        <motion.button key={b.l} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                            {b.i} {b.l}
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            {/* ── KPI Strip ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { label: 'Network Revenue', value: `₹${totalRevenue.toFixed(1)}Cr`, delta: '+12.4%', up: true, grad: 'from-indigo-500 to-indigo-700', icon: <Banknote size={14} /> },
                    { label: 'Avg Growth Rate', value: `+${avgGrowth}%`, delta: '+2.1pp', up: true, grad: 'from-emerald-500 to-teal-600', icon: <TrendingUp size={14} /> },
                    { label: 'On-Target Branches', value: `${onTarget}/${BRANCHES.length}`, delta: `${((onTarget / BRANCHES.length) * 100).toFixed(0)}%`, up: true, grad: 'from-sky-500 to-blue-600', icon: <Target size={14} /> },
                    { label: 'Avg NPA Ratio', value: `${avgNpa}%`, delta: '↓ Improving', up: true, grad: 'from-rose-500 to-red-600', icon: <Shield size={14} /> },
                    { label: 'Avg Collection', value: `${avgCollection}%`, delta: '+1.2pp', up: true, grad: 'from-amber-500 to-orange-600', icon: <BarChart3 size={14} /> },
                    { label: 'Total Customers', value: (BRANCHES.reduce((s, b) => s + b.customers, 0) / 1000).toFixed(1) + 'K', delta: '+5.7%', up: true, grad: 'from-violet-500 to-purple-600', icon: <Users size={14} /> },
                ].map((k, i) => (
                    <motion.div key={k.label} {...fd(0.04 + i * 0.03)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all duration-300 p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.grad)}>
                                {k.icon}
                            </div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5',
                                k.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-red-50 text-red-600 dark:bg-red-900/20')}>
                                {k.up ? <ArrowUpRight size={8} /> : <ArrowDownRight size={8} />}{k.delta}
                            </span>
                        </div>
                        <p className="text-lg font-black text-slate-800 dark:text-white leading-tight">{k.value}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.label}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── Top 3 Podium ── */}
            <motion.div {...fd(0.18)}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Trophy size={12} className="text-amber-500" /> Performance Podium — Top 3 Branches
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                    {BRANCHES.slice(0, 3).map((b, i) => {
                        const colors = ['border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/10', 'border-slate-300 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-neutral-800/60 dark:to-neutral-800/40', 'border-orange-300 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/10'];
                        const textColors = ['text-amber-600', 'text-slate-500', 'text-orange-600'];
                        return (
                            <motion.div key={b.id} {...fd(0.2 + i * 0.06)} whileHover={{ y: -3, scale: 1.01 }}
                                className={cn('rounded-2xl border-2 p-5 shadow-sm hover:shadow-lg transition-all duration-300', colors[i])}>
                                <div className="flex items-start justify-between mb-3">
                                    <span className="text-3xl">{RANK_ICONS[i]}</span>
                                    <span className={cn('text-xs font-black', textColors[i])}>#{b.rank}</span>
                                </div>
                                <p className="text-sm font-black text-slate-800 dark:text-white leading-tight mb-0.5">{b.name}</p>
                                <p className="text-[10px] text-slate-500 flex items-center gap-1 mb-3"><MapPin size={9} />{b.city} · {b.region}</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {[
                                        { l: 'Revenue', v: `₹${b.revenue}Cr`, c: 'text-indigo-600' },
                                        { l: 'Growth', v: `+${b.growth}%`, c: 'text-emerald-600' },
                                        { l: 'NPA', v: `${b.npa}%`, c: b.npa > 2 ? 'text-rose-600' : 'text-emerald-600' },
                                        { l: 'Collection', v: `${b.collection}%`, c: 'text-sky-600' },
                                    ].map(s => (
                                        <div key={s.l} className="bg-white/60 dark:bg-neutral-900/40 rounded-xl p-2.5">
                                            <p className="text-[10px] text-slate-400">{s.l}</p>
                                            <p className={cn('text-sm font-black', s.c)}>{s.v}</p>
                                        </div>
                                    ))}
                                </div>
                                <Stars rating={b.rating} />
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* ── Charts Row 1: Revenue Trend + Region Performance ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                <motion.div {...fd(0.22)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Top Branch Revenue Trends (₹Cr)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Sep–Feb 2025 · Top 4 branches vs network avg</p>
                    <div className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={MONTHLY} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                <defs>
                                    {[['g1', '#6366f1'], ['g2', '#10b981'], ['g3', '#f59e0b'], ['g4', '#ec4899']].map(([id, c]) => (
                                        <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={c} stopOpacity={0.2} />
                                            <stop offset="95%" stopColor={c} stopOpacity={0} />
                                        </linearGradient>
                                    ))}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}`} />
                                <Tooltip content={<ChartTip />} />
                                <Area isAnimationActive dataKey="BR001" name="HQ Mumbai" stroke="#6366f1" strokeWidth={2.5} fill="url(#g1)" dot={false} />
                                <Area isAnimationActive dataKey="BR002" name="Delhi CP" stroke="#10b981" strokeWidth={2} fill="url(#g2)" dot={false} />
                                <Area isAnimationActive dataKey="BR005" name="Hyd BH" stroke="#ec4899" strokeWidth={2} fill="url(#g4)" dot={false} />
                                <Area isAnimationActive dataKey="BR008" name="Pune AR" stroke="#f59e0b" strokeWidth={2} fill="url(#g3)" dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-2">
                        {[{ l: 'HQ Mumbai', c: '#6366f1' }, { l: 'Delhi CP', c: '#10b981' }, { l: 'Hyd BH', c: '#ec4899' }, { l: 'Pune AR', c: '#f59e0b' }].map(x => (
                            <div key={x.l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: x.c }} /><span className="text-[10px] text-slate-400">{x.l}</span></div>
                        ))}
                    </div>
                </motion.div>

                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Region vs Target (₹Cr)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Revenue vs quarterly target by region</p>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={REGION_PERF} layout="vertical" margin={{ top: 0, right: 8, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="region" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={40} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive dataKey="revenue" name="Revenue" radius={[0, 4, 4, 0]} barSize={10}>
                                    {REGION_PERF.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Bar>
                                <Bar isAnimationActive dataKey="target" name="Target" radius={[0, 4, 4, 0]} barSize={10} fill="rgba(0,0,0,0.08)" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-3 space-y-1.5">
                        {REGION_PERF.map(r => (
                            <div key={r.region} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: r.color }} />
                                <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <motion.div className="h-full rounded-full" initial={{ width: 0 }}
                                        animate={{ width: `${Math.min((r.revenue / r.target) * 100, 100)}%` }}
                                        transition={{ duration: 0.9 }} style={{ background: r.color }} />
                                </div>
                                <span className="text-[10px] font-bold w-20 text-right" style={{ color: r.color }}>
                                    {((r.revenue / r.target) * 100).toFixed(0)}% of tgt
                                </span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Charts Row 2: NPA Trend + Collection Efficiency ── */}
            <div className="grid lg:grid-cols-2 gap-4">
                <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">NPA Ratio Trend — Network</p>
                    <p className="text-[11px] text-slate-400 mb-4">Avg, Best & Worst branch NPA — Sep to Feb</p>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={NPA_TREND} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                                <Tooltip content={<ChartTip />} />
                                <Line isAnimationActive dataKey="avg" name="Avg NPA" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 3 }} />
                                <Line isAnimationActive dataKey="best" name="Best Branch" stroke="#10b981" strokeWidth={2} strokeDasharray="4 2" dot={false} />
                                <Line isAnimationActive dataKey="worst" name="Worst Branch" stroke="#ef4444" strokeWidth={2} strokeDasharray="4 2" dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-2">
                        {[{ l: 'Network Avg', c: '#6366f1' }, { l: 'Best Branch', c: '#10b981' }, { l: 'Worst Branch', c: '#ef4444' }].map(x => (
                            <div key={x.l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: x.c }} /><span className="text-[10px] text-slate-400">{x.l}</span></div>
                        ))}
                    </div>
                </motion.div>

                <motion.div {...fd(0.28)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Collection Efficiency by Branch</p>
                    <p className="text-[11px] text-slate-400 mb-4">Feb 2025 · Target line at 95%</p>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={COLLECTION_DATA} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[85, 100]} unit="%" />
                                <Tooltip content={<ChartTip />} formatter={(v: any) => [`${v}%`, '']} />
                                <Bar isAnimationActive dataKey="collection" name="Collection %" radius={[4, 4, 0, 0]} barSize={22}>
                                    {COLLECTION_DATA.map((e, i) => (
                                        <Cell key={i} fill={e.collection >= 95 ? '#10b981' : e.collection >= 92 ? '#f59e0b' : '#ef4444'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-1">
                        {[{ l: '≥95% On target', c: '#10b981' }, { l: '92-95% Monitor', c: '#f59e0b' }, { l: '<92% Alert', c: '#ef4444' }].map(x => (
                            <div key={x.l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: x.c }} /><span className="text-[10px] text-slate-400">{x.l}</span></div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Highlights: Best & Worst ── */}
            <div className="grid sm:grid-cols-2 gap-4">
                {[
                    { branch: topBranch, label: '🏆 Top Performer', bg: 'from-emerald-50 to-teal-50 dark:from-emerald-900/10 dark:to-teal-900/10', border: 'border-emerald-200 dark:border-emerald-900/30', badgeBg: 'bg-emerald-100 dark:bg-emerald-900/30', badgeText: 'text-emerald-700 dark:text-emerald-400' },
                    { branch: bottomBranch, label: '⚠️ Needs Urgent Attention', bg: 'from-rose-50 to-red-50 dark:from-rose-900/10 dark:to-red-900/10', border: 'border-rose-200 dark:border-rose-900/30', badgeBg: 'bg-rose-100 dark:bg-rose-900/30', badgeText: 'text-rose-700 dark:text-rose-400' },
                ].map(({ branch: b, label, bg, border, badgeBg, badgeText }) => (
                    <motion.div key={b.id} {...fd(0.3)} className={cn('rounded-2xl border bg-gradient-to-br p-5 shadow-sm hover:shadow-md transition-all', border, bg)}>
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{label}</span>
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', badgeBg, badgeText)}>
                                {b.status.replace('-', ' ')}
                            </span>
                        </div>
                        <p className="text-sm font-black text-slate-800 dark:text-white">{b.name}</p>
                        <p className="text-[10px] text-slate-400 flex items-center gap-1 mb-4"><MapPin size={9} />{b.city} · Mgr: {b.manager}</p>
                        <div className="grid grid-cols-4 gap-2">
                            {[
                                { l: 'Revenue', v: `₹${b.revenue}Cr` },
                                { l: 'Growth', v: `+${b.growth}%` },
                                { l: 'NPA', v: `${b.npa}%` },
                                { l: 'Collection', v: `${b.collection}%` },
                            ].map(s => (
                                <div key={s.l} className="bg-white/60 dark:bg-neutral-900/40 rounded-xl p-2 text-center">
                                    <p className="text-[10px] text-slate-400 mb-0.5">{s.l}</p>
                                    <p className="text-xs font-black text-slate-800 dark:text-white">{s.v}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* ── Full Leaderboard ── */}
            <motion.div {...fd(0.32)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Medal size={16} className="text-indigo-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Full Branch Leaderboard</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 font-bold">
                            {BRANCHES.length} branches
                        </span>
                    </div>
                    <div className="flex gap-1 flex-wrap">
                        {(['revenue', 'growth', 'npa', 'collection'] as SortKey[]).map(k => (
                            <button key={k} onClick={() => handleSort(k)}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg capitalize transition-all border',
                                    sortKey === k
                                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                                        : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                {k} {sortKey === k ? (sortDir === 'desc' ? '↓' : '↑') : ''}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Rank', 'Branch', 'Manager', 'Revenue vs Target', 'Growth', 'NPA Ratio', 'Collection %', 'Rating', 'Status', ''].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {sorted.map((b, i) => {
                                const st = ST[b.status];
                                const isOnTarget = b.revenue >= b.target;
                                const pct = ((b.revenue / b.target) * 100).toFixed(0);
                                return (
                                    <motion.tr key={b.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.025, duration: 0.2 }}
                                        onClick={() => setSelectedBranch(toFull(b))}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors cursor-pointer group">
                                        {/* Rank */}
                                        <td className="py-3.5 pl-4 pr-2">
                                            <div className="flex items-center gap-1.5">
                                                {b.rank <= 3 ? (
                                                    <span className="text-base leading-none">{RANK_ICONS[b.rank - 1]}</span>
                                                ) : (
                                                    <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-[10px] font-black text-slate-500">
                                                        {b.rank}
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        {/* Branch */}
                                        <td className="py-3.5 pl-4 pr-2">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-[10px] font-black flex-shrink-0 shadow-sm"
                                                    style={{ background: `linear-gradient(135deg,${RANK_COLORS[Math.min(b.rank - 1, 4)]},${RANK_COLORS[Math.min(b.rank - 1, 4)]}99)` }}>
                                                    {b.id.slice(-2)}
                                                </div>
                                                <div>
                                                    <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 max-w-[150px] truncate">{b.name}</p>
                                                    <p className="text-[10px] text-slate-400 flex items-center gap-0.5"><MapPin size={8} />{b.city}</p>
                                                </div>
                                            </div>
                                        </td>
                                        {/* Manager */}
                                        <td className="py-3.5 pl-4 pr-2">
                                            <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">{b.manager}</p>
                                        </td>
                                        {/* Revenue vs Target */}
                                        <td className="py-3.5 pl-4 pr-2">
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-20 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full transition-all"
                                                        style={{ width: `${Math.min(+pct, 100)}%`, background: isOnTarget ? '#10b981' : '#f59e0b' }} />
                                                </div>
                                                <span className={cn('text-[10px] font-bold', isOnTarget ? 'text-emerald-600' : 'text-amber-600')}>
                                                    {pct}%
                                                </span>
                                            </div>
                                            <p className="text-[10px] text-slate-400 mt-0.5">₹{b.revenue}Cr / ₹{b.target}Cr</p>
                                        </td>
                                        {/* Growth */}
                                        <td className="py-3.5 pl-4 pr-2">
                                            <span className={cn('flex items-center gap-0.5 text-[11px] font-bold',
                                                b.growth >= 12 ? 'text-emerald-600' : b.growth >= 9 ? 'text-sky-600' : 'text-amber-600')}>
                                                <TrendingUp size={11} />+{b.growth}%
                                            </span>
                                        </td>
                                        {/* NPA */}
                                        <td className="py-3.5 pl-4 pr-2">
                                            <span className={cn('text-[11px] font-bold',
                                                b.npa > 2 ? 'text-rose-600' : b.npa > 1.5 ? 'text-amber-600' : 'text-emerald-600')}>
                                                {b.npa}%
                                            </span>
                                        </td>
                                        {/* Collection */}
                                        <td className="py-3.5 pl-4 pr-2">
                                            <span className={cn('text-[11px] font-bold',
                                                b.collection >= 95 ? 'text-emerald-600' : b.collection >= 92 ? 'text-amber-600' : 'text-rose-600')}>
                                                {b.collection}%
                                            </span>
                                        </td>
                                        {/* Rating */}
                                        <td className="py-3.5 pl-4 pr-2"><Stars rating={b.rating} /></td>
                                        {/* Status */}
                                        <td className="py-3.5 pl-4 pr-2">
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}>
                                                <div className={cn('w-1 h-1 rounded-full', st.dot)} />{st.label}
                                            </span>
                                        </td>
                                        {/* View Detail */}
                                        <td className="py-3.5 pl-2 pr-4">
                                            <button
                                                onClick={e => { e.stopPropagation(); setSelectedBranch(toFull(b)); }}
                                                className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-slate-400 hover:text-indigo-600 transition-all">
                                                <Eye size={14} />
                                            </button>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Table Footer */}
                <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                    <p className="text-[11px] text-slate-400">
                        Sorted by <span className="font-bold text-slate-600 dark:text-slate-300 capitalize">{sortKey}</span> ({sortDir === 'desc' ? 'high → low' : 'low → high'})
                    </p>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-semibold">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            {onTarget} on target
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-amber-600 font-semibold">
                            <AlertTriangle size={9} />
                            {BRANCHES.length - onTarget} below target
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
