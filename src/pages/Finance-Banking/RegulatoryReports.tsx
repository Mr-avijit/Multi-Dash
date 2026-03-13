import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Shield, ChevronRight, Download, RefreshCw, Search, BarChart2,
    AlertTriangle, FileText, CheckCircle2, Clock, XCircle,
    TrendingUp, ArrowUpRight, ArrowDownRight, Calendar,
    Building2, Activity, Flag, Landmark, Info, ExternalLink
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, PieChart, Pie, Cell, LineChart, Line, RadialBarChart, RadialBar, Legend
} from 'recharts';
import RegulatoryFilingDetailView, { RegulatoryFiling } from './RegulatoryFilingDetailView';
import GenerateRegulatoryReport from './GenerateRegulatoryReport';

/* ─── Types ─── */
type FilingStatus = 'Submitted' | 'Pending' | 'Overdue' | 'Under Review' | 'Rejected';
type Regulator = 'RBI' | 'SEBI' | 'FIU-IND' | 'MCA' | 'IRDAI' | 'FEMA';
type Frequency = 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Annual';

interface Filing {
    id: string; ref: string; name: string; regulator: Regulator;
    frequency: Frequency; status: FilingStatus; dueDate: string;
    submittedDate: string; officer: string; penalty: number; remarks: string;
}

/* ─── Static Data ─── */
const FILINGS: Filing[] = [
    { id: 'F01', ref: 'RBI-BSR-0225', name: 'BSR-1: Basic Statistical Return', regulator: 'RBI', frequency: 'Monthly', status: 'Submitted', dueDate: '07 Mar 2025', submittedDate: '05 Mar 2025', officer: 'Sunita Sharma', penalty: 0, remarks: 'Submitted 2 days ahead' },
    { id: 'F02', ref: 'RBI-SLR-0225', name: 'SLR / CRR Compliance Return', regulator: 'RBI', frequency: 'Daily', status: 'Submitted', dueDate: '06 Mar 2025', submittedDate: '06 Mar 2025', officer: 'Ramesh Iyer', penalty: 0, remarks: 'Auto-filed via RBI portal' },
    { id: 'F03', ref: 'RBI-PSL-Q3', name: 'Priority Sector Lending (PSL) Q3', regulator: 'RBI', frequency: 'Quarterly', status: 'Under Review', dueDate: '15 Mar 2025', submittedDate: '12 Feb 2025', officer: 'Kiran Reddy', penalty: 0, remarks: 'Awaiting RBI acknowledgement' },
    { id: 'F04', ref: 'RBI-CRAR-0225', name: 'CRAR / Basel III Capital Report', regulator: 'RBI', frequency: 'Monthly', status: 'Pending', dueDate: '10 Mar 2025', submittedDate: '—', officer: 'Priya Nair', penalty: 0, remarks: 'Data validation in progress' },
    { id: 'F05', ref: 'FIU-CTR-0225', name: 'Cash Transaction Report (CTR)', regulator: 'FIU-IND', frequency: 'Monthly', status: 'Submitted', dueDate: '15 Mar 2025', submittedDate: '10 Feb 2025', officer: 'Vijay Kumar', penalty: 0, remarks: 'All ₹10L+ cash txns reported' },
    { id: 'F06', ref: 'FIU-STR-0225', name: 'Suspicious Transaction Report (STR)', regulator: 'FIU-IND', frequency: 'Monthly', status: 'Overdue', dueDate: '28 Feb 2025', submittedDate: '—', officer: 'Anjali Deshpande', penalty: 50000, remarks: 'Pending legal review sign-off' },
    { id: 'F07', ref: 'SEBI-AUM-Q3', name: 'AUM Disclosure — Q3 FY 2024-25', regulator: 'SEBI', frequency: 'Quarterly', status: 'Submitted', dueDate: '21 Jan 2025', submittedDate: '18 Jan 2025', officer: 'Subhash Bose', penalty: 0, remarks: 'Filed with SCORES portal' },
    { id: 'F08', ref: 'RBI-KYC-0225', name: 'KYC Compliance & Non-Compliance Report', regulator: 'RBI', frequency: 'Monthly', status: 'Submitted', dueDate: '05 Mar 2025', submittedDate: '04 Mar 2025', officer: 'Meena Patel', penalty: 0, remarks: 'KYC % 98.4 — within mandate' },
    { id: 'F09', ref: 'FEMA-LRS-Q3', name: 'Liberalised Remittance Scheme Report', regulator: 'FEMA', frequency: 'Quarterly', status: 'Pending', dueDate: '20 Mar 2025', submittedDate: '—', officer: 'Haresh Shah', penalty: 0, remarks: 'Forex data compilation ongoing' },
    { id: 'F10', ref: 'MCA-ROC-FY25', name: 'Annual Return — MCA ROC Filing', regulator: 'MCA', frequency: 'Annual', status: 'Under Review', dueDate: '30 Sep 2025', submittedDate: '10 Feb 2025', officer: 'Pooja Singh', penalty: 0, remarks: 'Pending auditor certification' },
    { id: 'F11', ref: 'RBI-NPA-0225', name: 'NPA Classification & Provisioning Report', regulator: 'RBI', frequency: 'Monthly', status: 'Submitted', dueDate: '07 Mar 2025', submittedDate: '06 Mar 2025', officer: 'Ramesh Iyer', penalty: 0, remarks: 'Gross NPA 3.5% — filed' },
    { id: 'F12', ref: 'RBI-ORFS-Q3', name: 'Off-Site Monitoring Returns (ORFS) Q3', regulator: 'RBI', frequency: 'Quarterly', status: 'Rejected', dueDate: '31 Jan 2025', submittedDate: '30 Jan 2025', officer: 'Kiran Reddy', penalty: 25000, remarks: 'Data mismatch — resubmission pending' },
];

const COMPLIANCE_BY_REG = [
    { reg: 'RBI', submitted: 28, pending: 3, overdue: 1 },
    { reg: 'FIU-IND', submitted: 14, pending: 1, overdue: 1 },
    { reg: 'SEBI', submitted: 8, pending: 0, overdue: 0 },
    { reg: 'FEMA', submitted: 5, pending: 1, overdue: 0 },
    { reg: 'MCA', submitted: 3, pending: 1, overdue: 0 },
    { reg: 'IRDAI', submitted: 2, pending: 0, overdue: 0 },
];

const FILING_TREND = [
    { m: 'Sep', onTime: 38, late: 2, rejected: 0 },
    { m: 'Oct', onTime: 41, late: 1, rejected: 1 },
    { m: 'Nov', onTime: 36, late: 3, rejected: 0 },
    { m: 'Dec', onTime: 44, late: 2, rejected: 1 },
    { m: 'Jan', onTime: 42, late: 1, rejected: 0 },
    { m: 'Feb', onTime: 45, late: 2, rejected: 1 },
];

const COMPLIANCE_SCORE_DATA = [
    { name: 'RBI Compliance', value: 94, fill: '#1d4ed8' },
    { name: 'FIU-IND', value: 88, fill: '#059669' },
    { name: 'SEBI', value: 97, fill: '#f59e0b' },
    { name: 'FEMA', value: 91, fill: '#7c3aed' },
];

const UPCOMING_30D = [
    { name: 'SLR/CRR Daily Return', due: '07 Mar 2025', reg: 'RBI', urgency: 'high' },
    { name: 'CRAR / Basel III Report', due: '10 Mar 2025', reg: 'RBI', urgency: 'high' },
    { name: 'BSR-2 Deposits Return', due: '14 Mar 2025', reg: 'RBI', urgency: 'med' },
    { name: 'Cash Transaction Report (CTR)', due: '15 Mar 2025', reg: 'FIU-IND', urgency: 'med' },
    { name: 'PSL Q3 Acknowledgement', due: '15 Mar 2025', reg: 'RBI', urgency: 'med' },
    { name: 'FEMA LRS Quarterly', due: '20 Mar 2025', reg: 'FEMA', urgency: 'low' },
    { name: 'KYC Compliance Report', due: '05 Apr 2025', reg: 'RBI', urgency: 'low' },
];

/* ─── Configs ─── */
const ST_CFG: Record<FilingStatus, { badge: string; dot: string; icon: React.ReactNode }> = {
    Submitted: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', icon: <CheckCircle2 size={11} /> },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500', icon: <Clock size={11} /> },
    Overdue: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500 animate-pulse', icon: <AlertTriangle size={11} /> },
    'Under Review': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500', icon: <Activity size={11} /> },
    Rejected: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500', icon: <XCircle size={11} /> },
};

const REG_CFG: Record<Regulator, { color: string; bg: string }> = {
    RBI: { color: '#1d4ed8', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    SEBI: { color: '#f59e0b', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    'FIU-IND': { color: '#059669', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    MCA: { color: '#7c3aed', bg: 'bg-violet-50 dark:bg-violet-900/20' },
    IRDAI: { color: '#0ea5e9', bg: 'bg-sky-50 dark:bg-sky-900/20' },
    FEMA: { color: '#ef4444', bg: 'bg-rose-50 dark:bg-rose-900/20' },
};

const URGENCY_CFG = {
    high: { c: 'text-rose-600', bg: 'bg-rose-50 border-rose-200', bar: '#ef4444' },
    med: { c: 'text-amber-600', bg: 'bg-amber-50 border-amber-200', bar: '#f59e0b' },
    low: { c: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200', bar: '#059669' },
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const PAGE_SIZE = 8;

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

type PageView = 'list' | 'detail' | 'generate';

export default function RegulatoryReports() {
    const [pageView, setPageView] = useState<PageView>('list');
    const [selectedFiling, setSelectedFiling] = useState<RegulatoryFiling | null>(null);
    const [search, setSearch] = useState('');
    const [regFilter, setRegFilter] = useState<Regulator | 'All'>('All');
    const [stFilter, setStFilter] = useState<FilingStatus | 'All'>('All');
    const [page, setPage] = useState(1);
    const [chartTab, setChartTab] = useState<'trend' | 'regulator' | 'score'>('trend');

    /* ── All hooks before any early returns ── */
    const filtered = useMemo(() => FILINGS.filter(f =>
        (regFilter === 'All' || f.regulator === regFilter) &&
        (stFilter === 'All' || f.status === stFilter) &&
        (!search || f.name.toLowerCase().includes(search.toLowerCase()) ||
            f.ref.toLowerCase().includes(search.toLowerCase()) ||
            f.officer.toLowerCase().includes(search.toLowerCase()))
    ), [regFilter, stFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const totalFilings = FILINGS.length;
    const submitted = FILINGS.filter(f => f.status === 'Submitted').length;
    const pending = FILINGS.filter(f => f.status === 'Pending').length;
    const overdue = FILINGS.filter(f => f.status === 'Overdue').length;
    const underReview = FILINGS.filter(f => f.status === 'Under Review').length;
    const rejected = FILINGS.filter(f => f.status === 'Rejected').length;
    const onTimeRate = ((submitted / totalFilings) * 100).toFixed(1);
    const totalPenalty = FILINGS.reduce((s, f) => s + f.penalty, 0);
    const complianceScore = 94.2;

    const kpis = [
        { l: 'Total Filings', v: totalFilings.toString(), delta: '+4 vs Feb', up: true, sub: 'All regulators — Mar 2025', grad: 'from-blue-600 to-indigo-700', icon: <FileText size={15} /> },
        { l: 'Submitted', v: submitted.toString(), delta: `${onTimeRate}% rate`, up: true, sub: 'On-time submissions', grad: 'from-emerald-500 to-teal-600', icon: <CheckCircle2 size={15} /> },
        { l: 'Pending', v: pending.toString(), delta: 'Action needed', up: false, sub: 'Due within 15 days', grad: 'from-amber-500 to-orange-600', icon: <Clock size={15} /> },
        { l: 'Overdue', v: overdue.toString(), delta: '⚠ Penalty risk', up: false, sub: 'Regulatory breach', grad: 'from-rose-500 to-red-700', icon: <AlertTriangle size={15} /> },
        { l: 'Compliance Score', v: `${complianceScore}%`, delta: '+1.2%', up: true, sub: 'Weighted index', grad: 'from-violet-500 to-purple-700', icon: <Shield size={15} /> },
        { l: 'Penalty Accrued', v: `₹${(totalPenalty / 1000).toFixed(0)}K`, delta: 'Mar 2025', up: false, sub: 'Two open penalties', grad: 'from-slate-600 to-slate-800', icon: <Flag size={15} /> },
    ];

    // ── Early returns AFTER all hooks ──
    if (pageView === 'generate') return <GenerateRegulatoryReport onClose={() => setPageView('list')} />;
    if (pageView === 'detail' && selectedFiling) return <RegulatoryFilingDetailView filing={selectedFiling} onBack={() => setPageView('list')} />;

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <BarChart2 size={11} />
                        <span className="font-medium text-slate-500">Reports &amp; Analytics</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Regulatory Reports</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                            <Shield size={18} />
                        </div>
                        Regulatory Reports
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        <span className="text-emerald-600 font-bold">{submitted} submitted</span> ·
                        <span className="text-amber-600 font-bold"> {pending} pending</span> ·
                        <span className="text-rose-600 font-bold"> {overdue} overdue</span> ·
                        <span className="text-blue-600 font-bold"> {underReview} under review</span>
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

            {/* ── Overdue Alert Banner ── */}
            {overdue > 0 && (
                <motion.div {...fd(0.04)} className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50 dark:bg-rose-900/10">
                    <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse flex-shrink-0" />
                    <AlertTriangle size={14} className="text-rose-600 flex-shrink-0" />
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 flex-1">
                        <span className="font-black">{overdue} Overdue Filing(s):</span> STR to FIU-IND (due 28 Feb) — ₹50,000 penalty accruing. Immediate compliance action required.
                    </p>
                    <button className="text-[10px] font-bold px-3 py-1 rounded-lg bg-rose-600 text-white flex-shrink-0 hover:bg-rose-700 transition-all">Resolve Now</button>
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

            {/* ── Strip: Regulator Status ── */}
            <motion.div {...fd(0.14)} className="grid sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {Object.entries(REG_CFG).map(([reg, cfg], i) => {
                    const regFilings = FILINGS.filter(f => f.regulator === reg);
                    const regSubmitted = regFilings.filter(f => f.status === 'Submitted').length;
                    const regOverdue = regFilings.filter(f => f.status === 'Overdue').length;
                    const pct = regFilings.length > 0 ? Math.round((regSubmitted / regFilings.length) * 100) : 0;
                    return (
                        <motion.div key={reg} {...fd(0.16 + i * 0.03)}
                            className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className={cn('text-[10px] font-black px-2 py-0.5 rounded-full', cfg.bg)} style={{ color: cfg.color }}>{reg}</span>
                                {regOverdue > 0 && <AlertTriangle size={11} className="text-rose-500" />}
                            </div>
                            <p className="text-lg font-black text-slate-800 dark:text-white">{pct}%</p>
                            <p className="text-[10px] text-slate-400 mb-2">{regSubmitted}/{regFilings.length} filed</p>
                            <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                                    transition={{ duration: 0.8, delay: 0.2 + i * 0.06 }} style={{ background: cfg.color }} />
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* ── Chart Tabs ── */}
            <motion.div {...fd(0.22)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit">
                {([['trend', 'Filing Trend'], ['regulator', 'By Regulator'], ['score', 'Compliance Score']] as const).map(([k, label]) => (
                    <button key={k} onClick={() => setChartTab(k)}
                        className={cn('px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            chartTab === k ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {label}
                    </button>
                ))}
            </motion.div>

            {/* ── Charts ── */}
            <AnimatePresence mode="wait">
                {chartTab === 'trend' && (
                    <motion.div key="trend" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}
                        className="grid lg:grid-cols-3 gap-4">
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white">Monthly Filing Compliance Trend</p>
                                    <p className="text-[11px] text-slate-400">On-time vs late vs rejected filings — Sep–Feb 2025</p>
                                </div>
                                <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600">6 Months</span>
                            </div>
                            <div className="h-[210px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={FILING_TREND} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar isAnimationActive dataKey="onTime" name="On Time" stackId="a" fill="#059669" radius={[0, 0, 0, 0]} />
                                        <Bar isAnimationActive dataKey="late" name="Late" stackId="a" fill="#f59e0b" />
                                        <Bar isAnimationActive dataKey="rejected" name="Rejected" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex gap-4 mt-3 flex-wrap">
                                {[['#059669', 'On Time'], ['#f59e0b', 'Late'], ['#ef4444', 'Rejected']].map(([c, l]) => (
                                    <div key={l} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-[10px] text-slate-400">{l}</span></div>
                                ))}
                            </div>
                        </div>
                        {/* Upcoming deadlines */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Upcoming Deadlines</p>
                            <p className="text-[11px] text-slate-400 mb-4">Next 30 days — action required</p>
                            <div className="space-y-2.5">
                                {UPCOMING_30D.map((u, i) => {
                                    const urg = URGENCY_CFG[u.urgency as keyof typeof URGENCY_CFG];
                                    return (
                                        <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                                            className={cn('flex items-start gap-2.5 p-2.5 rounded-xl border', urg.bg)}>
                                            <div className="w-1 h-full min-h-[32px] rounded-full flex-shrink-0" style={{ background: urg.bar }} />
                                            <div className="min-w-0">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate">{u.name}</p>
                                                <div className="flex items-center gap-2 mt-0.5">
                                                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white/60 text-slate-500">{u.reg}</span>
                                                    <span className={cn('text-[9px] font-bold', urg.c)}>{u.due}</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                )}

                {chartTab === 'regulator' && (
                    <motion.div key="regulator" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}
                        className="grid lg:grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Filing Status by Regulator</p>
                            <p className="text-[11px] text-slate-400 mb-4">Submitted vs pending vs overdue — Mar 2025</p>
                            <div className="h-[240px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={COMPLIANCE_BY_REG} layout="vertical" margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" horizontal={false} />
                                        <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis type="category" dataKey="reg" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={52} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar isAnimationActive dataKey="submitted" name="Submitted" stackId="a" fill="#059669" radius={[0, 0, 0, 0]} barSize={14} />
                                        <Bar isAnimationActive dataKey="pending" name="Pending" stackId="a" fill="#f59e0b" barSize={14} />
                                        <Bar isAnimationActive dataKey="overdue" name="Overdue" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={14} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Filing Status Distribution</p>
                            <p className="text-[11px] text-slate-400 mb-3">Portfolio-wide breakdown — {totalFilings} total filings</p>
                            <div className="h-[140px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie isAnimationActive
                                            data={[
                                                { name: 'Submitted', value: submitted, fill: '#059669' },
                                                { name: 'Pending', value: pending, fill: '#f59e0b' },
                                                { name: 'Under Review', value: underReview, fill: '#1d4ed8' },
                                                { name: 'Overdue', value: overdue, fill: '#ef4444' },
                                                { name: 'Rejected', value: rejected, fill: '#f97316' },
                                            ]}
                                            cx="50%" cy="50%" innerRadius={38} outerRadius={60} paddingAngle={3} dataKey="value">
                                            {[...Array(5)].map((_, i) => <Cell key={i} />)}
                                        </Pie>
                                        <Tooltip formatter={(v: any, n: any) => [`${v} filings`, n]} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-3">
                                {[
                                    { l: 'Submitted', v: submitted, c: 'text-emerald-600 bg-emerald-50' },
                                    { l: 'Pending', v: pending, c: 'text-amber-600 bg-amber-50' },
                                    { l: 'Under Review', v: underReview, c: 'text-blue-600 bg-blue-50' },
                                    { l: 'Overdue', v: overdue, c: 'text-rose-600 bg-rose-50' },
                                    { l: 'Rejected', v: rejected, c: 'text-orange-600 bg-orange-50' },
                                ].map(s => (
                                    <div key={s.l} className={cn('flex items-center justify-between px-3 py-2 rounded-xl text-[11px] font-semibold', s.c)}>
                                        <span>{s.l}</span><span className="font-black">{s.v}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {chartTab === 'score' && (
                    <motion.div key="score" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}
                        className="grid lg:grid-cols-3 gap-4">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Compliance Score by Regulator</p>
                            <p className="text-[11px] text-slate-400 mb-4">Weighted score out of 100 — Feb 2025</p>
                            <div className="h-[220px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadialBarChart innerRadius={25} outerRadius={90} data={COMPLIANCE_SCORE_DATA} startAngle={90} endAngle={-270}>
                                        <RadialBar isAnimationActive dataKey="value" cornerRadius={5} label={{ position: 'insideStart', fill: '#fff', fontSize: 9, fontWeight: 700 }} />
                                        <Tooltip formatter={(v: any) => [`${v}%`, 'Score']} />
                                    </RadialBarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-2">
                                {COMPLIANCE_SCORE_DATA.map(s => (
                                    <div key={s.name} className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.fill }} />
                                        <span className="text-[10px] text-slate-500 truncate">{s.name}</span>
                                        <span className="text-[10px] font-black ml-auto" style={{ color: s.fill }}>{s.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Regulatory Framework Compliance Index</p>
                            <p className="text-[11px] text-slate-400 mb-5">Sep–Feb 2025 · Benchmark 95%</p>
                            <div className="h-[200px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={[
                                        { m: 'Sep', rbi: 91, fiu: 85, sebi: 96, overall: 91 },
                                        { m: 'Oct', rbi: 92, fiu: 87, sebi: 97, overall: 92 },
                                        { m: 'Nov', rbi: 90, fiu: 84, sebi: 96, overall: 90 },
                                        { m: 'Dec', rbi: 93, fiu: 88, sebi: 98, overall: 93 },
                                        { m: 'Jan', rbi: 93, fiu: 87, sebi: 97, overall: 93 },
                                        { m: 'Feb', rbi: 94, fiu: 88, sebi: 97, overall: 94 },
                                    ]} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="gOverall" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.15} />
                                                <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis domain={[80, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="%" />
                                        <Tooltip content={<ChartTip />} />
                                        <Area isAnimationActive dataKey="overall" name="Overall" stroke="#1d4ed8" strokeWidth={2.5} fill="url(#gOverall)" dot={{ fill: '#1d4ed8', r: 3 }} />
                                        <Line isAnimationActive dataKey="rbi" name="RBI" stroke="#f59e0b" strokeWidth={1.5} dot={false} strokeDasharray="4 3" />
                                        <Line isAnimationActive dataKey="fiu" name="FIU-IND" stroke="#059669" strokeWidth={1.5} dot={false} strokeDasharray="4 3" />
                                        <Line isAnimationActive dataKey="sebi" name="SEBI" stroke="#7c3aed" strokeWidth={1.5} dot={false} strokeDasharray="4 3" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex gap-4 mt-3 flex-wrap">
                                {[['#1d4ed8', 'Overall'], ['#f59e0b', 'RBI'], ['#059669', 'FIU-IND'], ['#7c3aed', 'SEBI']].map(([c, l]) => (
                                    <div key={l} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-[10px] text-slate-400">{l}</span></div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Filing Register Table ── */}
            <motion.div {...fd(0.36)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Shield size={16} className="text-blue-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Regulatory Filing Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-bold">{filtered.length} filings</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Filing / Ref / Officer..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 w-44" />
                    </div>
                    {[
                        { val: regFilter, set: (v: any) => { setRegFilter(v); setPage(1); }, opts: ['All', 'RBI', 'SEBI', 'FIU-IND', 'MCA', 'IRDAI', 'FEMA'], ph: 'Regulator' },
                        { val: stFilter, set: (v: any) => { setStFilter(v); setPage(1); }, opts: ['All', 'Submitted', 'Pending', 'Overdue', 'Under Review', 'Rejected'], ph: 'Status' },
                    ].map((f: any) => (
                        <select key={f.ph} value={f.val} onChange={e => f.set(e.target.value)}
                            className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                            {f.opts.map((o: string) => <option key={o}>{o}</option>)}
                        </select>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Reference', 'Filing Name', 'Regulator', 'Frequency', 'Status', 'Due Date', 'Submitted', 'Officer', 'Penalty', 'Remarks'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((f, i) => {
                                    const st = ST_CFG[f.status];
                                    const reg = REG_CFG[f.regulator];
                                    return (
                                        <motion.tr key={f.id}
                                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.2 }}
                                            onClick={() => { setSelectedFiling(f); setPageView('detail'); }}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors cursor-pointer group">
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] font-mono font-semibold text-slate-500 bg-slate-50 dark:bg-neutral-800 px-1.5 py-0.5 rounded">{f.ref}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition-colors max-w-[200px] truncate">{f.name}</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-black px-2 py-0.5 rounded-full', reg.bg)} style={{ color: reg.color }}>{f.regulator}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] text-slate-500">{f.frequency}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', st.dot)} /> {f.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap">
                                                <span className={cn('text-[10px] font-semibold', f.status === 'Overdue' ? 'text-rose-600 font-black' : 'text-slate-500')}>{f.dueDate}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap">
                                                <span className="text-[10px] text-slate-400">{f.submittedDate}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[11px] text-slate-600 dark:text-slate-400">{f.officer}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap">
                                                {f.penalty > 0
                                                    ? <span className="text-[10px] font-black text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">₹{(f.penalty / 1000).toFixed(0)}K</span>
                                                    : <span className="text-[10px] text-emerald-600">—</span>}
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4">
                                                <p className="text-[10px] text-slate-400 max-w-[160px] truncate" title={f.remarks}>{f.remarks}</p>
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
                        <Shield size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No filings match your filters</p>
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
