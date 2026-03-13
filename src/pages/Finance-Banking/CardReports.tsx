import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    CreditCard, ChevronRight, Download, RefreshCw, Search, BarChart2,
    ArrowUpRight, ArrowDownRight, AlertTriangle, FileText, Filter,
    CheckCircle2, Clock, XCircle, Activity, Shield, TrendingUp, Zap
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell, ComposedChart, Line, LineChart
} from 'recharts';
import CardDetailView, { CardRecord } from './CardDetailView';
import GenerateCardReport from './GenerateCardReport';

type CardType = 'Debit' | 'Credit' | 'Prepaid' | 'Corporate';
type CardStatus = 'Active' | 'Blocked' | 'Expired' | 'Hotlisted';

interface Card {
    id: string; cardNo: string; holder: string; type: CardType; status: CardStatus;
    limit: number; used: number; transactions: number; branch: string;
    issued: string; expiry: string; alerts: number;
}

const CARDS: Card[] = [
    { id: 'C01', cardNo: '•••• •••• •••• 4821', holder: 'Priya Menon', type: 'Credit', status: 'Active', limit: 200000, used: 142000, transactions: 48, branch: 'Mumbai Main', issued: 'Jan 2023', expiry: 'Jan 2027', alerts: 0 },
    { id: 'C02', cardNo: '•••• •••• •••• 9134', holder: 'Apex Industries', type: 'Corporate', status: 'Active', limit: 1000000, used: 680000, transactions: 134, branch: 'Delhi CP', issued: 'Mar 2022', expiry: 'Mar 2026', alerts: 2 },
    { id: 'C03', cardNo: '•••• •••• •••• 7261', holder: 'Suresh Kumar', type: 'Debit', status: 'Blocked', limit: 50000, used: 0, transactions: 0, branch: 'Chennai Anna', issued: 'Jun 2021', expiry: 'Jun 2025', alerts: 3 },
    { id: 'C04', cardNo: '•••• •••• •••• 3847', holder: 'Meera Iyer', type: 'Credit', status: 'Active', limit: 150000, used: 42000, transactions: 22, branch: 'Kochi Central', issued: 'Aug 2023', expiry: 'Aug 2027', alerts: 0 },
    { id: 'C05', cardNo: '•••• •••• •••• 6192', holder: 'Rohit Mehta', type: 'Prepaid', status: 'Active', limit: 25000, used: 18400, transactions: 31, branch: 'Pune Main', issued: 'Feb 2024', expiry: 'Feb 2026', alerts: 1 },
    { id: 'C06', cardNo: '•••• •••• •••• 5530', holder: 'GreenTech Solutions', type: 'Corporate', status: 'Hotlisted', limit: 500000, used: 0, transactions: 0, branch: 'Bangalore Main', issued: 'Apr 2022', expiry: 'Apr 2026', alerts: 5 },
    { id: 'C07', cardNo: '•••• •••• •••• 2748', holder: 'Anjali Sharma', type: 'Credit', status: 'Active', limit: 300000, used: 190000, transactions: 67, branch: 'Hyderabad Main', issued: 'Nov 2023', expiry: 'Nov 2027', alerts: 0 },
    { id: 'C08', cardNo: '•••• •••• •••• 8843', holder: 'Deepa Nambiar', type: 'Debit', status: 'Expired', limit: 50000, used: 0, transactions: 0, branch: 'Trivandrum', issued: 'Mar 2021', expiry: 'Mar 2024', alerts: 0 },
    { id: 'C09', cardNo: '•••• •••• •••• 1127', holder: 'Vishal Exports', type: 'Corporate', status: 'Active', limit: 750000, used: 412000, transactions: 89, branch: 'Surat Branch', issued: 'Oct 2022', expiry: 'Oct 2026', alerts: 1 },
    { id: 'C10', cardNo: '•••• •••• •••• 3394', holder: 'Ravi Krishnan', type: 'Credit', status: 'Active', limit: 100000, used: 28000, transactions: 15, branch: 'Chennai Anna', issued: 'Jan 2024', expiry: 'Jan 2028', alerts: 0 },
];

const MONTHLY_TXN = [
    { m: 'Sep', vol: 48200, cnt: 12840 }, { m: 'Oct', vol: 52400, cnt: 13920 },
    { m: 'Nov', vol: 49800, cnt: 12310 }, { m: 'Dec', vol: 68400, cnt: 18200 },
    { m: 'Jan', vol: 57200, cnt: 15480 }, { m: 'Feb', vol: 63800, cnt: 16920 },
];
const FRAUD_TREND = [
    { m: 'Sep', cases: 14, amt: 284 }, { m: 'Oct', cases: 11, amt: 218 },
    { m: 'Nov', cases: 18, amt: 392 }, { m: 'Dec', cases: 22, amt: 448 },
    { m: 'Jan', cases: 9, amt: 176 }, { m: 'Feb', cases: 7, amt: 142 },
];
const TYPE_MIX = [
    { name: 'Credit', value: 42.4, color: '#1d4ed8' },
    { name: 'Debit', value: 28.8, color: '#059669' },
    { name: 'Corporate', value: 22.1, color: '#f59e0b' },
    { name: 'Prepaid', value: 6.7, color: '#7c3aed' },
];
const SPEND_CAT = [
    { cat: 'Retail', pct: 34.2, color: '#1d4ed8' }, { cat: 'Travel', pct: 18.6, color: '#0ea5e9' },
    { cat: 'Dining', pct: 14.8, color: '#f59e0b' }, { cat: 'Fuel', pct: 10.4, color: '#ef4444' },
    { cat: 'Online', pct: 22.0, color: '#7c3aed' },
];
const UTIL_TREND = [
    { m: 'Sep', util: 62.4 }, { m: 'Oct', util: 64.8 }, { m: 'Nov', util: 61.2 },
    { m: 'Dec', util: 68.9 }, { m: 'Jan', util: 65.4 }, { m: 'Feb', util: 67.1 },
];

const TYPE_CFG: Record<CardType, { bg: string; text: string }> = {
    Credit: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-400' },
    Debit: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400' },
    Corporate: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400' },
    Prepaid: { bg: 'bg-violet-50 dark:bg-violet-900/20', text: 'text-violet-700 dark:text-violet-400' },
};
const ST_CFG: Record<CardStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Blocked: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500' },
    Expired: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    Hotlisted: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500 animate-pulse' },
};

const fmtK = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n >= 1000 ? `₹${(n / 1000).toFixed(0)}K` : `₹${n}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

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

const PAGE_SIZE = 8;

type PageView = 'list' | 'detail' | 'generate';

export default function CardReports() {
    const [pageView, setPageView] = useState<PageView>('list');
    const [selectedCard, setSelectedCard] = useState<CardRecord | null>(null);
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState<CardType | 'All'>('All');
    const [stFilter, setStFilter] = useState<CardStatus | 'All'>('All');
    const [page, setPage] = useState(1);
    const [chartTab, setChartTab] = useState<'volume' | 'fraud' | 'utilization'>('volume');

    // ── All hooks must run unconditionally BEFORE any early returns ──
    const filtered = useMemo(() => CARDS.filter(c =>
        (typeFilter === 'All' || c.type === typeFilter) &&
        (stFilter === 'All' || c.status === stFilter) &&
        (!search || c.holder.toLowerCase().includes(search.toLowerCase()) ||
            c.cardNo.includes(search) || c.branch.toLowerCase().includes(search.toLowerCase()))
    ), [typeFilter, stFilter, search]);
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const totalCards = CARDS.length;
    const activeCards = CARDS.filter(c => c.status === 'Active').length;
    const blockedCards = CARDS.filter(c => c.status === 'Blocked' || c.status === 'Hotlisted').length;
    const totalLimit = CARDS.reduce((s, c) => s + c.limit, 0);
    const totalUsed = CARDS.reduce((s, c) => s + c.used, 0);
    const avgUtil = ((totalUsed / totalLimit) * 100).toFixed(1);
    const totalAlerts = CARDS.reduce((s, c) => s + c.alerts, 0);

    const kpis = [
        { l: 'Total Cards', v: totalCards.toLocaleString(), delta: '+124 new', up: true, sub: 'All types — Feb 2025', grad: 'from-blue-600 to-indigo-700', icon: <CreditCard size={15} /> },
        { l: 'Active Cards', v: activeCards.toLocaleString(), delta: `${((activeCards / totalCards) * 100).toFixed(0)}% active`, up: true, sub: 'Live & transacting', grad: 'from-emerald-500 to-teal-600', icon: <CheckCircle2 size={15} /> },
        { l: 'Blocked / Hotlisted', v: blockedCards.toString(), delta: '-2 this week', up: true, sub: 'Need attention', grad: 'from-rose-500 to-red-700', icon: <XCircle size={15} /> },
        { l: 'Total Credit Limit', v: fmtK(totalLimit), delta: '+8.2%', up: true, sub: 'Avg: ' + fmtK(Math.round(totalLimit / CARDS.filter(c => c.type === 'Credit').length)), grad: 'from-slate-600 to-slate-800', icon: <Shield size={15} /> },
        { l: 'Avg Utilization', v: `${avgUtil}%`, delta: '+2.3%', up: false, sub: 'Credit cards — Feb', grad: 'from-amber-500 to-orange-600', icon: <Activity size={15} /> },
        { l: 'Fraud Alerts', v: totalAlerts.toString(), delta: '-5 vs Jan', up: true, sub: 'Open cases', grad: 'from-violet-500 to-purple-700', icon: <AlertTriangle size={15} /> },
    ];

    // ── Early returns AFTER all hooks ──
    if (pageView === 'generate') return <GenerateCardReport onClose={() => setPageView('list')} />;
    if (pageView === 'detail' && selectedCard) return <CardDetailView card={selectedCard} onBack={() => setPageView('list')} />;

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <BarChart2 size={11} />
                        <span className="font-medium text-slate-500">Reports &amp; Analytics</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Card Reports</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg" style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                            <CreditCard size={18} />
                        </div>
                        Card Reports
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        <span className="text-slate-600 dark:text-slate-400 font-semibold">{totalCards} cards</span> ·
                        <span className="text-emerald-600 font-bold"> {activeCards} active</span> ·
                        <span className="text-rose-600 font-bold"> {blockedCards} blocked/hotlisted</span> ·
                        <span className="text-amber-600 font-bold"> {totalAlerts} alerts</span>
                        <span className="ml-2 text-[10px] bg-blue-50 dark:bg-blue-900/20 text-blue-600 px-2 py-0.5 rounded-full font-semibold">As of 06 Mar 2025</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {[{ l: 'Export', i: <Download size={13} /> }, { l: 'Refresh', i: <RefreshCw size={13} /> }].map(b => (
                        <motion.button key={b.l} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                            {b.i} {b.l}
                        </motion.button>
                    ))}
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setPageView('generate')}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        <FileText size={13} /> Generate Report
                    </motion.button>
                </div>
            </motion.div>

            {/* ── Fraud Alert Banner ── */}
            {totalAlerts > 0 && (
                <motion.div {...fd(0.04)} className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-orange-200 dark:border-orange-900/40 bg-orange-50 dark:bg-orange-900/10">
                    <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse flex-shrink-0" />
                    <AlertTriangle size={14} className="text-orange-600 flex-shrink-0" />
                    <p className="text-xs font-semibold text-orange-700 dark:text-orange-400 flex-1">
                        <span className="font-black">{totalAlerts} Fraud Alerts Active:</span> {blockedCards} card(s) blocked/hotlisted — Immediate review required per PCI-DSS and RBI Card guidelines
                    </p>
                    <button className="text-[10px] font-bold px-3 py-1 rounded-lg bg-orange-600 text-white flex-shrink-0">Review Now</button>
                </motion.div>
            )}

            {/* ── KPI Cards ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {kpis.map((k, i) => (
                    <motion.div key={k.l} {...fd(0.06 + i * 0.04)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.grad)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>
                                {k.up ? <ArrowUpRight size={8} /> : <ArrowDownRight size={8} />} {k.delta}
                            </span>
                        </div>
                        <p className="text-xl font-black text-slate-800 dark:text-white leading-tight">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── Strip Metrics ── */}
            <div className="grid sm:grid-cols-4 gap-3">
                {[
                    { label: 'Monthly Txn Volume', value: '₹63,800 Cr', sub: 'Feb 2025 · +11.5% MoM', border: 'border-l-blue-500', text: 'text-blue-600' },
                    { label: 'Txn Count (Feb)', value: '16,920', sub: 'All card types combined', border: 'border-l-emerald-500', text: 'text-emerald-600' },
                    { label: 'Fraud Loss (Feb)', value: '₹1.42 Cr', sub: '0.22% of total volume', border: 'border-l-rose-500', text: 'text-rose-600' },
                    { label: 'Card Activation Rate', value: '91.4%', sub: 'Cards activated within 30d', border: 'border-l-amber-500', text: 'text-amber-600' },
                ].map((s, i) => (
                    <motion.div key={s.label} {...fd(0.14 + i * 0.02)}
                        className={cn('border-l-4 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', s.border)}>
                        <p className={cn('text-2xl font-black', s.text)}>{s.value}</p>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{s.label}</p>
                        <p className="text-[11px] text-slate-400">{s.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── Chart Tabs ── */}
            <motion.div {...fd(0.18)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit">
                {([['volume', 'Transaction Volume'], ['fraud', 'Fraud Analysis'], ['utilization', 'Utilization Trend']] as const).map(([k, label]) => (
                    <button key={k} onClick={() => setChartTab(k as any)}
                        className={cn('px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            chartTab === k ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {label}
                    </button>
                ))}
            </motion.div>

            {/* ── Charts ── */}
            <AnimatePresence mode="wait">
                {chartTab === 'volume' && (
                    <motion.div key="volume" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}
                        className="grid lg:grid-cols-3 gap-4">
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white">Monthly Card Transaction Volume &amp; Count</p>
                                    <p className="text-[11px] text-slate-400">₹ Crore · transactions — Sep–Feb 2025</p>
                                </div>
                                <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600">6 Months</span>
                            </div>
                            <div className="h-[210px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={MONTHLY_TXN} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar yAxisId="left" isAnimationActive dataKey="vol" name="₹ Volume" fill="#1d4ed8" fillOpacity={0.85} radius={[4, 4, 0, 0]} barSize={24} />
                                        <Line yAxisId="right" isAnimationActive dataKey="cnt" name="Count" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 3 }} />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        {/* Card Type Mix */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Cards by Type</p>
                            <p className="text-[11px] text-slate-400 mb-3">Portfolio distribution — Feb 2025</p>
                            <div className="h-[120px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie isAnimationActive data={TYPE_MIX} cx="50%" cy="50%" innerRadius={32} outerRadius={52} paddingAngle={2} dataKey="value">
                                            {TYPE_MIX.map((e, i) => <Cell key={i} fill={e.color} />)}
                                        </Pie>
                                        <Tooltip formatter={(v: any, n: any, p: any) => [`${v}%`, p.payload.name]} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="mt-2 space-y-1.5">
                                {TYPE_MIX.map(s => (
                                    <div key={s.name} className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                                        <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${s.value * 2.2}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} style={{ background: s.color }} />
                                        </div>
                                        <span className="text-[10px] text-slate-500 w-14">{s.name}</span>
                                        <span className="text-[10px] font-bold w-8 text-right" style={{ color: s.color }}>{s.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {chartTab === 'fraud' && (
                    <motion.div key="fraud" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}
                        className="grid lg:grid-cols-3 gap-4">
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Fraud Cases &amp; Loss Amount (₹L)</p>
                            <p className="text-[11px] text-slate-400 mb-4">Monthly fraud detection — Sep–Feb 2025</p>
                            <div className="h-[210px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={FRAUD_TREND} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar yAxisId="left" isAnimationActive dataKey="cases" name="Cases" fill="#ef4444" fillOpacity={0.85} radius={[4, 4, 0, 0]} barSize={24} />
                                        <Line yAxisId="right" isAnimationActive dataKey="amt" name="₹L Loss" stroke="#f97316" strokeWidth={2.5} dot={{ fill: '#f97316', r: 3 }} />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        {/* Spend Categories */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Top Fraud Categories</p>
                            <p className="text-[11px] text-slate-400 mb-4">By spend category — Feb 2025</p>
                            <div className="space-y-3">
                                {[
                                    { cat: 'Online / E-commerce', pct: 38.4, color: '#7c3aed' },
                                    { cat: 'International POS', pct: 24.2, color: '#ef4444' },
                                    { cat: 'ATM Skimming', pct: 18.6, color: '#f97316' },
                                    { cat: 'Card Not Present', pct: 12.8, color: '#f59e0b' },
                                    { cat: 'Phishing / OTP', pct: 6.0, color: '#94a3b8' },
                                ].map((s, i) => (
                                    <div key={s.cat} className="space-y-0.5">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{s.cat}</span>
                                            <span className="text-[10px] font-bold" style={{ color: s.color }}>{s.pct}%</span>
                                        </div>
                                        <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${s.pct}%` }}
                                                transition={{ duration: 0.8, delay: i * 0.07, ease: 'easeOut' }} style={{ background: s.color }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {chartTab === 'utilization' && (
                    <motion.div key="utilization" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}
                        className="grid lg:grid-cols-3 gap-4">
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Credit Utilization Trend (%)</p>
                            <p className="text-[11px] text-slate-400 mb-4">Monthly utilization rate — Sep–Feb 2025</p>
                            <div className="h-[210px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={UTIL_TREND} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="gUtil" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis domain={[55, 75]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="%" />
                                        <Tooltip content={<ChartTip />} />
                                        <Area isAnimationActive dataKey="util" name="Utilization %" stroke="#1d4ed8" strokeWidth={2.5} fill="url(#gUtil)" dot={{ fill: '#1d4ed8', r: 3 }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        {/* Spend Categories */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Spend Categories</p>
                            <p className="text-[11px] text-slate-400 mb-4">Where cardholders spend — Feb 2025</p>
                            <div className="space-y-3">
                                {SPEND_CAT.map((s, i) => (
                                    <div key={s.cat} className="space-y-0.5">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{s.cat}</span>
                                            <span className="text-[10px] font-bold" style={{ color: s.color }}>{s.pct}%</span>
                                        </div>
                                        <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${s.pct}%` }}
                                                transition={{ duration: 0.8, delay: i * 0.07, ease: 'easeOut' }} style={{ background: s.color }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Card Register Table ── */}
            <motion.div {...fd(0.32)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <CreditCard size={16} className="text-blue-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Card Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-bold">{filtered.length} records</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Holder / Branch..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 w-40" />
                    </div>
                    {[
                        { val: typeFilter, set: (v: any) => { setTypeFilter(v); setPage(1); }, opts: ['All', 'Credit', 'Debit', 'Corporate', 'Prepaid'], ph: 'Type' },
                        { val: stFilter, set: (v: any) => { setStFilter(v); setPage(1); }, opts: ['All', 'Active', 'Blocked', 'Expired', 'Hotlisted'], ph: 'Status' },
                    ].map(f => (
                        <select key={f.ph} value={f.val} onChange={e => f.set(e.target.value)}
                            className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                            {f.opts.map(o => <option key={o}>{o}</option>)}
                        </select>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[980px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Card Number', 'Holder', 'Type', 'Status', 'Credit Limit', 'Used', 'Util %', 'Txns', 'Alerts', 'Expiry', 'Branch'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((c, i) => {
                                    const tp = TYPE_CFG[c.type];
                                    const st = ST_CFG[c.status];
                                    const util = c.limit > 0 ? ((c.used / c.limit) * 100).toFixed(0) : '0';
                                    const utilNum = parseInt(util);
                                    return (
                                        <motion.tr key={c.id}
                                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.2 }}
                                            onClick={() => { setSelectedCard(c as unknown as CardRecord); setPageView('detail'); }}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors group cursor-pointer">
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] font-mono text-slate-500">{c.cardNo}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition-colors">{c.holder}</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', tp.bg, tp.text)}>{c.type}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', st.dot)} /> {c.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap">
                                                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">{c.limit > 0 ? fmtK(c.limit) : '—'}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap">
                                                <span className="text-[11px] font-black text-slate-800 dark:text-white">{c.used > 0 ? fmtK(c.used) : '—'}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-12 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full transition-all" style={{ width: `${util}%`, background: utilNum > 80 ? '#ef4444' : utilNum > 60 ? '#f59e0b' : '#059669' }} />
                                                    </div>
                                                    <span className={cn('text-[10px] font-bold', utilNum > 80 ? 'text-rose-600' : utilNum > 60 ? 'text-amber-600' : 'text-emerald-600')}>{util}%</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[11px] text-slate-600 dark:text-slate-400">{c.transactions}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                {c.alerts > 0
                                                    ? <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400">{c.alerts} ⚠</span>
                                                    : <span className="text-[10px] text-emerald-500">✓ Clear</span>}
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px]', new Date(c.expiry) < new Date('2025-06-01') ? 'text-rose-600 font-bold' : 'text-slate-400')}>{c.expiry}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4">
                                                <span className="text-[10px] text-slate-500">{c.branch}</span>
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
                        <CreditCard size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No cards match your filters</p>
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2 justify-center">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">← Prev</button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                            <button key={p} onClick={() => setPage(p)}
                                className={cn('w-7 h-7 text-xs rounded-lg font-semibold transition-all', p === page ? 'text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}
                                style={p === page ? { background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' } : {}}>
                                {p}
                            </button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">Next →</button>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
