import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Users, Search, RefreshCw, Download, Plus,
    ChevronDown, ChevronUp, TrendingUp, AlertTriangle,
    CheckCircle2, Clock, Shield, Calendar,
    BadgeIndianRupee, Eye, Activity, Lock,
    UserCheck, UserX, GitMerge, ArrowUpRight
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import CustomerDetail, { type Customer } from './CustomerDetail';
import OnboardCustomer from './OnboardCustomer';

// ─── Types ────────────────────────────────────────────────────────────────────
type JointStatus = 'Active' | 'Dormant' | 'Frozen' | 'Disputed' | 'Closed';
type OperationMode = 'Either or Survivor' | 'Jointly' | 'Anyone or Survivor' | 'Former or Survivor';

interface JointHolder {
    name: string; relation: string; kycStatus: 'Verified' | 'Pending' | 'KYC Due';
    mobile: string; isPrimary: boolean;
}

interface JointAccount {
    id: string; branch: string; baseType: 'Savings' | 'Current' | 'Fixed Deposit';
    balance: number; interestRate: number; status: JointStatus;
    operationMode: OperationMode; holders: JointHolder[];
    opened: string; lastTxn: string; ifsc: string;
    rm: string; hasDispute: boolean; nomineeAdded: boolean;
    linkedSince: string; monthlyTxnCount: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const ACCOUNTS: JointAccount[] = [
    {
        id: 'JNT-4001001', branch: 'Mumbai Main', baseType: 'Savings', balance: 845000, interestRate: 3.5,
        status: 'Active', operationMode: 'Either or Survivor',
        holders: [
            { name: 'Ramesh Gupta', relation: 'Self', kycStatus: 'Verified', mobile: '98765 43210', isPrimary: true },
            { name: 'Sunita Gupta', relation: 'Spouse', kycStatus: 'Verified', mobile: '98765 43211', isPrimary: false },
        ],
        opened: '15 Jan 2020', lastTxn: '28 Feb 2026', ifsc: 'FINB0001001', rm: 'Neha Sharma',
        hasDispute: false, nomineeAdded: true, linkedSince: 'Jan 2020', monthlyTxnCount: 28,
    },
    {
        id: 'JNT-4001002', branch: 'Delhi CP', baseType: 'Current', balance: 2450000, interestRate: 0,
        status: 'Active', operationMode: 'Jointly',
        holders: [
            { name: 'Arun Mehta', relation: 'Self', kycStatus: 'Verified', mobile: '99800 11223', isPrimary: true },
            { name: 'Vikas Mehta', relation: 'Brother', kycStatus: 'Verified', mobile: '99800 11224', isPrimary: false },
            { name: 'Pooja Mehta', relation: 'Sister', kycStatus: 'Pending', mobile: '99800 11225', isPrimary: false },
        ],
        opened: '10 Mar 2019', lastTxn: '27 Feb 2026', ifsc: 'FINB0001002', rm: 'Priya Singh',
        hasDispute: false, nomineeAdded: true, linkedSince: 'Mar 2019', monthlyTxnCount: 64,
    },
    {
        id: 'JNT-4001003', branch: 'Bangalore MG', baseType: 'Savings', balance: 185000, interestRate: 3.5,
        status: 'Disputed', operationMode: 'Either or Survivor',
        holders: [
            { name: 'Priya Nair', relation: 'Self', kycStatus: 'Verified', mobile: '87654 32109', isPrimary: true },
            { name: 'Suresh Nair', relation: 'Ex-Spouse', kycStatus: 'KYC Due', mobile: '87654 32110', isPrimary: false },
        ],
        opened: '20 Jun 2018', lastTxn: '15 Jan 2026', ifsc: 'FINB0001003', rm: 'Kiran Rao',
        hasDispute: true, nomineeAdded: false, linkedSince: 'Jun 2018', monthlyTxnCount: 4,
    },
    {
        id: 'JNT-4001004', branch: 'Hyderabad Jubilee', baseType: 'Fixed Deposit', balance: 3500000, interestRate: 7.5,
        status: 'Active', operationMode: 'Former or Survivor',
        holders: [
            { name: 'Kavitha Reddy', relation: 'Self', kycStatus: 'Verified', mobile: '98451 23670', isPrimary: true },
            { name: 'Suresh Reddy', relation: 'Spouse', kycStatus: 'Verified', mobile: '98451 23671', isPrimary: false },
        ],
        opened: '01 Jul 2023', lastTxn: '01 Feb 2026', ifsc: 'FINB0001004', rm: 'Anjali Desai',
        hasDispute: false, nomineeAdded: true, linkedSince: 'Jul 2023', monthlyTxnCount: 1,
    },
    {
        id: 'JNT-4001005', branch: 'Chennai T-Nagar', baseType: 'Savings', balance: 1200000, interestRate: 3.75,
        status: 'Active', operationMode: 'Anyone or Survivor',
        holders: [
            { name: 'Vikram Joshi', relation: 'Self', kycStatus: 'Verified', mobile: '91234 56780', isPrimary: true },
            { name: 'Meena Joshi', relation: 'Mother', kycStatus: 'Verified', mobile: '91234 56781', isPrimary: false },
            { name: 'Rahul Joshi', relation: 'Son', kycStatus: 'Verified', mobile: '91234 56782', isPrimary: false },
        ],
        opened: '05 Apr 2021', lastTxn: '28 Feb 2026', ifsc: 'FINB0001005', rm: 'Suresh Patel',
        hasDispute: false, nomineeAdded: true, linkedSince: 'Apr 2021', monthlyTxnCount: 42,
    },
    {
        id: 'JNT-4001006', branch: 'Pune Viman Nagar', baseType: 'Current', balance: 5800000, interestRate: 0,
        status: 'Active', operationMode: 'Jointly',
        holders: [
            { name: 'Gupta Steel Works', relation: 'Primary Director', kycStatus: 'Verified', mobile: '77800 00005', isPrimary: true },
            { name: 'Rani Gupta', relation: 'Co-Director', kycStatus: 'Verified', mobile: '77800 00006', isPrimary: false },
        ],
        opened: '12 Jan 2018', lastTxn: '28 Feb 2026', ifsc: 'FINB0001006', rm: 'Rajesh Shankar',
        hasDispute: false, nomineeAdded: false, linkedSince: 'Jan 2018', monthlyTxnCount: 198,
    },
    {
        id: 'JNT-4001007', branch: 'Kochi MG Road', baseType: 'Savings', balance: 67000, interestRate: 3.5,
        status: 'Dormant', operationMode: 'Either or Survivor',
        holders: [
            { name: 'Divya Menon', relation: 'Self', kycStatus: 'Verified', mobile: '87012 34567', isPrimary: true },
            { name: 'Arun Menon', relation: 'Spouse', kycStatus: 'Pending', mobile: '87012 34568', isPrimary: false },
        ],
        opened: '08 Sep 2020', lastTxn: '12 Aug 2025', ifsc: 'FINB0001007', rm: 'Sreeja Pillai',
        hasDispute: false, nomineeAdded: true, linkedSince: 'Sep 2020', monthlyTxnCount: 0,
    },
    {
        id: 'JNT-4001008', branch: 'Kolkata Salt Lake', baseType: 'Fixed Deposit', balance: 8000000, interestRate: 7.9,
        status: 'Frozen', operationMode: 'Jointly',
        holders: [
            { name: 'Tanmay Bose', relation: 'Self', kycStatus: 'Verified', mobile: '91028 00009', isPrimary: true },
            { name: 'Rekha Bose', relation: 'Spouse', kycStatus: 'KYC Due', mobile: '91028 00010', isPrimary: false },
        ],
        opened: '01 Mar 2022', lastTxn: '01 Dec 2025', ifsc: 'FINB0001008', rm: 'Tanmay Roy',
        hasDispute: false, nomineeAdded: false, linkedSince: 'Mar 2022', monthlyTxnCount: 0,
    },
    {
        id: 'JNT-4001009', branch: 'Mumbai BKC', baseType: 'Savings', balance: 620000, interestRate: 3.5,
        status: 'Active', operationMode: 'Either or Survivor',
        holders: [
            { name: 'Farah Sheikh', relation: 'Self', kycStatus: 'Verified', mobile: '96321 09876', isPrimary: true },
            { name: 'Ahmed Sheikh', relation: 'Spouse', kycStatus: 'Verified', mobile: '96321 09877', isPrimary: false },
        ],
        opened: '20 Nov 2022', lastTxn: '27 Feb 2026', ifsc: 'FINB0001009', rm: 'Vivek Menon',
        hasDispute: false, nomineeAdded: true, linkedSince: 'Nov 2022', monthlyTxnCount: 18,
    },
    {
        id: 'JNT-4001010', branch: 'Lucknow Hazratganj', baseType: 'Savings', balance: 0, interestRate: 3.5,
        status: 'Closed', operationMode: 'Either or Survivor',
        holders: [
            { name: 'Mohit Agarwal', relation: 'Self', kycStatus: 'Verified', mobile: '98989 78901', isPrimary: true },
            { name: 'Neha Agarwal', relation: 'Spouse', kycStatus: 'Verified', mobile: '98989 78902', isPrimary: false },
        ],
        opened: '10 Feb 2017', lastTxn: '10 Jan 2025', ifsc: 'FINB0001010', rm: 'Fahad Siddiqui',
        hasDispute: false, nomineeAdded: true, linkedSince: 'Feb 2017', monthlyTxnCount: 0,
    },
];

// ─── Chart Data ───────────────────────────────────────────────────────────────
const aumTrend = [
    { month: 'Sep', aum: 18.4 }, { month: 'Oct', aum: 20.1 }, { month: 'Nov', aum: 19.6 },
    { month: 'Dec', aum: 21.8 }, { month: 'Jan', aum: 22.9 }, { month: 'Feb', aum: 24.7 },
];
const txnTrend = [
    { month: 'Sep', count: 298 }, { month: 'Oct', count: 321 }, { month: 'Nov', count: 308 },
    { month: 'Dec', count: 356 }, { month: 'Jan', count: 334 }, { month: 'Feb', count: 355 },
];
const modeDistrib = [
    { name: 'Either or Survivor', value: 50, color: '#6366f1' },
    { name: 'Jointly', value: 30, color: '#0ea5e9' },
    { name: 'Anyone or Survivor', value: 10, color: '#10b981' },
    { name: 'Former or Survivor', value: 10, color: '#f97316' },
];
const baseTypeDistrib = [
    { name: 'Savings', value: 6, color: '#6366f1' },
    { name: 'Current', value: 2, color: '#0ea5e9' },
    { name: 'Fixed Deposit', value: 2, color: '#f59e0b' },
];
const holderCountDist = [
    { label: '2 Holders', count: 8, color: '#6366f1' },
    { label: '3 Holders', count: 2, color: '#0ea5e9' },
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

const STATUS_CFG: Record<JointStatus, { dot: string; badge: string }> = {
    'Active': { dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Dormant': { dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
    'Frozen': { dot: 'bg-sky-500', badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400' },
    'Disputed': { dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' },
    'Closed': { dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400' },
};
const MODE_COLOR: Record<OperationMode, string> = {
    'Either or Survivor': 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400',
    'Jointly': 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
    'Anyone or Survivor': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    'Former or Survivor': 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
};
const BASE_BADGE: Record<string, string> = {
    'Savings': 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400',
    'Current': 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
    'Fixed Deposit': 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
};
const KYC_COLOR: Record<string, string> = {
    'Verified': 'text-emerald-600 dark:text-emerald-400',
    'Pending': 'text-amber-600 dark:text-amber-400',
    'KYC Due': 'text-red-600 dark:text-red-400',
};

function fmt(n: number) {
    if (Math.abs(n) >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
    if (Math.abs(n) >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    return `₹${n.toLocaleString('en-IN')}`;
}

function toCustomer(a: JointAccount): Customer {
    const primary = a.holders.find(h => h.isPrimary)!;
    return {
        id: `JNT-${a.id}`, name: primary.name, type: 'Individual',
        segment: a.balance >= 5000000 ? 'HNI' : 'Retail',
        city: a.branch.split(' ')[0], accounts: 1, balance: a.balance, loans: 0, cards: 0,
        kycStatus: a.holders.every(h => h.kycStatus === 'Verified') ? 'Verified' : 'Pending',
        risk: a.hasDispute ? 'High' : a.status === 'Frozen' ? 'Medium' : 'Low',
        joinDate: a.opened, ltv: 0,
        status: a.status === 'Active' ? 'Active' : 'Inactive',
        manager: a.rm,
    };
}

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-100 dark:border-neutral-700 p-3 shadow-lg text-xs">
            <p className="font-semibold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
            {payload.map((p: any) => (
                <p key={p.name} style={{ color: p.color ?? '#6366f1' }} className="font-medium">
                    {p.name}: {typeof p.value === 'number' && p.value < 100 ? `₹${p.value}Cr` : p.value}
                </p>
            ))}
        </div>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function JointAccounts() {
    const [search, setSearch] = useState('');
    const [statusFil, setStatusFil] = useState<'All' | JointStatus>('All');
    const [modeFil, setModeFil] = useState('All');
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [sort, setSort] = useState<keyof JointAccount>('balance');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<JointAccount | null>(null);
    const [view, setView] = useState<'list' | 'new'>('list');
    const [refreshing, setRefreshing] = useState(false);
    const PAGE = 8;

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        let r = ACCOUNTS.filter(a =>
            (statusFil === 'All' || a.status === statusFil) &&
            (modeFil === 'All' || a.operationMode === modeFil) &&
            (!q || a.id.toLowerCase().includes(q) || a.branch.toLowerCase().includes(q) ||
                a.holders.some(h => h.name.toLowerCase().includes(q)))
        );
        return [...r].sort((a, b) => {
            const av = a[sort] as any, bv = b[sort] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, statusFil, modeFil, sort, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE));
    const hs = (k: keyof JointAccount) => { if (sort === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setSortDir('desc'); } };
    const doRefresh = () => { setRefreshing(true); setSearch(''); setStatusFil('All'); setModeFil('All'); setPage(1); setTimeout(() => setRefreshing(false), 800); };

    // KPIs
    const active = ACCOUNTS.filter(a => a.status === 'Active').length;
    const dormant = ACCOUNTS.filter(a => a.status === 'Dormant').length;
    const frozen = ACCOUNTS.filter(a => a.status === 'Frozen').length;
    const disputed = ACCOUNTS.filter(a => a.status === 'Disputed').length;
    const totalAUM = ACCOUNTS.reduce((s, a) => s + a.balance, 0);
    const totalHolders = ACCOUNTS.reduce((s, a) => s + a.holders.length, 0);
    const kycPending = ACCOUNTS.reduce((s, a) => s + a.holders.filter(h => h.kycStatus !== 'Verified').length, 0);
    const noNominee = ACCOUNTS.filter(a => !a.nomineeAdded).length;
    const monthlyTxn = ACCOUNTS.reduce((s, a) => s + a.monthlyTxnCount, 0);

    // Guards
    if (view === 'new') return <OnboardCustomer onBack={() => setView('list')} />;
    if (selected) return <CustomerDetail customer={toCustomer(selected)} onBack={() => setSelected(null)} />;

    const SortTh = ({ field, label }: { field: keyof JointAccount; label: string }) => (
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
                        <div className="w-9 h-9 rounded-xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
                            <Users size={19} className="text-teal-600 dark:text-teal-400" />
                        </div>
                        Joint Accounts
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">EOS · Jointly · Anyone or Survivor · Former or Survivor</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={doRefresh} className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} /> Refresh
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Export
                    </button>
                    <button onClick={() => setView('new')} className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-teal-600 hover:bg-teal-700 text-white transition-colors shadow-sm shadow-teal-200 dark:shadow-none">
                        <Plus size={13} /> New Joint Account
                    </button>
                </div>
            </div>

            {/* ── KPI Cards ───────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-3">
                {[
                    { l: 'Total Joint', v: ACCOUNTS.length, icon: <Users size={15} />, col: 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400', sub: 'All joint accs' },
                    { l: 'Active', v: active, icon: <CheckCircle2 size={15} />, col: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', sub: 'Operational' },
                    { l: 'Dormant', v: dormant, icon: <Activity size={15} />, col: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', sub: 'No recent txn' },
                    { l: 'Frozen', v: frozen, icon: <Lock size={15} />, col: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', sub: 'Compliance hold' },
                    { l: 'Disputed', v: disputed, icon: <AlertTriangle size={15} />, col: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400', sub: 'Legal dispute' },
                    { l: 'Total AUM', v: fmt(totalAUM), icon: <BadgeIndianRupee size={15} />, col: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', sub: 'Aggregate balance' },
                    { l: 'Total Holders', v: totalHolders, icon: <UserCheck size={15} />, col: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', sub: 'Across all accs' },
                    { l: 'KYC Pending', v: kycPending, icon: <UserX size={15} />, col: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', sub: 'Holder KYC due' },
                    { l: 'No Nominee', v: noNominee, icon: <Shield size={15} />, col: 'bg-pink-50 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400', sub: 'Needs nominee' },
                ].map((k, i) => (
                    <WCard key={k.l} delay={0.04 + i * 0.03} className="p-4">
                        <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center mb-3', k.col)}>{k.icon}</div>
                        <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{k.v}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">{k.l}</p>
                        <p className="text-[9px] text-slate-300 dark:text-neutral-600 mt-0.5">{k.sub}</p>
                    </WCard>
                ))}
            </div>

            {/* ── Charts Row 1 ─────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* AUM Trend */}
                <WCard delay={0.14} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Joint AUM Trend</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">₹24.7 Cr</p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-1 rounded-lg">
                            <TrendingUp size={11} /> +7.9%
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <AreaChart data={aumTrend}>
                            <defs>
                                <linearGradient id="jntAUM" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                            <Tooltip content={<ChartTip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="aum" name="AUM" stroke="#0d9488" strokeWidth={2} fill="url(#jntAUM)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Operation Mode Donut */}
                <WCard delay={0.16} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Operation Mode Distribution</p>
                    <div className="flex items-center gap-3">
                        <ResponsiveContainer width={110} height={110}>
                            <PieChart>
                                <Pie isAnimationActive={false} data={modeDistrib} cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={2} dataKey="value">
                                    {modeDistrib.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex-1 space-y-1.5">
                            {modeDistrib.map(t => (
                                <div key={t.name} className="flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
                                        <span className="text-slate-500 dark:text-slate-400 text-[10px] leading-tight">{t.name}</span>
                                    </div>
                                    <span className="font-semibold text-slate-800 dark:text-white ml-1">{t.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </WCard>

                {/* Base Account Type */}
                <WCard delay={0.18} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Underlying Account Types</p>
                    <div className="space-y-4 mt-2">
                        {baseTypeDistrib.map(b => (
                            <div key={b.name}>
                                <div className="flex items-center justify-between text-xs mb-1.5">
                                    <span className="text-slate-600 dark:text-slate-400">{b.name}</span>
                                    <span className="font-bold text-slate-800 dark:text-white">{b.value} accounts</span>
                                </div>
                                <div className="w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div style={{ width: `${(b.value / ACCOUNTS.length) * 100}%` }}
                                        className="h-full rounded-full" style={{ backgroundColor: b.color }} />
                                </div>
                            </div>
                        ))}
                        <div className="pt-2 border-t border-slate-50 dark:border-neutral-800 flex items-center justify-between">
                            {holderCountDist.map(h => (
                                <div key={h.label} className="text-center">
                                    <p className="text-base font-bold" style={{ color: h.color }}>{h.count}</p>
                                    <p className="text-[10px] text-slate-400 mt-0.5">{h.label}</p>
                                </div>
                            ))}
                            <div className="text-center">
                                <p className="text-base font-bold text-slate-800 dark:text-white">{(totalHolders / ACCOUNTS.length).toFixed(1)}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">Avg Holders</p>
                            </div>
                        </div>
                    </div>
                </WCard>
            </div>

            {/* ── Dispute & Health Panel ────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Transaction Activity */}
                <WCard delay={0.20} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Monthly Transaction Count</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{monthlyTxn} txns <span className="text-sm font-normal text-slate-400">Feb 2026</span></p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-teal-600 bg-teal-50 dark:bg-teal-900/20 dark:text-teal-400 px-2 py-1 rounded-lg">
                            <ArrowUpRight size={11} /> +6.3%
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <BarChart data={txnTrend} barSize={24}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <Tooltip formatter={(v: any) => [v, 'Transactions']} />
                            <Bar isAnimationActive={false} dataKey="count" name="count" radius={[4, 4, 0, 0]}>
                                {txnTrend.map((_, i) => (
                                    <Cell key={i} fill={i === txnTrend.length - 1 ? '#0d9488' : '#e2f8f6'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Compliance Health */}
                <WCard delay={0.22} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Compliance & Risk Snapshot</p>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { l: 'All Holders Verified', v: `${ACCOUNTS.filter(a => a.holders.every(h => h.kycStatus === 'Verified')).length}/${ACCOUNTS.length}`, c: 'text-emerald-600 dark:text-emerald-400' },
                            { l: 'Has Legal Dispute', v: `${disputed} account(s)`, c: 'text-red-600 dark:text-red-400' },
                            { l: 'Nominee Registered', v: `${ACCOUNTS.filter(a => a.nomineeAdded).length}/${ACCOUNTS.length}`, c: 'text-teal-600 dark:text-teal-400' },
                            { l: 'Auto-Frozen', v: `${frozen} account(s)`, c: 'text-sky-600 dark:text-sky-400' },
                            { l: 'High-Value (>1Cr)', v: `${ACCOUNTS.filter(a => a.balance >= 10000000).length} accs`, c: 'text-indigo-600 dark:text-indigo-400' },
                            { l: 'Avg Account Balance', v: fmt(totalAUM / ACCOUNTS.length), c: 'text-slate-700 dark:text-slate-300' },
                        ].map(item => (
                            <div key={item.l} className="p-3 rounded-xl bg-slate-50/70 dark:bg-neutral-800/60 border border-slate-100 dark:border-neutral-700/50">
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight">{item.l}</p>
                                <p className={cn('text-sm font-bold mt-1', item.c)}>{item.v}</p>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Joint Accounts Table ────────────────────────────────────────── */}
            <WCard delay={0.24} className="overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search holder, ID, branch..." className="pl-8 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400/30 transition-all w-52" />
                        </div>
                        <select value={statusFil} onChange={e => { setStatusFil(e.target.value as any); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-400/30 transition-all">
                            <option value="All">All Status</option>
                            {(['Active', 'Dormant', 'Frozen', 'Disputed', 'Closed'] as JointStatus[]).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <select value={modeFil} onChange={e => { setModeFil(e.target.value); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-400/30 transition-all">
                            <option value="All">All Modes</option>
                            {(['Either or Survivor', 'Jointly', 'Anyone or Survivor', 'Former or Survivor'] as OperationMode[]).map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0">{filtered.length} joint accounts</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-50 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-800/30">
                                <th className="text-left pl-5 pt-3 pb-3"><span className="text-[10px] font-medium text-slate-400">Primary Holder</span></th>
                                <SortTh field="id" label="Account ID" />
                                <SortTh field="baseType" label="Base Type" />
                                <th className="text-[10px] font-medium text-slate-400 pb-3 pr-4 whitespace-nowrap">Holders</th>
                                <SortTh field="operationMode" label="Mode" />
                                <SortTh field="balance" label="Balance" />
                                <SortTh field="status" label="Status" />
                                <SortTh field="lastTxn" label="Last Txn" />
                                <th className="text-[10px] font-medium text-slate-400 pb-3 pr-4">Flags</th>
                                <th className="pb-3 pr-5" />
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((a, i) => {
                                const primary = a.holders.find(h => h.isPrimary)!;
                                const st = STATUS_CFG[a.status];
                                const isExpanded = expandedId === a.id;
                                const allKycOk = a.holders.every(h => h.kycStatus === 'Verified');
                                return (
                                    <React.Fragment key={a.id}>
                                        <tr
                                            className="border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/60 dark:hover:bg-neutral-800/30 transition-colors group">
                                            <td className="pl-5 py-3.5">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-8 h-8 rounded-xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-700 dark:text-teal-400 text-[10px] font-bold flex-shrink-0">
                                                        {primary.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-800 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors cursor-pointer" onClick={() => setSelected(a)}>{primary.name}</p>
                                                        <p className="text-[10px] text-slate-400">{a.branch} · {a.ifsc}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <span className="text-xs font-mono text-slate-700 dark:text-slate-300">{a.id}</span>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', BASE_BADGE[a.baseType])}>{a.baseType}</span>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <button onClick={() => setExpandedId(isExpanded ? null : a.id)} className="flex items-center gap-1 text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline">
                                                    <Users size={11} /> {a.holders.length} holders {isExpanded ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
                                                </button>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg truncate max-w-[120px] block', MODE_COLOR[a.operationMode])}>{a.operationMode}</span>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <p className="text-xs font-bold text-slate-800 dark:text-white">{fmt(a.balance)}</p>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', st.dot)} />
                                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', st.badge)}>{a.status}</span>
                                                </div>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <p className="text-[10px] text-slate-400">{a.lastTxn}</p>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <div className="flex items-center gap-1">
                                                    {a.hasDispute && <span title="Legal Dispute" className="w-4 h-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center"><AlertTriangle size={9} className="text-red-600" /></span>}
                                                    {!a.nomineeAdded && <span title="No Nominee" className="w-4 h-4 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center"><Shield size={9} className="text-orange-500" /></span>}
                                                    {!allKycOk && <span title="KYC Pending" className="w-4 h-4 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center"><Clock size={9} className="text-amber-600" /></span>}
                                                    {a.hasDispute === false && a.nomineeAdded && allKycOk && <CheckCircle2 size={12} className="text-emerald-500" />}
                                                </div>
                                            </td>
                                            <td className="pr-5 py-3.5">
                                                <button onClick={() => setSelected(a)} className="p-1.5 rounded-lg hover:bg-teal-50 dark:hover:bg-teal-900/20 text-slate-400 hover:text-teal-600 transition-colors opacity-0 group-hover:opacity-100">
                                                    <Eye size={13} />
                                                </button>
                                            </td>
                                        </tr>

                                        {/* ── Expandable Holder Details ──── */}
                                        <AnimatePresence>
                                            {isExpanded && (
                                                <tr key={`${a.id}-exp`}>
                                                    <td colSpan={10} className="px-5 pb-4 pt-0 bg-slate-50/40 dark:bg-neutral-800/20">
                                                        <div className="flex flex-wrap gap-3 pt-3 border-t border-slate-100 dark:border-neutral-800">
                                                            {a.holders.map((h, hi) => (
                                                                <div key={hi} className="flex items-center gap-3 bg-white dark:bg-neutral-900 rounded-xl border border-slate-100 dark:border-neutral-800 px-4 py-3 shadow-sm min-w-[200px]">
                                                                    <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-700 dark:text-teal-400 text-[10px] font-bold">
                                                                        {h.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                                                    </div>
                                                                    <div>
                                                                        <div className="flex items-center gap-1.5">
                                                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{h.name}</p>
                                                                            {h.isPrimary && <span className="text-[9px] font-bold bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-400 px-1.5 py-0.5 rounded-md">Primary</span>}
                                                                        </div>
                                                                        <p className="text-[10px] text-slate-400">{h.relation} · {h.mobile}</p>
                                                                        <p className={cn('text-[10px] font-semibold mt-0.5', KYC_COLOR[h.kycStatus])}>KYC: {h.kycStatus}</p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                            <div className="flex items-center gap-3 bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-700 px-4 py-3 min-w-[160px]">
                                                                <div>
                                                                    <p className="text-[10px] text-slate-400">Nominee Added</p>
                                                                    <p className={cn('text-xs font-bold', a.nomineeAdded ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400')}>{a.nomineeAdded ? 'Yes' : 'No'}</p>
                                                                    <p className="text-[10px] text-slate-400 mt-1">Dispute Status</p>
                                                                    <p className={cn('text-xs font-bold', a.hasDispute ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400')}>{a.hasDispute ? 'Active Dispute' : 'Clear'}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </AnimatePresence>
                                    </React.Fragment>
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
                            <button key={n} onClick={() => setPage(n)} className={cn('w-7 h-7 text-xs font-semibold rounded-lg transition-colors', n === page ? 'bg-teal-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{n}</button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors">Next</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
