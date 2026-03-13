import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Landmark, ChevronRight, Download, RefreshCw, Search, BarChart2,
    TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight,
    AlertTriangle, FileText, Calendar, Filter, Eye,
    CheckCircle2, Clock, XCircle, Activity, Percent, DollarSign
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, ComposedChart, Legend, RadialBarChart, RadialBar
} from 'recharts';
import LoanReportDetailView, { LoanRecord } from './LoanReportDetailView';
import GenerateLoanReport from './GenerateLoanReport';

/* ─── Types ─── */
type LoanCategory = 'Personal' | 'Home' | 'Auto' | 'Gold' | 'Business' | 'Education';
type LoanStatus = 'Active' | 'Closed' | 'NPA' | 'Restructured';

interface Loan {
    id: string; ref: string; borrower: string; category: LoanCategory;
    status: LoanStatus; principal: number; outstanding: number;
    emi: number; rate: number; tenure: number; disbursed: string;
    nextDue: string; dpd: number; branch: string;
}

/* ─── Static Data ─── */
const LOANS: Loan[] = [
    { id: 'L01', ref: 'LN-2024-08421', borrower: 'Priya Menon', category: 'Home', status: 'Active', principal: 5000000, outstanding: 4280000, emi: 42500, rate: 8.5, tenure: 240, disbursed: 'Mar 2023', nextDue: '10 Mar 2025', dpd: 0, branch: 'Mumbai Main' },
    { id: 'L02', ref: 'LN-2024-09183', borrower: 'Apex Industries Ltd', category: 'Business', status: 'Active', principal: 15000000, outstanding: 12400000, emi: 185000, rate: 11.2, tenure: 84, disbursed: 'Jan 2023', nextDue: '05 Mar 2025', dpd: 0, branch: 'Delhi CP' },
    { id: 'L03', ref: 'LN-2023-07291', borrower: 'Suresh Kumar M', category: 'Personal', status: 'NPA', principal: 500000, outstanding: 480000, emi: 11200, rate: 14.5, tenure: 60, disbursed: 'Jun 2022', nextDue: 'Overdue', dpd: 92, branch: 'Chennai Anna' },
    { id: 'L04', ref: 'LN-2024-10482', borrower: 'Meera Iyer', category: 'Education', status: 'Active', principal: 1200000, outstanding: 1100000, emi: 18400, rate: 9.0, tenure: 72, disbursed: 'Aug 2023', nextDue: '15 Mar 2025', dpd: 0, branch: 'Kochi Central' },
    { id: 'L05', ref: 'LN-2022-05183', borrower: 'Ravi Krishnan', category: 'Auto', status: 'Active', principal: 800000, outstanding: 420000, emi: 16800, rate: 9.8, tenure: 60, disbursed: 'Feb 2022', nextDue: '01 Mar 2025', dpd: 0, branch: 'Chennai Anna' },
    { id: 'L06', ref: 'LN-2023-11741', borrower: 'Vishal Exports Pvt Ltd', category: 'Business', status: 'Restructured', principal: 8000000, outstanding: 7200000, emi: 95000, rate: 12.5, tenure: 96, disbursed: 'Oct 2022', nextDue: '20 Mar 2025', dpd: 45, branch: 'Surat Branch' },
    { id: 'L07', ref: 'LN-2024-12093', borrower: 'Anjali Sharma', category: 'Home', status: 'Active', principal: 7500000, outstanding: 7100000, emi: 65000, rate: 8.75, tenure: 240, disbursed: 'Nov 2023', nextDue: '08 Mar 2025', dpd: 0, branch: 'Hyderabad Main' },
    { id: 'L08', ref: 'LN-2021-03847', borrower: 'Mohanlal Builders', category: 'Business', status: 'NPA', principal: 12000000, outstanding: 11800000, emi: 0, rate: 13.0, tenure: 84, disbursed: 'Mar 2021', nextDue: 'Overdue', dpd: 180, branch: 'Kochi Main' },
    { id: 'L09', ref: 'LN-2024-13502', borrower: 'Deepa Nambiar', category: 'Gold', status: 'Active', principal: 200000, outstanding: 165000, emi: 5500, rate: 7.5, tenure: 36, disbursed: 'Jan 2024', nextDue: '12 Mar 2025', dpd: 0, branch: 'Trivandrum' },
    { id: 'L10', ref: 'LN-2020-09284', borrower: 'FastGrow MSME Hub', category: 'Business', status: 'Closed', principal: 3000000, outstanding: 0, emi: 0, rate: 11.8, tenure: 60, disbursed: 'Sep 2020', nextDue: '—', dpd: 0, branch: 'Ahmedabad Main' },
    { id: 'L11', ref: 'LN-2023-08192', borrower: 'Rohit Mehta', category: 'Personal', status: 'Active', principal: 400000, outstanding: 310000, emi: 9200, rate: 15.0, tenure: 48, disbursed: 'Jun 2023', nextDue: '22 Mar 2025', dpd: 8, branch: 'Pune Main' },
    { id: 'L12', ref: 'LN-2022-07463', borrower: 'GreenTech Solutions', category: 'Business', status: 'Active', principal: 25000000, outstanding: 19500000, emi: 320000, rate: 10.5, tenure: 84, disbursed: 'Apr 2022', nextDue: '02 Mar 2025', dpd: 0, branch: 'Bangalore Main' },
];

/* ─── Chart Data ─── */
const MONTHLY_DISBURSAL = [
    { m: 'Sep', amt: 4820, cnt: 142 }, { m: 'Oct', amt: 5340, cnt: 164 },
    { m: 'Nov', amt: 4980, cnt: 151 }, { m: 'Dec', amt: 6120, cnt: 198 },
    { m: 'Jan', amt: 5720, cnt: 175 }, { m: 'Feb', amt: 6480, cnt: 212 },
];
const COLLECTION_TREND = [
    { m: 'Sep', collected: 92.4, target: 95 }, { m: 'Oct', collected: 93.1, target: 95 },
    { m: 'Nov', collected: 91.8, target: 95 }, { m: 'Dec', collected: 94.2, target: 95 },
    { m: 'Jan', collected: 93.7, target: 95 }, { m: 'Feb', collected: 94.8, target: 95 },
];
const CATEGORY_MIX = [
    { name: 'Home', value: 38.4, color: '#1d4ed8', amt: '₹2,840 Cr' },
    { name: 'Business', value: 28.2, color: '#059669', amt: '₹2,090 Cr' },
    { name: 'Personal', value: 16.8, color: '#f59e0b', amt: '₹1,244 Cr' },
    { name: 'Auto', value: 9.6, color: '#0ea5e9', amt: '₹711 Cr' },
    { name: 'Gold', value: 4.2, color: '#d97706', amt: '₹311 Cr' },
    { name: 'Education', value: 2.8, color: '#7c3aed', amt: '₹207 Cr' },
];
const NPA_TREND = [
    { m: 'Sep', gross: 4.2, net: 2.1 }, { m: 'Oct', gross: 4.4, net: 2.2 },
    { m: 'Nov', gross: 4.1, net: 2.0 }, { m: 'Dec', gross: 3.9, net: 1.9 },
    { m: 'Jan', gross: 3.7, net: 1.8 }, { m: 'Feb', gross: 3.5, net: 1.7 },
];
const REPAYMENT_HEALTH = [
    { name: 'On Time', value: 84.2, fill: '#059669' },
    { name: 'DPD 1-30', value: 8.1, fill: '#f59e0b' },
    { name: 'DPD 31-90', value: 4.3, fill: '#f97316' },
    { name: 'NPA >90', value: 3.4, fill: '#ef4444' },
];
const BRANCH_PERF = [
    { branch: 'Mumbai', book: 2840, npa: 98, rec: 95.2 },
    { branch: 'Delhi', book: 2190, npa: 64, rec: 94.8 },
    { branch: 'Bangalore', book: 1890, npa: 42, rec: 96.1 },
    { branch: 'Hyderabad', book: 1240, npa: 38, rec: 93.4 },
    { branch: 'Chennai', book: 980, npa: 52, rec: 91.8 },
    { branch: 'Pune', book: 720, npa: 28, rec: 94.2 },
];

/* ─── Configs ─── */
const CAT_CFG: Record<LoanCategory, { bg: string; text: string; dot: string }> = {
    Home: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-400', dot: 'bg-blue-500' },
    Business: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Personal: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400', dot: 'bg-amber-500' },
    Auto: { bg: 'bg-sky-50 dark:bg-sky-900/20', text: 'text-sky-700 dark:text-sky-400', dot: 'bg-sky-500' },
    Gold: { bg: 'bg-yellow-50 dark:bg-yellow-900/20', text: 'text-yellow-700 dark:text-yellow-400', dot: 'bg-yellow-500' },
    Education: { bg: 'bg-violet-50 dark:bg-violet-900/20', text: 'text-violet-700 dark:text-violet-400', dot: 'bg-violet-500' },
};
const ST_CFG: Record<LoanStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Closed: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    NPA: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500 animate-pulse' },
    Restructured: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500' },
};

const fmtCr = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex gap-1.5 items-center mt-0.5">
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

export default function LoanReports() {
    const [pageView, setPageView] = useState<PageView>('list');
    const [selectedLoan, setSelectedLoan] = useState<LoanRecord | null>(null);
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState<LoanCategory | 'All'>('All');
    const [stFilter, setStFilter] = useState<LoanStatus | 'All'>('All');
    const [page, setPage] = useState(1);
    const [activeTab, setActiveTab] = useState<'overview' | 'npa' | 'collection'>('overview');

    // ── All hooks must run unconditionally BEFORE any early returns ──
    const filtered = useMemo(() => LOANS.filter(l =>
        (catFilter === 'All' || l.category === catFilter) &&
        (stFilter === 'All' || l.status === stFilter) &&
        (!search || l.borrower.toLowerCase().includes(search.toLowerCase()) ||
            l.ref.toLowerCase().includes(search.toLowerCase()) ||
            l.branch.toLowerCase().includes(search.toLowerCase()))
    ), [catFilter, stFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const totalBook = LOANS.reduce((s, l) => s + l.outstanding, 0);
    const totalDisb = LOANS.reduce((s, l) => s + l.principal, 0);
    const npas = LOANS.filter(l => l.status === 'NPA');
    const npaAmt = npas.reduce((s, l) => s + l.outstanding, 0);
    const npaRatio = ((npaAmt / totalBook) * 100).toFixed(2);
    const activeLoans = LOANS.filter(l => l.status === 'Active').length;
    const restructured = LOANS.filter(l => l.status === 'Restructured').length;

    const kpis = [
        { l: 'Total Loan Book', v: fmtCr(totalBook), delta: '+8.4%', up: true, sub: 'Feb 2025', grad: 'from-blue-600 to-indigo-700', icon: <Landmark size={15} /> },
        { l: 'Total Disbursed', v: fmtCr(totalDisb), delta: '+6,480 Cr Feb', up: true, sub: 'MTD disbursals', grad: 'from-emerald-500 to-teal-600', icon: <DollarSign size={15} /> },
        { l: 'Active Loans', v: activeLoans.toLocaleString(), delta: '+212 new', up: true, sub: 'Live accounts', grad: 'from-slate-600 to-slate-800', icon: <CheckCircle2 size={15} /> },
        { l: 'Gross NPA %', v: `${npaRatio}%`, delta: '-0.2%', up: true, sub: 'RBI threshold 5%', grad: 'from-rose-500 to-red-700', icon: <AlertTriangle size={15} /> },
        { l: 'Collection Ratio', v: '94.8%', delta: '+1.1%', up: true, sub: 'Feb vs Jan target', grad: 'from-amber-500 to-orange-600', icon: <Percent size={15} /> },
        { l: 'Restructured', v: restructured.toString(), delta: 'Same', up: false, sub: 'Under moratorium', grad: 'from-violet-500 to-purple-700', icon: <Activity size={15} /> },
    ];

    // ── Early returns AFTER all hooks ──
    if (pageView === 'generate') return <GenerateLoanReport onClose={() => setPageView('list')} />;
    if (pageView === 'detail' && selectedLoan) return <LoanReportDetailView loan={selectedLoan} onBack={() => setPageView('list')} />;

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <BarChart2 size={11} />
                        <span className="font-medium text-slate-500">Reports &amp; Analytics</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Loan Reports</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                            <Landmark size={18} />
                        </div>
                        Loan Reports
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        <span className="text-slate-600 dark:text-slate-400 font-semibold">{LOANS.length} loans</span> ·
                        <span className="text-emerald-600 font-bold"> {activeLoans} active</span> ·
                        <span className="text-rose-600 font-bold"> {npas.length} NPA</span> ·
                        <span className="text-orange-500 font-bold"> {restructured} restructured</span>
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

            {/* ── NPA Alert ── */}
            {npas.length > 0 && (
                <motion.div {...fd(0.04)} className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50 dark:bg-rose-900/10">
                    <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse flex-shrink-0" />
                    <AlertTriangle size={14} className="text-rose-600 flex-shrink-0" />
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 flex-1">
                        <span className="font-black">{npas.length} NPA Accounts:</span> Outstanding {fmtCr(npaAmt)} — Gross NPA {npaRatio}% · RBI IRAC norms — Provision required within 90 days
                    </p>
                    <button className="text-[10px] font-bold px-3 py-1 rounded-lg bg-rose-600 text-white flex-shrink-0">Review Now</button>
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
                    { label: 'Avg Ticket Size', value: fmtCr(Math.round(totalDisb / LOANS.length)), sub: 'Per loan account', border: 'border-l-blue-500', text: 'text-blue-600' },
                    { label: 'Avg Interest Rate', value: `${(LOANS.reduce((s, l) => s + l.rate, 0) / LOANS.length).toFixed(2)}%`, sub: 'Weighted average — all loans', border: 'border-l-emerald-500', text: 'text-emerald-600' },
                    { label: 'Net NPA %', value: '1.7%', sub: 'After provisions — Feb 2025', border: 'border-l-rose-500', text: 'text-rose-600' },
                    { label: 'Provision Coverage', value: '72.4%', sub: 'PCR — RBI requirement 70%+', border: 'border-l-amber-500', text: 'text-amber-600' },
                ].map((s, i) => (
                    <motion.div key={s.label} {...fd(0.14 + i * 0.02)}
                        className={cn('border-l-4 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', s.border)}>
                        <p className={cn('text-2xl font-black', s.text)}>{s.value}</p>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{s.label}</p>
                        <p className="text-[11px] text-slate-400">{s.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── Tab Switcher ── */}
            <motion.div {...fd(0.18)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit">
                {(['overview', 'npa', 'collection'] as const).map(t => (
                    <button key={t} onClick={() => setActiveTab(t)}
                        className={cn('px-4 py-2 text-xs font-semibold rounded-xl capitalize transition-all',
                            activeTab === t ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {t === 'npa' ? 'NPA Analysis' : t === 'collection' ? 'Collection Trend' : 'Overview Charts'}
                    </button>
                ))}
            </motion.div>

            {/* ── Charts Section ── */}
            <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                    <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}
                        className="grid lg:grid-cols-3 gap-4">
                        {/* Monthly Disbursal */}
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white">Monthly Disbursals — Amount &amp; Volume</p>
                                    <p className="text-[11px] text-slate-400">₹ Crore disbursed · count of loans — Sep–Feb</p>
                                </div>
                                <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600">6 Months</span>
                            </div>
                            <div className="h-[210px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={MONTHLY_DISBURSAL} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="gDisb" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.15} />
                                                <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar yAxisId="left" isAnimationActive dataKey="amt" name="₹ Cr" fill="#1d4ed8" fillOpacity={0.85} radius={[4, 4, 0, 0]} barSize={24} />
                                        <Line yAxisId="right" isAnimationActive dataKey="cnt" name="Count" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 3 }} />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Category Mix */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Portfolio by Category</p>
                            <p className="text-[11px] text-slate-400 mb-3">Loan book share — Feb 2025</p>
                            <div className="h-[120px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie isAnimationActive data={CATEGORY_MIX} cx="50%" cy="50%" innerRadius={32} outerRadius={52} paddingAngle={2} dataKey="value">
                                            {CATEGORY_MIX.map((e, i) => <Cell key={i} fill={e.color} />)}
                                        </Pie>
                                        <Tooltip formatter={(v: any, n: any, p: any) => [`${v}%`, p.payload.name]} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="mt-2 space-y-1.5">
                                {CATEGORY_MIX.map(s => (
                                    <div key={s.name} className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                                        <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${s.value * 2.4}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} style={{ background: s.color }} />
                                        </div>
                                        <span className="text-[10px] text-slate-500 w-14">{s.name}</span>
                                        <span className="text-[10px] font-bold w-8 text-right" style={{ color: s.color }}>{s.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'npa' && (
                    <motion.div key="npa" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}
                        className="grid lg:grid-cols-3 gap-4">
                        {/* NPA Trend */}
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Gross &amp; Net NPA Trend (%)</p>
                            <p className="text-[11px] text-slate-400 mb-4">Monthly NPA ratio — Sep–Feb 2025</p>
                            <div className="h-[210px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={NPA_TREND} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="gGross" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="gNet" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#f97316" stopOpacity={0.15} />
                                                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="%" />
                                        <Tooltip content={<ChartTip />} />
                                        <Area isAnimationActive dataKey="gross" name="Gross NPA %" stroke="#ef4444" strokeWidth={2.5} fill="url(#gGross)" dot={{ fill: '#ef4444', r: 3 }} />
                                        <Area isAnimationActive dataKey="net" name="Net NPA %" stroke="#f97316" strokeWidth={2} fill="url(#gNet)" dot={{ fill: '#f97316', r: 3 }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex gap-4 mt-2">
                                {[{ l: 'Gross NPA %', c: '#ef4444' }, { l: 'Net NPA %', c: '#f97316' }].map(m => (
                                    <div key={m.l} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: m.c }} /><span className="text-[10px] text-slate-400">{m.l}</span></div>
                                ))}
                            </div>
                        </div>

                        {/* Repayment Health */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Repayment Health</p>
                            <p className="text-[11px] text-slate-400 mb-3">DPD bucket distribution</p>
                            <div className="h-[150px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadialBarChart cx="50%" cy="50%" innerRadius={20} outerRadius={70} data={REPAYMENT_HEALTH} startAngle={90} endAngle={-270}>
                                        <RadialBar isAnimationActive dataKey="value" cornerRadius={4} label={false} />
                                        <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} />
                                    </RadialBarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="space-y-2 mt-1">
                                {REPAYMENT_HEALTH.map(s => (
                                    <div key={s.name} className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.fill }} />
                                        <span className="text-[10px] text-slate-500 flex-1">{s.name}</span>
                                        <div className="flex-1 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${s.value}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} style={{ background: s.fill }} />
                                        </div>
                                        <span className="text-[10px] font-bold" style={{ color: s.fill }}>{s.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'collection' && (
                    <motion.div key="collection" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}
                        className="grid lg:grid-cols-3 gap-4">
                        {/* Collection Efficiency */}
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Collection Efficiency — Actual vs Target</p>
                            <p className="text-[11px] text-slate-400 mb-4">Monthly % collected · 95% target — Sep–Feb</p>
                            <div className="h-[210px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={COLLECTION_TREND} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis domain={[88, 97]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="%" />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar isAnimationActive dataKey="collected" name="Collected %" fill="#059669" fillOpacity={0.85} radius={[4, 4, 0, 0]} barSize={28} />
                                        <Line isAnimationActive dataKey="target" name="Target %" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 4" dot={false} />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Branch Performance */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Branch Loan Performance</p>
                            <p className="text-[11px] text-slate-400 mb-3">Book size (₹Cr) · recovery %</p>
                            <div className="space-y-2.5">
                                {BRANCH_PERF.map((b, i) => (
                                    <div key={b.branch} className="space-y-0.5">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{b.branch}</span>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] text-slate-400">₹{b.book}Cr</span>
                                                <span className={cn('text-[10px] font-bold', b.rec >= 95 ? 'text-emerald-600' : b.rec >= 93 ? 'text-amber-600' : 'text-rose-600')}>{b.rec}%</span>
                                            </div>
                                        </div>
                                        <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <motion.div className="h-full rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${(b.book / 3000) * 100}%` }}
                                                transition={{ duration: 0.8, delay: i * 0.06, ease: 'easeOut' }}
                                                style={{ background: b.rec >= 95 ? '#059669' : b.rec >= 93 ? '#f59e0b' : '#ef4444' }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Loan Register Table ── */}
            <motion.div {...fd(0.32)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Landmark size={16} className="text-blue-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Loan Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-bold">{filtered.length} records</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Borrower / Ref / Branch..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 w-44" />
                    </div>
                    {[
                        { val: catFilter, set: (v: any) => { setCatFilter(v); setPage(1); }, opts: ['All', 'Personal', 'Home', 'Auto', 'Gold', 'Business', 'Education'], ph: 'Category' },
                        { val: stFilter, set: (v: any) => { setStFilter(v); setPage(1); }, opts: ['All', 'Active', 'Closed', 'NPA', 'Restructured'], ph: 'Status' },
                    ].map(f => (
                        <select key={f.ph} value={f.val} onChange={e => f.set(e.target.value)}
                            className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                            {f.opts.map(o => <option key={o}>{o}</option>)}
                        </select>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Loan Ref', 'Borrower', 'Category', 'Status', 'Principal', 'Outstanding', 'EMI', 'Rate', 'DPD', 'Next Due', 'Branch'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((l, i) => {
                                    const cat = CAT_CFG[l.category];
                                    const st = ST_CFG[l.status];
                                    return (
                                        <motion.tr key={l.id}
                                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.2 }}
                                            onClick={() => { setSelectedLoan(l as unknown as LoanRecord); setPageView('detail'); }}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors group cursor-pointer">
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] font-mono text-slate-500">{l.ref}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition-colors">{l.borrower}</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', cat.bg, cat.text)}>{l.category}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', st.dot)} /> {l.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap">
                                                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">{fmtCr(l.principal)}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap">
                                                <span className="text-[11px] font-black text-slate-800 dark:text-white">{l.outstanding === 0 ? '—' : fmtCr(l.outstanding)}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap">
                                                <span className="text-[11px] text-slate-600 dark:text-slate-400">{l.emi === 0 ? '—' : `₹${l.emi.toLocaleString('en-IN')}`}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{l.rate}%</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded',
                                                    l.dpd === 0 ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' :
                                                        l.dpd <= 30 ? 'text-amber-600 bg-amber-50' :
                                                            l.dpd <= 90 ? 'text-orange-600 bg-orange-50' : 'text-rose-600 bg-rose-50 font-black')}>
                                                    {l.dpd === 0 ? '0' : l.dpd}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px]', l.nextDue === 'Overdue' ? 'text-rose-600 font-black' : 'text-slate-400')}>{l.nextDue}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4">
                                                <span className="text-[10px] text-slate-500">{l.branch}</span>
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
                        <Landmark size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No loans match your filters</p>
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
