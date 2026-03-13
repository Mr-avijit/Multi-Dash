import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    MapPin, Users, TrendingUp, TrendingDown, Search, Download,
    RefreshCw, Building2, ChevronRight, ArrowUpRight, ArrowDownRight,
    Star, Wifi, WifiOff, AlertTriangle, CheckCircle2, Activity,
    Banknote, CreditCard, BarChart3, Clock, Eye, UserCheck, ShieldAlert, Phone, Mail
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line,
    PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import BranchFullDetailView from './BranchFullDetailView';
import AddBranchPage from './AddBranchPage';

/* ── Types ── */
type BranchStatus = 'excellent' | 'good' | 'needs-attention' | 'critical';
type Region = 'North' | 'South' | 'East' | 'West' | 'Central';

interface Branch {
    id: string; name: string; city: string; region: Region;
    manager: string; phone: string; email: string;
    staff: number; customers: number; newCustomers: number;
    deposits: number; loans: number; revenue: number;
    target: number; growth: number; npa: number;
    atmTotal: number; atmOnline: number;
    rating: number; status: BranchStatus;
    established: string; area: string;
}

/* ── Mock Data ── */
const BRANCHES: Branch[] = [
    { id: 'BR-001', name: 'Head Office – Main Branch', city: 'Mumbai', region: 'West', manager: 'Amit Shah', phone: '+91 22 4001 0001', email: 'hq@financecore.in', staff: 84, customers: 24800, newCustomers: 320, deposits: 482, loans: 312, revenue: 9.8, target: 9.2, growth: 14.2, npa: 1.2, atmTotal: 6, atmOnline: 6, rating: 4.9, status: 'excellent', established: 'Jan 2005', area: 'Nariman Point' },
    { id: 'BR-002', name: 'Connaught Place Branch', city: 'New Delhi', region: 'North', manager: 'Priya Nair', phone: '+91 11 4201 2001', email: 'delhi.cp@financecore.in', staff: 62, customers: 19400, newCustomers: 214, deposits: 364, loans: 241, revenue: 7.4, target: 7.0, growth: 11.8, npa: 1.4, atmTotal: 4, atmOnline: 4, rating: 4.7, status: 'excellent', established: 'Mar 2008', area: 'Connaught Place' },
    { id: 'BR-003', name: 'Koramangala Branch', city: 'Bengaluru', region: 'South', manager: 'Rajan Pillai', phone: '+91 80 4101 3001', email: 'blr.kora@financecore.in', staff: 58, customers: 17200, newCustomers: 198, deposits: 298, loans: 196, revenue: 6.2, target: 6.5, growth: 9.3, npa: 1.9, atmTotal: 4, atmOnline: 3, rating: 4.3, status: 'good', established: 'Jun 2010', area: 'Koramangala 5th Block' },
    { id: 'BR-004', name: 'Salt Lake Branch', city: 'Kolkata', region: 'East', manager: 'Debashis Roy', phone: '+91 33 4301 4001', email: 'kol.sl@financecore.in', staff: 51, customers: 14100, newCustomers: 112, deposits: 241, loans: 158, revenue: 5.1, target: 5.8, growth: 7.1, npa: 2.3, atmTotal: 3, atmOnline: 2, rating: 3.9, status: 'needs-attention', established: 'Sep 2012', area: 'Sector V, Salt Lake' },
    { id: 'BR-005', name: 'Banjara Hills Branch', city: 'Hyderabad', region: 'South', manager: 'Sunita Rao', phone: '+91 40 4501 5001', email: 'hyd.bh@financecore.in', staff: 47, customers: 13600, newCustomers: 176, deposits: 218, loans: 138, revenue: 4.8, target: 4.5, growth: 12.4, npa: 1.6, atmTotal: 3, atmOnline: 3, rating: 4.6, status: 'excellent', established: 'Feb 2013', area: 'Road No. 12, Banjara Hills' },
    { id: 'BR-006', name: 'SG Highway Branch', city: 'Ahmedabad', region: 'West', manager: 'Viral Mehta', phone: '+91 79 4601 6001', email: 'ahm.sgh@financecore.in', staff: 44, customers: 12200, newCustomers: 148, deposits: 196, loans: 124, revenue: 4.2, target: 4.4, growth: 8.9, npa: 1.8, atmTotal: 3, atmOnline: 3, rating: 4.2, status: 'good', established: 'Nov 2014', area: 'S.G. Highway' },
    { id: 'BR-007', name: 'Alwarpet Branch', city: 'Chennai', region: 'South', manager: 'Karthik Iyer', phone: '+91 44 4701 7001', email: 'chn.alw@financecore.in', staff: 41, customers: 11800, newCustomers: 94, deposits: 184, loans: 119, revenue: 3.9, target: 4.1, growth: 6.4, npa: 2.1, atmTotal: 2, atmOnline: 1, rating: 3.7, status: 'needs-attention', established: 'Apr 2015', area: 'Alwarpet, Chennai' },
    { id: 'BR-008', name: 'Airport Road Branch', city: 'Pune', region: 'West', manager: 'Sanjay Desai', phone: '+91 20 4801 8001', email: 'pun.ar@financecore.in', staff: 38, customers: 10400, newCustomers: 204, deposits: 162, loans: 104, revenue: 3.5, target: 3.3, growth: 15.6, npa: 1.1, atmTotal: 2, atmOnline: 2, rating: 4.8, status: 'excellent', established: 'Jul 2016', area: 'Yerwada, Airport Rd' },
    { id: 'BR-009', name: 'Jubilee Hills Branch', city: 'Hyderabad', region: 'South', manager: 'Meera Krishnan', phone: '+91 40 4901 9001', email: 'hyd.jh@financecore.in', staff: 36, customers: 9800, newCustomers: 88, deposits: 148, loans: 96, revenue: 3.2, target: 3.0, growth: 5.2, npa: 2.6, atmTotal: 2, atmOnline: 1, rating: 3.5, status: 'critical', established: 'Jan 2017', area: 'Road No. 36, Jubilee Hills' },
    { id: 'BR-010', name: 'Navrangpura Branch', city: 'Ahmedabad', region: 'West', manager: 'Rohan Shah', phone: '+91 79 5001 0001', email: 'ahm.nav@financecore.in', staff: 34, customers: 8900, newCustomers: 124, deposits: 132, loans: 84, revenue: 2.9, target: 2.8, growth: 10.4, npa: 1.5, atmTotal: 2, atmOnline: 2, rating: 4.4, status: 'good', established: 'May 2018', area: 'Navrangpura' },
];

const MONTHLY_REVENUE = [
    { m: 'Aug', hq: 8.2, delhi: 6.4, blr: 5.6, hyd: 4.2, pune: 3.0 },
    { m: 'Sep', hq: 8.6, delhi: 6.7, blr: 5.8, hyd: 4.4, pune: 3.1 },
    { m: 'Oct', hq: 9.1, delhi: 7.0, blr: 5.9, hyd: 4.5, pune: 3.2 },
    { m: 'Nov', hq: 9.4, delhi: 7.2, blr: 6.0, hyd: 4.7, pune: 3.3 },
    { m: 'Dec', hq: 9.6, delhi: 7.3, blr: 6.1, hyd: 4.8, pune: 3.4 },
    { m: 'Jan', hq: 9.8, delhi: 7.4, blr: 6.2, hyd: 4.8, pune: 3.5 },
];

const NPA_TREND = [
    { m: 'Aug', avg: 1.92 }, { m: 'Sep', avg: 1.85 },
    { m: 'Oct', avg: 1.80 }, { m: 'Nov', avg: 1.75 },
    { m: 'Dec', avg: 1.71 }, { m: 'Jan', avg: 1.68 },
];

const REGION_DATA = [
    { region: 'West', branches: 3, revenue: 17.5, color: '#6366f1' },
    { region: 'South', branches: 3, revenue: 14.9, color: '#10b981' },
    { region: 'North', branches: 1, revenue: 7.4, color: '#f59e0b' },
    { region: 'East', branches: 1, revenue: 5.1, color: '#3b82f6' },
    { region: 'Central', branches: 2, revenue: 7.1, color: '#ec4899' },
];

const FOOTFALL = [
    { hour: '8AM', visitors: 280 }, { hour: '10AM', visitors: 520 },
    { hour: '12PM', visitors: 840 }, { hour: '2PM', visitors: 680 },
    { hour: '4PM', visitors: 960 }, { hour: '6PM', visitors: 720 },
];

/* ── Helpers ── */
const fd = (d = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay: d, ease: [0.22, 1, 0.36, 1] as any },
});

const ST: Record<BranchStatus, { badge: string; dot: string; label: string }> = {
    excellent: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:ring-emerald-800', dot: 'bg-emerald-500', label: 'Excellent' },
    good: { badge: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200 dark:bg-sky-900/20 dark:text-sky-400 dark:ring-sky-800', dot: 'bg-sky-500', label: 'Good' },
    'needs-attention': { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:ring-amber-800', dot: 'bg-amber-500 animate-pulse', label: 'Needs Attention' },
    critical: { badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:ring-rose-800', dot: 'bg-rose-500 animate-pulse', label: 'Critical' },
};

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? p.color ?? '#888' }} />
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
                <Star key={s} size={10}
                    className={s <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-neutral-700'}
                />
            ))}
            <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 ml-1">{rating}</span>
        </div>
    );
}

export default function AllBranches() {
    const [regionFilter, setRegionFilter] = useState<Region | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<BranchStatus | 'All'>('All');
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState<'revenue' | 'customers' | 'growth' | 'npa'>('revenue');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
    const [showAddBranch, setShowAddBranch] = useState(false);

    const filtered = useMemo(() => BRANCHES
        .filter(b =>
            (regionFilter === 'All' || b.region === regionFilter) &&
            (statusFilter === 'All' || b.status === statusFilter) &&
            (!search || b.name.toLowerCase().includes(search.toLowerCase()) ||
                b.city.toLowerCase().includes(search.toLowerCase()) ||
                b.manager.toLowerCase().includes(search.toLowerCase()))
        )
        .sort((a, b) => sortDir === 'desc' ? b[sortBy] - a[sortBy] : a[sortBy] - b[sortBy]),
        [regionFilter, statusFilter, search, sortBy, sortDir]);

    const totalRevenue = BRANCHES.reduce((s, b) => s + b.revenue, 0);
    const totalCustomers = BRANCHES.reduce((s, b) => s + b.customers, 0);
    const totalDeposits = BRANCHES.reduce((s, b) => s + b.deposits, 0);
    const totalAtm = BRANCHES.reduce((s, b) => s + b.atmTotal, 0);
    const onlineAtm = BRANCHES.reduce((s, b) => s + b.atmOnline, 0);
    const avgNpa = (BRANCHES.reduce((s, b) => s + b.npa, 0) / BRANCHES.length).toFixed(2);
    const needsAttention = BRANCHES.filter(b => b.status === 'needs-attention' || b.status === 'critical').length;

    const kpis = [
        { label: 'Total Branches', value: BRANCHES.length.toString(), sub: 'Across 5 regions', delta: '+2 this FY', up: true, icon: <Building2 size={16} />, grad: 'from-indigo-500 to-indigo-700' },
        { label: 'Total Customers', value: (totalCustomers / 1000).toFixed(1) + 'K', sub: '+1,679 this month', delta: '+5.7%', up: true, icon: <Users size={16} />, grad: 'from-sky-500 to-blue-700' },
        { label: 'Network Revenue', value: '₹' + totalRevenue.toFixed(1) + 'Cr', sub: 'Feb 2025', delta: '+12.4%', up: true, icon: <Banknote size={16} />, grad: 'from-emerald-500 to-teal-700' },
        { label: 'Total Deposits', value: '₹' + totalDeposits + 'Cr', sub: 'All branches', delta: '+8.2%', up: true, icon: <BarChart3 size={16} />, grad: 'from-amber-500 to-orange-600' },
        { label: 'ATMs Online', value: `${onlineAtm}/${totalAtm}`, sub: `${totalAtm - onlineAtm} with issues`, delta: `${((onlineAtm / totalAtm) * 100).toFixed(0)}%`, up: onlineAtm / totalAtm > 0.85, icon: <CreditCard size={16} />, grad: 'from-violet-500 to-purple-700' },
        { label: 'Avg NPA Ratio', value: avgNpa + '%', sub: 'Network-wide', delta: '↓ improving', up: true, icon: <ShieldAlert size={16} />, grad: 'from-rose-500 to-red-700' },
        { label: 'Needs Attention', value: needsAttention.toString(), sub: 'Branches flagged', delta: 'Review now', up: false, icon: <AlertTriangle size={16} />, grad: 'from-orange-400 to-orange-600' },
        { label: 'Staff Strength', value: BRANCHES.reduce((s, b) => s + b.staff, 0).toString(), sub: '18 open positions', delta: '+12', up: true, icon: <UserCheck size={16} />, grad: 'from-teal-500 to-cyan-700' },
    ];

    const handleSort = (field: typeof sortBy) => {
        if (sortBy === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortBy(field); setSortDir('desc'); }
    };

    // ── Early returns AFTER all hooks ──
    if (showAddBranch) return <AddBranchPage onBack={() => setShowAddBranch(false)} />;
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
                        <span className="font-semibold text-slate-700 dark:text-slate-300">All Branches</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
                            <MapPin size={18} />
                        </div>
                        All Branches
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        <span className="text-slate-600 dark:text-slate-400 font-semibold">{BRANCHES.length} active branches</span> ·
                        <span className="text-emerald-600 font-bold"> {BRANCHES.filter(b => b.status === 'excellent').length} excellent</span> ·
                        <span className="text-amber-500 font-bold"> {needsAttention} flagged</span>
                        <span className="ml-2 text-[10px] bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 px-2 py-0.5 rounded-full font-semibold">
                            Live · as of Mar 2025
                        </span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {[{ l: 'Export', i: <Download size={13} /> }, { l: 'Refresh', i: <RefreshCw size={13} /> }].map(b => (
                        <motion.button key={b.l} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                            {b.i} {b.l}
                        </motion.button>
                    ))}
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setShowAddBranch(true)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md shadow-indigo-200"
                        style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
                        <Building2 size={13} /> Add Branch
                    </motion.button>
                </div>
            </motion.div>

            {/* ── Alert Banner ── */}
            {needsAttention > 0 && (
                <motion.div {...fd(0.04)}
                    className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-amber-200 dark:border-amber-900/40 bg-amber-50 dark:bg-amber-900/10">
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse flex-shrink-0" />
                    <AlertTriangle size={14} className="text-amber-600 flex-shrink-0" />
                    <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 flex-1">
                        <span className="font-black">{needsAttention} branches require immediate attention:</span> NPA ratio above threshold, ATM offline, or performance below target — please review today.
                    </p>
                    <button className="text-[10px] font-bold px-3 py-1 rounded-lg bg-amber-600 text-white flex-shrink-0 hover:bg-amber-700 transition-colors">
                        Review Now
                    </button>
                </motion.div>
            )}

            {/* ── KPI Cards ── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
                {kpis.map((k, i) => (
                    <motion.div key={k.label} {...fd(0.06 + i * 0.03)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md hover:shadow-slate-200/60 dark:hover:shadow-none transition-all duration-300 p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.grad)}>
                                {k.icon}
                            </div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5',
                                k.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-red-50 text-red-600 dark:bg-red-900/20')}>
                                {k.up ? <ArrowUpRight size={8} /> : <ArrowDownRight size={8} />} {k.delta}
                            </span>
                        </div>
                        <p className="text-lg font-black text-slate-800 dark:text-white leading-tight">{k.value}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.label}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── Charts Row 1 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Revenue Trend */}
                <motion.div {...fd(0.18)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Branch Revenue Trends (₹Cr)</p>
                            <p className="text-[11px] text-slate-400">Top 5 branches — Aug to Jan</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {[
                                { l: 'HQ', c: '#6366f1' }, { l: 'Delhi', c: '#10b981' },
                                { l: 'Bengaluru', c: '#f59e0b' }, { l: 'Hyderabad', c: '#ec4899' }, { l: 'Pune', c: '#3b82f6' },
                            ].map(x => (
                                <div key={x.l} className="flex items-center gap-1">
                                    <div className="w-2 h-2 rounded-full" style={{ background: x.c }} />
                                    <span className="text-[10px] text-slate-400">{x.l}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={MONTHLY_REVENUE} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                <defs>
                                    {[['g1', '#6366f1'], ['g2', '#10b981'], ['g3', '#f59e0b'], ['g4', '#ec4899'], ['g5', '#3b82f6']].map(([id, c]) => (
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
                                <Area isAnimationActive dataKey="hq" name="HQ" stroke="#6366f1" strokeWidth={2.5} fill="url(#g1)" dot={false} />
                                <Area isAnimationActive dataKey="delhi" name="Delhi" stroke="#10b981" strokeWidth={2} fill="url(#g2)" dot={false} />
                                <Area isAnimationActive dataKey="blr" name="Bengaluru" stroke="#f59e0b" strokeWidth={2} fill="url(#g3)" dot={false} />
                                <Area isAnimationActive dataKey="hyd" name="Hyderabad" stroke="#ec4899" strokeWidth={2} fill="url(#g4)" dot={false} />
                                <Area isAnimationActive dataKey="pune" name="Pune" stroke="#3b82f6" strokeWidth={2} fill="url(#g5)" dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Region Distribution */}
                <motion.div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Regional Distribution</p>
                    <p className="text-[11px] text-slate-400 mb-3">Revenue share by region</p>
                    <div className="h-[130px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive data={REGION_DATA} cx="50%" cy="50%" innerRadius={36} outerRadius={58} paddingAngle={3} dataKey="revenue">
                                    {REGION_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`₹${v}Cr`, 'Revenue']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-2 space-y-1.5">
                        {REGION_DATA.map(r => (
                            <div key={r.region} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: r.color }} />
                                <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <motion.div className="h-full rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(r.revenue / totalRevenue) * 100}%` }}
                                        transition={{ duration: 0.9, ease: 'easeOut' }}
                                        style={{ background: r.color }} />
                                </div>
                                <span className="text-[10px] text-slate-500 w-12">{r.region}</span>
                                <span className="text-[10px] font-bold w-10 text-right" style={{ color: r.color }}>₹{r.revenue}Cr</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Charts Row 2: NPA Trend + Footfall + ATM Status ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* NPA Trend */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Avg NPA Ratio Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Network-wide — Aug to Jan</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={NPA_TREND} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[1.5, 2.1]} tickFormatter={v => `${v}%`} />
                                <Tooltip content={<ChartTip />} />
                                <Line isAnimationActive dataKey="avg" name="NPA" stroke="#ef4444" strokeWidth={2.5} dot={{ fill: '#ef4444', r: 3 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-2 flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30">
                        <TrendingDown size={14} className="text-emerald-600" />
                        <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">
                            NPA down 0.24% over 6 months · Improving trend
                        </p>
                    </div>
                </motion.div>

                {/* Daily Footfall */}
                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Network Footfall Today</p>
                    <p className="text-[11px] text-slate-400 mb-4">Visitor count across all branches by hour</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={FOOTFALL} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive dataKey="visitors" name="Visitors" radius={[4, 4, 0, 0]} barSize={28}>
                                    {FOOTFALL.map((_, i) => (
                                        <Cell key={i} fill={i === 4 ? '#6366f1' : '#c7d2fe'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2">Peak: <span className="font-bold text-indigo-600">4PM–6PM</span> · Total today: <span className="font-bold text-slate-700 dark:text-slate-300">5,000+ visits</span></p>
                </motion.div>

                {/* ATM network summary */}
                <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">ATM Network</p>
                            <p className="text-[11px] text-slate-400">Live status across all branches</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] text-emerald-600 font-semibold">Live</span>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {[
                            { label: 'Online', count: onlineAtm, total: totalAtm, color: '#10b981', bg: 'bg-emerald-100 dark:bg-emerald-900/20', icon: <Wifi size={13} className="text-emerald-600" /> },
                            { label: 'Offline', count: BRANCHES.filter(b => b.atmOnline < b.atmTotal).reduce((s, b) => s + (b.atmTotal - b.atmOnline), 0), total: totalAtm, color: '#ef4444', bg: 'bg-red-100 dark:bg-red-900/20', icon: <WifiOff size={13} className="text-red-500" /> },
                            { label: 'Low Cash', count: 2, total: totalAtm, color: '#f59e0b', bg: 'bg-amber-100 dark:bg-amber-900/20', icon: <AlertTriangle size={13} className="text-amber-600" /> },
                        ].map(a => (
                            <div key={a.label} className="flex items-center gap-3">
                                <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0', a.bg)}>{a.icon}</div>
                                <div className="flex-1">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.label}</span>
                                        <span className="text-xs font-black" style={{ color: a.color }}>{a.count}</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <motion.div className="h-full rounded-full"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(a.count / a.total) * 100}%` }}
                                            transition={{ duration: 0.8 }}
                                            style={{ background: a.color }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                        <p className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">
                            {onlineAtm}/{totalAtm} ATMs operational · {((onlineAtm / totalAtm) * 100).toFixed(0)}% uptime
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* ── Branch Register Table ── */}
            <motion.div {...fd(0.3)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Building2 size={16} className="text-indigo-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Branch Directory</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 font-bold">
                            {filtered.length} branches
                        </span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => setSearch(e.target.value)}
                            placeholder="Search branch, city, manager..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 w-48" />
                    </div>
                    {[
                        { val: regionFilter, set: (v: any) => setRegionFilter(v), opts: ['All', 'North', 'South', 'East', 'West', 'Central'], ph: 'Region' },
                        { val: statusFilter, set: (v: any) => setStatusFilter(v), opts: ['All', 'excellent', 'good', 'needs-attention', 'critical'], ph: 'Status' },
                    ].map(f => (
                        <select key={f.ph} value={f.val} onChange={e => f.set(e.target.value)}
                            className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none capitalize">
                            {f.opts.map(o => <option key={o} value={o}>{o === 'All' ? `All ${f.ph}s` : o.replace('-', ' ')}</option>)}
                        </select>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { h: 'Branch', w: '' },
                                    { h: 'Manager', w: '' },
                                    { h: 'Customers', w: '', sort: 'customers' as const },
                                    { h: 'Revenue', w: '', sort: 'revenue' as const },
                                    { h: 'Target', w: '' },
                                    { h: 'Growth', w: '', sort: 'growth' as const },
                                    { h: 'NPA', w: '', sort: 'npa' as const },
                                    { h: 'ATM', w: '' },
                                    { h: 'Rating', w: '' },
                                    { h: 'Status', w: '' },
                                    { h: '', w: '' },
                                ].map((col, ci) => (
                                    <th key={ci}
                                        onClick={() => col.sort && handleSort(col.sort)}
                                        className={cn('text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider',
                                            col.sort && 'cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 select-none')}>
                                        <span className="flex items-center gap-1">
                                            {col.h}
                                            {col.sort && sortBy === col.sort && (
                                                sortDir === 'desc' ? <TrendingDown size={10} /> : <TrendingUp size={10} />
                                            )}
                                        </span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {filtered.map((b, i) => {
                                    const st = ST[b.status];
                                    const isOnTarget = b.revenue >= b.target;
                                    return (
                                        <React.Fragment key={b.id}>
                                            <motion.tr
                                                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: i * 0.03, duration: 0.2 }}
                                                className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors group cursor-pointer"
                                                onClick={() => setSelectedBranch(b)}>
                                                {/* Branch */}
                                                <td className="py-3.5 pl-4 pr-2">
                                                    <div className="flex items-center gap-2.5">
                                                        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-black flex-shrink-0 shadow-sm"
                                                            style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
                                                            {b.id.slice(-2)}
                                                        </div>
                                                        <div>
                                                            <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 transition-colors max-w-[160px] truncate">{b.name}</p>
                                                            <p className="text-[10px] text-slate-400 flex items-center gap-1"><MapPin size={9} />{b.city} · {b.region}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                {/* Manager */}
                                                <td className="py-3.5 pl-4 pr-2">
                                                    <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{b.manager}</p>
                                                    <p className="text-[10px] text-slate-400">Branch Manager</p>
                                                </td>
                                                {/* Customers */}
                                                <td className="py-3.5 pl-4 pr-2">
                                                    <p className="text-[11px] font-semibold text-slate-800 dark:text-white">{b.customers.toLocaleString()}</p>
                                                    <p className="text-[10px] text-emerald-600 font-semibold">+{b.newCustomers} new</p>
                                                </td>
                                                {/* Revenue */}
                                                <td className="py-3.5 pl-4 pr-2">
                                                    <p className="text-[11px] font-black text-slate-800 dark:text-white">₹{b.revenue}Cr</p>
                                                    <p className="text-[10px] text-slate-400">Deposits: ₹{b.deposits}Cr</p>
                                                </td>
                                                {/* Target */}
                                                <td className="py-3.5 pl-4 pr-2">
                                                    <div className="flex items-center gap-1.5">
                                                        <div className="h-1.5 w-16 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                            <div className="h-full rounded-full transition-all"
                                                                style={{ width: `${Math.min((b.revenue / b.target) * 100, 100)}%`, background: isOnTarget ? '#10b981' : '#f59e0b' }} />
                                                        </div>
                                                        <span className={cn('text-[10px] font-bold', isOnTarget ? 'text-emerald-600' : 'text-amber-600')}>
                                                            {((b.revenue / b.target) * 100).toFixed(0)}%
                                                        </span>
                                                    </div>
                                                    <p className="text-[10px] text-slate-400 mt-0.5">Tgt ₹{b.target}Cr</p>
                                                </td>
                                                {/* Growth */}
                                                <td className="py-3.5 pl-4 pr-2">
                                                    <span className={cn('text-[11px] font-bold flex items-center gap-0.5',
                                                        b.growth > 12 ? 'text-emerald-600' : b.growth > 8 ? 'text-sky-600' : 'text-amber-600')}>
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
                                                {/* ATM */}
                                                <td className="py-3.5 pl-4 pr-2">
                                                    <div className="flex items-center gap-1">
                                                        <div className={cn('w-1.5 h-1.5 rounded-full', b.atmOnline === b.atmTotal ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse')} />
                                                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                                                            {b.atmOnline}/{b.atmTotal}
                                                        </span>
                                                    </div>
                                                </td>
                                                {/* Rating */}
                                                <td className="py-3.5 pl-4 pr-2"><Stars rating={b.rating} /></td>
                                                {/* Status */}
                                                <td className="py-3.5 pl-4 pr-2">
                                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}>
                                                        <div className={cn('w-1 h-1 rounded-full', st.dot)} />
                                                        {st.label}
                                                    </span>
                                                </td>
                                                {/* Open detail */}
                                                <td className="py-3.5 pl-4 pr-4">
                                                    <button onClick={e => { e.stopPropagation(); setSelectedBranch(b); }}
                                                        className="p-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-slate-400 hover:text-indigo-600 transition-all">
                                                        <Eye size={14} />
                                                    </button>
                                                </td>
                                            </motion.tr>
                                        </React.Fragment>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {filtered.length === 0 && (
                    <div className="py-16 text-center">
                        <Building2 size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No branches match your filters</p>
                    </div>
                )}

                {/* Table Footer */}
                <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                    <p className="text-[11px] text-slate-400">
                        Showing <span className="font-bold text-slate-600 dark:text-slate-300">{filtered.length}</span> of <span className="font-bold">{BRANCHES.length}</span> branches
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                        <Clock size={10} />
                        <span>Last refreshed: just now</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
