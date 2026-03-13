import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    FileText, CheckCircle2, AlertTriangle, Clock, ChevronRight,
    Download, RefreshCw, Search, TrendingUp, TrendingDown,
    Activity, Shield, Zap, CalendarDays, Eye, Send,
    AlertCircle, XCircle, BarChart2, BookOpen, Award
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
    LineChart, Line, RadarChart, Radar, PolarGrid,
    PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import ComplianceReportDetailView from './ComplianceReportDetailView';
import NewReportWizard from './NewReportWizard';

/* ── Types ── */
type ReportCategory = 'Regulatory' | 'AML/CFT' | 'Risk' | 'Operational' | 'Audit' | 'Tax';
type ReportStatus = 'Filed' | 'Pending' | 'Overdue' | 'Draft' | 'Under Review';
type ReportFreq = 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Annual' | 'Ad-Hoc';

interface ComplianceReport {
    id: string; ref: string; title: string; category: ReportCategory;
    status: ReportStatus; frequency: ReportFreq;
    authority: string; dueDate: string; filedDate: string;
    officer: string; penalty: number; pages: number;
    description: string;
}

/* ── Data ── */
const REPORTS: ComplianceReport[] = [
    { id: 'CR01', ref: 'COMP-RBI-0301', title: 'Monthly RBI Basel III Capital Adequacy Report', category: 'Regulatory', status: 'Filed', frequency: 'Monthly', authority: 'Reserve Bank of India', dueDate: '01 Mar 2025', filedDate: '28 Feb 2025', officer: 'Priya Menon', penalty: 0, pages: 42, description: 'CRAR, Tier 1 & 2 capital disclosures per RBI Master Circular on Basel III' },
    { id: 'CR02', ref: 'COMP-FIU-0302', title: 'Financial Intelligence Unit — STR/CTR Submission', category: 'AML/CFT', status: 'Filed', frequency: 'Monthly', authority: 'FIU-IND', dueDate: '05 Mar 2025', filedDate: '04 Mar 2025', officer: 'Rahul Verma', penalty: 0, pages: 18, description: 'Suspicious Transaction Reports and Cash Transaction Reports per PMLA 2002' },
    { id: 'CR03', ref: 'COMP-RBI-0303', title: 'Priority Sector Lending (PSL) Quarterly Return', category: 'Regulatory', status: 'Filed', frequency: 'Quarterly', authority: 'Reserve Bank of India', dueDate: '07 Mar 2025', filedDate: '05 Mar 2025', officer: 'Meera Iyer', penalty: 0, pages: 26, description: 'PSL targets: Agriculture, MSME, Housing, Education, Weaker Sections' },
    { id: 'CR04', ref: 'COMP-SEBI-0304', title: 'SEBI Portfolio Disclosure — Custodian Return', category: 'Regulatory', status: 'Under Review', frequency: 'Monthly', authority: 'SEBI', dueDate: '10 Mar 2025', filedDate: '—', officer: 'Karan Shah', penalty: 0, pages: 33, description: 'Custodian holdings disclosure per SEBI Master Circular on Foreign Portfolio Investors' },
    { id: 'CR05', ref: 'COMP-IT-0305', title: 'Advance Tax — Q4 FY2024-25 TDS Return', category: 'Tax', status: 'Pending', frequency: 'Quarterly', authority: 'Income Tax Dept.', dueDate: '15 Mar 2025', filedDate: '—', officer: 'Arjun Nair', penalty: 0, pages: 14, description: 'Form 26Q TDS on interest, salary, and professional fees — Q4 FY25' },
    { id: 'CR06', ref: 'COMP-RBI-0306', title: 'Liquidity Coverage Ratio (LCR) Weekly Return', category: 'Risk', status: 'Filed', frequency: 'Weekly', authority: 'Reserve Bank of India', dueDate: '02 Mar 2025', filedDate: '01 Mar 2025', officer: 'Priya Menon', penalty: 0, pages: 8, description: 'HQLA stock and net cash outflow reporting per RBI LCR framework' },
    { id: 'CR07', ref: 'COMP-FIU-0307', title: 'PMLA Cross-Border Wire Transfer Reports (CBWTR)', category: 'AML/CFT', status: 'Overdue', frequency: 'Monthly', authority: 'FIU-IND', dueDate: '28 Feb 2025', filedDate: '—', officer: 'Rohit Sen', penalty: 250000, pages: 22, description: 'International wire transfers >₹5L per PML (Maintenance of Records) Rules 2005' },
    { id: 'CR08', ref: 'COMP-RBI-0308', title: 'Interest Rate Risk in Banking Book (IRRBB) Report', category: 'Risk', status: 'Filed', frequency: 'Quarterly', authority: 'Reserve Bank of India', dueDate: '28 Feb 2025', filedDate: '25 Feb 2025', officer: 'Meera Iyer', penalty: 0, pages: 31, description: 'Economic Value of Equity (EVE) and Net Interest Income (NII) sensitivity' },
    { id: 'CR09', ref: 'COMP-AUDIT-0309', title: 'Internal Concurrent Audit Report — Q3 FY25', category: 'Audit', status: 'Under Review', frequency: 'Quarterly', authority: 'Internal Audit Dept.', dueDate: '10 Mar 2025', filedDate: '07 Mar 2025', officer: 'Karan Shah', penalty: 0, pages: 87, description: 'Concurrent audit observations, LFAR, and management responses' },
    { id: 'CR10', ref: 'COMP-GST-0310', title: 'GST Monthly Return — GSTR-1 & GSTR-3B', category: 'Tax', status: 'Filed', frequency: 'Monthly', authority: 'GSTN / Finance Ministry', dueDate: '11 Mar 2025', filedDate: '10 Mar 2025', officer: 'Arjun Nair', penalty: 0, pages: 9, description: 'Outward supplies, ITC, and net tax liability per GST Act 2017' },
    { id: 'CR11', ref: 'COMP-RBI-0311', title: 'Customer Grievance Redressal — Monthly Return', category: 'Operational', status: 'Pending', frequency: 'Monthly', authority: 'Reserve Bank of India', dueDate: '15 Mar 2025', filedDate: '—', officer: 'Priya Menon', penalty: 0, pages: 11, description: 'Grievances received, resolved, pending & escalated per RBI Banking Ombudsman Scheme' },
    { id: 'CR12', ref: 'COMP-RBI-0312', title: 'Annual Report on Branch Expansion & Licences', category: 'Regulatory', status: 'Draft', frequency: 'Annual', authority: 'Reserve Bank of India', dueDate: '31 Mar 2025', filedDate: '—', officer: 'Rahul Verma', penalty: 0, pages: 55, description: 'New branch/ATM/BC approvals, closures and licensing status FY2024-25' },
    { id: 'CR13', ref: 'COMP-NPCI-0313', title: 'NPCI UPI Transaction Settlement Report', category: 'Operational', status: 'Filed', frequency: 'Daily', authority: 'NPCI', dueDate: '05 Mar 2025', filedDate: '05 Mar 2025', officer: 'Rohit Sen', penalty: 0, pages: 4, description: 'UPI settlement, failed transaction reconciliation and dispute resolution' },
    { id: 'CR14', ref: 'COMP-RBI-0314', title: 'CRILC Quarterly Credit Report (SMA/NPA)', category: 'Risk', status: 'Filed', frequency: 'Quarterly', authority: 'Reserve Bank of India', dueDate: '28 Feb 2025', filedDate: '25 Feb 2025', officer: 'Meera Iyer', penalty: 0, pages: 38, description: 'Central Repository of Information on Large Credits — SMA-0/1/2 and NPA disclosures' },
];

/* ── Chart Data ── */
const MONTHLY_FILING = [
    { m: 'Sep', filed: 18, overdue: 1, pending: 3 }, { m: 'Oct', filed: 20, overdue: 0, pending: 2 },
    { m: 'Nov', filed: 16, overdue: 2, pending: 4 }, { m: 'Dec', filed: 22, overdue: 1, pending: 1 },
    { m: 'Jan', filed: 19, overdue: 0, pending: 3 }, { m: 'Feb', filed: 21, overdue: 1, pending: 2 },
    { m: 'Mar', filed: 8, overdue: 1, pending: 5 },
];
const CATEGORY_DATA = [
    { cat: 'Regulatory', count: 5, color: '#2563eb' },
    { cat: 'AML/CFT', count: 2, color: '#7c3aed' },
    { cat: 'Risk', count: 3, color: '#ea580c' },
    { cat: 'Tax', count: 2, color: '#059669' },
    { cat: 'Operational', count: 2, color: '#0ea5e9' },
    { cat: 'Audit', count: 1, color: '#f59e0b' },
];
const COMPLIANCE_SCORE = [
    { m: 'Sep', score: 88 }, { m: 'Oct', score: 94 }, { m: 'Nov', score: 82 },
    { m: 'Dec', score: 96 }, { m: 'Jan', score: 91 }, { m: 'Feb', score: 93 },
    { m: 'Mar', score: 89 },
];
const PENALTY_DATA = [
    { m: 'Sep', amt: 5.2 }, { m: 'Oct', amt: 0 }, { m: 'Nov', amt: 8.4 },
    { m: 'Dec', amt: 2.1 }, { m: 'Jan', amt: 0 }, { m: 'Feb', amt: 0 }, { m: 'Mar', amt: 2.5 },
];
const RADAR_DATA = [
    { domain: 'RBI', score: 95 }, { domain: 'AML/CFT', score: 88 },
    { domain: 'Tax', score: 92 }, { domain: 'SEBI', score: 84 },
    { domain: 'Audit', score: 78 }, { domain: 'Operational', score: 90 },
];
const AUTHORITY_DATA = [
    { auth: 'RBI', reports: 7, filed: 6 },
    { auth: 'FIU-IND', reports: 2, filed: 1 },
    { auth: 'SEBI', reports: 1, filed: 0 },
    { auth: 'IT Dept.', reports: 1, filed: 0 },
    { auth: 'GSTN', reports: 1, filed: 1 },
    { auth: 'NPCI', reports: 1, filed: 1 },
    { auth: 'Others', reports: 1, filed: 0 },
];

/* ── Config ── */
const STATUS_CFG: Record<ReportStatus, { badge: string; dot: string; row: string }> = {
    Filed: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 ring-1 ring-emerald-200', dot: 'bg-emerald-500', row: 'hover:bg-emerald-50/20' },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', row: 'hover:bg-amber-50/20' },
    Overdue: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500 animate-pulse', row: 'hover:bg-red-50/30' },
    Draft: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400', row: 'hover:bg-slate-50/30' },
    'Under Review': { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', row: 'hover:bg-sky-50/20' },
};
const CAT_CFG: Record<ReportCategory, { icon: string; color: string; bg: string; text: string }> = {
    Regulatory: { icon: '🏛️', color: '#2563eb', bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-400' },
    'AML/CFT': { icon: '🕵️', color: '#7c3aed', bg: 'bg-violet-50 dark:bg-violet-900/20', text: 'text-violet-700 dark:text-violet-400' },
    Risk: { icon: '⚠️', color: '#ea580c', bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-700 dark:text-orange-400' },
    Operational: { icon: '⚙️', color: '#0ea5e9', bg: 'bg-sky-50 dark:bg-sky-900/20', text: 'text-sky-700 dark:text-sky-400' },
    Audit: { icon: '🔍', color: '#f59e0b', bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400' },
    Tax: { icon: '📊', color: '#059669', bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400' },
};
const FREQ_CFG: Record<ReportFreq, string> = {
    Daily: 'bg-red-50 text-red-600',
    Weekly: 'bg-orange-50 text-orange-600',
    Monthly: 'bg-blue-50 text-blue-600',
    Quarterly: 'bg-violet-50 text-violet-600',
    Annual: 'bg-slate-100 text-slate-600',
    'Ad-Hoc': 'bg-amber-50 text-amber-600',
};

const fmt = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n > 0 ? `₹${n.toLocaleString('en-IN')}` : '—';
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? p.color }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

/* ── Upcoming Deadlines ── */
const DEADLINES = [
    { ref: 'COMP-IT-0305', title: 'Advance Tax Q4 — TDS Return', due: '15 Mar', days: 10, authority: 'IT Dept.', sev: 'High' },
    { ref: 'COMP-RBI-0311', title: 'Customer Grievance Monthly Return', due: '15 Mar', days: 10, authority: 'RBI', sev: 'Medium' },
    { ref: 'COMP-SEBI-0304', title: 'SEBI Portfolio Disclosure', due: '10 Mar', days: 5, authority: 'SEBI', sev: 'High' },
    { ref: 'COMP-RBI-0312', title: 'Annual Branch Expansion Report', due: '31 Mar', days: 26, authority: 'RBI', sev: 'Low' },
    { ref: 'COMP-FIU-0307', title: 'PMLA CBWTR — OVERDUE', due: '28 Feb', days: -5, authority: 'FIU-IND', sev: 'Critical' },
];

const PAGE_SIZE = 8;

export default function ComplianceReports() {
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState<ReportCategory | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<ReportStatus | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<ComplianceReport | null>(null);
    const [showWizard, setShowWizard] = useState(false);

    const filtered = useMemo(() => REPORTS.filter(r =>
        (catFilter === 'All' || r.category === catFilter) &&
        (statusFilter === 'All' || r.status === statusFilter) &&
        (!search || r.title.toLowerCase().includes(search.toLowerCase()) ||
            r.ref.toLowerCase().includes(search.toLowerCase()) ||
            r.authority.toLowerCase().includes(search.toLowerCase()))
    ), [catFilter, statusFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const filed = REPORTS.filter(r => r.status === 'Filed').length;
    const overdue = REPORTS.filter(r => r.status === 'Overdue').length;
    const pending = REPORTS.filter(r => r.status === 'Pending').length;
    const underReview = REPORTS.filter(r => r.status === 'Under Review').length;
    const draft = REPORTS.filter(r => r.status === 'Draft').length;
    const totalPenalty = REPORTS.reduce((s, r) => s + r.penalty, 0);
    const complianceScore = Math.round((filed / REPORTS.length) * 100);
    const onTime = REPORTS.filter(r => r.status === 'Filed').length;
    const totalReports = REPORTS.length;

    /* ── Page Guards ── */
    if (showWizard) return <NewReportWizard onClose={() => setShowWizard(false)} />;
    if (selected) return (
        <ComplianceReportDetailView
            report={selected}
            allReports={filtered}
            onBack={() => setSelected(null)}
            onSelect={setSelected}
        />
    );

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Shield size={11} />
                        <span className="font-medium text-slate-500">Fraud & Risk Management</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Compliance Reports</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200/50 dark:shadow-none"
                            style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                            <FileText size={18} />
                        </div>
                        Compliance Reports
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {totalReports} total reports ·
                        <span className="text-emerald-600 font-bold"> {filed} filed</span> ·
                        <span className="text-amber-500 font-bold"> {pending} pending</span> ·
                        <span className="text-red-600 font-bold"> {overdue} overdue</span> ·
                        <span className="text-sky-600 font-bold"> {underReview} under review</span>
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
                        onClick={() => setShowWizard(true)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        <Zap size={13} /> New Report
                    </motion.button>
                </div>
            </motion.div>

            {/* ── Alert Banner — Overdue ── */}
            {overdue > 0 && (
                <motion.div {...fd(0.04)} className="flex flex-wrap items-center gap-4 px-5 py-4 rounded-2xl border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-4 h-4 rounded-full bg-red-500" />
                            <div className="absolute inset-0 w-4 h-4 rounded-full bg-red-500 animate-ping opacity-50" />
                        </div>
                        <span className="text-sm font-black text-red-700 dark:text-red-400">
                            {overdue} OVERDUE COMPLIANCE REPORT — REGULATORY PENALTY RISK
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 flex-1">PMLA CBWTR overdue by 5 days · FIU-IND penalty ₹2.5L accruing</p>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white dark:bg-neutral-900 border border-red-200 text-red-700 whitespace-nowrap">
                        Outstanding Penalty: {fmt(totalPenalty)}
                    </span>
                </motion.div>
            )}

            {/* ── KPI Row ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Total Reports', v: totalReports, sub: 'All compliance filings', icon: <FileText size={15} />, from: 'from-slate-700', to: 'to-slate-900', delta: '+3 this month', up: true },
                    { l: 'Filed On-Time', v: filed, sub: 'Successfully submitted', icon: <CheckCircle2 size={15} />, from: 'from-emerald-500', to: 'to-teal-600', delta: `${complianceScore}%`, up: true },
                    { l: 'Pending', v: pending, sub: 'Due within 15 days', icon: <Clock size={15} />, from: 'from-amber-400', to: 'to-orange-500', delta: 'Action needed', up: false },
                    { l: 'Overdue', v: overdue, sub: 'Past due date', icon: <XCircle size={15} />, from: 'from-red-500', to: 'to-rose-700', delta: 'Critical', up: false },
                    { l: 'Under Review', v: underReview, sub: 'Awaiting approval', icon: <Eye size={15} />, from: 'from-sky-500', to: 'to-blue-700', delta: 'In process', up: true },
                    { l: 'Draft', v: draft, sub: 'In preparation', icon: <BookOpen size={15} />, from: 'from-violet-500', to: 'to-purple-700', delta: 'Upcoming', up: false as any },
                ].map((k, i) => (
                    <motion.div key={k.l} {...fd(i * 0.05)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>
                                {k.up ? <TrendingUp size={8} /> : <TrendingDown size={8} />} {k.delta}
                            </span>
                        </div>
                        <p className="text-2xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── Score + Penalty Strips ── */}
            <div className="grid sm:grid-cols-4 gap-4">
                {[
                    { label: 'Compliance Score', value: `${complianceScore}%`, sub: 'On-time filings ratio', border: 'border-l-blue-600', text: complianceScore >= 90 ? 'text-emerald-600' : 'text-amber-500' },
                    { label: 'Authorities Covered', value: '7', sub: 'RBI, FIU, SEBI, IT, GSTN, NPCI, Audit', border: 'border-l-violet-500', text: 'text-violet-600' },
                    { label: 'Total Penalties YTD', value: '₹18.2L', sub: 'Penalties paid in FY2024-25', border: 'border-l-red-500', text: 'text-red-600' },
                    { label: 'Outstanding Penalty', value: fmt(totalPenalty), sub: 'PMLA CBWTR (FIU-IND)', border: 'border-l-orange-500', text: totalPenalty > 0 ? 'text-orange-600' : 'text-emerald-600' },
                ].map((s, i) => (
                    <motion.div key={s.label} {...fd(0.12 + i * 0.02)}
                        className={cn('border-l-4 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', s.border)}>
                        <p className={cn('text-2xl font-black', s.text)}>{s.value}</p>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{s.label}</p>
                        <p className="text-[11px] text-slate-400">{s.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── Charts Row 1 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Monthly Filing Trend */}
                <motion.div {...fd(0.2)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Monthly Report Filing Activity</p>
                            <p className="text-[11px] text-slate-400">Filed · Pending · Overdue — last 7 months</p>
                        </div>
                        <div className="flex gap-3">
                            {[{ l: 'Filed', c: '#059669' }, { l: 'Pending', c: '#f59e0b' }, { l: 'Overdue', c: '#ef4444' }].map(x => (
                                <div key={x.l} className="flex items-center gap-1">
                                    <div className="w-2 h-2 rounded-full" style={{ background: x.c }} />
                                    <span className="text-[10px] text-slate-400">{x.l}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MONTHLY_FILING} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={3}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={true} dataKey="filed" name="Filed" fill="#059669" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={true} dataKey="pending" name="Pending" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={true} dataKey="overdue" name="Overdue" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Category Donut */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Reports by Category</p>
                    <p className="text-[11px] text-slate-400 mb-3">Distribution across domains</p>
                    <div className="h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={true} data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={2} dataKey="count">
                                    {CATEGORY_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [v, 'Reports']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-1">
                        {CATEGORY_DATA.map(c => (
                            <div key={c.cat} className="flex items-center gap-1.5">
                                <span className="text-[11px]">{CAT_CFG[c.cat as ReportCategory]?.icon}</span>
                                <span className="text-[10px] text-slate-500 flex-1">{c.cat}</span>
                                <div className="w-10 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ width: `${(c.count / 7) * 100}%`, background: c.color }} />
                                </div>
                                <span className="text-[10px] font-bold w-3 text-right" style={{ color: c.color }}>{c.count}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Charts Row 2 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Compliance Score Trend */}
                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Compliance Score Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Monthly on-time filing % (target: 95%)</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={COMPLIANCE_SCORE} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gCS" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.22} />
                                        <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[70, 100]} />
                                <Tooltip formatter={(v: any) => [`${v}%`, 'Score']} />
                                {/* Target line */}
                                <Area isAnimationActive={true} dataKey="score" name="Score %" stroke="#1d4ed8" strokeWidth={2.5} fill="url(#gCS)" dot={{ fill: '#1d4ed8', r: 3, strokeWidth: 0 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <div className="w-2 h-2 rounded-full bg-red-400" />
                        <span className="text-[10px] text-slate-400">Target: 95% — current: {complianceScore}%</span>
                    </div>
                </motion.div>

                {/* Penalty Trend */}
                <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Regulatory Penalty History (₹L)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Penalties incurred by month</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={PENALTY_DATA} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip formatter={(v: any) => [`₹${v}L`, 'Penalty']} />
                                <Bar isAnimationActive={true} dataKey="amt" name="Penalty (₹L)" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={22} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Compliance Radar */}
                <motion.div {...fd(0.28)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Domain Compliance Radar</p>
                    <p className="text-[11px] text-slate-400 mb-2">Score by regulatory domain (100 = perfect)</p>
                    <div className="h-[190px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={RADAR_DATA} margin={{ top: 8, right: 20, bottom: 8, left: 20 }}>
                                <PolarGrid stroke="rgba(0,0,0,0.06)" />
                                <PolarAngleAxis dataKey="domain" tick={{ fontSize: 9, fill: '#64748b' }} />
                                <PolarRadiusAxis tick={{ fontSize: 8, fill: '#94a3b8' }} domain={[0, 100]} tickCount={4} />
                                <Radar isAnimationActive={true} dataKey="score" name="Score" stroke="#1d4ed8" fill="#1d4ed8" fillOpacity={0.18} dot={{ fill: '#1d4ed8', r: 3 }} />
                                <Tooltip formatter={(v: any) => [`${v}/100`, 'Score']} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* ── Authority vs Reports ── */}
            <div className="grid lg:grid-cols-2 gap-4">
                <motion.div {...fd(0.3)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Reports by Regulatory Authority</p>
                    <p className="text-[11px] text-slate-400 mb-4">Total assigned vs filed per authority</p>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={AUTHORITY_DATA} layout="vertical" margin={{ top: 4, right: 10, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="auth" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} width={60} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={true} dataKey="reports" name="Total" fill="#e0e7ff" radius={[0, 6, 6, 0]} barSize={14} />
                                <Bar isAnimationActive={true} dataKey="filed" name="Filed" fill="#1d4ed8" radius={[0, 6, 6, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Upcoming Deadlines */}
                <motion.div {...fd(0.32)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Upcoming Filing Deadlines</p>
                            <p className="text-[11px] text-slate-400">Next 30 days · sorted by urgency</p>
                        </div>
                        <CalendarDays size={16} className="text-slate-400" />
                    </div>
                    <div className="space-y-2.5">
                        {DEADLINES.map((d, i) => (
                            <motion.div key={d.ref} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.05 }}
                                className={cn('flex items-center gap-3 p-3 rounded-xl border', d.days < 0 ? 'border-red-200 bg-red-50 dark:bg-red-900/10 dark:border-red-900/30' : d.days <= 7 ? 'border-orange-200 bg-orange-50 dark:bg-orange-900/10' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50')}>
                                <div className={cn('text-center w-10 flex-shrink-0 rounded-lg py-1', d.days < 0 ? 'bg-red-100 dark:bg-red-900/20' : d.days <= 7 ? 'bg-orange-100 dark:bg-orange-900/20' : 'bg-slate-100 dark:bg-neutral-800')}>
                                    <p className={cn('text-[10px] font-black', d.days < 0 ? 'text-red-700' : d.days <= 7 ? 'text-orange-700' : 'text-slate-600')}>{Math.abs(d.days)}d</p>
                                    <p className="text-[8px] text-slate-400 uppercase">{d.days < 0 ? 'past' : 'left'}</p>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate">{d.title}</p>
                                    <p className="text-[10px] text-slate-400">{d.authority} · Due {d.due}</p>
                                </div>
                                <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0',
                                    d.sev === 'Critical' ? 'bg-red-100 text-red-700' : d.sev === 'High' ? 'bg-orange-100 text-orange-700' : d.sev === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700')}>
                                    {d.sev}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Report Register Table ── */}
            <motion.div {...fd(0.36)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <FileText size={16} className="text-blue-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Compliance Report Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-bold">{filtered.length} reports</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search report / authority..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 w-48" />
                    </div>
                    <select value={catFilter} onChange={e => { setCatFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Regulatory', 'AML/CFT', 'Risk', 'Operational', 'Audit', 'Tax'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Filed', 'Pending', 'Overdue', 'Draft', 'Under Review'].map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Report Ref', 'Title', 'Category', 'Frequency', 'Authority', 'Due Date', 'Filed Date', 'Status', 'Officer', 'Penalty'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((r, i) => {
                                    const sc = STATUS_CFG[r.status];
                                    const cc = CAT_CFG[r.category];
                                    return (
                                        <motion.tr key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.22 }}
                                            onClick={() => setSelected(r)}
                                            className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 cursor-pointer group transition-colors', sc.row)}>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-2 h-2 rounded-full flex-shrink-0', sc.dot)} />
                                                    <span className="text-[10px] font-mono text-slate-500">{r.ref}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 max-w-[220px]">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">{r.title}</p>
                                                <p className="text-[10px] text-slate-400">{r.pages} pages</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', cc.bg, cc.text)}>
                                                    <span>{cc.icon}</span> {r.category}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', FREQ_CFG[r.frequency])}>{r.frequency}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[11px] text-slate-600 dark:text-slate-400">{r.authority}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[11px] font-semibold', r.status === 'Overdue' ? 'text-red-600' : 'text-slate-600 dark:text-slate-400')}>{r.dueDate}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[11px]', r.filedDate === '—' ? 'text-slate-400' : 'text-emerald-600 font-semibold')}>{r.filedDate}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', sc.dot)} />{r.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] text-slate-500">{r.officer.split(' ')[0]}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4">
                                                <span className={cn('text-[11px] font-bold', r.penalty > 0 ? 'text-red-600' : 'text-slate-400')}>
                                                    {r.penalty > 0 ? fmt(r.penalty) : '—'}
                                                </span>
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
