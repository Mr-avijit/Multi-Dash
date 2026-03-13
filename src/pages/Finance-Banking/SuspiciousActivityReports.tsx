import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    FileText, ChevronRight, RefreshCw, Download, Search,
    AlertTriangle, Eye, TrendingUp, TrendingDown, Shield,
    User, ArrowUpRight, Activity, BadgeAlert,
    FilePlus, FileCheck, FileClock, FileX, XCircle, Banknote
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
    AreaChart, Area, RadarChart, Radar, PolarGrid,
    PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { Pagination, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis } from '@/components/ui/pagination';
import type { SAR, SARStatus, SARCategory, SARPriority } from './sarTypes';
import SARDetailView from './SARDetailView';
import NewSARWizard from './NewSARWizard';

/* ── Static Data ── */
const SARS: SAR[] = [
    { id: 'SAR001', ref: 'SAR-2025-0301', category: 'Money Laundering', priority: 'Critical', status: 'Filed', subject: 'Anil Kapoor', accNo: 'SB1029384', amount: 4800000, location: 'Mumbai, MH', reportedBy: 'Priya Menon', assignedTo: 'Rahul Verma', detectedAt: '01 Mar 2025', filingDeadline: '08 Mar 2025', fiuRef: 'FIU-IND-25-0301', remarks: 'Structured cash deposits below reporting threshold across 6 branches', riskScore: 97 },
    { id: 'SAR002', ref: 'SAR-2025-0302', category: 'Terrorist Financing', priority: 'Critical', status: 'Escalated', subject: 'Unknown Entity', accNo: 'CR4892310', amount: 1200000, location: 'Delhi NCR', reportedBy: 'Arjun Nair', assignedTo: 'Meera Iyer', detectedAt: '01 Mar 2025', filingDeadline: '08 Mar 2025', fiuRef: 'FIU-IND-25-0302', remarks: 'Cross-border wire linked to watchlist entity; LEA notified', riskScore: 99 },
    { id: 'SAR003', ref: 'SAR-2025-0303', category: 'Structured Transactions', priority: 'High', status: 'Under Review', subject: 'Global Traders Pvt Ltd', accNo: 'CR5920183', amount: 2950000, location: 'Ahmedabad, GJ', reportedBy: 'Karan Shah', assignedTo: 'Priya Menon', detectedAt: '02 Mar 2025', filingDeadline: '09 Mar 2025', fiuRef: '', remarks: '29 transactions just under ₹1L in 3 days — smurfing pattern detected', riskScore: 88 },
    { id: 'SAR004', ref: 'SAR-2025-0304', category: 'Identity Fraud', priority: 'High', status: 'Draft', subject: 'Sunita Sharma', accNo: 'SB9201012', amount: 750000, location: 'Pune, MH', reportedBy: 'Rohit Sen', assignedTo: 'Karan Shah', detectedAt: '02 Mar 2025', filingDeadline: '09 Mar 2025', fiuRef: '', remarks: 'Forged Aadhaar used to open 3 accounts; KYC mismatch confirmed', riskScore: 82 },
    { id: 'SAR005', ref: 'SAR-2025-0305', category: 'Insider Trading', priority: 'High', status: 'Filed', subject: 'Rajesh Malhotra (Staff)', accNo: 'INT-0091', amount: 380000, location: 'Fort Branch, Mumbai', reportedBy: 'Compliance Desk', assignedTo: 'Arjun Nair', detectedAt: '03 Mar 2025', filingDeadline: '10 Mar 2025', fiuRef: 'FIU-IND-25-0305', remarks: 'Branch manager conducted unauthorised transfers to personal account', riskScore: 91 },
    { id: 'SAR006', ref: 'SAR-2025-0306', category: 'Wire Fraud', priority: 'Critical', status: 'Escalated', subject: 'Apex Industries Ltd', accNo: 'CR5920183', amount: 12000000, location: 'International (Dubai)', reportedBy: 'Rahul Verma', assignedTo: 'Meera Iyer', detectedAt: '03 Mar 2025', filingDeadline: '10 Mar 2025', fiuRef: 'FIU-IND-25-0306', remarks: 'CEO email compromise; ₹1.2Cr SWIFT transfer to UAE; INTERPOL alerted', riskScore: 99 },
    { id: 'SAR007', ref: 'SAR-2025-0307', category: 'Cyber Fraud', priority: 'Medium', status: 'Under Review', subject: 'Deepak Kulkarni', accNo: 'SB6310928', amount: 125000, location: 'Bengaluru, KA', reportedBy: 'Priya Menon', assignedTo: 'Rohit Sen', detectedAt: '04 Mar 2025', filingDeadline: '11 Mar 2025', fiuRef: '', remarks: 'Account takeover via phishing; OTP intercepted; partial recovery done', riskScore: 74 },
    { id: 'SAR008', ref: 'SAR-2025-0308', category: 'Tax Evasion', priority: 'Medium', status: 'Draft', subject: 'Neha Enterprises', accNo: 'CR8291034', amount: 3200000, location: 'Hyderabad, TS', reportedBy: 'Karan Shah', assignedTo: 'Karan Shah', detectedAt: '04 Mar 2025', filingDeadline: '11 Mar 2025', fiuRef: '', remarks: 'Large cash withdrawals with no corresponding business income; IT dept flagged', riskScore: 68 },
    { id: 'SAR009', ref: 'SAR-2025-0309', category: 'Money Laundering', priority: 'High', status: 'Filed', subject: 'Rajan Mehta', accNo: 'SB3829401', amount: 1850000, location: 'Chennai, TN', reportedBy: 'Arjun Nair', assignedTo: 'Arjun Nair', detectedAt: '05 Mar 2025', filingDeadline: '12 Mar 2025', fiuRef: 'FIU-IND-25-0309', remarks: 'Layering via shell company accounts; 3 hops detected in transaction graph', riskScore: 86 },
    { id: 'SAR010', ref: 'SAR-2025-0310', category: 'Structured Transactions', priority: 'Low', status: 'Draft', subject: 'Kavita Singh', accNo: 'SB7193820', amount: 490000, location: 'Jaipur, RJ', reportedBy: 'Rohit Sen', assignedTo: 'Rohit Sen', detectedAt: '05 Mar 2025', filingDeadline: '12 Mar 2025', fiuRef: '', remarks: 'Repeated near-threshold ATM withdrawals; pattern consistent with smurfing lite', riskScore: 54 },
];

/* ── Chart Data ── */
const MONTHLY_TREND = [
    { m: 'Sep', filed: 6, escalated: 2, review: 4, draft: 8 },
    { m: 'Oct', filed: 9, escalated: 3, review: 6, draft: 7 },
    { m: 'Nov', filed: 12, escalated: 4, review: 8, draft: 5 },
    { m: 'Dec', filed: 8, escalated: 2, review: 5, draft: 10 },
    { m: 'Jan', filed: 14, escalated: 5, review: 9, draft: 6 },
    { m: 'Feb', filed: 11, escalated: 3, review: 7, draft: 8 },
    { m: 'Mar', filed: 5, escalated: 2, review: 3, draft: 4 },
];

const CATEGORY_DATA = [
    { name: 'Money Laundering', value: 28, color: '#ef4444' },
    { name: 'Terrorist Financing', value: 8, color: '#7c3aed' },
    { name: 'Structured Txn', value: 22, color: '#f97316' },
    { name: 'Wire Fraud', value: 15, color: '#dc2626' },
    { name: 'Identity Fraud', value: 12, color: '#f59e0b' },
    { name: 'Cyber Fraud', value: 10, color: '#0ea5e9' },
    { name: 'Others', value: 5, color: '#94a3b8' },
];

const RISK_SCORE_DIST = [
    { range: '90-100', count: 8 },
    { range: '80-89', count: 14 },
    { range: '70-79', count: 22 },
    { range: '60-69', count: 18 },
    { range: '50-59', count: 11 },
    { range: '<50', count: 7 },
];

const RADAR_DATA = [
    { subject: 'Money Laund.', A: 85 },
    { subject: 'Terror Fin.', A: 40 },
    { subject: 'Struct. Txn', A: 72 },
    { subject: 'Wire Fraud', A: 66 },
    { subject: 'Cyber Fraud', A: 55 },
    { subject: 'Tax Evasion', A: 48 },
];

const FILING_TIMELINE = [
    { d: 'Day 1', filings: 2 }, { d: 'Day 2', filings: 4 }, { d: 'Day 3', filings: 3 },
    { d: 'Day 4', filings: 6 }, { d: 'Day 5', filings: 5 }, { d: 'Day 6', filings: 7 }, { d: 'Day 7', filings: 4 },
];

/* ── Config Maps ── */
const PRIORITY_CFG: Record<SARPriority, { badge: string; dot: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200 dark:ring-red-900/40', dot: 'bg-red-500' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200 dark:ring-orange-900/40', dot: 'bg-orange-500' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200 dark:ring-amber-900/40', dot: 'bg-amber-400' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200 dark:ring-sky-900/40', dot: 'bg-sky-400' },
};

const STATUS_CFG: Record<SARStatus, { badge: string; icon: React.ReactNode; label: string }> = {
    Draft: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-700 dark:text-slate-300', icon: <FilePlus size={10} />, label: 'Draft' },
    'Under Review': { badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', icon: <FileClock size={10} />, label: 'Under Review' },
    Filed: { badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', icon: <FileCheck size={10} />, label: 'Filed' },
    Escalated: { badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: <FileX size={10} />, label: 'Escalated' },
    Rejected: { badge: 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400', icon: <XCircle size={10} />, label: 'Rejected' },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

/* ── Tooltip ── */
const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2.5 text-xs">
            <p className="font-bold text-slate-600 dark:text-slate-300 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

const PAGE_SIZE = 6;

/* ── Main Component ── */
export default function SuspiciousActivityReports() {
    const [search, setSearch] = useState('');
    const [priorityFilter, setPriorityFilter] = useState<SARPriority | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<SARStatus | 'All'>('All');
    const [categoryFilter, setCategoryFilter] = useState<SARCategory | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<SAR | null>(null);
    const [showWizard, setShowWizard] = useState(false);

    const filtered = useMemo(() => SARS.filter(s =>
        (priorityFilter === 'All' || s.priority === priorityFilter) &&
        (statusFilter === 'All' || s.status === statusFilter) &&
        (categoryFilter === 'All' || s.category === categoryFilter) &&
        (!search || s.subject.toLowerCase().includes(search.toLowerCase()) ||
            s.ref.toLowerCase().includes(search.toLowerCase()) ||
            s.category.toLowerCase().includes(search.toLowerCase()) ||
            s.accNo.toLowerCase().includes(search.toLowerCase()))
    ), [priorityFilter, statusFilter, categoryFilter, search]);

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const pages = (() => {
        if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
        const r: (number | string)[] = [1];
        const s = Math.max(2, page - 2), e = Math.min(totalPages - 1, page + 2);
        if (s > 2) r.push('...');
        for (let i = s; i <= e; i++) r.push(i);
        if (e < totalPages - 1) r.push('...');
        r.push(totalPages);
        return r;
    })();

    /* KPI Calcs */
    const totalSARs = SARS.length;
    const critical = SARS.filter(s => s.priority === 'Critical').length;
    const escalated = SARS.filter(s => s.status === 'Escalated').length;
    const filed = SARS.filter(s => s.status === 'Filed').length;
    const pendingDeadline = SARS.filter(s => s.status === 'Draft' || s.status === 'Under Review').length;
    const totalExposure = SARS.reduce((acc, s) => acc + s.amount, 0);
    const avgRisk = (SARS.reduce((s, a) => s + a.riskScore, 0) / SARS.length).toFixed(0);

    /* ── Page guards ── */
    if (showWizard) return <NewSARWizard onClose={() => setShowWizard(false)} />;
    if (selected) return (
        <SARDetailView
            sar={selected}
            allSARs={filtered}
            onBack={() => setSelected(null)}
            onSelect={setSelected}
        />
    );

    return (
        <div className="space-y-6 pb-12 relative">

            {/* ── Page Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Shield size={11} className="text-slate-400" />
                        <span className="font-medium text-slate-500">Fraud & Risk Management</span>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-semibold">Suspicious Activity Reports (SAR)</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-violet-200/60 dark:shadow-none" style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                            <FileText size={18} />
                        </div>
                        SAR Management Console
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {totalSARs} reports this period ·
                        <span className="text-red-600 font-bold"> {critical} critical</span> ·
                        <span className="text-violet-600 font-bold"> {escalated} escalated</span> ·
                        <span className="text-emerald-600 font-bold"> {filed} filed to FIU</span> ·
                        <span className="text-slate-600 dark:text-slate-300 font-bold"> {fmt(totalExposure)} total exposure</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setShowWizard(true)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md shadow-violet-200 dark:shadow-none"
                        style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                        <FilePlus size={13} /> New SAR
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <RefreshCw size={13} /> Refresh
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <Download size={13} /> Export
                    </motion.button>
                </div>
            </motion.div>

            {/* ── Compliance Banner ── */}
            <motion.div {...fd(0.04)}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-900/10 dark:to-indigo-900/10 border border-violet-100 dark:border-violet-900/30">
                <div className="relative flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-violet-500" />
                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-violet-500 animate-ping opacity-60" />
                </div>
                <p className="text-xs font-bold text-violet-700 dark:text-violet-400">FIU-IND COMPLIANCE ACTIVE</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">· Reports must be filed within 7 days of detection · PMLA 2002 Section 12 ·
                    <span className="font-semibold text-slate-700 dark:text-slate-300"> Last sync: 05 Mar 2025, 03:40 IST</span>
                </p>
                <span className="ml-auto text-[10px] font-bold px-2.5 py-1 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400 flex-shrink-0 whitespace-nowrap">
                    {pendingDeadline} PENDING FILING
                </span>
            </motion.div>

            {/* ── KPI Row 1 ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Total SARs', v: totalSARs, sub: 'This period', icon: <FileText size={15} />, from: 'from-slate-700', to: 'to-slate-900', delta: '+12%', up: false },
                    { l: 'Critical Priority', v: critical, sub: 'Immediate action', icon: <AlertTriangle size={15} />, from: 'from-red-500', to: 'to-rose-700', delta: `${critical} SARs`, up: false },
                    { l: 'Escalated', v: escalated, sub: 'LEA / Regulator', icon: <ArrowUpRight size={15} />, from: 'from-violet-500', to: 'to-purple-700', delta: 'Escalated', up: false },
                    { l: 'Filed to FIU', v: filed, sub: 'Submitted reports', icon: <FileCheck size={15} />, from: 'from-emerald-500', to: 'to-teal-600', delta: '95% SLA', up: true },
                    { l: 'Pending Filing', v: pendingDeadline, sub: 'Draft + Review', icon: <FileClock size={15} />, from: 'from-orange-400', to: 'to-amber-600', delta: 'Deadline due', up: false },
                    { l: 'Avg. Risk Score', v: `${avgRisk}`, sub: 'ML weighted avg', icon: <Activity size={15} />, from: 'from-sky-500', to: 'to-blue-700', delta: '/100', up: null as any },
                ].map((k, i) => (
                    <motion.div key={k.l} {...fd(i * 0.05)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4 cursor-default">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}>{k.icon}</div>
                            {k.up !== null && (
                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-red-50 text-red-600 dark:bg-red-900/20')}>
                                    {k.up ? <TrendingUp size={8} /> : <TrendingDown size={8} />} {k.delta}
                                </span>
                            )}
                        </div>
                        <p className="text-2xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── KPI Row 2 — Accent Strips ── */}
            <div className="grid sm:grid-cols-3 gap-4">
                {[
                    { l: 'Total Financial Exposure', v: fmt(totalExposure), sub: 'Across all active SARs', accent: 'border-l-4 border-l-red-500', vcolor: 'text-red-600' },
                    { l: 'FIU Filing Rate', v: `${((filed / totalSARs) * 100).toFixed(0)}%`, sub: 'Reports submitted on time', accent: 'border-l-4 border-l-emerald-500', vcolor: 'text-emerald-600' },
                    { l: 'Regulatory Exposure', v: `${((escalated / totalSARs) * 100).toFixed(0)}%`, sub: 'Escalated to authorities', accent: 'border-l-4 border-l-violet-500', vcolor: 'text-violet-600' },
                ].map((k, i) => (
                    <motion.div key={k.l} {...fd(0.12 + i * 0.04)} className={cn('bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', k.accent)}>
                        <p className={cn('text-2xl font-black', k.vcolor)}>{k.v}</p>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{k.l}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{k.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── Charts Row 1 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Monthly Trend */}
                <motion.div {...fd(0.16)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Monthly SAR Trend</p>
                            <p className="text-[11px] text-slate-400">By filing status — last 7 months</p>
                        </div>
                        <div className="flex gap-3 flex-wrap">
                            {[{ l: 'Filed', c: '#10b981' }, { l: 'Escalated', c: '#7c3aed' }, { l: 'Review', c: '#f59e0b' }, { l: 'Draft', c: '#94a3b8' }].map(x => (
                                <div key={x.l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: x.c }} /><span className="text-[10px] text-slate-400">{x.l}</span></div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MONTHLY_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={2}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={false} dataKey="filed" name="Filed" fill="#10b981" radius={[3, 3, 0, 0]} barSize={9} />
                                <Bar isAnimationActive={false} dataKey="escalated" name="Escalated" fill="#7c3aed" radius={[3, 3, 0, 0]} barSize={9} />
                                <Bar isAnimationActive={false} dataKey="review" name="Review" fill="#f59e0b" radius={[3, 3, 0, 0]} barSize={9} />
                                <Bar isAnimationActive={false} dataKey="draft" name="Draft" fill="#94a3b8" radius={[3, 3, 0, 0]} barSize={9} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Category Donut */}
                <motion.div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Category Breakdown</p>
                    <p className="text-[11px] text-slate-400 mb-3">By alert volume %</p>
                    <div className="h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={28} outerRadius={50} paddingAngle={3} dataKey="value">
                                    {CATEGORY_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-1">
                        {CATEGORY_DATA.slice(0, 5).map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-500 flex-1 truncate">{e.name}</span>
                                <div className="w-12 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ width: `${e.value}%`, background: e.color }} />
                                </div>
                                <span className="text-[10px] font-bold" style={{ color: e.color }}>{e.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Charts Row 2 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Risk Score Distribution */}
                <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Risk Score Distribution</p>
                    <p className="text-[11px] text-slate-400 mb-4">SAR counts by ML risk band</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={RISK_SCORE_DIST} layout="vertical" margin={{ top: 0, right: 8, left: 12, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="range" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={44} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={false} dataKey="count" name="SARs" radius={[0, 4, 4, 0]} barSize={12}>
                                    {RISK_SCORE_DIST.map((e, i) => (
                                        <Cell key={i} fill={i === 0 ? '#ef4444' : i === 1 ? '#f97316' : i === 2 ? '#f59e0b' : i === 3 ? '#fbbf24' : '#94a3b8'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Weekly Filing Timeline */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Filing Timeline</p>
                    <p className="text-[11px] text-slate-400 mb-4">SARs filed — last 7 days</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={FILING_TIMELINE} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gSAR" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Area isAnimationActive={false} dataKey="filings" name="Filings" stroke="#7c3aed" strokeWidth={2.5} fill="url(#gSAR)" dot={{ fill: '#7c3aed', r: 3, strokeWidth: 0 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Radar — Category Risk Profile */}
                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Category Risk Profile</p>
                    <p className="text-[11px] text-slate-400 mb-2">Composite risk intensity</p>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={RADAR_DATA} margin={{ top: 0, right: 16, left: 16, bottom: 0 }}>
                                <PolarGrid stroke="rgba(0,0,0,0.06)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8, fill: '#94a3b8' }} />
                                <Radar name="Risk" dataKey="A" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.18} strokeWidth={2} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* ── SAR Register Table ── */}
            <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Table Header / Filters */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <BadgeAlert size={16} className="text-violet-500 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">SAR Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-50 dark:bg-violet-900/20 text-violet-600 font-bold">{filtered.length} records</span>
                    </div>
                    {/* Search */}
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search SAR / subject..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/40 w-44" />
                    </div>
                    {/* Filters */}
                    <select value={priorityFilter} onChange={e => { setPriorityFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Critical', 'High', 'Medium', 'Low'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Draft', 'Under Review', 'Filed', 'Escalated', 'Rejected'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={categoryFilter} onChange={e => { setCategoryFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none max-w-[160px]">
                        <option value="All">All Categories</option>
                        {['Money Laundering', 'Terrorist Financing', 'Structured Transactions', 'Identity Fraud', 'Insider Trading', 'Wire Fraud', 'Cyber Fraud', 'Tax Evasion'].map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Reference', 'Category', 'Priority', 'Subject / Account', 'Amount', 'Risk Score', 'Status', 'Filing Deadline', 'FIU Ref', 'Assigned To', ''].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((s, i) => {
                                    const pc = PRIORITY_CFG[s.priority];
                                    const sc = STATUS_CFG[s.status];
                                    return (
                                        <motion.tr key={s.id}
                                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.25 }}
                                            onClick={() => setSelected(s)}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-violet-50/30 dark:hover:bg-violet-900/5 transition-colors cursor-pointer group">
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-2 h-2 rounded-full flex-shrink-0', pc.dot)} />
                                                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{s.ref}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2"><span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 leading-tight block max-w-[120px]">{s.category}</span></td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', pc.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', pc.dot)} />{s.priority}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-tight">{s.subject}</p>
                                                <p className="text-[10px] font-mono text-slate-400">{s.accNo}</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-black text-red-600">{fmt(s.amount)}</span></td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-12 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full" style={{ width: `${s.riskScore}%`, background: s.riskScore >= 90 ? '#ef4444' : s.riskScore >= 70 ? '#f97316' : '#f59e0b' }} />
                                                    </div>
                                                    <span className={cn('text-[10px] font-black', s.riskScore >= 90 ? 'text-red-600' : s.riskScore >= 70 ? 'text-orange-500' : 'text-amber-500')}>{s.riskScore}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>{sc.icon}{sc.label}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-semibold', (s.status === 'Draft' || s.status === 'Under Review') ? 'text-orange-600' : 'text-slate-400')}>{s.filingDeadline}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-mono', s.fiuRef ? 'text-emerald-600 font-bold' : 'text-slate-300 dark:text-neutral-600')}>{s.fiuRef || '—'}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1">
                                                    <User size={10} className="text-slate-400 flex-shrink-0" />
                                                    <span className="text-[10px] text-slate-500 dark:text-slate-400">{s.assignedTo}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4">
                                                <Eye size={13} className="text-slate-300 group-hover:text-violet-500 transition-colors" />
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {/* Empty State */}
                {filtered.length === 0 && (
                    <div className="py-16 text-center">
                        <FileText size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No SARs match your filters</p>
                        <p className="text-xs text-slate-300 dark:text-neutral-600 mt-1">Try adjusting priority, status or category</p>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 dark:border-neutral-800 overflow-x-auto">
                        <Pagination>
                            <PaginationPrevious onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} />
                            {pages.map((p, i) => p === '...' ? <PaginationEllipsis key={`e${i}`} /> :
                                <PaginationItem key={p} isActive={p === page} onClick={() => setPage(p as number)}>{p}</PaginationItem>)}
                            <PaginationNext onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} />
                        </Pagination>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
