import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Lock, Unlock, AlertTriangle, ChevronRight, Download, RefreshCw,
    Search, User, Globe, Banknote, Clock, CheckCircle2, XCircle,
    AlertCircle, TrendingUp, TrendingDown, Activity, ShieldAlert,
    Eye, FileText, Filter, Zap, ArrowUpRight
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import BlockedAccountDetailView from './BlockedAccountDetailView';
import BlockAccountWizard from './BlockAccountWizard';

/* ── Types ── */
type BlockReason = 'AML' | 'Fraud' | 'Court Order' | 'Sanctions' | 'RBI Directive' | 'KYC Lapsed' | 'PMLA';
type BlockStatus = 'Active Block' | 'Under Review' | 'Pending Unblock' | 'Unblocked';
type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low';

interface BlockedAccount {
    id: string; ref: string; accountNo: string; accountType: string;
    customerName: string; branch: string; blockedOn: string;
    reason: BlockReason; status: BlockStatus; riskLevel: RiskLevel;
    balance: number; assignedTo: string; caseRef: string;
    daysBlocked: number; lastAction: string;
}

/* ── Static Data ── */
const ACCOUNTS: BlockedAccount[] = [
    { id: 'B01', ref: 'BLK-2025-0101', accountNo: 'SB1029384', accountType: 'Savings', customerName: 'Anil Kapoor', branch: 'Andheri West, MH', blockedOn: '20 Feb 2025', reason: 'AML', status: 'Active Block', riskLevel: 'Critical', balance: 4850000, assignedTo: 'Priya Menon', caseRef: 'AML-2025-0401', daysBlocked: 13, lastAction: '04 Mar — Evidence attached' },
    { id: 'B02', ref: 'BLK-2025-0102', accountNo: 'CR4892310', accountType: 'Current', customerName: 'Unknown Entity Ltd', branch: 'Delhi North', blockedOn: '18 Feb 2025', reason: 'Sanctions', status: 'Active Block', riskLevel: 'Critical', balance: 1200000, assignedTo: 'Rahul Verma', caseRef: 'AML-2025-0402', daysBlocked: 15, lastAction: '05 Mar — OFAC match confirmed' },
    { id: 'B03', ref: 'BLK-2025-0103', accountNo: 'SB3829401', accountType: 'Savings', customerName: 'Rajan Mehta', branch: 'Chennai Central, TN', blockedOn: '01 Mar 2025', reason: 'Fraud', status: 'Under Review', riskLevel: 'High', balance: 1850000, assignedTo: 'Meera Iyer', caseRef: 'FRD-2025-0031', daysBlocked: 4, lastAction: '03 Mar — Investigation ongoing' },
    { id: 'B04', ref: 'BLK-2025-0104', accountNo: 'CR5920183', accountType: 'Current', customerName: 'Apex Industries Pvt', branch: 'Ahmedabad, GJ', blockedOn: '25 Feb 2025', reason: 'Court Order', status: 'Active Block', riskLevel: 'High', balance: 12000000, assignedTo: 'Arjun Nair', caseRef: 'CRT-2025-0011', daysBlocked: 8, lastAction: '02 Mar — Legal hold extended' },
    { id: 'B05', ref: 'BLK-2025-0105', accountNo: 'SB9201012', accountType: 'Savings', customerName: 'Sunita Sharma', branch: 'Pune, MH', blockedOn: '28 Feb 2025', reason: 'KYC Lapsed', status: 'Under Review', riskLevel: 'Medium', balance: 750000, assignedTo: 'Karan Shah', caseRef: 'KYC-2025-0088', daysBlocked: 5, lastAction: '04 Mar — KYC docs requested' },
    { id: 'B06', ref: 'BLK-2025-0106', accountNo: 'CR8291034', accountType: 'Current', customerName: 'Neha Enterprises', branch: 'Hyderabad, TS', blockedOn: '10 Feb 2025', reason: 'PMLA', status: 'Pending Unblock', riskLevel: 'Medium', balance: 3200000, assignedTo: 'Rohit Sen', caseRef: 'PMLA-2025-0009', daysBlocked: 23, lastAction: '05 Mar — Awaiting FIU clearance' },
    { id: 'B07', ref: 'BLK-2025-0107', accountNo: 'SB7193820', accountType: 'Savings', customerName: 'Kavita Singh', branch: 'Jaipur, RJ', blockedOn: '15 Jan 2025', reason: 'RBI Directive', status: 'Unblocked', riskLevel: 'Low', balance: 490000, assignedTo: 'Priya Menon', caseRef: 'RBI-2025-0003', daysBlocked: 49, lastAction: '20 Feb — Unblocked after compliance' },
    { id: 'B08', ref: 'BLK-2025-0108', accountNo: 'SB2938401', accountType: 'Savings', customerName: 'Vikram Tiwari', branch: 'Lucknow, UP', blockedOn: '22 Feb 2025', reason: 'AML', status: 'Active Block', riskLevel: 'High', balance: 2200000, assignedTo: 'Meera Iyer', caseRef: 'AML-2025-0408', daysBlocked: 11, lastAction: '03 Mar — PEP exposure confirmed' },
    { id: 'B09', ref: 'BLK-2025-0109', accountNo: 'CR7820193', accountType: 'Current', customerName: 'Global Traders Pvt', branch: 'Surat, GJ', blockedOn: '05 Mar 2025', reason: 'Fraud', status: 'Under Review', riskLevel: 'High', balance: 5500000, assignedTo: 'Karan Shah', caseRef: 'FRD-2025-0041', daysBlocked: 0, lastAction: '05 Mar — Block initiated today' },
    { id: 'B10', ref: 'BLK-2025-0110', accountNo: 'SB4019283', accountType: 'Savings', customerName: 'Deepa Nair', branch: 'Kochi, KL', blockedOn: '27 Feb 2025', reason: 'KYC Lapsed', status: 'Pending Unblock', riskLevel: 'Low', balance: 125000, assignedTo: 'Rohit Sen', caseRef: 'KYC-2025-0092', daysBlocked: 6, lastAction: '04 Mar — Documents received, verifying' },
];

/* ── Chart Data ── */
const MONTHLY_BLOCKS = [
    { m: 'Sep', blocked: 8, unblocked: 5 },
    { m: 'Oct', blocked: 11, unblocked: 7 },
    { m: 'Nov', blocked: 9, unblocked: 6 },
    { m: 'Dec', blocked: 14, unblocked: 9 },
    { m: 'Jan', blocked: 12, unblocked: 11 },
    { m: 'Feb', blocked: 16, unblocked: 8 },
    { m: 'Mar', blocked: 4, unblocked: 1 },
];

const REASON_DATA = [
    { reason: 'AML', count: 3, color: '#ef4444' },
    { reason: 'Fraud', count: 2, color: '#f97316' },
    { reason: 'Sanctions', count: 1, color: '#dc2626' },
    { reason: 'Court Order', count: 1, color: '#7c3aed' },
    { reason: 'KYC Lapsed', count: 2, color: '#f59e0b' },
    { reason: 'PMLA', count: 1, color: '#d97706' },
    { reason: 'RBI Directive', count: 1, color: '#64748b' },
];

const RESOLUTION_TREND = [
    { d: 'W1', days: 18 }, { d: 'W2', days: 22 }, { d: 'W3', days: 15 },
    { d: 'W4', days: 28 }, { d: 'W5', days: 20 }, { d: 'W6', days: 14 }, { d: 'W7', days: 12 },
];

const BRANCH_DATA = [
    { branch: 'Maharashtra', blocks: 3 },
    { branch: 'Delhi NCR', blocks: 2 },
    { branch: 'Gujarat', blocks: 2 },
    { branch: 'Tamil Nadu', blocks: 1 },
    { branch: 'Telangana', blocks: 1 },
    { branch: 'Other', blocks: 2 },
];

/* ── Config ── */
const REASON_CFG: Record<BlockReason, { color: string; bg: string }> = {
    AML: { color: 'text-red-700 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20 ring-1 ring-red-200' },
    Fraud: { color: 'text-orange-700 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20 ring-1 ring-orange-200' },
    'Court Order': { color: 'text-violet-700 dark:text-violet-400', bg: 'bg-violet-50 dark:bg-violet-900/20 ring-1 ring-violet-200' },
    Sanctions: { color: 'text-rose-700 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/20 ring-1 ring-rose-200' },
    'RBI Directive': { color: 'text-slate-700 dark:text-slate-400', bg: 'bg-slate-100 dark:bg-neutral-800 ring-1 ring-slate-200' },
    'KYC Lapsed': { color: 'text-amber-700 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20 ring-1 ring-amber-200' },
    PMLA: { color: 'text-yellow-700 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-900/20 ring-1 ring-yellow-200' },
};
const STATUS_CFG: Record<BlockStatus, { badge: string; dot: string }> = {
    'Active Block': { badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', dot: 'bg-red-500 animate-pulse' },
    'Under Review': { badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', dot: 'bg-amber-400' },
    'Pending Unblock': { badge: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', dot: 'bg-sky-400' },
    'Unblocked': { badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', dot: 'bg-emerald-500' },
};
const RISK_CFG: Record<RiskLevel, { badge: string; dot: string; row: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500', row: 'hover:bg-red-50/30 dark:hover:bg-red-900/5' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200', dot: 'bg-orange-500', row: 'hover:bg-orange-50/20' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', row: 'hover:bg-amber-50/20' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', row: 'hover:bg-sky-50/20' },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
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


const PAGE_SIZE = 7;

export default function BlockedAccounts() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<BlockStatus | 'All'>('All');
    const [reasonFilter, setReasonFilter] = useState<BlockReason | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<BlockedAccount | null>(null);
    const [showWizard, setShowWizard] = useState(false);

    const filtered = useMemo(() => ACCOUNTS.filter(a =>
        (statusFilter === 'All' || a.status === statusFilter) &&
        (reasonFilter === 'All' || a.reason === reasonFilter) &&
        (!search || a.customerName.toLowerCase().includes(search.toLowerCase()) ||
            a.ref.toLowerCase().includes(search.toLowerCase()) ||
            a.accountNo.toLowerCase().includes(search.toLowerCase()))
    ), [statusFilter, reasonFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const activeBlocks = ACCOUNTS.filter(a => a.status === 'Active Block').length;
    const underReview = ACCOUNTS.filter(a => a.status === 'Under Review').length;
    const pendingUnblock = ACCOUNTS.filter(a => a.status === 'Pending Unblock').length;
    const unblocked = ACCOUNTS.filter(a => a.status === 'Unblocked').length;
    const totalFrozen = ACCOUNTS.filter(a => a.status !== 'Unblocked').reduce((s, a) => s + a.balance, 0);
    const avgDays = Math.round(ACCOUNTS.filter(a => a.status !== 'Unblocked').reduce((s, a) => s + a.daysBlocked, 0) / ACCOUNTS.filter(a => a.status !== 'Unblocked').length);

    /* ── Page Guards ── */
    if (showWizard) return <BlockAccountWizard onClose={() => setShowWizard(false)} />;
    if (selected) return (
        <BlockedAccountDetailView
            account={selected}
            allAccounts={filtered}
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
                        <Lock size={11} />
                        <span className="font-medium text-slate-500">Fraud & Risk Management</span>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-semibold">Blocked Accounts</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-red-200/50 dark:shadow-none"
                            style={{ background: 'linear-gradient(135deg,#dc2626,#9f1239)' }}>
                            <Lock size={18} />
                        </div>
                        Blocked Accounts Monitor
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {activeBlocks} active blocks ·
                        <span className="text-amber-500 font-bold"> {underReview} under review</span> ·
                        <span className="text-sky-600 font-bold"> {pendingUnblock} pending unblock</span> ·
                        <span className="text-red-600 font-bold"> {fmt(totalFrozen)} frozen</span>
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
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md shadow-red-200 dark:shadow-none"
                        style={{ background: 'linear-gradient(135deg,#dc2626,#9f1239)' }}>
                        <Lock size={13} /> Block Account
                    </motion.button>
                </div>
            </motion.div>

            {/* ── Alert Banner ── */}
            <motion.div {...fd(0.04)}
                className="flex flex-wrap items-center gap-4 px-5 py-4 rounded-2xl border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-4 h-4 rounded-full bg-red-500" />
                        <div className="absolute inset-0 w-4 h-4 rounded-full bg-red-500 animate-ping opacity-50" />
                    </div>
                    <span className="text-sm font-black text-red-700 dark:text-red-400">
                        {activeBlocks} ACCOUNTS UNDER ACTIVE BLOCK
                    </span>
                </div>
                <p className="text-xs text-slate-500 flex-1">
                    PMLA 2002 · RBI Master Direction — KYC 2023 · COFEPOSA · Court Orders in force
                </p>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white dark:bg-neutral-900 border border-red-200 text-red-700 whitespace-nowrap">
                    Avg Block Duration: {avgDays} days
                </span>
            </motion.div>

            {/* ── KPI Row ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Total Blocked', v: ACCOUNTS.length, sub: 'All records', icon: <Lock size={15} />, from: 'from-slate-700', to: 'to-slate-900', delta: '+2 today', up: false },
                    { l: 'Active Block', v: activeBlocks, sub: 'Hard freeze', icon: <XCircle size={15} />, from: 'from-red-500', to: 'to-rose-700', delta: 'In force', up: false },
                    { l: 'Under Review', v: underReview, sub: 'Investigating', icon: <AlertCircle size={15} />, from: 'from-amber-400', to: 'to-orange-600', delta: 'Action due', up: false },
                    { l: 'Pending Unblock', v: pendingUnblock, sub: 'Awaiting clearance', icon: <Clock size={15} />, from: 'from-sky-500', to: 'to-blue-700', delta: 'Processing', up: true },
                    { l: 'Unblocked', v: unblocked, sub: 'This period', icon: <Unlock size={15} />, from: 'from-emerald-500', to: 'to-teal-600', delta: 'Compliant', up: true },
                    { l: 'Avg Days', v: `${avgDays}d`, sub: 'Resolution time', icon: <Activity size={15} />, from: 'from-violet-500', to: 'to-purple-700', delta: 'SLA: 60d', up: null as any },
                ].map((k, i) => (
                    <motion.div key={k.l} {...fd(i * 0.05)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}>{k.icon}</div>
                            {k.up !== null && (
                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>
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

            {/* ── KPI Strips ── */}
            <div className="grid sm:grid-cols-3 gap-4">
                <motion.div {...fd(0.12)} className="border-l-4 border-l-red-500 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                    <p className="text-2xl font-black text-red-600">{fmt(totalFrozen)}</p>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">Total Frozen Balance</p>
                    <p className="text-[11px] text-slate-400">Aggregate across all active blocks</p>
                </motion.div>
                <motion.div {...fd(0.14)} className="border-l-4 border-l-amber-500 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                    <p className="text-2xl font-black text-amber-600">3</p>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">SLA Breach Risk</p>
                    <p className="text-[11px] text-slate-400">Accounts approaching 60-day SLA limit</p>
                </motion.div>
                <motion.div {...fd(0.16)} className="border-l-4 border-l-violet-500 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                    <p className="text-2xl font-black text-violet-600">2</p>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">Court / Regulatory Orders</p>
                    <p className="text-[11px] text-slate-400">Under judicial or RBI directive hold</p>
                </motion.div>
            </div>

            {/* ── Charts Row 1 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Monthly Block/Unblock */}
                <motion.div {...fd(0.18)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Monthly Block vs Unblock Activity</p>
                            <p className="text-[11px] text-slate-400">New blocks vs accounts released — last 7 months</p>
                        </div>
                        <div className="flex gap-3">
                            {[{ l: 'Blocked', c: '#dc2626' }, { l: 'Unblocked', c: '#059669' }].map(x => (
                                <div key={x.l} className="flex items-center gap-1">
                                    <div className="w-2 h-2 rounded-full" style={{ background: x.c }} />
                                    <span className="text-[10px] text-slate-400">{x.l}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MONTHLY_BLOCKS} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={3}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={false} dataKey="blocked" name="Blocked" fill="#dc2626" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="unblocked" name="Unblocked" fill="#059669" radius={[4, 4, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Reason Donut */}
                <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Block Reason Breakdown</p>
                    <p className="text-[11px] text-slate-400 mb-3">Accounts by block reason</p>
                    <div className="h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={REASON_DATA} cx="50%" cy="50%" innerRadius={28} outerRadius={50} paddingAngle={3} dataKey="count">
                                    {REASON_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [v, 'Accounts']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-1">
                        {REASON_DATA.map(r => (
                            <div key={r.reason} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: r.color }} />
                                <span className="text-[10px] text-slate-500 flex-1 truncate">{r.reason}</span>
                                <div className="w-12 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ width: `${(r.count / 3) * 100}%`, background: r.color }} />
                                </div>
                                <span className="text-[10px] font-bold" style={{ color: r.color }}>{r.count}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Charts Row 2 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Resolution Time Trend */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Avg Resolution Time</p>
                    <p className="text-[11px] text-slate-400 mb-4">Days to resolve blocks — last 7 weeks</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={RESOLUTION_TREND} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gBA" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#dc2626" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Area isAnimationActive={false} dataKey="days" name="Avg Days" stroke="#dc2626" strokeWidth={2.5} fill="url(#gBA)" dot={{ fill: '#dc2626', r: 3, strokeWidth: 0 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Branch Distribution */}
                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Blocks by Region</p>
                    <p className="text-[11px] text-slate-400 mb-4">Geographic distribution of blocked accounts</p>
                    <div className="space-y-3">
                        {BRANCH_DATA.map(b => (
                            <div key={b.branch} className="flex items-center gap-3">
                                <span className="text-[11px] text-slate-500 w-24 flex-shrink-0">{b.branch}</span>
                                <div className="flex-1 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full"
                                        style={{ width: `${(b.blocks / 3) * 100}%`, background: `linear-gradient(90deg,#dc2626,#9f1239)` }} />
                                </div>
                                <span className="text-[10px] font-bold text-red-600 w-6 text-right">{b.blocks}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Status Breakdown */}
                <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Status Overview</p>
                    <p className="text-[11px] text-slate-400 mb-4">Accounts by current block status</p>
                    <div className="space-y-3">
                        {[
                            { s: 'Active Block', v: activeBlocks, t: ACCOUNTS.length, c: '#dc2626', bg: 'bg-red-500' },
                            { s: 'Under Review', v: underReview, t: ACCOUNTS.length, c: '#f59e0b', bg: 'bg-amber-400' },
                            { s: 'Pending Unblock', v: pendingUnblock, t: ACCOUNTS.length, c: '#0ea5e9', bg: 'bg-sky-400' },
                            { s: 'Unblocked', v: unblocked, t: ACCOUNTS.length, c: '#059669', bg: 'bg-emerald-500' },
                        ].map(s => (
                            <div key={s.s}>
                                <div className="flex justify-between text-[11px] mb-1">
                                    <span className="text-slate-500">{s.s}</span>
                                    <span className="font-bold" style={{ color: s.c }}>{s.v} accounts</span>
                                </div>
                                <div className="w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className={cn('h-full rounded-full', s.bg)} style={{ width: `${(s.v / s.t) * 100}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Blocked Accounts Table ── */}
            <motion.div {...fd(0.28)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Lock size={16} className="text-red-500 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Blocked Accounts Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 font-bold">{filtered.length} accounts</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search account / customer..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/40 w-44" />
                    </div>
                    <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Active Block', 'Under Review', 'Pending Unblock', 'Unblocked'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={reasonFilter} onChange={e => { setReasonFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'AML', 'Fraud', 'Sanctions', 'Court Order', 'KYC Lapsed', 'PMLA', 'RBI Directive'].map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1050px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Ref', 'Customer / Account', 'Branch', 'Reason', 'Risk', 'Status', 'Days', 'Frozen Balance', 'Assigned', ''].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((a, i) => {
                                    const sc = STATUS_CFG[a.status];
                                    const rk = RISK_CFG[a.riskLevel];
                                    const rc = REASON_CFG[a.reason];
                                    const slaWarn = a.daysBlocked >= 45;
                                    return (
                                        <motion.tr key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.22 }}
                                            onClick={() => setSelected(a)}
                                            className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 cursor-pointer group transition-colors', rk.row)}>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-2 h-2 rounded-full flex-shrink-0', sc.dot)} />
                                                    <span className="text-[10px] font-mono text-slate-500">{a.ref}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.customerName}</p>
                                                <p className="text-[10px] font-mono text-slate-400">{a.accountNo} · {a.accountType}</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] text-slate-500">{a.branch}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', rc.bg, rc.color)}>{a.reason}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', rk.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', rk.dot)} />{a.riskLevel}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', sc.dot)} />{a.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-xs font-black', slaWarn ? 'text-orange-500' : 'text-slate-700 dark:text-slate-300')}>
                                                    {a.daysBlocked}d {slaWarn && '⚠'}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-xs font-black text-red-600">{fmt(a.balance)}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1">
                                                    <User size={10} className="text-slate-400" />
                                                    <span className="text-[10px] text-slate-500">{a.assignedTo.split(' ')[0]}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4">
                                                <Eye size={13} className="text-slate-300 group-hover:text-red-500 transition-colors" />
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
                        <Lock size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No blocked accounts match your filters</p>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2 justify-center">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">← Prev</button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                            <button key={p} onClick={() => setPage(p)}
                                className={cn('w-7 h-7 text-xs rounded-lg font-semibold transition-all', p === page ? 'text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}
                                style={p === page ? { background: 'linear-gradient(135deg,#dc2626,#9f1239)' } : {}}>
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
