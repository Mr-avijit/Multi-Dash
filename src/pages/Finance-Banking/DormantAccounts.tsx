import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Moon, Search, RefreshCw, Download,
    ChevronDown, ChevronUp, TrendingDown, AlertTriangle,
    CheckCircle2, Clock, Shield, Calendar,
    BadgeIndianRupee, Eye, Activity, Lock,
    UserCheck, Zap, Inbox, ArrowUpRight, Bell
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import CustomerDetail, { type Customer } from './CustomerDetail';

// ─── Types ────────────────────────────────────────────────────────────────────
type DormantStage = 'Inactive (1-2 Yr)' | 'Dormant (2+ Yr)' | 'Unclaimed (10+ Yr)';
type AccType = 'Savings' | 'Current' | 'Fixed Deposit' | 'Recurring Deposit';
type ReactivationStatus = 'Not Initiated' | 'In Progress' | 'KYC Pending' | 'Reactivated' | 'Transferred to RBI';

interface DormantAccount {
    id: string; holder: string; cif: string; mobile: string; branch: string;
    accountType: AccType; balance: number; daysSinceLastTxn: number;
    lastTxnDate: string; dormantSince: string; stage: DormantStage;
    kycStatus: string; reactivationStatus: ReactivationStatus;
    noticesSent: number; lastNoticeDate: string; rm: string;
    unclaimedFlag: boolean; rbiCompliance: 'Compliant' | 'Due' | 'Overdue';
    interestAccrued: number; penaltyCharged: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const ACCOUNTS: DormantAccount[] = [
    { id: 'SAV-8001007', holder: 'Mohammed Irfan', cif: 'CIF-00634', mobile: '98989 78901', branch: 'Lucknow Hazratganj', accountType: 'Savings', balance: 34500, daysSinceLastTxn: 258, lastTxnDate: '15 Jun 2025', dormantSince: '15 Jun 2025', stage: 'Inactive (1-2 Yr)', kycStatus: 'KYC Due', reactivationStatus: 'KYC Pending', noticesSent: 2, lastNoticeDate: '10 Jan 2026', rm: 'Mohit Agarwal', unclaimedFlag: false, rbiCompliance: 'Compliant', interestAccrued: 800, penaltyCharged: 0 },
    { id: 'JNT-4001007', holder: 'Divya Menon', cif: 'CIF-00932', mobile: '87012 34567', branch: 'Kochi MG Road', accountType: 'Savings', balance: 67000, daysSinceLastTxn: 200, lastTxnDate: '12 Aug 2025', dormantSince: '12 Aug 2025', stage: 'Inactive (1-2 Yr)', kycStatus: 'Verified', reactivationStatus: 'In Progress', noticesSent: 1, lastNoticeDate: '15 Feb 2026', rm: 'Sreeja Pillai', unclaimedFlag: false, rbiCompliance: 'Compliant', interestAccrued: 1200, penaltyCharged: 0 },
    { id: 'RD-5001XXX', holder: 'Rajan Krishnan', cif: 'CIF-01012', mobile: '94456 78901', branch: 'Coimbatore RS Puram', accountType: 'Recurring Deposit', balance: 18000, daysSinceLastTxn: 420, lastTxnDate: '20 Jan 2025', dormantSince: '20 Jan 2025', stage: 'Inactive (1-2 Yr)', kycStatus: 'Pending', reactivationStatus: 'Not Initiated', noticesSent: 0, lastNoticeDate: '—', rm: 'Ramya Gopal', unclaimedFlag: false, rbiCompliance: 'Due', interestAccrued: 640, penaltyCharged: 0 },
    { id: 'SAV-7001023', holder: 'Geeta Pillai', cif: 'CIF-01089', mobile: '91223 45678', branch: 'Chennai Mylapore', accountType: 'Savings', balance: 12800, daysSinceLastTxn: 780, lastTxnDate: '10 Mar 2024', dormantSince: '10 Mar 2024', stage: 'Dormant (2+ Yr)', kycStatus: 'KYC Due', reactivationStatus: 'Not Initiated', noticesSent: 3, lastNoticeDate: '01 Feb 2026', rm: 'Suresh Patel', unclaimedFlag: false, rbiCompliance: 'Overdue', interestAccrued: 1900, penaltyCharged: 500 },
    { id: 'CUR-6001045', holder: 'Bharat Steel Co.', cif: 'CIF-B0991', mobile: '77009 12345', branch: 'Surat Ring Road', accountType: 'Current', balance: 89000, daysSinceLastTxn: 860, lastTxnDate: '01 Jan 2024', dormantSince: '01 Jan 2024', stage: 'Dormant (2+ Yr)', kycStatus: 'AML Flag', reactivationStatus: 'KYC Pending', noticesSent: 4, lastNoticeDate: '01 Feb 2026', rm: 'Mohit Jain', unclaimedFlag: false, rbiCompliance: 'Overdue', interestAccrued: 0, penaltyCharged: 1200 },
    { id: 'SAV-6001067', holder: 'Meenakshi Subramaniam', cif: 'CIF-01134', mobile: '98451 23456', branch: 'Madurai SS Colony', accountType: 'Savings', balance: 5600, daysSinceLastTxn: 910, lastTxnDate: '22 Nov 2023', dormantSince: '22 Nov 2023', stage: 'Dormant (2+ Yr)', kycStatus: 'Verified', reactivationStatus: 'In Progress', noticesSent: 3, lastNoticeDate: '15 Feb 2026', rm: 'Kavitha Rajan', unclaimedFlag: false, rbiCompliance: 'Compliant', interestAccrued: 760, penaltyCharged: 250 },
    { id: 'SAV-5001112', holder: 'Haridas Nambiar', cif: 'CIF-01201', mobile: '91234 00890', branch: 'Kochi Ernakulam', accountType: 'Savings', balance: 24200, daysSinceLastTxn: 1240, lastTxnDate: '10 Sep 2022', dormantSince: '10 Sep 2022', stage: 'Dormant (2+ Yr)', kycStatus: 'Pending', reactivationStatus: 'Not Initiated', noticesSent: 5, lastNoticeDate: '01 Jan 2026', rm: 'Sreeja Pillai', unclaimedFlag: false, rbiCompliance: 'Overdue', interestAccrued: 4200, penaltyCharged: 800 },
    { id: 'FD-4001089', holder: 'Late Shankar Rao Estate', cif: 'CIF-01289', mobile: '00000 00000', branch: 'Hyderabad Jubilee', accountType: 'Fixed Deposit', balance: 1500000, daysSinceLastTxn: 3800, lastTxnDate: '15 Jun 2015', dormantSince: '15 Jun 2015', stage: 'Unclaimed (10+ Yr)', kycStatus: 'KYC Due', reactivationStatus: 'Transferred to RBI', noticesSent: 10, lastNoticeDate: '15 Dec 2024', rm: 'Anjali Desai', unclaimedFlag: true, rbiCompliance: 'Compliant', interestAccrued: 820000, penaltyCharged: 0 },
    { id: 'SAV-4001201', holder: 'Nalini Deshpande', cif: 'CIF-01356', mobile: '87654 32109', branch: 'Pune Camp', accountType: 'Savings', balance: 61000, daysSinceLastTxn: 3950, lastTxnDate: '01 Jan 2015', dormantSince: '01 Jan 2015', stage: 'Unclaimed (10+ Yr)', kycStatus: 'KYC Due', reactivationStatus: 'Transferred to RBI', noticesSent: 8, lastNoticeDate: '01 Dec 2024', rm: 'Rajesh Kumar', unclaimedFlag: true, rbiCompliance: 'Compliant', interestAccrued: 28000, penaltyCharged: 0 },
    { id: 'SAV-3001456', holder: 'Suresh Chandra Pandey', cif: 'CIF-01412', mobile: '99120 34501', branch: 'Varanasi Godaulia', accountType: 'Savings', balance: 4800, daysSinceLastTxn: 1560, lastTxnDate: '15 Dec 2021', dormantSince: '15 Dec 2021', stage: 'Dormant (2+ Yr)', kycStatus: 'KYC Due', reactivationStatus: 'Not Initiated', noticesSent: 2, lastNoticeDate: '10 Dec 2025', rm: 'Mohit Agarwal', unclaimedFlag: false, rbiCompliance: 'Overdue', interestAccrued: 720, penaltyCharged: 300 },
    { id: 'CUR-3001501', holder: 'Khanna Brothers Traders', cif: 'CIF-B1089', mobile: '98120 45670', branch: 'Amritsar Hall Bazar', accountType: 'Current', balance: 178000, daysSinceLastTxn: 1820, lastTxnDate: '01 Mar 2021', dormantSince: '01 Mar 2021', stage: 'Dormant (2+ Yr)', kycStatus: 'Verified', reactivationStatus: 'In Progress', noticesSent: 6, lastNoticeDate: '20 Feb 2026', rm: 'Tanmay Roy', unclaimedFlag: false, rbiCompliance: 'Due', interestAccrued: 0, penaltyCharged: 2000 },
    { id: 'SAV-3001612', holder: 'Anita Sharma', cif: 'CIF-01489', mobile: '91028 00123', branch: 'Jaipur MI Road', accountType: 'Savings', balance: 9200, daysSinceLastTxn: 680, lastTxnDate: '01 Aug 2024', dormantSince: '01 Aug 2024', stage: 'Inactive (1-2 Yr)', kycStatus: 'Verified', reactivationStatus: 'Reactivated', noticesSent: 2, lastNoticeDate: '01 Jan 2026', rm: 'Priya Singh', unclaimedFlag: false, rbiCompliance: 'Compliant', interestAccrued: 320, penaltyCharged: 0 },
];

// ─── Chart Data ───────────────────────────────────────────────────────────────
const dormancyTrend = [
    { month: 'Sep', added: 4, reactivated: 2 }, { month: 'Oct', added: 3, reactivated: 3 },
    { month: 'Nov', added: 5, reactivated: 1 }, { month: 'Dec', added: 6, reactivated: 4 },
    { month: 'Jan', added: 4, reactivated: 2 }, { month: 'Feb', added: 3, reactivated: 3 },
];
const agingBuckets = [
    { label: '< 1 Year', count: 3, amount: 1.1 },
    { label: '1-2 Years', count: 2, amount: 0.9 },
    { label: '2-5 Years', count: 4, amount: 3.6 },
    { label: '5-10 Years', count: 1, amount: 1.7 },
    { label: '10+ Years', count: 2, amount: 15.6 },
];
const stageDistrib = [
    { name: 'Inactive (1-2 Yr)', value: 4, color: '#f97316' },
    { name: 'Dormant (2+ Yr)', value: 6, color: '#ef4444' },
    { name: 'Unclaimed (10+ Yr)', value: 2, color: '#7c3aed' },
];
const reactivationFunnel = [
    { stage: 'Not Initiated', count: 4 },
    { stage: 'Noticed', count: 3 },
    { stage: 'KYC Pending', count: 2 },
    { stage: 'In Progress', count: 2 },
    { stage: 'Reactivated', count: 1 },
];
const complianceStatus = [
    { name: 'Compliant', value: 5, color: '#10b981' },
    { name: 'Due', value: 3, color: '#f59e0b' },
    { name: 'Overdue', value: 4, color: '#ef4444' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fade = (delay = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay } });

function WCard({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
    return (
        <div {...fade(delay)} className={cn('bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm shadow-slate-200/50 dark:shadow-none hover:shadow-md hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/40 transition-all duration-300', className)}>
            {children}
        </div>
    );
}

const STAGE_CFG: Record<DormantStage, { dot: string; badge: string }> = {
    'Inactive (1-2 Yr)': { dot: 'bg-orange-400', badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' },
    'Dormant (2+ Yr)': { dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' },
    'Unclaimed (10+ Yr)': { dot: 'bg-violet-600', badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400' },
};
const REACT_STATUS: Record<ReactivationStatus, string> = {
    'Not Initiated': 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400',
    'In Progress': 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
    'KYC Pending': 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    'Reactivated': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    'Transferred to RBI': 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400',
};
const COMPLIANCE_COLOR: Record<string, string> = {
    'Compliant': 'text-emerald-600 dark:text-emerald-400',
    'Due': 'text-amber-600 dark:text-amber-400',
    'Overdue': 'text-red-600 dark:text-red-400',
};
const ACC_TYPE_BADGE: Record<AccType, string> = {
    'Savings': 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400',
    'Current': 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
    'Fixed Deposit': 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    'Recurring Deposit': 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400',
};

function fmt(n: number) {
    if (Math.abs(n) >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
    if (Math.abs(n) >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    return `₹${n.toLocaleString('en-IN')}`;
}

function agingColor(days: number) {
    if (days >= 3650) return 'text-violet-600 dark:text-violet-400';
    if (days >= 730) return 'text-red-600 dark:text-red-400';
    return 'text-orange-600 dark:text-orange-400';
}

function toCustomer(a: DormantAccount): Customer {
    return {
        id: a.cif, name: a.holder, type: 'Individual',
        segment: a.balance >= 1000000 ? 'HNI' : 'Retail',
        city: a.branch.split(' ')[0], accounts: 1, balance: a.balance, loans: 0, cards: 0,
        kycStatus: a.kycStatus === 'Verified' ? 'Verified' : 'Pending',
        risk: a.stage === 'Unclaimed (10+ Yr)' || a.kycStatus === 'AML Flag' ? 'High' : a.stage === 'Dormant (2+ Yr)' ? 'Medium' : 'Low',
        joinDate: a.dormantSince, ltv: 0,
        status: 'Inactive', manager: a.rm,
    };
}

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-100 dark:border-neutral-700 p-3 shadow-lg text-xs">
            <p className="font-semibold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
            {payload.map((p: any) => (
                <p key={p.name} style={{ color: p.color ?? '#f97316' }} className="font-medium">
                    {p.name}: {p.value}
                </p>
            ))}
        </div>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function DormantAccounts() {
    const [search, setSearch] = useState('');
    const [stageFil, setStageFil] = useState<'All' | DormantStage>('All');
    const [reactFil, setReactFil] = useState('All');
    const [sort, setSort] = useState<keyof DormantAccount>('daysSinceLastTxn');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<DormantAccount | null>(null);
    const [refreshing, setRefreshing] = useState(false);
    const PAGE = 8;

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        let r = ACCOUNTS.filter(a =>
            (stageFil === 'All' || a.stage === stageFil) &&
            (reactFil === 'All' || a.reactivationStatus === reactFil) &&
            (!q || a.holder.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) ||
                a.cif.toLowerCase().includes(q) || a.branch.toLowerCase().includes(q))
        );
        return [...r].sort((a, b) => {
            const av = a[sort] as any, bv = b[sort] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, stageFil, reactFil, sort, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE));
    const hs = (k: keyof DormantAccount) => { if (sort === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setSortDir('desc'); } };
    const doRefresh = () => { setRefreshing(true); setSearch(''); setStageFil('All'); setReactFil('All'); setPage(1); setTimeout(() => setRefreshing(false), 800); };

    // KPIs
    const inactive = ACCOUNTS.filter(a => a.stage === 'Inactive (1-2 Yr)').length;
    const dormant2 = ACCOUNTS.filter(a => a.stage === 'Dormant (2+ Yr)').length;
    const unclaimed = ACCOUNTS.filter(a => a.stage === 'Unclaimed (10+ Yr)').length;
    const totalBal = ACCOUNTS.reduce((s, a) => s + a.balance, 0);
    const unclaimedBal = ACCOUNTS.filter(a => a.unclaimedFlag).reduce((s, a) => s + a.balance, 0);
    const kycDue = ACCOUNTS.filter(a => a.kycStatus !== 'Verified').length;
    const overdue = ACCOUNTS.filter(a => a.rbiCompliance === 'Overdue').length;
    const reactivatedThisMonth = ACCOUNTS.filter(a => a.reactivationStatus === 'Reactivated').length;
    const totalInterest = ACCOUNTS.reduce((s, a) => s + a.interestAccrued, 0);

    // Guard
    if (selected) return <CustomerDetail customer={toCustomer(selected)} onBack={() => setSelected(null)} />;

    const SortTh = ({ field, label }: { field: keyof DormantAccount; label: string }) => (
        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4 cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors whitespace-nowrap" onClick={() => hs(field)}>
            <span className="flex items-center gap-1">{label}
                {sort === field ? (sortDir === 'desc' ? <ChevronDown size={10} /> : <ChevronUp size={10} />) : null}
            </span>
        </th>
    );

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ──────────────────────────────────────────────────────── */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Account Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-slate-200 dark:bg-neutral-700 flex items-center justify-center">
                            <Moon size={19} className="text-slate-600 dark:text-slate-300" />
                        </div>
                        Dormant Accounts
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Inactive · Dormant · Unclaimed · RBI Compliance Tracking</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={doRefresh} className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} /> Refresh
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Export
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-orange-500 hover:bg-orange-600 text-white transition-colors shadow-sm shadow-orange-200 dark:shadow-none">
                        <Bell size={13} /> Send Notices
                    </button>
                </div>
            </div>

            {/* ── Alert Banner ─────────────────────────────────────────────────── */}
            {overdue > 0 && (
                <div {...fade(0.04)} className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800/50 rounded-2xl">
                    <AlertTriangle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-xs font-bold text-red-700 dark:text-red-400">{overdue} accounts are RBI Compliance Overdue</p>
                        <p className="text-[11px] text-red-600/80 dark:text-red-400/70 mt-0.5">These accounts must be addressed immediately to avoid regulatory penalties. Transfer unclaimed deposits to RBI within the mandated period.</p>
                    </div>
                </div>
            )}

            {/* ── KPI Cards ───────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-3">
                {[
                    { l: 'Total Dormant', v: ACCOUNTS.length, icon: <Moon size={15} />, col: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', sub: 'All dormant accs' },
                    { l: 'Inactive 1-2 Yr', v: inactive, icon: <Activity size={15} />, col: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', sub: 'Early warning' },
                    { l: 'Dormant 2+ Yr', v: dormant2, icon: <Lock size={15} />, col: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400', sub: 'RBI dormant rule' },
                    { l: 'Unclaimed 10+Yr', v: unclaimed, icon: <Inbox size={15} />, col: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400', sub: 'Transfer to RBI' },
                    { l: 'RBI Overdue', v: overdue, icon: <AlertTriangle size={15} />, col: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400', sub: 'Compliance breach' },
                    { l: 'Total Balance', v: fmt(totalBal), icon: <BadgeIndianRupee size={15} />, col: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', sub: 'Locked funds' },
                    { l: 'Unclaimed Bal.', v: fmt(unclaimedBal), icon: <Shield size={15} />, col: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400', sub: 'RBI transfer pool' },
                    { l: 'KYC Due', v: kycDue, icon: <UserCheck size={15} />, col: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', sub: 'Holders pending KYC' },
                    { l: 'Reactivated', v: reactivatedThisMonth, icon: <Zap size={15} />, col: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', sub: 'Successfully restored' },
                ].map((k, i) => (
                    <WCard key={k.l} delay={0.05 + i * 0.03} className="p-4">
                        <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center mb-3', k.col)}>{k.icon}</div>
                        <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{k.v}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">{k.l}</p>
                        <p className="text-[9px] text-slate-300 dark:text-neutral-600 mt-0.5">{k.sub}</p>
                    </WCard>
                ))}
            </div>

            {/* ── Charts Row 1 ─────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Dormancy Trend */}
                <WCard delay={0.14} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Dormancy Flow (Monthly)</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Added vs Reactivated</p>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={120}>
                        <BarChart data={dormancyTrend} barSize={9} barGap={2}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <Tooltip content={<ChartTip />} />
                            <Bar isAnimationActive={false} dataKey="added" name="Added" fill="#f97316" radius={[3, 3, 0, 0]} />
                            <Bar isAnimationActive={false} dataKey="reactivated" name="Reactivated" fill="#10b981" radius={[3, 3, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Stage Distribution */}
                <WCard delay={0.16} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Dormancy Stage Breakdown</p>
                    <div className="flex items-center gap-4">
                        <ResponsiveContainer width={110} height={110}>
                            <PieChart>
                                <Pie isAnimationActive={false} data={stageDistrib} cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={2} dataKey="value">
                                    {stageDistrib.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v} accounts`, '']} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex-1 space-y-2">
                            {stageDistrib.map(t => (
                                <div key={t.name}>
                                    <div className="flex items-center justify-between text-xs mb-1">
                                        <div className="flex items-center gap-1.5">
                                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
                                            <span className="text-slate-500 dark:text-slate-400 text-[10px] leading-tight">{t.name}</span>
                                        </div>
                                        <span className="font-bold text-slate-800 dark:text-white">{t.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </WCard>

                {/* RBI Compliance */}
                <WCard delay={0.18} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">RBI Compliance Status</p>
                    <div className="space-y-3">
                        {complianceStatus.map(c => (
                            <div key={c.name}>
                                <div className="flex justify-between text-xs mb-1.5">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
                                        <span className="text-slate-600 dark:text-slate-400">{c.name}</span>
                                    </div>
                                    <span className="font-bold text-slate-800 dark:text-white">{c.value} accs</span>
                                </div>
                                <div className="w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div style={{ width: `${(c.value / ACCOUNTS.length) * 100}%` }}
                                        className="h-full rounded-full" style={{ backgroundColor: c.color }} />
                                </div>
                            </div>
                        ))}
                        <div className="mt-3 pt-3 border-t border-slate-50 dark:border-neutral-800 text-center">
                            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Compliance Rate</p>
                            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                                {((ACCOUNTS.filter(a => a.rbiCompliance === 'Compliant').length / ACCOUNTS.length) * 100).toFixed(0)}%
                            </p>
                        </div>
                    </div>
                </WCard>
            </div>

            {/* ── Charts Row 2 ─────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Aging Buckets */}
                <WCard delay={0.20} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Account Aging Buckets</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Dormancy duration distribution</p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-50 dark:bg-orange-900/20 dark:text-orange-400 px-2 py-1 rounded-lg">
                            <Clock size={11} /> {ACCOUNTS.length} total
                        </span>
                    </div>
                    <div className="space-y-3">
                        {agingBuckets.map((b, i) => {
                            const maxCount = Math.max(...agingBuckets.map(x => x.count));
                            const colors = ['#10b981', '#f59e0b', '#f97316', '#ef4444', '#7c3aed'];
                            return (
                                <div key={b.label}>
                                    <div className="flex items-center justify-between text-xs mb-1.5">
                                        <span className="text-slate-600 dark:text-slate-400">{b.label}</span>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-slate-800 dark:text-white">{b.count} accs</span>
                                            <span className="text-slate-400">₹{b.amount}Cr</span>
                                        </div>
                                    </div>
                                    <div className="w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div style={{ width: `${(b.count / maxCount) * 100}%` }}
                                            className="h-full rounded-full" style={{ backgroundColor: colors[i] }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </WCard>

                {/* Reactivation Funnel + Metrics */}
                <WCard delay={0.22} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Reactivation Funnel</p>
                    <div className="space-y-2.5">
                        {reactivationFunnel.map((r, i) => {
                            const maxCount = reactivationFunnel[0].count;
                            const colors = ['#94a3b8', '#f97316', '#f59e0b', '#0ea5e9', '#10b981'];
                            return (
                                <div key={r.stage} className="flex items-center gap-3">
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400 w-24 flex-shrink-0">{r.stage}</span>
                                    <div className="flex-1 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div style={{ width: `${(r.count / maxCount) * 100}%` }}
                                            className="h-full rounded-full" style={{ backgroundColor: colors[i] }} />
                                    </div>
                                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 w-4">{r.count}</span>
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-50 dark:border-neutral-800 grid grid-cols-3 gap-2">
                        {[
                            { l: 'Avg Days Dormant', v: `${Math.round(ACCOUNTS.reduce((s, a) => s + a.daysSinceLastTxn, 0) / ACCOUNTS.length)}d`, c: 'text-orange-600 dark:text-orange-400' },
                            { l: 'Accrued Interest', v: fmt(totalInterest), c: 'text-indigo-600 dark:text-indigo-400' },
                            { l: 'Notices Sent', v: ACCOUNTS.reduce((s, a) => s + a.noticesSent, 0), c: 'text-teal-600 dark:text-teal-400' },
                        ].map(m => (
                            <div key={m.l} className="text-center p-2 rounded-xl bg-slate-50/70 dark:bg-neutral-800/50">
                                <p className={cn('text-sm font-bold', m.c)}>{m.v}</p>
                                <p className="text-[9px] text-slate-400 mt-0.5">{m.l}</p>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Dormant Accounts Table ───────────────────────────────────────── */}
            <WCard delay={0.24} className="overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search holder, ID, branch..." className="pl-8 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30 transition-all w-52" />
                        </div>
                        <select value={stageFil} onChange={e => { setStageFil(e.target.value as any); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-400/30 transition-all">
                            <option value="All">All Stages</option>
                            {(['Inactive (1-2 Yr)', 'Dormant (2+ Yr)', 'Unclaimed (10+ Yr)'] as DormantStage[]).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <select value={reactFil} onChange={e => { setReactFil(e.target.value); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-400/30 transition-all">
                            <option value="All">All Reactivation</option>
                            {(['Not Initiated', 'In Progress', 'KYC Pending', 'Reactivated', 'Transferred to RBI'] as ReactivationStatus[]).map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0">{filtered.length} accounts</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-50 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-800/30">
                                <th className="text-left pl-5 pt-3 pb-3"><span className="text-[10px] font-medium text-slate-400">Account Holder</span></th>
                                <SortTh field="id" label="Account ID" />
                                <SortTh field="accountType" label="Type" />
                                <SortTh field="balance" label="Balance" />
                                <SortTh field="daysSinceLastTxn" label="Days Dormant" />
                                <SortTh field="stage" label="Stage" />
                                <SortTh field="reactivationStatus" label="Reactivation" />
                                <th className="text-[10px] font-medium text-slate-400 pb-3 pr-4 whitespace-nowrap">Notices</th>
                                <SortTh field="rbiCompliance" label="RBI Status" />
                                <th className="text-[10px] font-medium text-slate-400 pb-3 pr-4">KYC</th>
                                <th className="pb-3 pr-5" />
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((a, i) => {
                                const st = STAGE_CFG[a.stage];
                                return (
                                    <tr key={a.id}
                                        onClick={() => setSelected(a)}
                                        className="border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/60 dark:hover:bg-neutral-800/30 cursor-pointer transition-colors group">
                                        <td className="pl-5 py-3.5">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 dark:text-slate-400 text-[10px] font-bold flex-shrink-0">
                                                    {a.holder.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                                                        {a.holder}
                                                        {a.unclaimedFlag && <span className="ml-1.5 text-[9px] font-bold bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400 px-1.5 py-0.5 rounded-md">RBI Transfer</span>}
                                                    </p>
                                                    <p className="text-[10px] text-slate-400">{a.cif} · {a.branch}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{a.id}</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', ACC_TYPE_BADGE[a.accountType])}>{a.accountType}</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs font-bold text-slate-800 dark:text-white">{fmt(a.balance)}</p>
                                            {a.interestAccrued > 0 && <p className="text-[10px] text-indigo-500 dark:text-indigo-400">+{fmt(a.interestAccrued)} interest</p>}
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className={cn('text-xs font-bold', agingColor(a.daysSinceLastTxn))}>{a.daysSinceLastTxn}d</p>
                                            <p className="text-[10px] text-slate-400">{a.lastTxnDate}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <div className="flex items-center gap-1.5">
                                                <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', st.dot)} />
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', st.badge)}>{a.stage}</span>
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', REACT_STATUS[a.reactivationStatus])}>{a.reactivationStatus}</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <div className="flex items-center gap-1">
                                                <Bell size={10} className="text-slate-400" />
                                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.noticesSent}</span>
                                            </div>
                                            {a.lastNoticeDate !== '—' && <p className="text-[10px] text-slate-400">{a.lastNoticeDate}</p>}
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold', COMPLIANCE_COLOR[a.rbiCompliance])}>
                                                {a.rbiCompliance}
                                            </span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold', a.kycStatus === 'Verified' ? 'text-emerald-600 dark:text-emerald-400' : a.kycStatus === 'AML Flag' ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400')}>
                                                {a.kycStatus}
                                            </span>
                                        </td>
                                        <td className="pr-5 py-3.5">
                                            <button className="p-1.5 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 text-slate-400 hover:text-orange-600 transition-colors opacity-0 group-hover:opacity-100">
                                                <Eye size={13} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-50 dark:border-neutral-800">
                    <p className="text-xs text-slate-400">Showing {Math.min((page - 1) * PAGE + 1, filtered.length)}–{Math.min(page * PAGE, filtered.length)} of {filtered.length}</p>
                    <div className="flex items-center gap-1.5">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors">Prev</button>
                        {Array.from({ length: totalPgs }, (_, i) => i + 1).map(n => (
                            <button key={n} onClick={() => setPage(n)} className={cn('w-7 h-7 text-xs font-semibold rounded-lg transition-colors', n === page ? 'bg-orange-500 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{n}</button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors">Next</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
