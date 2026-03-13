import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    BarChart2, ChevronRight, Download, RefreshCw, Search,
    TrendingUp, TrendingDown, FileText, DollarSign, PieChart as PieIcon,
    Activity, Shield, Zap, CalendarDays, Eye, BookOpen,
    AlertTriangle, CheckCircle2, ArrowUpRight, ArrowDownRight, Filter
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
    LineChart, Line, ComposedChart, Legend
} from 'recharts';
import FinancialReportDetailView from './FinancialReportDetailView';
import type { FinReport } from './FinancialReportDetailView';
import NewFinancialReportWizard from './NewFinancialReportWizard';

/* ── Types ── */
type ReportType = 'P&L' | 'Balance Sheet' | 'Cash Flow' | 'Capital' | 'Credit' | 'Liquidity' | 'Operational';
type ReportStatus = 'Published' | 'Draft' | 'Under Review' | 'Archived';
type ReportFreq = 'Monthly' | 'Quarterly' | 'Annual' | 'Weekly';

interface FinReport {
    id: string; ref: string; title: string; type: ReportType;
    status: ReportStatus; freq: ReportFreq; period: string;
    publishedDate: string; preparedBy: string;
    highlights: string; pages: number;
}

/* ── Static Data ── */
const REPORTS: FinReport[] = [
    { id: 'FR01', ref: 'FIN-PL-2503', title: 'Profit & Loss Statement — Feb 2025', type: 'P&L', status: 'Published', freq: 'Monthly', period: 'Feb 2025', publishedDate: '03 Mar 2025', preparedBy: 'Priya Menon', highlights: 'Net Interest Income ₹142Cr · NIM 3.28% · PAT ₹38.4Cr · ROA 1.12%', pages: 24 },
    { id: 'FR02', ref: 'FIN-BS-2503', title: 'Balance Sheet — Q3 FY2024-25', type: 'Balance Sheet', status: 'Published', freq: 'Quarterly', period: 'Q3 FY25', publishedDate: '02 Mar 2025', preparedBy: 'Rahul Verma', highlights: 'Total Assets ₹3,840Cr · Deposits ₹2,910Cr · Advances ₹2,140Cr · CRAR 15.8%', pages: 38 },
    { id: 'FR03', ref: 'FIN-CF-2503', title: 'Cash Flow Statement — Feb 2025', type: 'Cash Flow', status: 'Under Review', freq: 'Monthly', period: 'Feb 2025', publishedDate: '04 Mar 2025', preparedBy: 'Meera Iyer', highlights: 'Operating CF ₹62Cr · Investing CF -₹28Cr · Financing CF ₹18Cr', pages: 16 },
    { id: 'FR04', ref: 'FIN-CAP-2503', title: 'Capital Adequacy Report — Q3 FY25 (Basel III)', type: 'Capital', status: 'Published', freq: 'Quarterly', period: 'Q3 FY25', publishedDate: '28 Feb 2025', preparedBy: 'Arjun Nair', highlights: 'CRAR 15.8% (min 11.5%) · Tier 1 13.2% · CET1 12.4% · Well-capitalised', pages: 42 },
    { id: 'FR05', ref: 'FIN-CR-2503', title: 'Credit Risk Report — NPA & Provisioning Q3', type: 'Credit', status: 'Published', freq: 'Quarterly', period: 'Q3 FY25', publishedDate: '01 Mar 2025', preparedBy: 'Karan Shah', highlights: 'GNPA 3.2% · NNPA 1.8% · PCR 68.4% · Fresh slippages ₹24Cr', pages: 31 },
    { id: 'FR06', ref: 'FIN-LQ-2503', title: 'Liquidity Coverage Ratio (LCR) Report — Feb 2025', type: 'Liquidity', status: 'Published', freq: 'Monthly', period: 'Feb 2025', publishedDate: '03 Mar 2025', preparedBy: 'Rohit Sen', highlights: 'LCR 142% (min 100%) · HQLA ₹680Cr · NSFR 118%', pages: 12 },
    { id: 'FR07', ref: 'FIN-OP-2503', title: 'Operational Risk & Income Report — Q3 FY25', type: 'Operational', status: 'Draft', freq: 'Quarterly', period: 'Q3 FY25', publishedDate: '—', preparedBy: 'Priya Menon', highlights: 'OR Capital Charge ₹48Cr · Fraud losses ₹2.1Cr · Net fee income ₹18Cr', pages: 29 },
    { id: 'FR08', ref: 'FIN-PL-2502', title: 'Profit & Loss Statement — Jan 2025', type: 'P&L', status: 'Archived', freq: 'Monthly', period: 'Jan 2025', publishedDate: '04 Feb 2025', preparedBy: 'Meera Iyer', highlights: 'NII ₹138Cr · NIM 3.22% · PAT ₹36.8Cr · ROA 1.08%', pages: 24 },
    { id: 'FR09', ref: 'FIN-AN-2503', title: 'Annual Report FY2023-24 — Director\'s Report', type: 'P&L', status: 'Archived', freq: 'Annual', period: 'FY2023-24', publishedDate: '30 Jun 2024', preparedBy: 'Board Secretariat', highlights: 'Total Income ₹1,680Cr · PAT ₹428Cr · EPS ₹21.4 · DPS ₹7 · Book Value ₹198', pages: 214 },
    { id: 'FR10', ref: 'FIN-CR-2502', title: 'CRILC Large Exposure Report — Q3 FY25', type: 'Credit', status: 'Published', freq: 'Quarterly', period: 'Q3 FY25', publishedDate: '25 Feb 2025', preparedBy: 'Karan Shah', highlights: 'Large borrowers >₹5Cr: 142 accounts · SMA-0: ₹180Cr · SMA-2: ₹42Cr', pages: 38 },
];

/* ── Chart Data ── */
const PL_TREND = [
    { m: 'Sep', nii: 128, nim: 3.12, pat: 33 }, { m: 'Oct', nii: 134, nim: 3.18, pat: 35 },
    { m: 'Nov', nii: 131, nim: 3.14, pat: 34 }, { m: 'Dec', nii: 139, nim: 3.22, pat: 37 },
    { m: 'Jan', nii: 138, nim: 3.22, pat: 37 }, { m: 'Feb', nii: 142, nim: 3.28, pat: 38 },
];
const ASSET_MIX = [
    { name: 'Advances', value: 55.7, color: '#1d4ed8' },
    { name: 'Investments', value: 28.4, color: '#7c3aed' },
    { name: 'Cash & RBI', value: 8.9, color: '#059669' },
    { name: 'Fixed Assets', value: 3.6, color: '#f59e0b' },
    { name: 'Other Assets', value: 3.4, color: '#64748b' },
];
const NPA_TREND = [
    { q: 'Q4 FY23', gnpa: 4.1, nnpa: 2.4, pcr: 62 }, { q: 'Q1 FY24', gnpa: 3.8, nnpa: 2.2, pcr: 64 },
    { q: 'Q2 FY24', gnpa: 3.6, nnpa: 2.1, pcr: 65 }, { q: 'Q3 FY24', gnpa: 3.5, nnpa: 2.0, pcr: 66 },
    { q: 'Q4 FY24', gnpa: 3.3, nnpa: 1.9, pcr: 67 }, { q: 'Q1 FY25', gnpa: 3.4, nnpa: 1.9, pcr: 67 },
    { q: 'Q2 FY25', gnpa: 3.2, nnpa: 1.8, pcr: 68 }, { q: 'Q3 FY25', gnpa: 3.2, nnpa: 1.8, pcr: 68 },
];
const CAPITAL_DATA = [
    { tier: 'CET1', ratio: 12.4, min: 7.375, color: '#1d4ed8' },
    { tier: 'Tier 1', ratio: 13.2, min: 8.875, color: '#7c3aed' },
    { tier: 'CRAR', ratio: 15.8, min: 11.5, color: '#059669' },
    { tier: 'LCR', ratio: 142, min: 100, color: '#f59e0b' },
];
const INCOME_BREAKDOWN = [
    { m: 'Oct', interest: 148, fee: 16, treasury: 8 },
    { m: 'Nov', interest: 144, fee: 15, treasury: 6 },
    { m: 'Dec', interest: 152, fee: 18, treasury: 10 },
    { m: 'Jan', interest: 151, fee: 17, treasury: 7 },
    { m: 'Feb', interest: 158, fee: 18, treasury: 9 },
];
const CF_DATA = [
    { m: 'Sep', operating: 58, investing: -22, financing: 14 },
    { m: 'Oct', operating: 54, investing: -18, financing: 10 },
    { m: 'Nov', operating: 61, investing: -31, financing: 16 },
    { m: 'Dec', operating: 67, investing: -24, financing: 12 },
    { m: 'Jan', operating: 59, investing: -20, financing: 8 },
    { m: 'Feb', operating: 62, investing: -28, financing: 18 },
];

const TYPE_CFG: Record<ReportType, { icon: string; color: string; bg: string; text: string; grad: string }> = {
    'P&L': { icon: '📈', color: '#1d4ed8', bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-400', grad: 'from-blue-600 to-indigo-700' },
    'Balance Sheet': { icon: '🏦', color: '#7c3aed', bg: 'bg-violet-50 dark:bg-violet-900/20', text: 'text-violet-700 dark:text-violet-400', grad: 'from-violet-600 to-purple-700' },
    'Cash Flow': { icon: '💧', color: '#0ea5e9', bg: 'bg-sky-50 dark:bg-sky-900/20', text: 'text-sky-700 dark:text-sky-400', grad: 'from-sky-500 to-blue-600' },
    'Capital': { icon: '🏛️', color: '#059669', bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400', grad: 'from-emerald-600 to-teal-700' },
    'Credit': { icon: '⚠️', color: '#ea580c', bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-700 dark:text-orange-400', grad: 'from-orange-500 to-amber-600' },
    'Liquidity': { icon: '💦', color: '#06b6d4', bg: 'bg-cyan-50 dark:bg-cyan-900/20', text: 'text-cyan-700 dark:text-cyan-400', grad: 'from-cyan-500 to-blue-500' },
    'Operational': { icon: '⚙️', color: '#f59e0b', bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400', grad: 'from-amber-500 to-orange-600' },
};
const STAT_CFG: Record<ReportStatus, { badge: string; dot: string }> = {
    Published: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Draft: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    'Under Review': { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400' },
    Archived: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-500', dot: 'bg-slate-300' },
};
const FREQ_CFG: Record<ReportFreq, string> = {
    Monthly: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    Quarterly: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400',
    Annual: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400',
    Weekly: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400',
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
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

export default function FinancialReports() {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState<ReportType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<ReportStatus | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<FinReport | null>(null);
    const [showWizard, setShowWizard] = useState(false);

    const filtered = useMemo(() => REPORTS.filter(r =>
        (typeFilter === 'All' || r.type === typeFilter) &&
        (statusFilter === 'All' || r.status === statusFilter) &&
        (!search || r.title.toLowerCase().includes(search.toLowerCase()) ||
            r.ref.toLowerCase().includes(search.toLowerCase()))
    ), [typeFilter, statusFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const published = REPORTS.filter(r => r.status === 'Published').length;
    const underReview = REPORTS.filter(r => r.status === 'Under Review').length;
    const draft = REPORTS.filter(r => r.status === 'Draft').length;

    /* ── KPI Sparkline data (illustrative) ── */
    const kpiCards = [
        { l: 'Total Assets', v: '₹3,840 Cr', delta: '+4.2%', up: true, sub: 'vs Q2 FY25', icon: <DollarSign size={15} />, from: 'from-slate-700', to: 'to-slate-900' },
        { l: 'Net Interest Income', v: '₹142 Cr', delta: '+2.9%', up: true, sub: 'Feb 2025', icon: <TrendingUp size={15} />, from: 'from-blue-600', to: 'to-indigo-700' },
        { l: 'PAT (Net Profit)', v: '₹38.4 Cr', delta: '+4.3%', up: true, sub: 'Feb 2025', icon: <BarChart2 size={15} />, from: 'from-emerald-500', to: 'to-teal-600' },
        { l: 'NIM', v: '3.28%', delta: '+6 bps', up: true, sub: 'Feb 2025', icon: <Activity size={15} />, from: 'from-violet-500', to: 'to-purple-700' },
        { l: 'GNPA Ratio', v: '3.2%', delta: '-10 bps', up: false, sub: 'Q3 FY25', icon: <AlertTriangle size={15} />, from: 'from-orange-500', to: 'to-amber-600' },
        { l: 'CRAR', v: '15.8%', delta: '+0.3%', up: true, sub: 'Q3 FY25 (Basel III)', icon: <Shield size={15} />, from: 'from-cyan-500', to: 'to-blue-600' },
    ];

    /* ── Page Guards ── */
    if (showWizard) return <NewFinancialReportWizard onClose={() => setShowWizard(false)} />;
    if (selected) return (
        <FinancialReportDetailView
            report={selected}
            allReports={filtered}
            onBack={() => setSelected(null)}
            onSelect={setSelected}
        />
    );

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <BarChart2 size={11} />
                        <span className="font-medium text-slate-500">Reports & Analytics</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Financial Reports</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                            <FileText size={18} />
                        </div>
                        Financial Reports
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {REPORTS.length} reports ·
                        <span className="text-emerald-600 font-bold"> {published} published</span> ·
                        <span className="text-amber-500 font-bold"> {underReview} under review</span> ·
                        <span className="text-slate-500 font-bold"> {draft} draft</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {[{ l: 'Export All', i: <Download size={13} /> }, { l: 'Refresh', i: <RefreshCw size={13} /> }].map(b => (
                        <motion.button key={b.l} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                            {b.i} {b.l}
                        </motion.button>
                    ))}
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setShowWizard(true)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        <Zap size={13} /> New Report
                    </motion.button>
                </div>
            </motion.div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {kpiCards.map((k, i) => (
                    <motion.div key={k.l} {...fd(i * 0.05)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}>{k.icon}</div>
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

            {/* Strip — period metrics */}
            <div className="grid sm:grid-cols-4 gap-4">
                {[
                    { label: 'Return on Assets', value: '1.12%', sub: 'ROA — Feb 2025 (target: >1%)', border: 'border-l-blue-600', text: 'text-emerald-600' },
                    { label: 'Net Interest Margin', value: '3.28%', sub: 'NIM — Feb 2025 (industry avg 3.1%)', border: 'border-l-violet-500', text: 'text-blue-600' },
                    { label: 'Provision Coverage', value: '68.4%', sub: 'PCR Q3 FY25 (min 70% guidance)', border: 'border-l-amber-500', text: 'text-amber-600' },
                    { label: 'Cost-to-Income Ratio', value: '46.2%', sub: 'C/I Ratio — Feb 2025', border: 'border-l-emerald-500', text: 'text-slate-700 dark:text-white' },
                ].map((s, i) => (
                    <motion.div key={s.label} {...fd(0.12 + i * 0.02)}
                        className={cn('border-l-4 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', s.border)}>
                        <p className={cn('text-2xl font-black', s.text)}>{s.value}</p>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{s.label}</p>
                        <p className="text-[11px] text-slate-400">{s.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* Charts Row 1: P&L Trend + Asset Mix */}
            <div className="grid lg:grid-cols-3 gap-4">
                <motion.div {...fd(0.2)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">P&L — NII & PAT Trend</p>
                            <p className="text-[11px] text-slate-400">Net Interest Income & Profit After Tax (₹ Cr) — Sep–Feb</p>
                        </div>
                        <div className="flex gap-3">
                            {[{ l: 'NII', c: '#1d4ed8' }, { l: 'PAT', c: '#059669' }].map(x => (
                                <div key={x.l} className="flex items-center gap-1">
                                    <div className="w-2 h-2 rounded-full" style={{ background: x.c }} />
                                    <span className="text-[10px] text-slate-400">{x.l}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={PL_TREND} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gNII" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.18} />
                                        <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[3.0, 3.5]} tickFormatter={v => `${v}%`} />
                                <Tooltip content={<ChartTip />} />
                                <Area yAxisId="left" isAnimationActive dataKey="nii" name="NII (₹Cr)" stroke="#1d4ed8" strokeWidth={2.5} fill="url(#gNII)" dot={{ fill: '#1d4ed8', r: 3, strokeWidth: 0 }} />
                                <Bar yAxisId="left" isAnimationActive dataKey="pat" name="PAT (₹Cr)" fill="#059669" radius={[4, 4, 0, 0]} barSize={18} fillOpacity={0.85} />
                                <Line yAxisId="right" isAnimationActive dataKey="nim" name="NIM %" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 3 }} strokeDasharray="4 2" />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Asset Mix Donut */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Asset Mix</p>
                    <p className="text-[11px] text-slate-400 mb-2">Balance Sheet composition — Q3 FY25</p>
                    <div className="h-[120px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive data={ASSET_MIX} cx="50%" cy="50%" innerRadius={32} outerRadius={54} paddingAngle={2} dataKey="value">
                                    {ASSET_MIX.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, 'Share']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-2">
                        {ASSET_MIX.map(a => (
                            <div key={a.name} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: a.color }} />
                                <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${a.value * 1.5}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} style={{ background: a.color }} />
                                </div>
                                <span className="text-[10px] text-slate-500 w-12 text-right">{a.name}</span>
                                <span className="text-[10px] font-bold w-8 text-right" style={{ color: a.color }}>{a.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Charts Row 2: NPA + Capital + Income */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* NPA Trend */}
                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">NPA & Provision Coverage Trend</p>
                    <p className="text-[11px] text-slate-400 mb-3">GNPA % · NNPA % · PCR % — 8 quarters</p>
                    <div className="h-[170px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={NPA_TREND} margin={{ top: 2, right: 5, left: -22, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="q" tick={{ fontSize: 8, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="left" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 5]} />
                                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[55, 75]} tickFormatter={v => `${v}%`} />
                                <Tooltip content={<ChartTip />} />
                                <Line yAxisId="left" isAnimationActive dataKey="gnpa" name="GNPA %" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 2 }} />
                                <Line yAxisId="left" isAnimationActive dataKey="nnpa" name="NNPA %" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 2 }} />
                                <Bar yAxisId="right" isAnimationActive dataKey="pcr" name="PCR %" fill="#1d4ed8" radius={[3, 3, 0, 0]} barSize={12} fillOpacity={0.5} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-3 mt-2 flex-wrap">
                        {[{ l: 'GNPA', c: '#ef4444', v: '3.2%' }, { l: 'NNPA', c: '#f59e0b', v: '1.8%' }, { l: 'PCR', c: '#1d4ed8', v: '68.4%' }].map(m => (
                            <div key={m.l} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full" style={{ background: m.c }} />
                                <span className="text-[10px] text-slate-400">{m.l}:</span>
                                <span className="text-[10px] font-bold" style={{ color: m.c }}>{m.v}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Capital Adequacy */}
                <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Capital Adequacy — Basel III</p>
                    <p className="text-[11px] text-slate-400 mb-4">Ratio vs regulatory minimum — Q3 FY25</p>
                    <div className="space-y-4">
                        {CAPITAL_DATA.map(c => {
                            const max = c.tier === 'LCR' ? 180 : 20;
                            const pct = (c.ratio / max) * 100;
                            const minPct = (c.min / max) * 100;
                            return (
                                <div key={c.tier}>
                                    <div className="flex justify-between text-[11px] mb-1">
                                        <span className="text-slate-500 font-semibold">{c.tier}</span>
                                        <span className="font-black" style={{ color: c.color }}>{c.tier === 'LCR' ? `${c.ratio}%` : `${c.ratio}%`}</span>
                                    </div>
                                    <div className="relative w-full h-3 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <motion.div className="absolute left-0 top-0 h-full rounded-full"
                                            initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                                            transition={{ duration: 0.9, ease: 'easeOut' }}
                                            style={{ background: c.color, opacity: 0.85 }} />
                                        <div className="absolute top-0 h-full w-0.5 bg-red-400" style={{ left: `${minPct}%` }} />
                                    </div>
                                    <p className="text-[9px] text-slate-400 mt-0.5">Min: {c.min}% · Surplus: +{(c.ratio - c.min).toFixed(1)}%</p>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Income Breakdown */}
                <motion.div {...fd(0.28)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Income Breakdown (₹ Cr)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Interest · Fee · Treasury — Oct–Feb</p>
                    <div className="h-[170px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={INCOME_BREAKDOWN} margin={{ top: 5, right: 5, left: -22, bottom: 0 }} barGap={2}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive dataKey="interest" name="Interest" fill="#1d4ed8" radius={[3, 3, 0, 0]} barSize={12} />
                                <Bar isAnimationActive dataKey="fee" name="Fee" fill="#7c3aed" radius={[3, 3, 0, 0]} barSize={12} />
                                <Bar isAnimationActive dataKey="treasury" name="Treasury" fill="#059669" radius={[3, 3, 0, 0]} barSize={12} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* Cash Flow Chart */}
            <div className="grid lg:grid-cols-2 gap-4">
                <motion.div {...fd(0.3)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Cash Flow Statement (₹ Cr)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Operating · Investing · Financing — Sep–Feb</p>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={CF_DATA} margin={{ top: 5, right: 5, left: -22, bottom: 0 }} barGap={2}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive dataKey="operating" name="Operating" fill="#059669" radius={[3, 3, 0, 0]} barSize={14} />
                                <Bar isAnimationActive dataKey="investing" name="Investing" fill="#ef4444" radius={[3, 3, 0, 0]} barSize={14} />
                                <Bar isAnimationActive dataKey="financing" name="Financing" fill="#1d4ed8" radius={[3, 3, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-2">
                        {[{ l: 'Operating', c: '#059669', v: '₹62Cr' }, { l: 'Investing', c: '#ef4444', v: '-₹28Cr' }, { l: 'Financing', c: '#1d4ed8', v: '₹18Cr' }].map(m => (
                            <div key={m.l} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full" style={{ background: m.c }} />
                                <span className="text-[10px] text-slate-400">{m.l}:</span>
                                <span className="text-[10px] font-bold" style={{ color: m.c }}>{m.v}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Regulatory highlights */}
                <motion.div {...fd(0.32)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Key Financial Highlights — Feb 2025</p>
                    <div className="space-y-3">
                        {[
                            { icon: '📈', title: 'P&L Performance', detail: 'PAT ₹38.4Cr · ROA 1.12% · ROE 12.4% · NIM 3.28%', status: 'green' },
                            { icon: '🏦', title: 'Balance Sheet', detail: 'Total Assets ₹3,840Cr · CD Ratio 73.5% · Capital Buffer +4.3%', status: 'green' },
                            { icon: '⚠️', title: 'Asset Quality', detail: 'GNPA 3.2% improving · PCR 68.4% (below 70% guidance)', status: 'amber' },
                            { icon: '💧', title: 'Liquidity', detail: 'LCR 142% · NSFR 118% · Well above RBI minimums', status: 'green' },
                            { icon: '🏛️', title: 'Capital Adequacy', detail: 'CRAR 15.8% — 4.3% above minimum · CET1 12.4%', status: 'green' },
                        ].map((h, i) => (
                            <motion.div key={h.title} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.32 + i * 0.06 }}
                                className={cn('flex items-start gap-3 p-3 rounded-xl border',
                                    h.status === 'green' ? 'border-emerald-100 bg-emerald-50 dark:bg-emerald-900/10 dark:border-emerald-900/30' :
                                        'border-amber-200 bg-amber-50 dark:bg-amber-900/10 dark:border-amber-900/30')}>
                                <span className="text-lg flex-shrink-0">{h.icon}</span>
                                <div>
                                    <p className={cn('text-[11px] font-bold', h.status === 'green' ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400')}>{h.title}</p>
                                    <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{h.detail}</p>
                                </div>
                                {h.status === 'green' ? <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0 mt-0.5" /> : <AlertTriangle size={13} className="text-amber-500 flex-shrink-0 mt-0.5" />}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Report Register */}
            <motion.div {...fd(0.36)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <FileText size={16} className="text-blue-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Financial Report Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-bold">{filtered.length} reports</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search reports..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 w-44" />
                    </div>
                    <select value={typeFilter} onChange={e => { setTypeFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'P&L', 'Balance Sheet', 'Cash Flow', 'Capital', 'Credit', 'Liquidity', 'Operational'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Published', 'Under Review', 'Draft', 'Archived'].map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1050px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Report Ref', 'Title', 'Type', 'Frequency', 'Period', 'Published', 'Status', 'Prepared By', 'Highlights'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((r, i) => {
                                    const tc = TYPE_CFG[r.type];
                                    const sc = STAT_CFG[r.status];
                                    return (
                                        <motion.tr key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.2 }}
                                            onClick={() => setSelected(r)}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 cursor-pointer hover:bg-blue-50/20 dark:hover:bg-blue-900/5 transition-colors group">
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', sc.dot)} />
                                                    <span className="text-[10px] font-mono text-slate-500">{r.ref}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 max-w-[220px]">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 line-clamp-1 group-hover:text-blue-600 transition-colors">{r.title}</p>
                                                <p className="text-[10px] text-slate-400">{r.pages} pages</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', tc.bg, tc.text)}>
                                                    <span>{tc.icon}</span> {r.type}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', FREQ_CFG[r.freq])}>{r.freq}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">{r.period}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[11px]', r.publishedDate === '—' ? 'text-slate-400' : 'text-slate-600 dark:text-slate-400')}>{r.publishedDate}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', sc.dot)} /> {r.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] text-slate-500">{r.preparedBy.split(' ')[0]}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4 max-w-[200px]">
                                                <p className="text-[10px] text-slate-400 line-clamp-1">{r.highlights}</p>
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
                        <FileText size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No reports match your filters</p>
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
