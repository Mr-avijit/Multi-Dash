import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Building2, Search, RefreshCw, Download, Plus,
    ChevronDown, ChevronUp, TrendingUp, TrendingDown,
    CheckCircle2, AlertTriangle, Lock, Activity,
    BadgeIndianRupee, Wallet, Eye, CreditCard,
    Banknote, BarChart3, ArrowUpRight, ArrowDownRight, Shield
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import CustomerDetail, { type Customer } from './CustomerDetail';
import OnboardCustomer from './OnboardCustomer';

// ─── Types ───────────────────────────────────────────────────────────────────
type AccStatus = 'Active' | 'Dormant' | 'Frozen' | 'Overdrawn' | 'Closed';
type BizType = 'Sole Proprietorship' | 'Partnership' | 'Pvt Ltd' | 'LLP' | 'Public Ltd' | 'Individual';

interface CurrentAccount {
    id: string; holder: string; cif: string; mobile: string; branch: string;
    balance: number; odLimit: number; odUsed: number; turnover: number;
    status: AccStatus; kycStatus: string; opened: string; lastTxn: string;
    ifsc: string; bizType: BizType; gstNo: string; rm: string; chequeBook: boolean;
    monthlyTxnCount: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const ACCOUNTS: CurrentAccount[] = [
    { id: 'CUR-7001001', holder: 'Patel Traders Pvt Ltd', cif: 'CIF-B0041', mobile: '98765 00001', branch: 'Mumbai BKC', balance: 1845000, odLimit: 2000000, odUsed: 0, turnover: 85000000, status: 'Active', kycStatus: 'Verified', opened: '10 Jan 2018', lastTxn: '28 Feb 2026', ifsc: 'FINB0001001', bizType: 'Pvt Ltd', gstNo: '27AААPA0000A1Z1', rm: 'Suresh Mehta', chequeBook: true, monthlyTxnCount: 342 },
    { id: 'CUR-7001002', holder: 'Sharma & Sons Partnership', cif: 'CIF-B0089', mobile: '91234 00002', branch: 'Delhi Connaught Place', balance: 620000, odLimit: 1000000, odUsed: 380000, turnover: 32000000, status: 'Active', kycStatus: 'Verified', opened: '05 Apr 2019', lastTxn: '27 Feb 2026', ifsc: 'FINB0001002', bizType: 'Partnership', gstNo: '07BBBPB0000B1Z2', rm: 'Anjali Kapoor', chequeBook: true, monthlyTxnCount: 187 },
    { id: 'CUR-7001003', holder: 'Reddy Agro Industries LLP', cif: 'CIF-B0134', mobile: '87654 00003', branch: 'Hyderabad Jubilee Hills', balance: 3200000, odLimit: 5000000, odUsed: 0, turnover: 220000000, status: 'Active', kycStatus: 'Verified', opened: '22 Aug 2015', lastTxn: '28 Feb 2026', ifsc: 'FINB0001003', bizType: 'LLP', gstNo: '36CCCPC0000C1Z3', rm: 'Vikram Rao', chequeBook: true, monthlyTxnCount: 521 },
    { id: 'CUR-7001004', holder: 'Mehta Consulting', cif: 'CIF-B0201', mobile: '98000 00004', branch: 'Bangalore Koramangala', balance: -145000, odLimit: 500000, odUsed: 145000, turnover: 8500000, status: 'Overdrawn', kycStatus: 'Verified', opened: '14 Feb 2021', lastTxn: '25 Feb 2026', ifsc: 'FINB0001004', bizType: 'Individual', gstNo: '29DDDPD0000D1Z4', rm: 'Priya Nair', chequeBook: false, monthlyTxnCount: 64 },
    { id: 'CUR-7001005', holder: 'Gupta Steel Works Pvt Ltd', cif: 'CIF-B0278', mobile: '77800 00005', branch: 'Pune Viman Nagar', balance: 9800000, odLimit: 10000000, odUsed: 0, turnover: 540000000, status: 'Active', kycStatus: 'Verified', opened: '03 Nov 2012', lastTxn: '28 Feb 2026', ifsc: 'FINB0001005', bizType: 'Pvt Ltd', gstNo: '27EEEPE0000E1Z5', rm: 'Rajesh Shankar', chequeBook: true, monthlyTxnCount: 892 },
    { id: 'CUR-7001006', holder: 'Iyer & Associates', cif: 'CIF-B0341', mobile: '98451 00006', branch: 'Chennai Anna Nagar', balance: 290000, odLimit: 500000, odUsed: 0, turnover: 12000000, status: 'Active', kycStatus: 'KYC Due', opened: '18 Sep 2020', lastTxn: '20 Feb 2026', ifsc: 'FINB0001006', bizType: 'Sole Proprietorship', gstNo: '33FFFPF0000F1Z6', rm: 'Kavitha Rajan', chequeBook: true, monthlyTxnCount: 98 },
    { id: 'CUR-7001007', holder: 'Khan Motors Ltd', cif: 'CIF-B0412', mobile: '99800 00007', branch: 'Lucknow Hazratganj', balance: 1450000, odLimit: 2000000, odUsed: 550000, turnover: 78000000, status: 'Active', kycStatus: 'Verified', opened: '30 Jun 2017', lastTxn: '27 Feb 2026', ifsc: 'FINB0001007', bizType: 'Public Ltd', gstNo: '09GGGPG0000G1Z7', rm: 'Fahad Siddiqui', chequeBook: true, monthlyTxnCount: 276 },
    { id: 'CUR-7001008', holder: 'Joshi Pharma Supplies', cif: 'CIF-B0489', mobile: '87012 00008', branch: 'Nagpur Sitabuldi', balance: 65000, odLimit: 200000, odUsed: 0, turnover: 5400000, status: 'Dormant', kycStatus: 'Verified', opened: '25 Mar 2019', lastTxn: '10 Sep 2025', ifsc: 'FINB0001008', bizType: 'Sole Proprietorship', gstNo: '27HHHPH0000H1Z8', rm: 'Deepa Iyer', chequeBook: false, monthlyTxnCount: 3 },
    { id: 'CUR-7001009', holder: 'Verma Infrastructure Pvt Ltd', cif: 'CIF-B0562', mobile: '91028 00009', branch: 'Kolkata Salt Lake', balance: 28500000, odLimit: 50000000, odUsed: 0, turnover: 1200000000, status: 'Active', kycStatus: 'Verified', opened: '14 Dec 2010', lastTxn: '28 Feb 2026', ifsc: 'FINB0001009', bizType: 'Pvt Ltd', gstNo: '19IIIP10000I1Z9', rm: 'Tanmay Bose', chequeBook: true, monthlyTxnCount: 1240 },
    { id: 'CUR-7001010', holder: 'Nair Exports & Imports LLP', cif: 'CIF-B0634', mobile: '96321 00010', branch: 'Kochi Marine Drive', balance: 4700000, odLimit: 8000000, odUsed: 1200000, turnover: 320000000, status: 'Active', kycStatus: 'Verified', opened: '08 Feb 2016', lastTxn: '28 Feb 2026', ifsc: 'FINB0001010', bizType: 'LLP', gstNo: '32JJJPJ0000J1Z0', rm: 'Sreeja Pillai', chequeBook: true, monthlyTxnCount: 408 },
    { id: 'CUR-7001011', holder: 'Chopra Textiles', cif: 'CIF-B0701', mobile: '98120 00011', branch: 'Surat Ring Road', balance: 250000, odLimit: 1000000, odUsed: 750000, turnover: 42000000, status: 'Overdrawn', kycStatus: 'AML Flag', opened: '19 May 2018', lastTxn: '22 Feb 2026', ifsc: 'FINB0001011', bizType: 'Partnership', gstNo: '24KKKKK0000K1Z1', rm: 'Mohit Jain', chequeBook: true, monthlyTxnCount: 155 },
    { id: 'CUR-7001012', holder: 'Anand IT Solutions Pvt Ltd', cif: 'CIF-B0778', mobile: '77812 00012', branch: 'Bangalore Electronic City', balance: 7200000, odLimit: 5000000, odUsed: 0, turnover: 185000000, status: 'Active', kycStatus: 'Verified', opened: '22 Jan 2014', lastTxn: '28 Feb 2026', ifsc: 'FINB0001012', bizType: 'Pvt Ltd', gstNo: '29LLLPL0000L1Z2', rm: 'Ramya Gopal', chequeBook: true, monthlyTxnCount: 634 },
];

// ─── Chart Data ───────────────────────────────────────────────────────────────
const aumTrend = [
    { month: 'Sep', balance: 58.2 }, { month: 'Oct', balance: 61.8 }, { month: 'Nov', balance: 59.4 },
    { month: 'Dec', balance: 65.7 }, { month: 'Jan', balance: 68.1 }, { month: 'Feb', balance: 74.3 },
];
const txnVolume = [
    { month: 'Sep', credits: 312, debits: 298 }, { month: 'Oct', credits: 341, debits: 319 },
    { month: 'Nov', credits: 328, debits: 305 }, { month: 'Dec', credits: 389, debits: 362 },
    { month: 'Jan', credits: 402, debits: 374 }, { month: 'Feb', credits: 445, debits: 418 },
];
const odUtilization = [
    { month: 'Sep', utilized: 28 }, { month: 'Oct', utilized: 32 }, { month: 'Nov', utilized: 35 },
    { month: 'Dec', utilized: 29 }, { month: 'Jan', utilized: 38 }, { month: 'Feb', utilized: 42 },
];
const bizTypeDistrib = [
    { name: 'Pvt Ltd', value: 42, color: '#6366f1' },
    { name: 'LLP', value: 18, color: '#0ea5e9' },
    { name: 'Sole Prop.', value: 20, color: '#10b981' },
    { name: 'Partnership', value: 12, color: '#f97316' },
    { name: 'Public Ltd', value: 5, color: '#8b5cf6' },
    { name: 'Individual', value: 3, color: '#ec4899' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fd = (delay = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay } });

function WCard({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
    return (
        <div {...fd(delay)} className={cn('bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm shadow-slate-200/50 dark:shadow-none hover:shadow-md hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/40 transition-all duration-300', className)}>
            {children}
        </div>
    );
}

const STATUS_CFG: Record<AccStatus, { dot: string; badge: string; label: string }> = {
    'Active': { dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', label: 'Active' },
    'Dormant': { dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', label: 'Dormant' },
    'Frozen': { dot: 'bg-sky-500', badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', label: 'Frozen' },
    'Overdrawn': { dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', label: 'Overdrawn' },
    'Closed': { dot: 'bg-slate-400', badge: 'bg-slate-50 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', label: 'Closed' },
};

const BIZ_COLOR: Record<string, string> = {
    'Pvt Ltd': 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400',
    'LLP': 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
    'Sole Proprietorship': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    'Partnership': 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
    'Public Ltd': 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400',
    'Individual': 'bg-pink-50 text-pink-700 dark:bg-pink-900/20 dark:text-pink-400',
};

function fmt(n: number) {
    if (Math.abs(n) >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`;
    if (Math.abs(n) >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    return `₹${n.toLocaleString('en-IN')}`;
}

function toCustomer(a: CurrentAccount): Customer {
    return {
        id: a.cif, name: a.holder, type: 'Corporate',
        segment: a.turnover >= 100000000 ? 'HNI' : 'Business',
        city: a.branch.split(' ')[0], accounts: 1, balance: a.balance, loans: 0, cards: 0,
        kycStatus: a.kycStatus === 'Verified' ? 'Verified' : 'Pending',
        risk: a.status === 'Overdrawn' || a.kycStatus === 'AML Flag' ? 'High' : 'Low',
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
                <p key={p.name} style={{ color: p.color }} className="font-medium">
                    {p.name}: {typeof p.value === 'number' && p.value > 100 ? `${p.value} txns` : p.value > 10 ? `₹${p.value}Cr` : `${p.value}%`}
                </p>
            ))}
        </div>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CurrentAccounts() {
    const [search, setSearch] = useState('');
    const [statusFil, setStatusFil] = useState<'All' | AccStatus>('All');
    const [bizFil, setBizFil] = useState('All');
    const [sort, setSort] = useState<keyof CurrentAccount>('balance');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<CurrentAccount | null>(null);
    const [view, setView] = useState<'list' | 'new'>('list');
    const [refreshing, setRefreshing] = useState(false);
    const PAGE = 8;

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        let r = ACCOUNTS.filter(a =>
            (statusFil === 'All' || a.status === statusFil) &&
            (bizFil === 'All' || a.bizType === bizFil) &&
            (!q || a.holder.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) ||
                a.cif.toLowerCase().includes(q) || a.branch.toLowerCase().includes(q))
        );
        return [...r].sort((a, b) => {
            const av = a[sort] as any, bv = b[sort] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, statusFil, bizFil, sort, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE));
    const hs = (k: keyof CurrentAccount) => { if (sort === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setSortDir('desc'); } };
    const doRefresh = () => { setRefreshing(true); setSearch(''); setStatusFil('All'); setBizFil('All'); setPage(1); setTimeout(() => setRefreshing(false), 800); };

    // KPIs
    const active = ACCOUNTS.filter(a => a.status === 'Active').length;
    const overdrawn = ACCOUNTS.filter(a => a.status === 'Overdrawn').length;
    const dormant = ACCOUNTS.filter(a => a.status === 'Dormant').length;
    const frozen = ACCOUNTS.filter(a => a.status === 'Frozen').length;
    const totalBal = ACCOUNTS.reduce((s, a) => s + Math.max(a.balance, 0), 0);
    const totalOD = ACCOUNTS.reduce((s, a) => s + a.odLimit, 0);
    const odUsed = ACCOUNTS.reduce((s, a) => s + a.odUsed, 0);
    const totalTxn = ACCOUNTS.reduce((s, a) => s + a.monthlyTxnCount, 0);

    // Guards
    if (view === 'new') return <OnboardCustomer onBack={() => setView('list')} />;
    if (selected) return <CustomerDetail customer={toCustomer(selected)} onBack={() => setSelected(null)} />;

    const SortTh = ({ field, label }: { field: keyof CurrentAccount; label: string }) => (
        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4 cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors whitespace-nowrap" onClick={() => hs(field)}>
            <span className="flex items-center gap-1">{label}
                {sort === field ? (sortDir === 'desc' ? <ChevronDown size={10} /> : <ChevronUp size={10} />) : null}
            </span>
        </th>
    );

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ──────────────────────────────────────────────────────── */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Account Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center">
                            <Building2 size={19} className="text-sky-600 dark:text-sky-400" />
                        </div>
                        Current / Checking Accounts
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Business · Corporate · Sole Proprietors · LLP · Partnerships</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={doRefresh} className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} /> Refresh
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Export
                    </button>
                    <button onClick={() => setView('new')} className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-sky-600 hover:bg-sky-700 text-white transition-colors shadow-sm shadow-sky-200 dark:shadow-none">
                        <Plus size={13} /> New Account
                    </button>
                </div>
            </div>

            {/* ── KPI Cards ───────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
                {[
                    { l: 'Total Accounts', v: ACCOUNTS.length, icon: <Building2 size={15} />, col: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', sub: 'All current accs' },
                    { l: 'Active', v: active, icon: <CheckCircle2 size={15} />, col: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', sub: 'Operational' },
                    { l: 'Overdrawn', v: overdrawn, icon: <AlertTriangle size={15} />, col: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400', sub: 'OD utilized' },
                    { l: 'Dormant', v: dormant, icon: <Activity size={15} />, col: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', sub: 'Low activity' },
                    { l: 'Frozen', v: frozen, icon: <Lock size={15} />, col: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400', sub: 'Compliance hold' },
                    { l: 'Total AUM', v: fmt(totalBal), icon: <BadgeIndianRupee size={15} />, col: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', sub: 'Aggregate balance' },
                    { l: 'Total OD Limit', v: fmt(totalOD), icon: <CreditCard size={15} />, col: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', sub: 'Sanctioned OD pool' },
                    { l: 'Monthly Txns', v: totalTxn.toLocaleString(), icon: <BarChart3 size={15} />, col: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', sub: 'Feb 2026' },
                ].map((k, i) => (
                    <WCard key={k.l} delay={0.05 + i * 0.035} className="p-4">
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
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Balance AUM Trend</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">₹74.3 Cr</p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-1 rounded-lg">
                            <TrendingUp size={11} /> +9.1%
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <AreaChart data={aumTrend}>
                            <defs>
                                <linearGradient id="curAUM" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                            <Tooltip content={<ChartTip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="balance" name="AUM" stroke="#0ea5e9" strokeWidth={2} fill="url(#curAUM)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Transaction Volume */}
                <WCard delay={0.16} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Transaction Volume</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Feb: 445 credits · 418 debits</p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-sky-600 bg-sky-50 dark:bg-sky-900/20 dark:text-sky-400 px-2 py-1 rounded-lg">
                            <TrendingUp size={11} /> +10.7%
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <BarChart data={txnVolume} barSize={9} barGap={2}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <Tooltip content={<ChartTip />} />
                            <Bar isAnimationActive={false} dataKey="credits" name="Credits" fill="#10b981" radius={[3, 3, 0, 0]} />
                            <Bar isAnimationActive={false} dataKey="debits" name="Debits" fill="#f97316" radius={[3, 3, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Business Type Distribution */}
                <WCard delay={0.18} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Business Type Distribution</p>
                    <div className="flex items-center gap-4">
                        <ResponsiveContainer width={110} height={110}>
                            <PieChart>
                                <Pie isAnimationActive={false} data={bizTypeDistrib} cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={2} dataKey="value">
                                    {bizTypeDistrib.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex-1 space-y-1.5">
                            {bizTypeDistrib.map(t => (
                                <div key={t.name} className="flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
                                        <span className="text-slate-500 dark:text-slate-400">{t.name}</span>
                                    </div>
                                    <span className="font-semibold text-slate-800 dark:text-white">{t.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </WCard>
            </div>

            {/* ── Charts Row 2 ─────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* OD Utilization */}
                <WCard delay={0.20} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Overdraft (OD) Utilization %</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                                42% <span className="text-sm font-semibold text-orange-500">{fmt(odUsed)} of {fmt(totalOD)}</span>
                            </p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-50 dark:bg-orange-900/20 dark:text-orange-400 px-2 py-1 rounded-lg">
                            <TrendingUp size={11} /> +10.5%
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={100}>
                        <LineChart data={odUtilization}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                            <Tooltip formatter={(v: any) => [`${v}%`, 'OD Utilized']} />
                            <Line isAnimationActive={false} type="monotone" dataKey="utilized" stroke="#f97316" strokeWidth={2.5} dot={{ fill: '#f97316', r: 3 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Portfolio Health */}
                <WCard delay={0.22} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Portfolio Health & Risk Metrics</p>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { l: 'Avg Account Balance', v: fmt(totalBal / ACCOUNTS.length), c: 'text-sky-600 dark:text-sky-400' },
                            { l: 'OD Utilization Rate', v: `${((odUsed / totalOD) * 100).toFixed(0)}%`, c: 'text-orange-600 dark:text-orange-400' },
                            { l: 'Overdrawn Accounts', v: `${overdrawn} of ${ACCOUNTS.length}`, c: 'text-red-600 dark:text-red-400' },
                            { l: 'Cheque Book Issued', v: `${ACCOUNTS.filter(a => a.chequeBook).length}/${ACCOUNTS.length}`, c: 'text-indigo-600 dark:text-indigo-400' },
                            { l: 'KYC Compliant', v: `${ACCOUNTS.filter(a => a.kycStatus === 'Verified').length}/${ACCOUNTS.length}`, c: 'text-emerald-600 dark:text-emerald-400' },
                            { l: 'AML Flagged', v: `${ACCOUNTS.filter(a => a.kycStatus === 'AML Flag').length} acc(s)`, c: 'text-red-600 dark:text-red-400' },
                        ].map(item => (
                            <div key={item.l} className="p-3 rounded-xl bg-slate-50/70 dark:bg-neutral-800/60 border border-slate-100 dark:border-neutral-700/50">
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight">{item.l}</p>
                                <p className={cn('text-sm font-bold mt-1', item.c)}>{item.v}</p>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Account Table ────────────────────────────────────────────────── */}
            <WCard delay={0.24} className="overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search holder, ID, branch..." className="pl-8 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30 transition-all w-52" />
                        </div>
                        <select value={statusFil} onChange={e => { setStatusFil(e.target.value as any); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400/30 transition-all">
                            <option value="All">All Status</option>
                            {(['Active', 'Overdrawn', 'Dormant', 'Frozen', 'Closed'] as AccStatus[]).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <select value={bizFil} onChange={e => { setBizFil(e.target.value); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400/30 transition-all">
                            <option value="All">All Biz Types</option>
                            {(['Sole Proprietorship', 'Partnership', 'Pvt Ltd', 'LLP', 'Public Ltd', 'Individual'] as BizType[]).map(b => <option key={b} value={b}>{b}</option>)}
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
                                <SortTh field="bizType" label="Biz Type" />
                                <SortTh field="branch" label="Branch" />
                                <SortTh field="balance" label="Balance" />
                                <SortTh field="odLimit" label="OD Limit" />
                                <SortTh field="odUsed" label="OD Used" />
                                <SortTh field="monthlyTxnCount" label="Txns/Mo" />
                                <SortTh field="status" label="Status" />
                                <th className="text-[10px] font-medium text-slate-400 pb-3 pr-4">KYC</th>
                                <th className="pb-3 pr-5" />
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((a, i) => {
                                const st = STATUS_CFG[a.status];
                                const odPct = a.odLimit > 0 ? (a.odUsed / a.odLimit) * 100 : 0;
                                return (
                                    <tr key={a.id}
                                        onClick={() => setSelected(a)}
                                        className="border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/60 dark:hover:bg-neutral-800/30 cursor-pointer transition-colors group">
                                        <td className="pl-5 py-3.5">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center text-sky-700 dark:text-sky-400 text-xs font-bold flex-shrink-0">
                                                    <Building2 size={14} />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">{a.holder}</p>
                                                    <p className="text-[10px] text-slate-400">{a.cif} · {a.mobile}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className="text-xs font-mono text-slate-700 dark:text-slate-300">{a.id}</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', BIZ_COLOR[a.bizType] ?? 'bg-slate-100 text-slate-600')}>
                                                {a.bizType === 'Sole Proprietorship' ? 'Sole Prop.' : a.bizType}
                                            </span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs text-slate-600 dark:text-slate-400">{a.branch}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className={cn('text-xs font-bold', a.balance < 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-800 dark:text-white')}>
                                                {fmt(a.balance)}
                                            </p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs text-orange-600 dark:text-orange-400 font-semibold">{fmt(a.odLimit)}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <div>
                                                <p className={cn('text-xs font-semibold', a.odUsed > 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-400')}>{a.odUsed > 0 ? fmt(a.odUsed) : '—'}</p>
                                                {a.odUsed > 0 && (
                                                    <div className="w-16 h-1 bg-slate-100 dark:bg-neutral-700 rounded-full mt-1">
                                                        <div className="h-full rounded-full bg-red-400" style={{ width: `${Math.min(odPct, 100)}%` }} />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.monthlyTxnCount.toLocaleString()}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <div className="flex items-center gap-1.5">
                                                <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', st.dot)} />
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', st.badge)}>{st.label}</span>
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold', a.kycStatus === 'Verified' ? 'text-emerald-600 dark:text-emerald-400' : a.kycStatus === 'AML Flag' ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400')}>
                                                {a.kycStatus}
                                            </span>
                                        </td>
                                        <td className="pr-5 py-3.5">
                                            <button className="p-1.5 rounded-lg hover:bg-sky-50 dark:hover:bg-sky-900/20 text-slate-400 hover:text-sky-600 transition-colors opacity-0 group-hover:opacity-100">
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
                            <button key={n} onClick={() => setPage(n)} className={cn('w-7 h-7 text-xs font-semibold rounded-lg transition-colors', n === page ? 'bg-sky-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{n}</button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors">Next</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
