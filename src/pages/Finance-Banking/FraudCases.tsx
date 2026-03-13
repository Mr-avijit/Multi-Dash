import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ShieldAlert, AlertTriangle, ChevronRight, Download, RefreshCw,
    Search, User, Globe, Banknote, Clock, CheckCircle2, XCircle,
    AlertCircle, TrendingUp, TrendingDown, Activity, Eye,
    FileText, Zap, ArrowUpRight, Lock, BarChart2
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
    LineChart, Line, ScatterChart, Scatter
} from 'recharts';
import FraudCaseDetailView from './FraudCaseDetailView';
import NewCaseWizard from './NewCaseWizard';

/* ── Types ── */
type FraudType = 'Card Fraud' | 'Cyber Fraud' | 'Identity Theft' | 'Phishing' | 'Internal Fraud' | 'Cheque Fraud' | 'Loan Fraud' | 'UPI Fraud';
type CaseStatus = 'Open' | 'Under Investigation' | 'Escalated' | 'Resolved' | 'Closed';
type Severity = 'Critical' | 'High' | 'Medium' | 'Low';

interface FraudCase {
    id: string; ref: string; title: string; type: FraudType;
    severity: Severity; status: CaseStatus;
    amount: number; recovered: number;
    customer: string; branch: string; reportedOn: string;
    assignedTo: string; daysOpen: number; lastUpdate: string;
}

/* ── Data ── */
const CASES: FraudCase[] = [
    { id: 'FC01', ref: 'FRD-2025-0101', title: 'Unauthorised International Card Transactions', type: 'Card Fraud', severity: 'Critical', status: 'Under Investigation', amount: 2850000, recovered: 0, customer: 'Anil Kapoor', branch: 'Andheri West, MH', reportedOn: '01 Mar 2025', assignedTo: 'Priya Menon', daysOpen: 4, lastUpdate: '04 Mar — Digital forensics in progress' },
    { id: 'FC02', ref: 'FRD-2025-0102', title: 'BEC Attack — Corporate Wire Transfer Fraud', type: 'Cyber Fraud', severity: 'Critical', status: 'Escalated', amount: 12500000, recovered: 3200000, customer: 'Apex Exports Pvt Ltd', branch: 'Delhi North', reportedOn: '28 Feb 2025', assignedTo: 'Rahul Verma', daysOpen: 5, lastUpdate: '05 Mar — IFSC recall initiated' },
    { id: 'FC03', ref: 'FRD-2025-0103', title: 'Synthetic Identity — Loan Account Fraud', type: 'Identity Theft', severity: 'High', status: 'Under Investigation', amount: 1800000, recovered: 0, customer: 'Fake ID: Rajan M.', branch: 'Mumbai Central', reportedOn: '02 Mar 2025', assignedTo: 'Meera Iyer', daysOpen: 3, lastUpdate: '03 Mar — Biometric mismatch confirmed' },
    { id: 'FC04', ref: 'FRD-2025-0104', title: 'Vishing Attack — OTP Surrender ₹4.2L', type: 'Phishing', severity: 'High', status: 'Open', amount: 420000, recovered: 0, customer: 'Sunita Sharma', branch: 'Pune, MH', reportedOn: '04 Mar 2025', assignedTo: 'Karan Shah', daysOpen: 1, lastUpdate: '05 Mar — Customer complaint received' },
    { id: 'FC05', ref: 'FRD-2025-0105', title: 'Rogue Employee — Cash Embezzlement', type: 'Internal Fraud', severity: 'Critical', status: 'Escalated', amount: 3400000, recovered: 1100000, customer: 'Internal', branch: 'Hyderabad South, TS', reportedOn: '20 Feb 2025', assignedTo: 'Arjun Nair', daysOpen: 13, lastUpdate: '04 Mar — FIR lodged, ED notified' },
    { id: 'FC06', ref: 'FRD-2025-0106', title: 'Counterfeit Cheque Encashment', type: 'Cheque Fraud', severity: 'Medium', status: 'Under Investigation', amount: 750000, recovered: 750000, customer: 'Neha Enterprises', branch: 'Surat, GJ', reportedOn: '25 Feb 2025', assignedTo: 'Rohit Sen', daysOpen: 8, lastUpdate: '02 Mar — Handwriting expert engaged' },
    { id: 'FC07', ref: 'FRD-2025-0107', title: 'Gold Loan Fraud — Spurious Collateral', type: 'Loan Fraud', severity: 'High', status: 'Open', amount: 2200000, recovered: 0, customer: 'Vikram Tiwari', branch: 'Lucknow, UP', reportedOn: '03 Mar 2025', assignedTo: 'Priya Menon', daysOpen: 2, lastUpdate: '04 Mar — Valuation report awaited' },
    { id: 'FC08', ref: 'FRD-2025-0108', title: 'UPI Deepfake QR Code Scam', type: 'UPI Fraud', severity: 'High', status: 'Under Investigation', amount: 185000, recovered: 0, customer: 'Kavita Singh', branch: 'Jaipur, RJ', reportedOn: '04 Mar 2025', assignedTo: 'Meera Iyer', daysOpen: 1, lastUpdate: '05 Mar — NPCI complaint filed' },
    { id: 'FC09', ref: 'FRD-2025-0109', title: 'Pharming Attack — NetBanking Credential Harvest', type: 'Cyber Fraud', severity: 'High', status: 'Open', amount: 640000, recovered: 0, customer: 'Global Traders Pvt', branch: 'Chennai, TN', reportedOn: '05 Mar 2025', assignedTo: 'Karan Shah', daysOpen: 0, lastUpdate: '05 Mar — Case opened today' },
    { id: 'FC10', ref: 'FRD-2025-0110', title: 'Duplicate NEFT Credit — Processing Error Exploit', type: 'Cyber Fraud', severity: 'Medium', status: 'Resolved', amount: 920000, recovered: 920000, customer: 'Deepa Nair', branch: 'Kochi, KL', reportedOn: '15 Feb 2025', assignedTo: 'Rohit Sen', daysOpen: 18, lastUpdate: '02 Mar — Full recovery achieved' },
    { id: 'FC11', ref: 'FRD-2025-0111', title: 'Loan Application Forgery — MSME Subsidy', type: 'Loan Fraud', severity: 'Medium', status: 'Closed', amount: 500000, recovered: 300000, customer: 'Star Traders', branch: 'Ahmedabad, GJ', reportedOn: '10 Feb 2025', assignedTo: 'Arjun Nair', daysOpen: 23, lastUpdate: '01 Mar — Case closed, partial recovery' },
    { id: 'FC12', ref: 'FRD-2025-0112', title: 'Skimming Device — ATM Fleet (3 locations)', type: 'Card Fraud', severity: 'Critical', status: 'Under Investigation', amount: 4100000, recovered: 0, customer: 'Multiple (38 victims)', branch: 'Pan-Mumbai', reportedOn: '03 Mar 2025', assignedTo: 'Rahul Verma', daysOpen: 2, lastUpdate: '05 Mar — ATM forensics, device captured' },
];

/* ── Chart Data ── */
const MONTHLY = [
    { m: 'Sep', cases: 9, amount: 32 }, { m: 'Oct', cases: 12, amount: 48 },
    { m: 'Nov', cases: 8, amount: 28 }, { m: 'Dec', cases: 15, amount: 62 },
    { m: 'Jan', cases: 11, amount: 41 }, { m: 'Feb', cases: 14, amount: 55 },
    { m: 'Mar', cases: 5, amount: 19 },
];
const TYPE_DATA = [
    { type: 'Card Fraud', count: 2, amount: 69.5, color: '#ef4444' },
    { type: 'Cyber Fraud', count: 3, amount: 141.6, color: '#f97316' },
    { type: 'Loan Fraud', count: 2, amount: 27, color: '#7c3aed' },
    { type: 'Identity Theft', count: 1, amount: 18, color: '#dc2626' },
    { type: 'Phishing', count: 1, amount: 4.2, color: '#f59e0b' },
    { type: 'Internal Fraud', count: 1, amount: 34, color: '#0ea5e9' },
    { type: 'UPI Fraud', count: 1, amount: 1.85, color: '#10b981' },
    { type: 'Cheque Fraud', count: 1, amount: 7.5, color: '#64748b' },
];
const RECOVERY_TREND = [
    { m: 'Sep', rate: 28 }, { m: 'Oct', rate: 34 }, { m: 'Nov', rate: 42 },
    { m: 'Dec', rate: 31 }, { m: 'Jan', rate: 48 }, { m: 'Feb', rate: 39 }, { m: 'Mar', rate: 52 },
];
const RESOLUTION_DATA = [
    { range: '0-3d', count: 3 }, { range: '4-7d', count: 4 },
    { range: '8-14d', count: 2 }, { range: '15-30d', count: 2 }, { range: '>30d', count: 1 },
];
const CHANNEL_DATA = [
    { channel: 'Digital/App', pct: 38, color: '#f97316' },
    { channel: 'ATM/Card', pct: 27, color: '#ef4444' },
    { channel: 'Branch', pct: 18, color: '#7c3aed' },
    { channel: 'Phone/IVR', pct: 11, color: '#f59e0b' },
    { channel: 'Other', pct: 6, color: '#64748b' },
];

/* ── Config ── */
const SEV_CFG: Record<Severity, { badge: string; dot: string; row: string; grad: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500', row: 'hover:bg-red-50/30 dark:hover:bg-red-900/5', grad: 'from-red-500 to-rose-700' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200', dot: 'bg-orange-500', row: 'hover:bg-orange-50/20', grad: 'from-orange-400 to-amber-600' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', row: 'hover:bg-amber-50/20', grad: 'from-amber-400 to-orange-500' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', row: 'hover:bg-sky-50/20', grad: 'from-sky-400 to-blue-600' },
};
const STATUS_CFG: Record<CaseStatus, { badge: string; dot: string }> = {
    'Open': { badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', dot: 'bg-red-500 animate-pulse' },
    'Under Investigation': { badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', dot: 'bg-amber-400' },
    'Escalated': { badge: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400', dot: 'bg-rose-600' },
    'Resolved': { badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', dot: 'bg-emerald-500' },
    'Closed': { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
};
const TYPE_CFG: Record<FraudType, { icon: string; color: string }> = {
    'Card Fraud': { icon: '💳', color: '#ef4444' },
    'Cyber Fraud': { icon: '🌐', color: '#f97316' },
    'Identity Theft': { icon: '🪪', color: '#dc2626' },
    'Phishing': { icon: '🎣', color: '#f59e0b' },
    'Internal Fraud': { icon: '🏛️', color: '#0ea5e9' },
    'Cheque Fraud': { icon: '📝', color: '#64748b' },
    'Loan Fraud': { icon: '🏦', color: '#7c3aed' },
    'UPI Fraud': { icon: '📱', color: '#10b981' },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

const PAGE_SIZE = 8;

export default function FraudCases() {
    const [search, setSearch] = useState('');
    const [sevFilter, setSevFilter] = useState<Severity | 'All'>('All');
    const [typeFilter, setTypeFilter] = useState<FraudType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<CaseStatus | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<FraudCase | null>(null);
    const [showWizard, setShowWizard] = useState(false);

    const filtered = useMemo(() => CASES.filter(c =>
        (sevFilter === 'All' || c.severity === sevFilter) &&
        (typeFilter === 'All' || c.type === typeFilter) &&
        (statusFilter === 'All' || c.status === statusFilter) &&
        (!search || c.title.toLowerCase().includes(search.toLowerCase()) ||
            c.ref.toLowerCase().includes(search.toLowerCase()) ||
            c.customer.toLowerCase().includes(search.toLowerCase()))
    ), [sevFilter, typeFilter, statusFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const totalAmount = CASES.reduce((s, c) => s + c.amount, 0);
    const totalRecovered = CASES.reduce((s, c) => s + c.recovered, 0);
    const recoveryRate = Math.round((totalRecovered / totalAmount) * 100);
    const openCases = CASES.filter(c => c.status === 'Open').length;
    const criticalCases = CASES.filter(c => c.severity === 'Critical').length;
    const escalated = CASES.filter(c => c.status === 'Escalated').length;
    const avgDays = Math.round(CASES.reduce((s, c) => s + c.daysOpen, 0) / CASES.length);
    const resolved = CASES.filter(c => c.status === 'Resolved' || c.status === 'Closed').length;

    /* ── Page Guards ── */
    if (showWizard) return <NewCaseWizard onClose={() => setShowWizard(false)} />;
    if (selected) return (
        <FraudCaseDetailView
            caseData={selected}
            allCases={filtered}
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
                        <ShieldAlert size={11} />
                        <span className="font-medium text-slate-500">Fraud & Risk Management</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Fraud Cases</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-200/50 dark:shadow-none"
                            style={{ background: 'linear-gradient(135deg,#ea580c,#9f1239)' }}>
                            <ShieldAlert size={18} />
                        </div>
                        Fraud Case Management
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {CASES.length} total cases ·
                        <span className="text-red-600 font-bold"> {criticalCases} critical</span> ·
                        <span className="text-orange-500 font-bold"> {openCases} open</span> ·
                        <span className="text-rose-600 font-bold"> {escalated} escalated</span> ·
                        <span className="text-emerald-600 font-bold"> {resolved} resolved</span>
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
                        style={{ background: 'linear-gradient(135deg,#ea580c,#9f1239)' }}>
                        <Zap size={13} /> New Case
                    </motion.button>
                </div>
            </motion.div>

            {/* ── Alert Banner ── */}
            <motion.div {...fd(0.04)} className="flex flex-wrap items-center gap-4 px-5 py-4 rounded-2xl border border-orange-200 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/10">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-4 h-4 rounded-full bg-orange-500" />
                        <div className="absolute inset-0 w-4 h-4 rounded-full bg-orange-500 animate-ping opacity-50" />
                    </div>
                    <span className="text-sm font-black text-orange-700 dark:text-orange-400">
                        {openCases + escalated} ACTIVE FRAUD CASES — IMMEDIATE ATTENTION REQUIRED
                    </span>
                </div>
                <p className="text-xs text-slate-500 flex-1">RBI Fraud Classification & Reporting 2024 · NPCI Guidelines · IPC Section 420 / IT Act 2000</p>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white dark:bg-neutral-900 border border-orange-200 text-orange-700 whitespace-nowrap">
                    Total Exposure: {fmt(totalAmount - totalRecovered)}
                </span>
            </motion.div>

            {/* ── KPI Row 1 ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Total Cases', v: CASES.length, sub: 'All fraud cases', icon: <ShieldAlert size={15} />, from: 'from-slate-700', to: 'to-slate-900', delta: '+2 today', up: false },
                    { l: 'Critical', v: criticalCases, sub: 'Board escalation', icon: <XCircle size={15} />, from: 'from-red-500', to: 'to-rose-700', delta: 'Immediate', up: false },
                    { l: 'Open', v: openCases, sub: 'Unallocated', icon: <AlertCircle size={15} />, from: 'from-orange-400', to: 'to-amber-600', delta: 'Action due', up: false },
                    { l: 'Escalated', v: escalated, sub: 'CRO/Police', icon: <ArrowUpRight size={15} />, from: 'from-rose-500', to: 'to-red-700', delta: 'High risk', up: false },
                    { l: 'Resolved', v: resolved, sub: 'Closed/resolved', icon: <CheckCircle2 size={15} />, from: 'from-emerald-500', to: 'to-teal-600', delta: 'Compliant', up: true },
                    { l: 'Recovery Rate', v: `${recoveryRate}%`, sub: 'Recovered / total', icon: <Activity size={15} />, from: 'from-violet-500', to: 'to-purple-700', delta: 'Improving', up: true as any },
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

            {/* ── KPI Strips ── */}
            <div className="grid sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Fraud Exposure', value: fmt(totalAmount), sub: 'Gross fraud value all cases', border: 'border-l-red-500', text: 'text-red-600' },
                    { label: 'Total Recovered', value: fmt(totalRecovered), sub: `Recovery rate: ${recoveryRate}%`, border: 'border-l-emerald-500', text: 'text-emerald-600' },
                    { label: 'Net Loss', value: fmt(totalAmount - totalRecovered), sub: 'Unrecovered exposure', border: 'border-l-orange-500', text: 'text-orange-600' },
                    { label: 'Avg Resolution Days', value: `${avgDays}d`, sub: 'Across all active cases', border: 'border-l-violet-500', text: 'text-violet-600' },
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
                {/* Monthly Trend */}
                <motion.div {...fd(0.2)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Monthly Fraud Cases & Exposure</p>
                            <p className="text-[11px] text-slate-400">Case count and fraud value (₹L) — last 7 months</p>
                        </div>
                        <div className="flex gap-3">
                            {[{ l: 'Cases', c: '#ea580c' }, { l: 'Amount (₹L)', c: '#9f1239' }].map(x => (
                                <div key={x.l} className="flex items-center gap-1">
                                    <div className="w-2 h-2 rounded-full" style={{ background: x.c }} />
                                    <span className="text-[10px] text-slate-400">{x.l}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MONTHLY} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={3}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar yAxisId="left" isAnimationActive={false} dataKey="cases" name="Cases" fill="#ea580c" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar yAxisId="right" isAnimationActive={false} dataKey="amount" name="Amount (₹L)" fill="#9f1239" radius={[4, 4, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Type Distribution */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Fraud Type Breakdown</p>
                    <p className="text-[11px] text-slate-400 mb-3">Cases by fraud category</p>
                    <div className="h-[100px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={TYPE_DATA} cx="50%" cy="50%" innerRadius={28} outerRadius={48} paddingAngle={2} dataKey="count">
                                    {TYPE_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [v, 'Cases']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-2">
                        {TYPE_DATA.slice(0, 5).map(t => (
                            <div key={t.type} className="flex items-center gap-1.5">
                                <span className="text-[11px]">{TYPE_CFG[t.type as FraudType]?.icon}</span>
                                <span className="text-[10px] text-slate-500 flex-1 truncate">{t.type}</span>
                                <div className="w-12 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ width: `${(t.count / 3) * 100}%`, background: t.color }} />
                                </div>
                                <span className="text-[10px] font-bold" style={{ color: t.color }}>{t.count}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Charts Row 2 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Recovery Rate Trend */}
                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Recovery Rate Trend (%)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Monthly % of fraud value recovered</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={RECOVERY_TREND} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gFC" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#059669" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 80]} />
                                <Tooltip formatter={(v: any) => [`${v}%`, 'Recovery Rate']} />
                                <Area isAnimationActive={false} dataKey="rate" name="Recovery %" stroke="#059669" strokeWidth={2.5} fill="url(#gFC)" dot={{ fill: '#059669', r: 3, strokeWidth: 0 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Resolution Time */}
                <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Resolution Time Distribution</p>
                    <p className="text-[11px] text-slate-400 mb-4">Days to resolve across active cases</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={RESOLUTION_DATA} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="range" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={false} dataKey="count" name="Cases" fill="#ea580c" radius={[4, 4, 0, 0]} barSize={22} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Fraud Channel */}
                <motion.div {...fd(0.28)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Fraud by Channel</p>
                    <p className="text-[11px] text-slate-400 mb-4">Attack vector distribution</p>
                    <div className="space-y-3">
                        {CHANNEL_DATA.map(c => (
                            <div key={c.channel}>
                                <div className="flex justify-between text-[11px] mb-1">
                                    <span className="text-slate-500">{c.channel}</span>
                                    <span className="font-bold" style={{ color: c.color }}>{c.pct}%</span>
                                </div>
                                <div className="w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ width: `${c.pct}%`, background: c.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Exposure by Type ── */}
            <div className="grid lg:grid-cols-2 gap-4">
                <motion.div {...fd(0.3)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Financial Exposure by Fraud Type (₹L)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Gross fraud value by category</p>
                    <div className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TYPE_DATA.filter(t => t.amount > 0)} layout="vertical" margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <YAxis type="category" dataKey="type" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} width={88} />
                                <Tooltip formatter={(v: any) => [`₹${v}L`, 'Exposure']} />
                                <Bar isAnimationActive={false} dataKey="amount" radius={[0, 6, 6, 0]} barSize={18}>
                                    {TYPE_DATA.filter(t => t.amount > 0).map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Status pipeline */}
                <motion.div {...fd(0.32)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Case Status Pipeline</p>
                    <p className="text-[11px] text-slate-400 mb-5">Funnel from open to closed</p>
                    <div className="space-y-4">
                        {[
                            { st: 'Open', v: openCases, c: '#ef4444', bg: 'bg-red-500' },
                            { st: 'Under Investigation', v: CASES.filter(c => c.status === 'Under Investigation').length, c: '#f59e0b', bg: 'bg-amber-400' },
                            { st: 'Escalated', v: escalated, c: '#f43f5e', bg: 'bg-rose-500' },
                            { st: 'Resolved', v: CASES.filter(c => c.status === 'Resolved').length, c: '#059669', bg: 'bg-emerald-500' },
                            { st: 'Closed', v: CASES.filter(c => c.status === 'Closed').length, c: '#94a3b8', bg: 'bg-slate-400' },
                        ].map(s => (
                            <div key={s.st}>
                                <div className="flex justify-between text-[11px] mb-1.5">
                                    <span className="text-slate-600 dark:text-slate-400 font-medium">{s.st}</span>
                                    <span className="font-bold" style={{ color: s.c }}>{s.v} case{s.v !== 1 ? 's' : ''}</span>
                                </div>
                                <div className="w-full h-2.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className={cn('h-full rounded-full', s.bg)} style={{ width: `${(s.v / CASES.length) * 100}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-neutral-800 grid grid-cols-3 gap-3">
                        {[
                            { l: 'Avg Days Open', v: `${avgDays}d` },
                            { l: 'Max Exposure', v: fmt(Math.max(...CASES.map(c => c.amount))) },
                            { l: 'Recovery', v: `${recoveryRate}%` },
                        ].map(m => (
                            <div key={m.l} className="text-center p-2 bg-slate-50 dark:bg-neutral-800/50 rounded-xl">
                                <p className="text-sm font-black text-slate-800 dark:text-white">{m.v}</p>
                                <p className="text-[9px] text-slate-400 uppercase tracking-wide mt-0.5">{m.l}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Case Register ── */}
            <motion.div {...fd(0.34)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <ShieldAlert size={16} className="text-orange-500 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Fraud Case Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600 font-bold">{filtered.length} cases</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search case / customer..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/40 w-44" />
                    </div>
                    <select value={sevFilter} onChange={e => { setSevFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Critical', 'High', 'Medium', 'Low'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={typeFilter} onChange={e => { setTypeFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Card Fraud', 'Cyber Fraud', 'Identity Theft', 'Phishing', 'Internal Fraud', 'Cheque Fraud', 'Loan Fraud', 'UPI Fraud'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Open', 'Under Investigation', 'Escalated', 'Resolved', 'Closed'].map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1120px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Case Ref', 'Title / Customer', 'Type', 'Severity', 'Status', 'Fraud Amount', 'Recovered', 'Days', 'Assigned', 'Last Update'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((c, i) => {
                                    const sc = STATUS_CFG[c.status];
                                    const sv = SEV_CFG[c.severity];
                                    const tc = TYPE_CFG[c.type];
                                    return (
                                        <motion.tr key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.22 }}
                                            onClick={() => setSelected(c)}
                                            className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 cursor-pointer group transition-colors', sv.row)}>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-2 h-2 rounded-full flex-shrink-0', sv.dot)} />
                                                    <span className="text-[10px] font-mono text-slate-500">{c.ref}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 max-w-[200px]">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">{c.title}</p>
                                                <p className="text-[10px] text-slate-400">{c.customer}</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="text-sm">{tc.icon}</span>
                                                    <span className="text-[10px] text-slate-500">{c.type}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', sv.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', sv.dot)} />{c.severity}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', sc.dot)} />{c.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-xs font-black text-orange-600">{fmt(c.amount)}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-xs font-bold', c.recovered > 0 ? 'text-emerald-600' : 'text-slate-400')}>
                                                    {c.recovered > 0 ? fmt(c.recovered) : '—'}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-xs font-black', c.daysOpen > 10 ? 'text-orange-500' : 'text-slate-700 dark:text-slate-300')}>
                                                    {c.daysOpen}d {c.daysOpen > 10 && '⚠'}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1">
                                                    <User size={10} className="text-slate-400" />
                                                    <span className="text-[10px] text-slate-500">{c.assignedTo.split(' ')[0]}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4">
                                                <p className="text-[10px] text-slate-400 line-clamp-1 max-w-[120px]">{c.lastUpdate}</p>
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
                        <ShieldAlert size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No fraud cases match your filters</p>
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2 justify-center">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">← Prev</button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                            <button key={p} onClick={() => setPage(p)}
                                className={cn('w-7 h-7 text-xs rounded-lg font-semibold transition-all', p === page ? 'text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}
                                style={p === page ? { background: 'linear-gradient(135deg,#ea580c,#9f1239)' } : {}}>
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
