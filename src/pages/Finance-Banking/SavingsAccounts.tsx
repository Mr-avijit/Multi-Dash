import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    PiggyBank, Search, RefreshCw, Download, Plus, Filter,
    ChevronDown, ChevronUp, TrendingUp, TrendingDown,
    CheckCircle2, AlertTriangle, Clock, Lock,
    ArrowUpRight, BadgeIndianRupee, Users, Activity,
    Eye, MoreHorizontal, Wallet, Banknote, Star
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import CustomerDetail, { type Customer } from './CustomerDetail';
import OnboardCustomer from './OnboardCustomer';

// ─── Types ───────────────────────────────────────────────────────────────────
type AccStatus = 'Active' | 'Dormant' | 'Frozen' | 'Zero Balance';

interface SavingsAccount {
    id: string; holder: string; cif: string; mobile: string;
    branch: string; balance: number; interestRate: number;
    minBalance: number; status: AccStatus; kycStatus: string;
    opened: string; lastTxn: string; ifsc: string;
    savingsType: 'Regular' | 'Premium' | 'Senior' | 'Student' | 'NRI' | 'Women';
    autoSweep: boolean; rm: string;
}

// ─── Mock Data ───────────────────────────────────────────────────────────────
const ACCOUNTS: SavingsAccount[] = [
    { id: 'SAV-8001001', holder: 'Ramesh Gupta', cif: 'CIF-00291', mobile: '98765 43210', branch: 'Mumbai Main', balance: 284500, interestRate: 3.5, minBalance: 10000, status: 'Active', kycStatus: 'Verified', opened: '12 Jan 2020', lastTxn: '28 Feb 2026', ifsc: 'FINB0001001', savingsType: 'Regular', autoSweep: true, rm: 'Neha Sharma' },
    { id: 'SAV-8001002', holder: 'Sunita Verma', cif: 'CIF-00342', mobile: '98712 34567', branch: 'Pune Camp', balance: 542000, interestRate: 3.5, minBalance: 10000, status: 'Active', kycStatus: 'Verified', opened: '05 Mar 2018', lastTxn: '27 Feb 2026', ifsc: 'FINB0001002', savingsType: 'Premium', autoSweep: true, rm: 'Rajesh Kumar' },
    { id: 'SAV-8001003', holder: 'Arun Mehta', cif: 'CIF-00398', mobile: '99800 11223', branch: 'Delhi CP', balance: 18200, interestRate: 3.5, minBalance: 5000, status: 'Active', kycStatus: 'Verified', opened: '20 Jun 2021', lastTxn: '25 Feb 2026', ifsc: 'FINB0001003', savingsType: 'Regular', autoSweep: false, rm: 'Priya Singh' },
    { id: 'SAV-8001004', holder: 'Priya Nair', cif: 'CIF-00451', mobile: '87654 32109', branch: 'Bangalore MG', balance: 0, interestRate: 3.5, minBalance: 10000, status: 'Zero Balance', kycStatus: 'Pending', opened: '15 Aug 2019', lastTxn: '10 Jan 2026', ifsc: 'FINB0001004', savingsType: 'Women', autoSweep: false, rm: 'Kiran Rao' },
    { id: 'SAV-8001005', holder: 'Vikram Joshi', cif: 'CIF-00512', mobile: '91234 56780', branch: 'Chennai T-Nagar', balance: 1250000, interestRate: 3.75, minBalance: 25000, status: 'Active', kycStatus: 'Verified', opened: '02 Feb 2016', lastTxn: '28 Feb 2026', ifsc: 'FINB0001005', savingsType: 'Premium', autoSweep: true, rm: 'Suresh Patel' },
    { id: 'SAV-8001006', holder: 'Kavitha Reddy', cif: 'CIF-00589', mobile: '98451 23670', branch: 'Hyderabad Jubilee', balance: 89000, interestRate: 4.0, minBalance: 10000, status: 'Active', kycStatus: 'Verified', opened: '30 Nov 2022', lastTxn: '26 Feb 2026', ifsc: 'FINB0001006', savingsType: 'Senior', autoSweep: false, rm: 'Anjali Desai' },
    { id: 'SAV-8001007', holder: 'Mohammed Irfan', cif: 'CIF-00634', mobile: '98989 78901', branch: 'Lucknow Hazratganj', balance: 34500, interestRate: 3.5, minBalance: 5000, status: 'Dormant', kycStatus: 'KYC Due', opened: '11 Apr 2020', lastTxn: '15 Jun 2025', ifsc: 'FINB0001007', savingsType: 'Regular', autoSweep: false, rm: 'Mohit Agarwal' },
    { id: 'SAV-8001008', holder: 'Sneha Patil', cif: 'CIF-00701', mobile: '77812 34560', branch: 'Nagpur Sitabuldi', balance: 12300, interestRate: 3.5, minBalance: 1000, status: 'Active', kycStatus: 'Verified', opened: '22 Sep 2023', lastTxn: '27 Feb 2026', ifsc: 'FINB0001008', savingsType: 'Student', autoSweep: false, rm: 'Deepa Iyer' },
    { id: 'SAV-8001009', holder: 'Anand Krishnamurti', cif: 'CIF-00751', mobile: '91028 34567', branch: 'Coimbatore RS Puram', balance: 2830000, interestRate: 3.75, minBalance: 25000, status: 'Active', kycStatus: 'Verified', opened: '14 Dec 2014', lastTxn: '28 Feb 2026', ifsc: 'FINB0001009', savingsType: 'Premier', autoSweep: true, rm: 'Ramya Gopal' },
    { id: 'SAV-8001010', holder: 'Farah Sheikh', cif: 'CIF-00811', mobile: '96321 09876', branch: 'Mumbai BKC', balance: 450000, interestRate: 4.0, minBalance: 10000, status: 'Active', kycStatus: 'Verified', opened: '08 Mar 2021', lastTxn: '28 Feb 2026', ifsc: 'FINB0001010', savingsType: 'NRI', autoSweep: true, rm: 'Vivek Menon' },
    { id: 'SAV-8001011', holder: 'Ravi Shankar', cif: 'CIF-00874', mobile: '98120 56789', branch: 'Kolkata Park Street', balance: 5200, interestRate: 3.5, minBalance: 10000, status: 'Frozen', kycStatus: 'AML Flag', opened: '19 Jul 2019', lastTxn: '01 Dec 2025', ifsc: 'FINB0001011', savingsType: 'Regular', autoSweep: false, rm: 'Tanmay Roy' },
    { id: 'SAV-8001012', holder: 'Divya Menon', cif: 'CIF-00932', mobile: '87012 34567', branch: 'Kochi MG Road', balance: 178000, interestRate: 4.0, minBalance: 10000, status: 'Active', kycStatus: 'Verified', opened: '25 Jan 2022', lastTxn: '27 Feb 2026', ifsc: 'FINB0001012', savingsType: 'Senior', autoSweep: true, rm: 'Sreeja Pillai' },
];

// ─── Chart Data ──────────────────────────────────────────────────────────────
const balanceTrend = [
    { month: 'Sep', balance: 42.1 }, { month: 'Oct', balance: 44.8 }, { month: 'Nov', balance: 43.2 },
    { month: 'Dec', balance: 47.9 }, { month: 'Jan', balance: 49.4 }, { month: 'Feb', balance: 52.1 },
];
const monthlyInflow = [
    { month: 'Sep', deposits: 18.4, withdrawals: 15.2 }, { month: 'Oct', deposits: 21.2, withdrawals: 17.8 },
    { month: 'Nov', deposits: 19.8, withdrawals: 16.4 }, { month: 'Dec', deposits: 24.6, withdrawals: 19.1 },
    { month: 'Jan', deposits: 22.1, withdrawals: 18.6 }, { month: 'Feb', deposits: 26.4, withdrawals: 21.3 },
];
const typeDistrib = [
    { name: 'Regular', value: 38, color: '#6366f1' }, { name: 'Premium', value: 24, color: '#0ea5e9' },
    { name: 'Senior', value: 14, color: '#f97316' }, { name: 'Student', value: 10, color: '#10b981' },
    { name: 'NRI', value: 8, color: '#8b5cf6' }, { name: 'Women', value: 6, color: '#ec4899' },
];
const interestAccrual = [
    { month: 'Sep', accrued: 1.24 }, { month: 'Oct', accrued: 1.31 }, { month: 'Nov', accrued: 1.28 },
    { month: 'Dec', accrued: 1.42 }, { month: 'Jan', accrued: 1.38 }, { month: 'Feb', accrued: 1.56 },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fd = (delay = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay } });

function WCard({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
    return (
        <div {...fd(delay)} className={cn('bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm shadow-slate-200/50 dark:shadow-none hover:shadow-md hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/40 transition-all duration-300', className)}>
            {children}
        </div>
    );
}

const STATUS_CFG: Record<AccStatus, { label: string; dot: string; badge: string }> = {
    'Active': { label: 'Active', dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Dormant': { label: 'Dormant', dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
    'Frozen': { label: 'Frozen', dot: 'bg-sky-500', badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400' },
    'Zero Balance': { label: 'Zero Bal.', dot: 'bg-red-400', badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' },
};
const TYPE_COLOR: Record<string, string> = {
    Regular: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400',
    Premium: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
    Senior: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
    Student: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    NRI: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400',
    Women: 'bg-pink-50 text-pink-700 dark:bg-pink-900/20 dark:text-pink-400',
    Premier: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
};

function toCustomer(a: SavingsAccount): Customer {
    return {
        id: a.cif, name: a.holder, type: 'Individual', segment: a.savingsType === 'Premium' || a.savingsType === 'Premier' ? 'HNI' : 'Retail',
        city: a.branch.split(' ')[0], accounts: 1, balance: a.balance, loans: 0, cards: 1,
        kycStatus: a.kycStatus === 'Verified' ? 'Verified' : 'Pending', risk: a.status === 'Frozen' ? 'High' : 'Low',
        joinDate: a.opened, ltv: 0, status: a.status === 'Active' ? 'Active' : 'Inactive', manager: a.rm,
    };
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-100 dark:border-neutral-700 p-3 shadow-lg text-xs">
            <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">{label}</p>
            {payload.map((p: any) => (
                <p key={p.name} style={{ color: p.color }} className="font-medium">{p.name}: {typeof p.value === 'number' && p.value > 10 ? `₹${p.value}Cr` : `${p.value}%`}</p>
            ))}
        </div>
    );
};

// ─── Main Component ──────────────────────────────────────────────────────────
export default function SavingsAccounts() {
    const [search, setSearch] = useState('');
    const [statusFil, setStatusFil] = useState<'All' | AccStatus>('All');
    const [typeFil, setTypeFil] = useState('All');
    const [sort, setSort] = useState<keyof SavingsAccount>('balance');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<SavingsAccount | null>(null);
    const [view, setView] = useState<'list' | 'new'>('list');
    const [refreshing, setRefreshing] = useState(false);
    const PAGE = 8;

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        let r = ACCOUNTS.filter(a =>
            (statusFil === 'All' || a.status === statusFil) &&
            (typeFil === 'All' || a.savingsType === typeFil) &&
            (!q || a.holder.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.cif.toLowerCase().includes(q) || a.branch.toLowerCase().includes(q))
        );
        return [...r].sort((a, b) => {
            const av = a[sort] as any, bv = b[sort] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, statusFil, typeFil, sort, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE));
    const hs = (k: keyof SavingsAccount) => { if (sort === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setSortDir('desc'); } };
    const doRefresh = () => { setRefreshing(true); setSearch(''); setStatusFil('All'); setTypeFil('All'); setPage(1); setTimeout(() => setRefreshing(false), 800); };

    // KPI calculations
    const active = ACCOUNTS.filter(a => a.status === 'Active').length;
    const dormant = ACCOUNTS.filter(a => a.status === 'Dormant').length;
    const frozen = ACCOUNTS.filter(a => a.status === 'Frozen').length;
    const zeroBal = ACCOUNTS.filter(a => a.status === 'Zero Balance').length;
    const totalAUM = ACCOUNTS.reduce((s, a) => s + a.balance, 0);
    const avgBal = totalAUM / ACCOUNTS.length;
    const autoSweepCount = ACCOUNTS.filter(a => a.autoSweep).length;

    // Guards
    if (view === 'new') return <OnboardCustomer onBack={() => setView('list')} />;
    if (selected) return <CustomerDetail customer={toCustomer(selected)} onBack={() => setSelected(null)} />;

    const SortTh = ({ field, label }: { field: keyof SavingsAccount; label: string }) => (
        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4 cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors whitespace-nowrap" onClick={() => hs(field)}>
            <span className="flex items-center gap-1">{label}
                {sort === field ? (sortDir === 'desc' ? <ChevronDown size={10} /> : <ChevronUp size={10} />) : null}
            </span>
        </th>
    );

    return (
        <div className="space-y-6 pb-10">
            {/* ── Header ─────────────────────────────────────────────────────── */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Account Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center"><PiggyBank size={19} className="text-indigo-600 dark:text-indigo-400" /></div>
                        Savings Accounts
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Regular · Premium · Senior · Student · NRI · Women</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={doRefresh} className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} /> Refresh
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Export
                    </button>
                    <button onClick={() => setView('new')} className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                        <Plus size={13} /> New Account
                    </button>
                </div>
            </div>

            {/* ── KPI Cards ───────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
                {[
                    { l: 'Total Accounts', v: ACCOUNTS.length, icon: <PiggyBank size={16} />, col: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400', sub: 'All savings' },
                    { l: 'Active', v: active, icon: <CheckCircle2 size={16} />, col: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400', sub: 'Operational' },
                    { l: 'Dormant', v: dormant, icon: <Activity size={16} />, col: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400', sub: 'No recent txn' },
                    { l: 'Frozen', v: frozen, icon: <Lock size={16} />, col: 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400', sub: 'Compliance hold' },
                    { l: 'Zero Balance', v: zeroBal, icon: <AlertTriangle size={16} />, col: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400', sub: 'No funds' },
                    { l: 'Total AUM', v: `₹${(totalAUM / 10000000).toFixed(1)}Cr`, icon: <BadgeIndianRupee size={16} />, col: 'bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400', sub: 'Aggregate balance' },
                    { l: 'Auto-Sweep', v: `${autoSweepCount}/${ACCOUNTS.length}`, icon: <Wallet size={16} />, col: 'bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400', sub: 'FD sweep enabled' },
                ].map((k, i) => (
                    <WCard key={k.l} delay={0.05 + i * 0.04} className="p-4">
                        <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center mb-3', k.col)}>{k.icon}</div>
                        <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{k.v}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">{k.l}</p>
                        <p className="text-[10px] text-slate-300 dark:text-neutral-600 mt-0.5">{k.sub}</p>
                    </WCard>
                ))}
            </div>

            {/* ── Charts Row ──────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* AUM Trend */}
                <WCard delay={0.12} className="p-5 lg:col-span-1">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total AUM Trend</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">₹52.1 Cr</p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-1 rounded-lg">
                            <TrendingUp size={11} /> +5.5%
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <AreaChart data={balanceTrend}>
                            <defs>
                                <linearGradient id="savAUM" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.18} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="balance" name="AUM" stroke="#6366f1" strokeWidth={2} fill="url(#savAUM)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Deposits vs Withdrawals */}
                <WCard delay={0.14} className="p-5 lg:col-span-1">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Monthly Inflows vs Outflows</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Feb: ₹26.4Cr in · ₹21.3Cr out</p>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <BarChart data={monthlyInflow} barSize={10} barGap={2}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar isAnimationActive={false} dataKey="deposits" name="Deposits" fill="#10b981" radius={[3, 3, 0, 0]} />
                            <Bar isAnimationActive={false} dataKey="withdrawals" name="Withdrawals" fill="#f97316" radius={[3, 3, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Account Type Distribution */}
                <WCard delay={0.16} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Account Type Distribution</p>
                    <div className="flex items-center gap-4">
                        <ResponsiveContainer width={120} height={120}>
                            <PieChart>
                                <Pie isAnimationActive={false} data={typeDistrib} cx="50%" cy="50%" innerRadius={34} outerRadius={54} paddingAngle={2} dataKey="value">
                                    {typeDistrib.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex-1 space-y-1.5">
                            {typeDistrib.map(t => (
                                <div key={t.name} className="flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
                                        <span className="text-slate-600 dark:text-slate-400">{t.name}</span>
                                    </div>
                                    <span className="font-semibold text-slate-800 dark:text-white">{t.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </WCard>
            </div>

            {/* ── Interest Accrual & Avg Balance ──────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <WCard delay={0.18} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Monthly Interest Accrual</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">₹1.56 Cr <span className="text-sm font-medium text-emerald-600">Feb 2026</span></p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-1 rounded-lg">
                            <TrendingUp size={11} /> +13.0%
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={100}>
                        <LineChart data={interestAccrual}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                            <Tooltip formatter={(v: any) => [`₹${v}Cr`, 'Accrual']} />
                            <Line isAnimationActive={false} type="monotone" dataKey="accrued" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 3 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </WCard>

                <WCard delay={0.20} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Portfolio Health Snapshot</p>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { l: 'Avg Account Balance', v: `₹${(avgBal / 1000).toFixed(0)}K`, c: 'text-indigo-600 dark:text-indigo-400' },
                            { l: 'Interest Rate Range', v: '3.5% – 4.0%', c: 'text-emerald-600 dark:text-emerald-400' },
                            { l: 'Avg Interest Rate', v: '3.62% p.a.', c: 'text-violet-600 dark:text-violet-400' },
                            { l: 'Auto-Sweep Penetration', v: `${((autoSweepCount / ACCOUNTS.length) * 100).toFixed(0)}%`, c: 'text-sky-600 dark:text-sky-400' },
                            { l: 'KYC Compliant', v: `${ACCOUNTS.filter(a => a.kycStatus === 'Verified').length}/${ACCOUNTS.length}`, c: 'text-emerald-600 dark:text-emerald-400' },
                            { l: 'Min Balance Breach Risk', v: `${ACCOUNTS.filter(a => a.balance < a.minBalance).length} accs`, c: 'text-red-600 dark:text-red-400' },
                        ].map(item => (
                            <div key={item.l} className="p-3 rounded-xl bg-slate-50/70 dark:bg-neutral-800/60 border border-slate-100 dark:border-neutral-700/50">
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight">{item.l}</p>
                                <p className={cn('text-sm font-bold mt-1', item.c)}>{item.v}</p>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Table ───────────────────────────────────────────────────────── */}
            <WCard delay={0.22} className="overflow-hidden">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search holder, ID, branch..." className="pl-8 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 transition-all w-52" />
                        </div>
                        <select value={statusFil} onChange={e => { setStatusFil(e.target.value as any); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 transition-all">
                            <option value="All">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Dormant">Dormant</option>
                            <option value="Frozen">Frozen</option>
                            <option value="Zero Balance">Zero Balance</option>
                        </select>
                        <select value={typeFil} onChange={e => { setTypeFil(e.target.value); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 transition-all">
                            <option value="All">All Types</option>
                            {['Regular', 'Premium', 'Senior', 'Student', 'NRI', 'Women'].map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0">{filtered.length} accounts found</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-50 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-800/30">
                                <th className="text-left pl-5 pb-3 pt-3"><span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">Account Holder</span></th>
                                <SortTh field="id" label="Account ID" />
                                <SortTh field="savingsType" label="Type" />
                                <SortTh field="branch" label="Branch" />
                                <SortTh field="balance" label="Balance" />
                                <SortTh field="interestRate" label="Rate" />
                                <SortTh field="status" label="Status" />
                                <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4">KYC</th>
                                <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4">Last Txn</th>
                                <th className="pb-3 pr-5" />
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((a, i) => {
                                const st = STATUS_CFG[a.status];
                                const belowMin = a.balance < a.minBalance;
                                return (
                                    <tr key={a.id}
                                        onClick={() => setSelected(a)}
                                        className="border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/60 dark:hover:bg-neutral-800/30 cursor-pointer transition-colors group">
                                        <td className="pl-5 py-3.5">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-700 dark:text-indigo-400 text-xs font-bold flex-shrink-0">
                                                    {a.holder.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{a.holder}</p>
                                                    <p className="text-[10px] text-slate-400">{a.cif} · {a.mobile}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className="text-xs font-mono text-slate-700 dark:text-slate-300">{a.id}</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', TYPE_COLOR[a.savingsType] ?? TYPE_COLOR.Regular)}>{a.savingsType}</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs text-slate-600 dark:text-slate-400">{a.branch}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className={cn('text-xs font-bold', belowMin ? 'text-red-600 dark:text-red-400' : 'text-slate-800 dark:text-white')}>
                                                ₹{a.balance.toLocaleString('en-IN')}
                                            </p>
                                            {belowMin && <p className="text-[9px] text-red-500">Below min ₹{a.minBalance.toLocaleString('en-IN')}</p>}
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{a.interestRate}% p.a.</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <div className="flex items-center gap-1.5">
                                                <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', st.dot)} />
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', st.badge)}>{st.label}</span>
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold', a.kycStatus === 'Verified' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400')}>
                                                {a.kycStatus}
                                            </span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-[10px] text-slate-400">{a.lastTxn}</p>
                                        </td>
                                        <td className="pr-5 py-3.5">
                                            <button className="p-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-slate-400 hover:text-indigo-600 transition-colors opacity-0 group-hover:opacity-100">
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
                            <button key={n} onClick={() => setPage(n)} className={cn('w-7 h-7 text-xs font-semibold rounded-lg transition-colors', n === page ? 'bg-indigo-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{n}</button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors">Next</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
