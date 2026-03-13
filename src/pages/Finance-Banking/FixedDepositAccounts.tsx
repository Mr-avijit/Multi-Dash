import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Landmark, Search, RefreshCw, Download, Plus,
    ChevronDown, ChevronUp, TrendingUp, AlertTriangle,
    CheckCircle2, Clock, Lock, Calendar,
    BadgeIndianRupee, Eye, BarChart3, ArrowUpRight,
    ShieldCheck, Banknote, RotateCcw, Zap
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import CustomerDetail, { type Customer } from './CustomerDetail';
import OnboardCustomer from './OnboardCustomer';

// ─── Types ────────────────────────────────────────────────────────────────────
type FDStatus = 'Active' | 'Matured' | 'Closed' | 'Premature Closed' | 'Renewed';
type Payout = 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'At Maturity' | 'Annual';

interface FDAccount {
    id: string; holder: string; cif: string; mobile: string; branch: string;
    principal: number; maturityAmount: number; interestRate: number;
    tenure: number; tenureUnit: 'Days' | 'Months' | 'Years';
    startDate: string; maturityDate: string; daysToMaturity: number;
    status: FDStatus; payout: Payout; autoRenew: boolean;
    loanAgainstFD: boolean; loanAmount: number; tdsDeducted: boolean;
    kycStatus: string; rm: string; linkedAcc: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const ACCOUNTS: FDAccount[] = [
    { id: 'FD-6001001', holder: 'Vikram Joshi', cif: 'CIF-00512', mobile: '91234 56780', branch: 'Chennai T-Nagar', principal: 5000000, maturityAmount: 5892500, interestRate: 7.5, tenure: 2, tenureUnit: 'Years', startDate: '01 Mar 2024', maturityDate: '01 Mar 2026', daysToMaturity: 1, status: 'Active', payout: 'At Maturity', autoRenew: true, loanAgainstFD: false, loanAmount: 0, tdsDeducted: false, kycStatus: 'Verified', rm: 'Suresh Patel', linkedAcc: 'SAV-8001005' },
    { id: 'FD-6001002', holder: 'Anand Krishnamurti', cif: 'CIF-00751', mobile: '91028 34567', branch: 'Coimbatore RS Puram', principal: 10000000, maturityAmount: 12250000, interestRate: 7.8, tenure: 3, tenureUnit: 'Years', startDate: '15 Jan 2023', maturityDate: '15 Jan 2026', daysToMaturity: -44, status: 'Matured', payout: 'At Maturity', autoRenew: false, loanAgainstFD: false, loanAmount: 0, tdsDeducted: true, kycStatus: 'Verified', rm: 'Ramya Gopal', linkedAcc: 'SAV-8001009' },
    { id: 'FD-6001003', holder: 'Kavitha Reddy', cif: 'CIF-00589', mobile: '98451 23670', branch: 'Hyderabad Jubilee', principal: 2000000, maturityAmount: 2148000, interestRate: 7.4, tenure: 12, tenureUnit: 'Months', startDate: '10 Feb 2025', maturityDate: '10 Feb 2026', daysToMaturity: -18, status: 'Matured', payout: 'Monthly', autoRenew: true, loanAgainstFD: false, loanAmount: 0, tdsDeducted: true, kycStatus: 'Verified', rm: 'Anjali Desai', linkedAcc: 'SAV-8001006' },
    { id: 'FD-6001004', holder: 'Ramesh Gupta', cif: 'CIF-00291', mobile: '98765 43210', branch: 'Mumbai Main', principal: 1500000, maturityAmount: 1877000, interestRate: 7.6, tenure: 3, tenureUnit: 'Years', startDate: '20 Aug 2023', maturityDate: '20 Aug 2026', daysToMaturity: 173, status: 'Active', payout: 'Quarterly', autoRenew: true, loanAgainstFD: true, loanAmount: 1200000, tdsDeducted: false, kycStatus: 'Verified', rm: 'Neha Sharma', linkedAcc: 'SAV-8001001' },
    { id: 'FD-6001005', holder: 'Farah Sheikh', cif: 'CIF-00811', mobile: '96321 09876', branch: 'Mumbai BKC', principal: 7500000, maturityAmount: 8737500, interestRate: 7.5, tenure: 2, tenureUnit: 'Years', startDate: '05 Jun 2024', maturityDate: '05 Jun 2026', daysToMaturity: 97, status: 'Active', payout: 'Half-Yearly', autoRenew: false, loanAgainstFD: false, loanAmount: 0, tdsDeducted: false, kycStatus: 'Verified', rm: 'Vivek Menon', linkedAcc: 'SAV-8001010' },
    { id: 'FD-6001006', holder: 'Divya Menon', cif: 'CIF-00932', mobile: '87012 34567', branch: 'Kochi MG Road', principal: 3000000, maturityAmount: 3666000, interestRate: 8.0, tenure: 3, tenureUnit: 'Years', startDate: '01 Apr 2023', maturityDate: '01 Apr 2026', daysToMaturity: 32, status: 'Active', payout: 'Monthly', autoRenew: true, loanAgainstFD: false, loanAmount: 0, tdsDeducted: true, kycStatus: 'Verified', rm: 'Sreeja Pillai', linkedAcc: 'SAV-8001012' },
    { id: 'FD-6001007', holder: 'Sunita Verma', cif: 'CIF-00342', mobile: '98712 34567', branch: 'Pune Camp', principal: 500000, maturityAmount: 542000, interestRate: 7.0, tenure: 180, tenureUnit: 'Days', startDate: '01 Sep 2025', maturityDate: '28 Feb 2026', daysToMaturity: 0, status: 'Active', payout: 'At Maturity', autoRenew: false, loanAgainstFD: false, loanAmount: 0, tdsDeducted: false, kycStatus: 'Verified', rm: 'Rajesh Kumar', linkedAcc: 'SAV-8001002' },
    { id: 'FD-6001008', holder: 'Mohammed Irfan', cif: 'CIF-00634', mobile: '98989 78901', branch: 'Lucknow Hazratganj', principal: 800000, maturityAmount: 0, interestRate: 7.2, tenure: 12, tenureUnit: 'Months', startDate: '01 Mar 2024', maturityDate: '01 Mar 2025', daysToMaturity: -364, status: 'Premature Closed', payout: 'At Maturity', autoRenew: false, loanAgainstFD: false, loanAmount: 0, tdsDeducted: false, kycStatus: 'KYC Due', rm: 'Mohit Agarwal', linkedAcc: 'SAV-8001007' },
    { id: 'FD-6001009', holder: 'Gupta Steel Works Pvt Ltd', cif: 'CIF-B0278', mobile: '77800 00005', branch: 'Pune Viman Nagar', principal: 20000000, maturityAmount: 25800000, interestRate: 7.9, tenure: 4, tenureUnit: 'Years', startDate: '01 Jan 2022', maturityDate: '01 Jan 2026', daysToMaturity: -58, status: 'Renewed', payout: 'Annual', autoRenew: true, loanAgainstFD: true, loanAmount: 15000000, tdsDeducted: true, kycStatus: 'Verified', rm: 'Rajesh Shankar', linkedAcc: 'CUR-7001005' },
    { id: 'FD-6001010', holder: 'Nair Exports & Imports LLP', cif: 'CIF-B0634', mobile: '96321 00010', branch: 'Kochi Marine Drive', principal: 8000000, maturityAmount: 9880000, interestRate: 7.75, tenure: 3, tenureUnit: 'Years', startDate: '10 May 2023', maturityDate: '10 May 2026', daysToMaturity: 71, status: 'Active', payout: 'Quarterly', autoRenew: false, loanAgainstFD: false, loanAmount: 0, tdsDeducted: true, kycStatus: 'Verified', rm: 'Sreeja Pillai', linkedAcc: 'CUR-7001010' },
    { id: 'FD-6001011', holder: 'Sneha Patil', cif: 'CIF-00701', mobile: '77812 34560', branch: 'Nagpur Sitabuldi', principal: 250000, maturityAmount: 285000, interestRate: 7.25, tenure: 24, tenureUnit: 'Months', startDate: '15 Jun 2024', maturityDate: '15 Jun 2026', daysToMaturity: 107, status: 'Active', payout: 'At Maturity', autoRenew: true, loanAgainstFD: false, loanAmount: 0, tdsDeducted: false, kycStatus: 'Verified', rm: 'Deepa Iyer', linkedAcc: 'SAV-8001008' },
    { id: 'FD-6001012', holder: 'Verma Infrastructure Pvt Ltd', cif: 'CIF-B0562', mobile: '91028 00009', branch: 'Kolkata Salt Lake', principal: 50000000, maturityAmount: 66750000, interestRate: 7.95, tenure: 5, tenureUnit: 'Years', startDate: '01 Mar 2021', maturityDate: '01 Mar 2026', daysToMaturity: 1, status: 'Active', payout: 'Annual', autoRenew: true, loanAgainstFD: true, loanAmount: 40000000, tdsDeducted: true, kycStatus: 'Verified', rm: 'Tanmay Bose', linkedAcc: 'CUR-7001009' },
];

// ─── Chart / Analytics Data ───────────────────────────────────────────────────
const portfolioTrend = [
    { month: 'Sep', corpus: 98.4 }, { month: 'Oct', corpus: 102.1 }, { month: 'Nov', corpus: 99.8 },
    { month: 'Dec', corpus: 107.3 }, { month: 'Jan', corpus: 112.7 }, { month: 'Feb', corpus: 118.5 },
];
const interestPayout = [
    { month: 'Sep', paid: 6.8, accrued: 7.2 }, { month: 'Oct', paid: 7.1, accrued: 7.6 },
    { month: 'Nov', paid: 6.9, accrued: 7.4 }, { month: 'Dec', paid: 7.8, accrued: 8.1 },
    { month: 'Jan', paid: 7.5, accrued: 8.0 }, { month: 'Feb', paid: 8.2, accrued: 8.9 },
];
const tenureDistrib = [
    { name: '< 1 Year', value: 18, color: '#10b981' },
    { name: '1-2 Years', value: 26, color: '#6366f1' },
    { name: '2-3 Years', value: 32, color: '#0ea5e9' },
    { name: '3-5 Years', value: 18, color: '#f97316' },
    { name: '>5 Years', value: 6, color: '#8b5cf6' },
];
const maturityCalendar = [
    { month: 'Mar 26', count: 4, amount: 18.4 },
    { month: 'Apr 26', count: 2, amount: 7.2 },
    { month: 'May 26', count: 3, amount: 24.1 },
    { month: 'Jun 26', count: 1, amount: 9.5 },
    { month: 'Jul 26', count: 2, amount: 11.8 },
    { month: 'Aug 26', count: 1, amount: 2.1 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fd0 = (delay = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay } });

function WCard({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
    return (
        <div {...fd0(delay)} className={cn('bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm shadow-slate-200/50 dark:shadow-none hover:shadow-md hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/40 transition-all duration-300', className)}>
            {children}
        </div>
    );
}

const STATUS_CFG: Record<FDStatus, { dot: string; badge: string }> = {
    'Active': { dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Matured': { dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
    'Closed': { dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400' },
    'Premature Closed': { dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' },
    'Renewed': { dot: 'bg-indigo-500', badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400' },
};

const PAYOUT_COLOR: Record<Payout, string> = {
    'Monthly': 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
    'Quarterly': 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400',
    'Half-Yearly': 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400',
    'Annual': 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
    'At Maturity': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
};

function fmt(n: number) {
    if (Math.abs(n) >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
    if (Math.abs(n) >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    return `₹${n.toLocaleString('en-IN')}`;
}

function maturityLabel(days: number): { text: string; color: string } {
    if (days < 0) return { text: `Matured ${Math.abs(days)}d ago`, color: 'text-amber-600 dark:text-amber-400' };
    if (days === 0) return { text: 'Matures Today!', color: 'text-red-600 dark:text-red-400' };
    if (days <= 30) return { text: `${days}d left`, color: 'text-red-500 dark:text-red-400' };
    if (days <= 90) return { text: `${days}d left`, color: 'text-orange-500 dark:text-orange-400' };
    return { text: `${days}d left`, color: 'text-slate-500 dark:text-slate-400' };
}

function toCustomer(a: FDAccount): Customer {
    return {
        id: a.cif, name: a.holder, type: 'Individual',
        segment: a.principal >= 10000000 ? 'HNI' : 'Retail',
        city: a.branch.split(' ')[0], accounts: 1, balance: a.principal, loans: 0, cards: 0,
        kycStatus: a.kycStatus === 'Verified' ? 'Verified' : 'Pending',
        risk: a.status === 'Premature Closed' ? 'Medium' : 'Low',
        joinDate: a.startDate, ltv: 0,
        status: a.status === 'Active' || a.status === 'Renewed' ? 'Active' : 'Inactive',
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
                    {p.name}: ₹{p.value}Cr
                </p>
            ))}
        </div>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function FixedDepositAccounts() {
    const [search, setSearch] = useState('');
    const [statusFil, setStatusFil] = useState<'All' | FDStatus>('All');
    const [payoutFil, setPayoutFil] = useState('All');
    const [sort, setSort] = useState<keyof FDAccount>('principal');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<FDAccount | null>(null);
    const [view, setView] = useState<'list' | 'new'>('list');
    const [refreshing, setRefreshing] = useState(false);
    const PAGE = 8;

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        let r = ACCOUNTS.filter(a =>
            (statusFil === 'All' || a.status === statusFil) &&
            (payoutFil === 'All' || a.payout === payoutFil) &&
            (!q || a.holder.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) ||
                a.cif.toLowerCase().includes(q) || a.branch.toLowerCase().includes(q))
        );
        return [...r].sort((a, b) => {
            const av = a[sort] as any, bv = b[sort] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, statusFil, payoutFil, sort, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE));
    const hs = (k: keyof FDAccount) => { if (sort === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setSortDir('desc'); } };
    const doRefresh = () => { setRefreshing(true); setSearch(''); setStatusFil('All'); setPayoutFil('All'); setPage(1); setTimeout(() => setRefreshing(false), 800); };

    // ─ KPIs
    const active = ACCOUNTS.filter(a => a.status === 'Active').length;
    const matured = ACCOUNTS.filter(a => a.status === 'Matured').length;
    const renewed = ACCOUNTS.filter(a => a.status === 'Renewed').length;
    const prematureClosed = ACCOUNTS.filter(a => a.status === 'Premature Closed').length;
    const totalCorpus = ACCOUNTS.filter(a => a.status !== 'Closed' && a.status !== 'Premature Closed').reduce((s, a) => s + a.principal, 0);
    const totalMaturity = ACCOUNTS.filter(a => a.status === 'Active' || a.status === 'Renewed').reduce((s, a) => s + a.maturityAmount, 0);
    const totalLoanAgainstFD = ACCOUNTS.filter(a => a.loanAgainstFD).reduce((s, a) => s + a.loanAmount, 0);
    const maturingIn30 = ACCOUNTS.filter(a => a.daysToMaturity >= 0 && a.daysToMaturity <= 30).length;

    // Guards
    if (view === 'new') return <OnboardCustomer onBack={() => setView('list')} />;
    if (selected) return <CustomerDetail customer={toCustomer(selected)} onBack={() => setSelected(null)} />;

    const SortTh = ({ field, label }: { field: keyof FDAccount; label: string }) => (
        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4 cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors whitespace-nowrap" onClick={() => hs(field)}>
            <span className="flex items-center gap-1">{label}
                {sort === field ? (sortDir === 'desc' ? <ChevronDown size={10} /> : <ChevronUp size={10} />) : null}
            </span>
        </th>
    );

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ──────────────────────────────────────────────────────── */}
            <div {...fd0(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Account Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                            <Landmark size={19} className="text-amber-600 dark:text-amber-400" />
                        </div>
                        Fixed Deposit Accounts
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Cumulative · Non-Cumulative · Flexi FD · Tax-Saver · Senior Citizen FD</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={doRefresh} className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} /> Refresh
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Export
                    </button>
                    <button onClick={() => setView('new')} className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-600 text-white transition-colors shadow-sm shadow-amber-200 dark:shadow-none">
                        <Plus size={13} /> New FD
                    </button>
                </div>
            </div>

            {/* ── KPI Cards ───────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
                {[
                    { l: 'Total FDs', v: ACCOUNTS.length, icon: <Landmark size={15} />, col: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', sub: 'All deposits' },
                    { l: 'Active', v: active, icon: <CheckCircle2 size={15} />, col: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', sub: 'Running' },
                    { l: 'Matured', v: matured, icon: <AlertTriangle size={15} />, col: 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400', sub: 'Pending action' },
                    { l: 'Renewed', v: renewed, icon: <RotateCcw size={15} />, col: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', sub: 'Auto-renewed' },
                    { l: 'Premature Exit', v: prematureClosed, icon: <Zap size={15} />, col: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400', sub: 'Penalty applied' },
                    { l: 'Total Corpus', v: fmt(totalCorpus), icon: <BadgeIndianRupee size={15} />, col: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', sub: 'Active principal' },
                    { l: 'Maturity Value', v: fmt(totalMaturity), icon: <TrendingUp size={15} />, col: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', sub: 'At maturity' },
                    { l: 'Maturing in 30d', v: maturingIn30, icon: <Clock size={15} />, col: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', sub: 'Requires action' },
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
                {/* Corpus Trend */}
                <WCard delay={0.14} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">FD Corpus Trend</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">₹118.5 Cr</p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-1 rounded-lg">
                            <TrendingUp size={11} /> +5.2%
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <AreaChart data={portfolioTrend}>
                            <defs>
                                <linearGradient id="fdCorpus" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                            <Tooltip content={<ChartTip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="corpus" name="Corpus" stroke="#f59e0b" strokeWidth={2} fill="url(#fdCorpus)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Interest Paid vs Accrued */}
                <WCard delay={0.16} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Interest: Paid vs Accrued</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Feb: ₹8.2Cr paid · ₹8.9Cr accrued</p>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <BarChart data={interestPayout} barSize={9} barGap={2}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}Cr`} />
                            <Tooltip content={<ChartTip />} />
                            <Bar isAnimationActive={false} dataKey="paid" name="Paid" fill="#10b981" radius={[3, 3, 0, 0]} />
                            <Bar isAnimationActive={false} dataKey="accrued" name="Accrued" fill="#6366f1" radius={[3, 3, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Tenure Distribution */}
                <WCard delay={0.18} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Tenure Distribution</p>
                    <div className="flex items-center gap-4">
                        <ResponsiveContainer width={110} height={110}>
                            <PieChart>
                                <Pie isAnimationActive={false} data={tenureDistrib} cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={2} dataKey="value">
                                    {tenureDistrib.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex-1 space-y-1.5">
                            {tenureDistrib.map(t => (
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
                {/* Maturity Calendar */}
                <WCard delay={0.20} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Upcoming Maturity Calendar</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">₹73.1 Cr maturing in next 6 months</p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-50 dark:bg-orange-900/20 dark:text-orange-400 px-2 py-1 rounded-lg">
                            <Calendar size={11} /> 13 FDs
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <BarChart data={maturityCalendar} barSize={22}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                            <Tooltip formatter={(v: number, n: string) => [n === 'amount' ? `₹${v}Cr` : `${v} FDs`, n === 'amount' ? 'Maturity Value' : 'FD Count']} />
                            <Bar isAnimationActive={false} dataKey="amount" name="amount" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Risk & Loan Metrics */}
                <WCard delay={0.22} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Portfolio Risk & Loan Metrics</p>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { l: 'Avg Interest Rate', v: `${(ACCOUNTS.filter(a => a.status === 'Active').reduce((s, a) => s + a.interestRate, 0) / active).toFixed(2)}% p.a.`, c: 'text-amber-600 dark:text-amber-400' },
                            { l: 'Avg FD Tenor', v: '2.4 Years', c: 'text-indigo-600 dark:text-indigo-400' },
                            { l: 'Loan Against FD', v: `${ACCOUNTS.filter(a => a.loanAgainstFD).length} FDs`, c: 'text-orange-600 dark:text-orange-400' },
                            { l: 'Total Loan Exposure', v: fmt(totalLoanAgainstFD), c: 'text-red-600 dark:text-red-400' },
                            { l: 'Auto-Renew Enabled', v: `${ACCOUNTS.filter(a => a.autoRenew).length}/${ACCOUNTS.length}`, c: 'text-emerald-600 dark:text-emerald-400' },
                            { l: 'TDS Applicable', v: `${ACCOUNTS.filter(a => a.tdsDeducted).length} accounts`, c: 'text-sky-600 dark:text-sky-400' },
                        ].map(item => (
                            <div key={item.l} className="p-3 rounded-xl bg-slate-50/70 dark:bg-neutral-800/60 border border-slate-100 dark:border-neutral-700/50">
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight">{item.l}</p>
                                <p className={cn('text-sm font-bold mt-1', item.c)}>{item.v}</p>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── FD Table ────────────────────────────────────────────────────── */}
            <WCard delay={0.24} className="overflow-hidden">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search holder, FD ID, branch..." className="pl-8 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all w-52" />
                        </div>
                        <select value={statusFil} onChange={e => { setStatusFil(e.target.value as any); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all">
                            <option value="All">All Status</option>
                            {(['Active', 'Matured', 'Renewed', 'Premature Closed', 'Closed'] as FDStatus[]).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <select value={payoutFil} onChange={e => { setPayoutFil(e.target.value); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all">
                            <option value="All">All Payouts</option>
                            {(['Monthly', 'Quarterly', 'Half-Yearly', 'Annual', 'At Maturity'] as Payout[]).map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0">{filtered.length} FD accounts</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-50 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-800/30">
                                <th className="text-left pl-5 pt-3 pb-3"><span className="text-[10px] font-medium text-slate-400">Account Holder</span></th>
                                <SortTh field="id" label="FD ID" />
                                <SortTh field="principal" label="Principal" />
                                <SortTh field="interestRate" label="Rate" />
                                <SortTh field="tenure" label="Tenure" />
                                <SortTh field="maturityAmount" label="Maturity Val." />
                                <SortTh field="daysToMaturity" label="Maturity Date" />
                                <SortTh field="payout" label="Payout" />
                                <SortTh field="status" label="Status" />
                                <th className="text-[10px] font-medium text-slate-400 pb-3 pr-4 whitespace-nowrap">Auto Renew</th>
                                <th className="text-[10px] font-medium text-slate-400 pb-3 pr-4">Loan</th>
                                <th className="pb-3 pr-5" />
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((a, i) => {
                                const st = STATUS_CFG[a.status];
                                const mat = maturityLabel(a.daysToMaturity);
                                return (
                                    <tr key={a.id}
                                        onClick={() => setSelected(a)}
                                        className="border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/60 dark:hover:bg-neutral-800/30 cursor-pointer transition-colors group">
                                        <td className="pl-5 py-3.5">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-700 dark:text-amber-400 text-[10px] font-bold flex-shrink-0">
                                                    {a.holder.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{a.holder}</p>
                                                    <p className="text-[10px] text-slate-400">{a.cif} · {a.branch}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className="text-xs font-mono text-slate-700 dark:text-slate-300">{a.id}</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs font-bold text-slate-800 dark:text-white">{fmt(a.principal)}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{a.interestRate}% p.a.</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs text-slate-600 dark:text-slate-400">{a.tenure} {a.tenureUnit}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{a.maturityAmount > 0 ? fmt(a.maturityAmount) : '—'}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-[10px] text-slate-400">{a.maturityDate}</p>
                                            <p className={cn('text-[10px] font-semibold', mat.color)}>{mat.text}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', PAYOUT_COLOR[a.payout])}>{a.payout}</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <div className="flex items-center gap-1.5">
                                                <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', st.dot)} />
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', st.badge)}>{a.status}</span>
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold', a.autoRenew ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400')}>
                                                {a.autoRenew ? 'Yes' : 'No'}
                                            </span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            {a.loanAgainstFD ? (
                                                <div>
                                                    <span className="text-[10px] font-semibold text-orange-600 dark:text-orange-400">Active</span>
                                                    <p className="text-[10px] text-slate-400">{fmt(a.loanAmount)}</p>
                                                </div>
                                            ) : <span className="text-[10px] text-slate-300 dark:text-neutral-600">—</span>}
                                        </td>
                                        <td className="pr-5 py-3.5">
                                            <button className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-slate-400 hover:text-amber-600 transition-colors opacity-0 group-hover:opacity-100">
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
                            <button key={n} onClick={() => setPage(n)} className={cn('w-7 h-7 text-xs font-semibold rounded-lg transition-colors', n === page ? 'bg-amber-500 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{n}</button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors">Next</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
