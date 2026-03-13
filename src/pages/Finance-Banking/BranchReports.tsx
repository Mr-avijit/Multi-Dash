import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Building2, ChevronRight, Download, RefreshCw, Search, BarChart2,
    ArrowUpRight, ArrowDownRight, AlertTriangle, FileText, TrendingUp,
    MapPin, Users, Landmark, CreditCard, Activity, CheckCircle2, Percent
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    ComposedChart, Line, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import BranchDetailView, { BranchRecord } from './BranchDetailView';
import GenerateBranchReport from './GenerateBranchReport';

/* ─── Types ─── */
type BranchRegion = 'North' | 'South' | 'East' | 'West' | 'Central';
type BranchGrade = 'Platinum' | 'Gold' | 'Silver' | 'Bronze';

interface Branch {
    id: string; name: string; city: string; region: BranchRegion;
    grade: BranchGrade; manager: string; staff: number;
    deposits: number; loans: number; revenue: number;
    npa: number; collection: number; customers: number;
    txnCount: number; established: string;
}

/* ─── Data ─── */
const BRANCHES: Branch[] = [
    { id: 'B01', name: 'Mumbai Main', city: 'Mumbai', region: 'West', grade: 'Platinum', manager: 'Ramesh Iyer', staff: 48, deposits: 8420, loans: 6840, revenue: 284, npa: 1.8, collection: 96.4, customers: 12480, txnCount: 84200, established: 'Mar 2005' },
    { id: 'B02', name: 'Delhi CP', city: 'New Delhi', region: 'North', grade: 'Platinum', manager: 'Sunita Sharma', staff: 42, deposits: 7180, loans: 5920, revenue: 241, npa: 2.1, collection: 95.2, customers: 10840, txnCount: 72100, established: 'Jan 2006' },
    { id: 'B03', name: 'Bangalore Main', city: 'Bangalore', region: 'South', grade: 'Gold', manager: 'Kiran Reddy', staff: 36, deposits: 6240, loans: 4980, revenue: 198, npa: 1.4, collection: 97.1, customers: 9240, txnCount: 61800, established: 'Jun 2008' },
    { id: 'B04', name: 'Hyderabad Main', city: 'Hyderabad', region: 'South', grade: 'Gold', manager: 'Priya Nair', staff: 31, deposits: 4810, loans: 3740, revenue: 152, npa: 2.4, collection: 93.8, customers: 7120, txnCount: 48400, established: 'Sep 2009' },
    { id: 'B05', name: 'Chennai Anna', city: 'Chennai', region: 'South', grade: 'Gold', manager: 'Vijay Kumar', staff: 29, deposits: 4180, loans: 3210, revenue: 134, npa: 3.2, collection: 91.8, customers: 6480, txnCount: 41200, established: 'Feb 2010' },
    { id: 'B06', name: 'Pune Main', city: 'Pune', region: 'West', grade: 'Silver', manager: 'Anjali Deshpande', staff: 24, deposits: 3240, loans: 2480, revenue: 108, npa: 2.8, collection: 94.2, customers: 5120, txnCount: 32100, established: 'Jul 2011' },
    { id: 'B07', name: 'Kolkata Park St', city: 'Kolkata', region: 'East', grade: 'Silver', manager: 'Subhash Bose', staff: 22, deposits: 2980, loans: 2140, revenue: 94, npa: 3.8, collection: 90.4, customers: 4840, txnCount: 28400, established: 'Nov 2012' },
    { id: 'B08', name: 'Ahmedabad Main', city: 'Ahmedabad', region: 'West', grade: 'Silver', manager: 'Meena Patel', staff: 20, deposits: 2640, loans: 1980, revenue: 84, npa: 2.2, collection: 95.8, customers: 4280, txnCount: 24100, established: 'Mar 2013' },
    { id: 'B09', name: 'Surat Branch', city: 'Surat', region: 'West', grade: 'Bronze', manager: 'Haresh Shah', staff: 16, deposits: 1820, loans: 1340, revenue: 58, npa: 3.4, collection: 92.1, customers: 2980, txnCount: 16800, established: 'Aug 2015' },
    { id: 'B10', name: 'Jaipur Main', city: 'Jaipur', region: 'North', grade: 'Bronze', manager: 'Pooja Singh', staff: 14, deposits: 1480, loans: 1040, revenue: 46, npa: 4.1, collection: 89.2, customers: 2440, txnCount: 13200, established: 'Jan 2017' },
];

const MONTHLY_REVENUE = [
    { m: 'Sep', north: 98, south: 142, west: 118, east: 38 },
    { m: 'Oct', north: 108, south: 154, west: 124, east: 42 },
    { m: 'Nov', north: 102, south: 148, west: 121, east: 39 },
    { m: 'Dec', north: 124, south: 172, west: 148, east: 48 },
    { m: 'Jan', north: 118, south: 162, west: 138, east: 44 },
    { m: 'Feb', north: 128, south: 168, west: 144, east: 46 },
];

const RADAR_DATA = [
    { metric: 'Deposits', Mumbai: 95, Delhi: 82, Bangalore: 74, Chennai: 58 },
    { metric: 'Loans', Mumbai: 88, Delhi: 78, Bangalore: 68, Chennai: 52 },
    { metric: 'Collection', Mumbai: 96, Delhi: 95, Bangalore: 97, Chennai: 92 },
    { metric: 'Customers', Mumbai: 92, Delhi: 84, Bangalore: 71, Chennai: 62 },
    { metric: 'Revenue', Mumbai: 94, Delhi: 80, Bangalore: 72, Chennai: 56 },
    { metric: 'NPA Perf', Mumbai: 88, Delhi: 84, Bangalore: 92, Chennai: 72 },
];

const REGION_MIX = [
    { name: 'West', value: 41.2, color: '#1d4ed8' },
    { name: 'South', value: 32.4, color: '#059669' },
    { name: 'North', value: 18.6, color: '#f59e0b' },
    { name: 'East', value: 7.8, color: '#7c3aed' },
];

const GRADE_CFG: Record<BranchGrade, { bg: string; text: string; border: string }> = {
    Platinum: { bg: 'bg-sky-50 dark:bg-sky-900/20', text: 'text-sky-700 dark:text-sky-400', border: 'border-sky-300' },
    Gold: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-300' },
    Silver: { bg: 'bg-slate-100 dark:bg-neutral-800', text: 'text-slate-600 dark:text-slate-400', border: 'border-slate-300' },
    Bronze: { bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-700 dark:text-orange-400', border: 'border-orange-300' },
};

const REGION_COLORS: Record<BranchRegion, string> = {
    North: '#f59e0b', South: '#059669', East: '#7c3aed', West: '#1d4ed8', Central: '#ef4444',
};

const fmtCr = (n: number) => `₹${n.toFixed(0)}Cr`;
const fmtL = (n: number) => n >= 100 ? `₹${n.toFixed(0)}Cr` : `₹${n.toFixed(1)}Cr`;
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

export default function BranchReports() {
    const [pageView, setPageView] = useState<PageView>('list');
    const [selectedBranch, setSelectedBranch] = useState<BranchRecord | null>(null);
    const [search, setSearch] = useState('');
    const [regionFilter, setRegionFilter] = useState<BranchRegion | 'All'>('All');
    const [gradeFilter, setGradeFilter] = useState<BranchGrade | 'All'>('All');
    const [sortKey, setSortKey] = useState<'revenue' | 'deposits' | 'loans' | 'collection' | 'npa'>('revenue');
    const [page, setPage] = useState(1);
    const [chartTab, setChartTab] = useState<'revenue' | 'radar' | 'region'>('revenue');

    // ── All hooks must run unconditionally BEFORE any early returns ──
    const filtered = useMemo(() => BRANCHES
        .filter(b =>
            (regionFilter === 'All' || b.region === regionFilter) &&
            (gradeFilter === 'All' || b.grade === gradeFilter) &&
            (!search || b.name.toLowerCase().includes(search.toLowerCase()) ||
                b.city.toLowerCase().includes(search.toLowerCase()) ||
                b.manager.toLowerCase().includes(search.toLowerCase()))
        )
        .sort((a, b) => sortKey === 'npa' ? a[sortKey] - b[sortKey] : b[sortKey] - a[sortKey]),
        [regionFilter, gradeFilter, search, sortKey]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const totalDeposits = BRANCHES.reduce((s, b) => s + b.deposits, 0);
    const totalLoans = BRANCHES.reduce((s, b) => s + b.loans, 0);
    const totalRevenue = BRANCHES.reduce((s, b) => s + b.revenue, 0);
    const totalCustomers = BRANCHES.reduce((s, b) => s + b.customers, 0);
    const avgCollection = (BRANCHES.reduce((s, b) => s + b.collection, 0) / BRANCHES.length).toFixed(1);
    const avgNPA = (BRANCHES.reduce((s, b) => s + b.npa, 0) / BRANCHES.length).toFixed(2);

    const kpis = [
        { l: 'Total Branches', v: BRANCHES.length.toString(), delta: '+2 new', up: true, sub: '10 across 4 regions', grad: 'from-blue-600 to-indigo-700', icon: <Building2 size={15} /> },
        { l: 'Total Deposits', v: fmtCr(totalDeposits), delta: '+9.2%', up: true, sub: 'Feb 2025 AUM', grad: 'from-emerald-500 to-teal-600', icon: <Landmark size={15} /> },
        { l: 'Total Loan Book', v: fmtCr(totalLoans), delta: '+7.8%', up: true, sub: 'Across all branches', grad: 'from-slate-600 to-slate-800', icon: <CreditCard size={15} /> },
        { l: 'Total Revenue', v: `₹${totalRevenue}Cr`, delta: '+11.4%', up: true, sub: 'MTD — Feb 2025', grad: 'from-violet-500 to-purple-700', icon: <TrendingUp size={15} /> },
        { l: 'Avg Collection %', v: `${avgCollection}%`, delta: '+0.8%', up: true, sub: 'Portfolio recovery', grad: 'from-amber-500 to-orange-600', icon: <Percent size={15} /> },
        { l: 'Total Customers', v: (totalCustomers / 1000).toFixed(1) + 'K', delta: '+1,240', up: true, sub: 'Active accounts', grad: 'from-rose-500 to-red-700', icon: <Users size={15} /> },
    ];

    // ── Early returns AFTER all hooks ──
    if (pageView === 'generate') return <GenerateBranchReport onClose={() => setPageView('list')} />;
    if (pageView === 'detail' && selectedBranch) return <BranchDetailView branch={selectedBranch} onBack={() => setPageView('list')} />;

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <BarChart2 size={11} />
                        <span className="font-medium text-slate-500">Reports &amp; Analytics</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Branch-wise Reports</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg" style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                            <Building2 size={18} />
                        </div>
                        Branch-wise Reports
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        <span className="text-slate-600 dark:text-slate-400 font-semibold">{BRANCHES.length} branches</span> ·
                        <span className="text-sky-600 font-bold"> 2 Platinum</span> ·
                        <span className="text-amber-600 font-bold"> 3 Gold</span> ·
                        <span className="text-slate-500 font-bold"> 3 Silver</span> ·
                        <span className="text-orange-600 font-bold"> 2 Bronze</span>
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

            {/* ── Top Performer Strip ── */}
            <motion.div {...fd(0.14)} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { label: 'Top by Revenue', branch: 'Mumbai Main', value: '₹284Cr', sub: 'West region · Platinum', color: '#1d4ed8' },
                    { label: 'Best Collection %', branch: 'Bangalore Main', value: '97.1%', sub: 'South region · Gold', color: '#059669' },
                    { label: 'Lowest NPA', branch: 'Bangalore Main', value: '1.4%', sub: 'Best IRAC performance', color: '#7c3aed' },
                    { label: 'Highest Deposits', branch: 'Mumbai Main', value: '₹8,420Cr', sub: 'AUM leader — Feb 2025', color: '#f59e0b' },
                ].map((s, i) => (
                    <motion.div key={s.label} {...fd(0.18 + i * 0.03)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md flex-shrink-0" style={{ background: s.color }}>
                            <MapPin size={15} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wide">{s.label}</p>
                            <p className="text-sm font-black text-slate-800 dark:text-white truncate">{s.branch}</p>
                            <p className="text-xs font-bold" style={{ color: s.color }}>{s.value} <span className="text-slate-400 font-normal text-[10px]">· {s.sub}</span></p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* ── Chart Tabs ── */}
            <motion.div {...fd(0.22)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit">
                {([['revenue', 'Revenue by Region'], ['radar', 'Branch Performance Radar'], ['region', 'Portfolio Mix']] as const).map(([k, label]) => (
                    <button key={k} onClick={() => setChartTab(k)}
                        className={cn('px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            chartTab === k ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {label}
                    </button>
                ))}
            </motion.div>

            {/* ── Charts ── */}
            <AnimatePresence mode="wait">
                {chartTab === 'revenue' && (
                    <motion.div key="revenue" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}
                        className="grid lg:grid-cols-3 gap-4">
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white">Revenue by Region (₹Cr) — Sep–Feb</p>
                                    <p className="text-[11px] text-slate-400">Monthly revenue contribution per region</p>
                                </div>
                                <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600">6 Months</span>
                            </div>
                            <div className="h-[210px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={MONTHLY_REVENUE} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar isAnimationActive dataKey="south" name="South" stackId="a" fill="#059669" radius={[0, 0, 0, 0]} />
                                        <Bar isAnimationActive dataKey="west" name="West" stackId="a" fill="#1d4ed8" />
                                        <Bar isAnimationActive dataKey="north" name="North" stackId="a" fill="#f59e0b" />
                                        <Bar isAnimationActive dataKey="east" name="East" stackId="a" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex gap-4 mt-3 flex-wrap">
                                {[['South', '#059669'], ['West', '#1d4ed8'], ['North', '#f59e0b'], ['East', '#7c3aed']].map(([r, c]) => (
                                    <div key={r} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-[10px] text-slate-400">{r}</span></div>
                                ))}
                            </div>
                        </div>
                        {/* Top branches */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Branch Revenue Rank</p>
                            <p className="text-[11px] text-slate-400 mb-4">Top 10 by revenue — Feb 2025</p>
                            <div className="space-y-2.5">
                                {BRANCHES.sort((a, b) => b.revenue - a.revenue).map((b, i) => (
                                    <div key={b.id} className="flex items-center gap-2">
                                        <span className="text-[10px] w-4 text-slate-400 font-bold flex-shrink-0">{i + 1}</span>
                                        <div className="flex-1 space-y-0.5">
                                            <div className="flex justify-between">
                                                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate">{b.name}</span>
                                                <span className="text-[10px] font-black ml-2" style={{ color: REGION_COLORS[b.region] }}>₹{b.revenue}Cr</span>
                                            </div>
                                            <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${(b.revenue / 284) * 100}%` }}
                                                    transition={{ duration: 0.8, delay: i * 0.06, ease: 'easeOut' }} style={{ background: REGION_COLORS[b.region] }} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {chartTab === 'radar' && (
                    <motion.div key="radar" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}
                        className="grid lg:grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Branch Performance Radar</p>
                            <p className="text-[11px] text-slate-400 mb-4">Top 4 branches — 6-metric comparison (score out of 100)</p>
                            <div className="h-[260px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart data={RADAR_DATA}>
                                        <PolarGrid stroke="rgba(0,0,0,0.06)" />
                                        <PolarAngleAxis dataKey="metric" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                                        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 8, fill: '#94a3b8' }} />
                                        <Radar name="Mumbai" dataKey="Mumbai" stroke="#1d4ed8" fill="#1d4ed8" fillOpacity={0.15} strokeWidth={2} />
                                        <Radar name="Delhi" dataKey="Delhi" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} strokeWidth={2} />
                                        <Radar name="Bangalore" dataKey="Bangalore" stroke="#059669" fill="#059669" fillOpacity={0.1} strokeWidth={2} />
                                        <Radar name="Chennai" dataKey="Chennai" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.1} strokeWidth={2} />
                                        <Tooltip />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex gap-5 justify-center flex-wrap mt-2">
                                {[['Mumbai', '#1d4ed8'], ['Delhi', '#f59e0b'], ['Bangalore', '#059669'], ['Chennai', '#7c3aed']].map(([n, c]) => (
                                    <div key={n} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-[10px] text-slate-400">{n}</span></div>
                                ))}
                            </div>
                        </div>
                        {/* Metric scorecards */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Branch Scorecard</p>
                            <p className="text-[11px] text-slate-400 mb-4">Key performance metrics at a glance</p>
                            <div className="space-y-3">
                                {BRANCHES.slice(0, 6).map((b) => {
                                    const score = Math.round((b.collection + (100 - b.npa * 10) + (b.revenue / 3)) / 3);
                                    return (
                                        <div key={b.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-black flex-shrink-0" style={{ background: REGION_COLORS[b.region] }}>
                                                {b.name.slice(0, 2).toUpperCase()}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{b.name}</span>
                                                    <span className="text-[10px] font-black ml-2" style={{ color: REGION_COLORS[b.region] }}>{Math.min(score, 98)}/100</span>
                                                </div>
                                                <div className="h-1.5 bg-slate-100 dark:bg-neutral-700 rounded-full overflow-hidden">
                                                    <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${Math.min(score, 98)}%` }}
                                                        transition={{ duration: 0.9, ease: 'easeOut' }} style={{ background: REGION_COLORS[b.region] }} />
                                                </div>
                                            </div>
                                            <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0', GRADE_CFG[b.grade].bg, GRADE_CFG[b.grade].text)}>{b.grade}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                )}

                {chartTab === 'region' && (
                    <motion.div key="region" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}
                        className="grid lg:grid-cols-3 gap-4">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Portfolio by Region</p>
                            <p className="text-[11px] text-slate-400 mb-3">Revenue share — Feb 2025</p>
                            <div className="h-[140px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie isAnimationActive data={REGION_MIX} cx="50%" cy="50%" innerRadius={36} outerRadius={58} paddingAngle={3} dataKey="value">
                                            {REGION_MIX.map((e, i) => <Cell key={i} fill={e.color} />)}
                                        </Pie>
                                        <Tooltip formatter={(v: any, n: any, p: any) => [`${v}%`, p.payload.name]} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="mt-2 space-y-2">
                                {REGION_MIX.map(s => (
                                    <div key={s.name} className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                                        <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${s.value * 2.2}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} style={{ background: s.color }} />
                                        </div>
                                        <span className="text-[10px] text-slate-500 w-12">{s.name}</span>
                                        <span className="text-[10px] font-bold w-8 text-right" style={{ color: s.color }}>{s.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Deposits vs Loans by Branch (₹Cr)</p>
                            <p className="text-[11px] text-slate-400 mb-4">Portfolio comparison — Top 8 branches</p>
                            <div className="h-[240px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={BRANCHES.slice(0, 8).map(b => ({ name: b.name.replace(' Main', '').replace(' Branch', ''), deposits: b.deposits, loans: b.loans }))}
                                        margin={{ top: 5, right: 5, left: -18, bottom: 14 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} angle={-20} textAnchor="end" />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar isAnimationActive dataKey="deposits" name="Deposits ₹Cr" fill="#1d4ed8" radius={[4, 4, 0, 0]} barSize={16} />
                                        <Bar isAnimationActive dataKey="loans" name="Loans ₹Cr" fill="#059669" radius={[4, 4, 0, 0]} barSize={16} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Branch Register Table ── */}
            <motion.div {...fd(0.36)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Building2 size={16} className="text-blue-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Branch Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-bold">{filtered.length} branches</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Branch / City / Manager..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 w-48" />
                    </div>
                    {[
                        { val: regionFilter, set: (v: any) => { setRegionFilter(v); setPage(1); }, opts: ['All', 'North', 'South', 'East', 'West'], ph: 'Region' },
                        { val: gradeFilter, set: (v: any) => { setGradeFilter(v); setPage(1); }, opts: ['All', 'Platinum', 'Gold', 'Silver', 'Bronze'], ph: 'Grade' },
                        { val: sortKey, set: (v: any) => setSortKey(v), opts: [['revenue', 'Sort: Revenue'], ['deposits', 'Sort: Deposits'], ['loans', 'Sort: Loans'], ['collection', 'Sort: Collection %'], ['npa', 'Sort: NPA %']], ph: 'Sort' },
                    ].map((f: any) => (
                        <select key={f.ph} value={f.val} onChange={e => f.set(e.target.value)}
                            className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                            {f.opts.map((o: any) => Array.isArray(o) ? <option key={o[0]} value={o[0]}>{o[1]}</option> : <option key={o}>{o}</option>)}
                        </select>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1200px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Branch', 'City', 'Region', 'Grade', 'Manager', 'Staff', 'Deposits', 'Loans', 'Revenue', 'Collection %', 'NPA %', 'Customers'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((b, i) => {
                                    const grade = GRADE_CFG[b.grade];
                                    return (
                                        <motion.tr key={b.id}
                                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.2 }}
                                            onClick={() => { setSelectedBranch(b as unknown as BranchRecord); setPageView('detail'); }}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors group cursor-pointer">
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[9px] font-black flex-shrink-0" style={{ background: REGION_COLORS[b.region] }}>
                                                        {b.name.slice(0, 2).toUpperCase()}
                                                    </div>
                                                    <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition-colors">{b.name}</p>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2"><span className="text-[11px] text-slate-500">{b.city}</span></td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: REGION_COLORS[b.region] }}>{b.region}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', grade.bg, grade.text)}>{b.grade}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2"><span className="text-[11px] text-slate-600 dark:text-slate-400">{b.manager}</span></td>
                                            <td className="py-3.5 pl-4 pr-2"><span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{b.staff}</span></td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap"><span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">{fmtCr(b.deposits)}</span></td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap"><span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">{fmtCr(b.loans)}</span></td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap"><span className="text-[11px] font-black text-slate-800 dark:text-white">{fmtL(b.revenue)}</span></td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-12 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full" style={{ width: `${b.collection}%`, background: b.collection >= 95 ? '#059669' : b.collection >= 92 ? '#f59e0b' : '#ef4444' }} />
                                                    </div>
                                                    <span className={cn('text-[10px] font-bold', b.collection >= 95 ? 'text-emerald-600' : b.collection >= 92 ? 'text-amber-600' : 'text-rose-600')}>{b.collection}%</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded', b.npa <= 2 ? 'text-emerald-600 bg-emerald-50' : b.npa <= 3 ? 'text-amber-600 bg-amber-50' : 'text-rose-600 bg-rose-50 font-black')}>{b.npa}%</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4"><span className="text-[11px] text-slate-600 dark:text-slate-400">{b.customers.toLocaleString('en-IN')}</span></td>
                                        </motion.tr>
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
