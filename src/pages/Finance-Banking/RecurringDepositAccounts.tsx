import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    RefreshCw as RDIcon, Search, RefreshCw, Download, Plus,
    ChevronDown, ChevronUp, TrendingUp, AlertTriangle,
    CheckCircle2, Clock, XCircle, Calendar,
    BadgeIndianRupee, Eye, BarChart3, Banknote,
    RotateCcw, Zap, Target, Activity
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,
    RadialBarChart, RadialBar
} from 'recharts';
import CustomerDetail, { type Customer } from './CustomerDetail';
import OnboardCustomer from './OnboardCustomer';

// ─── Types ────────────────────────────────────────────────────────────────────
type RDStatus = 'Active' | 'Matured' | 'Closed' | 'Defaulted' | 'Premature Closed';
type RDFrequency = 'Monthly' | 'Quarterly';

interface RDAccount {
    id: string; holder: string; cif: string; mobile: string; branch: string;
    installment: number; interestRate: number; tenureMonths: number;
    installmentsPaid: number; missedInstallments: number;
    totalDeposited: number; maturityAmount: number;
    startDate: string; maturityDate: string; daysToMaturity: number;
    status: RDStatus; frequency: RDFrequency; autoDebit: boolean;
    lastInstallmentDate: string; nextInstallmentDate: string;
    kycStatus: string; rm: string; linkedAcc: string;
    penaltyAmount: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const ACCOUNTS: RDAccount[] = [
    { id: 'RD-5001001', holder: 'Ramesh Gupta', cif: 'CIF-00291', mobile: '98765 43210', branch: 'Mumbai Main', installment: 10000, interestRate: 7.0, tenureMonths: 24, installmentsPaid: 18, missedInstallments: 0, totalDeposited: 180000, maturityAmount: 262080, startDate: '01 Sep 2024', maturityDate: '01 Sep 2026', daysToMaturity: 185, status: 'Active', frequency: 'Monthly', autoDebit: true, lastInstallmentDate: '01 Feb 2026', nextInstallmentDate: '01 Mar 2026', kycStatus: 'Verified', rm: 'Neha Sharma', linkedAcc: 'SAV-8001001', penaltyAmount: 0 },
    { id: 'RD-5001002', holder: 'Sunita Verma', cif: 'CIF-00342', mobile: '98712 34567', branch: 'Pune Camp', installment: 25000, interestRate: 7.1, tenureMonths: 12, installmentsPaid: 12, missedInstallments: 0, totalDeposited: 300000, maturityAmount: 314820, startDate: '01 Mar 2025', maturityDate: '01 Mar 2026', daysToMaturity: 1, status: 'Active', frequency: 'Monthly', autoDebit: true, lastInstallmentDate: '01 Feb 2026', nextInstallmentDate: '01 Mar 2026', kycStatus: 'Verified', rm: 'Rajesh Kumar', linkedAcc: 'SAV-8001002', penaltyAmount: 0 },
    { id: 'RD-5001003', holder: 'Arun Mehta', cif: 'CIF-00398', mobile: '99800 11223', branch: 'Delhi CP', installment: 5000, interestRate: 6.8, tenureMonths: 36, installmentsPaid: 28, missedInstallments: 2, totalDeposited: 130000, maturityAmount: 228960, startDate: '01 Jun 2023', maturityDate: '01 Jun 2026', daysToMaturity: 93, status: 'Active', frequency: 'Monthly', autoDebit: false, lastInstallmentDate: '01 Jan 2026', nextInstallmentDate: '01 Mar 2026', kycStatus: 'Verified', rm: 'Priya Singh', linkedAcc: 'SAV-8001003', penaltyAmount: 200 },
    { id: 'RD-5001004', holder: 'Priya Nair', cif: 'CIF-00451', mobile: '87654 32109', branch: 'Bangalore MG', installment: 3000, interestRate: 6.5, tenureMonths: 12, installmentsPaid: 4, missedInstallments: 3, totalDeposited: 12000, maturityAmount: 38700, startDate: '01 Oct 2025', maturityDate: '01 Oct 2026', daysToMaturity: 215, status: 'Defaulted', frequency: 'Monthly', autoDebit: false, lastInstallmentDate: '01 Nov 2025', nextInstallmentDate: '01 Mar 2026', kycStatus: 'Pending', rm: 'Kiran Rao', linkedAcc: 'SAV-8001004', penaltyAmount: 450 },
    { id: 'RD-5001005', holder: 'Vikram Joshi', cif: 'CIF-00512', mobile: '91234 56780', branch: 'Chennai T-Nagar', installment: 50000, interestRate: 7.25, tenureMonths: 24, installmentsPaid: 24, missedInstallments: 0, totalDeposited: 1200000, maturityAmount: 1397280, startDate: '01 Mar 2024', maturityDate: '01 Mar 2026', daysToMaturity: 1, status: 'Matured', frequency: 'Monthly', autoDebit: true, lastInstallmentDate: '01 Feb 2026', nextInstallmentDate: '—', kycStatus: 'Verified', rm: 'Suresh Patel', linkedAcc: 'SAV-8001005', penaltyAmount: 0 },
    { id: 'RD-5001006', holder: 'Kavitha Reddy', cif: 'CIF-00589', mobile: '98451 23670', branch: 'Hyderabad Jubilee', installment: 20000, interestRate: 7.5, tenureMonths: 36, installmentsPaid: 36, missedInstallments: 0, totalDeposited: 720000, maturityAmount: 856080, startDate: '01 Jan 2023', maturityDate: '01 Jan 2026', daysToMaturity: -58, status: 'Matured', frequency: 'Monthly', autoDebit: true, lastInstallmentDate: '01 Jan 2026', nextInstallmentDate: '—', kycStatus: 'Verified', rm: 'Anjali Desai', linkedAcc: 'SAV-8001006', penaltyAmount: 0 },
    { id: 'RD-5001007', holder: 'Mohammed Irfan', cif: 'CIF-00634', mobile: '98989 78901', branch: 'Lucknow Hazratganj', installment: 8000, interestRate: 6.9, tenureMonths: 24, installmentsPaid: 6, missedInstallments: 0, totalDeposited: 48000, maturityAmount: 224688, startDate: '01 Sep 2025', maturityDate: '01 Sep 2027', daysToMaturity: 550, status: 'Active', frequency: 'Monthly', autoDebit: true, lastInstallmentDate: '01 Feb 2026', nextInstallmentDate: '01 Mar 2026', kycStatus: 'KYC Due', rm: 'Mohit Agarwal', linkedAcc: 'SAV-8001007', penaltyAmount: 0 },
    { id: 'RD-5001008', holder: 'Sneha Patil', cif: 'CIF-00701', mobile: '77812 34560', branch: 'Nagpur Sitabuldi', installment: 2000, interestRate: 7.0, tenureMonths: 12, installmentsPaid: 8, missedInstallments: 1, totalDeposited: 14000, maturityAmount: 25140, startDate: '01 Jun 2025', maturityDate: '01 Jun 2026', daysToMaturity: 93, status: 'Active', frequency: 'Monthly', autoDebit: false, lastInstallmentDate: '01 Jan 2026', nextInstallmentDate: '01 Mar 2026', kycStatus: 'Verified', rm: 'Deepa Iyer', linkedAcc: 'SAV-8001008', penaltyAmount: 100 },
    { id: 'RD-5001009', holder: 'Anand Krishnamurti', cif: 'CIF-00751', mobile: '91028 34567', branch: 'Coimbatore RS Puram', installment: 100000, interestRate: 7.3, tenureMonths: 36, installmentsPaid: 20, missedInstallments: 0, totalDeposited: 2000000, maturityAmount: 4288800, startDate: '01 Jun 2024', maturityDate: '01 Jun 2027', daysToMaturity: 459, status: 'Active', frequency: 'Monthly', autoDebit: true, lastInstallmentDate: '01 Feb 2026', nextInstallmentDate: '01 Mar 2026', kycStatus: 'Verified', rm: 'Ramya Gopal', linkedAcc: 'SAV-8001009', penaltyAmount: 0 },
    { id: 'RD-5001010', holder: 'Farah Sheikh', cif: 'CIF-00811', mobile: '96321 09876', branch: 'Mumbai BKC', installment: 30000, interestRate: 7.2, tenureMonths: 24, installmentsPaid: 10, missedInstallments: 0, totalDeposited: 300000, maturityAmount: 869760, startDate: '01 May 2025', maturityDate: '01 May 2027', daysToMaturity: 428, status: 'Active', frequency: 'Monthly', autoDebit: true, lastInstallmentDate: '01 Feb 2026', nextInstallmentDate: '01 Mar 2026', kycStatus: 'Verified', rm: 'Vivek Menon', linkedAcc: 'SAV-8001010', penaltyAmount: 0 },
    { id: 'RD-5001011', holder: 'Ravi Shankar', cif: 'CIF-00874', mobile: '98120 56789', branch: 'Kolkata Park Street', installment: 15000, interestRate: 6.75, tenureMonths: 12, installmentsPaid: 3, missedInstallments: 0, totalDeposited: 45000, maturityAmount: 187200, startDate: '01 Dec 2025', maturityDate: '01 Dec 2026', daysToMaturity: 276, status: 'Premature Closed', frequency: 'Monthly', autoDebit: false, lastInstallmentDate: '01 Feb 2026', nextInstallmentDate: '—', kycStatus: 'AML Flag', rm: 'Tanmay Roy', linkedAcc: 'SAV-8001011', penaltyAmount: 750 },
    { id: 'RD-5001012', holder: 'Divya Menon', cif: 'CIF-00932', mobile: '87012 34567', branch: 'Kochi MG Road', installment: 40000, interestRate: 7.4, tenureMonths: 24, installmentsPaid: 16, missedInstallments: 0, totalDeposited: 640000, maturityAmount: 1156320, startDate: '01 Nov 2024', maturityDate: '01 Nov 2026', daysToMaturity: 246, status: 'Active', frequency: 'Monthly', autoDebit: true, lastInstallmentDate: '01 Feb 2026', nextInstallmentDate: '01 Mar 2026', kycStatus: 'Verified', rm: 'Sreeja Pillai', linkedAcc: 'SAV-8001012', penaltyAmount: 0 },
];

// ─── Chart Data ───────────────────────────────────────────────────────────────
const corpusTrend = [
    { month: 'Sep', corpus: 28.4 }, { month: 'Oct', corpus: 31.2 },
    { month: 'Nov', corpus: 33.8 }, { month: 'Dec', corpus: 37.1 },
    { month: 'Jan', corpus: 40.6 }, { month: 'Feb', corpus: 44.3 },
];
const installmentCollection = [
    { month: 'Sep', collected: 3.2, missed: 0.1 }, { month: 'Oct', collected: 3.6, missed: 0.05 },
    { month: 'Nov', collected: 3.4, missed: 0.08 }, { month: 'Dec', collected: 3.9, missed: 0.03 },
    { month: 'Jan', collected: 4.1, missed: 0.12 }, { month: 'Feb', collected: 4.4, missed: 0.05 },
];
const statusDistrib = [
    { name: 'Active', value: 7, color: '#10b981' },
    { name: 'Matured', value: 2, color: '#f59e0b' },
    { name: 'Defaulted', value: 1, color: '#ef4444' },
    { name: 'Premature Closed', value: 1, color: '#8b5cf6' },
    { name: 'Closed', value: 1, color: '#94a3b8' },
];
const maturityForecast = [
    { month: 'Mar 26', amount: 16.1, count: 2 },
    { month: 'Jun 26', amount: 4.3, count: 2 },
    { month: 'Sep 26', amount: 2.2, count: 1 },
    { month: 'Nov 26', amount: 11.6, count: 1 },
    { month: 'Jun 27', amount: 85.4, count: 2 },
    { month: 'Sep 27', amount: 22.5, count: 1 },
];
const completionData = ACCOUNTS.filter(a => a.status === 'Active').map(a => ({
    id: a.id, name: a.holder.split(' ')[0], pct: Math.round((a.installmentsPaid / a.tenureMonths) * 100),
}));

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fade = (delay = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay } });

function WCard({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
    return (
        <div {...fade(delay)} className={cn('bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm shadow-slate-200/50 dark:shadow-none hover:shadow-md hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/40 transition-all duration-300', className)}>
            {children}
        </div>
    );
}

const STATUS_CFG: Record<RDStatus, { dot: string; badge: string }> = {
    'Active': { dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Matured': { dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
    'Closed': { dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400' },
    'Defaulted': { dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' },
    'Premature Closed': { dot: 'bg-violet-500', badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400' },
};

function fmt(n: number) {
    if (Math.abs(n) >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
    if (Math.abs(n) >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    return `₹${n.toLocaleString('en-IN')}`;
}

function daysLabel(days: number) {
    if (days < 0) return { text: `Matured ${Math.abs(days)}d ago`, color: 'text-amber-500 dark:text-amber-400' };
    if (days === 0) return { text: 'Matures Today!', color: 'text-red-600 dark:text-red-400' };
    if (days <= 30) return { text: `${days}d`, color: 'text-red-500 dark:text-red-400' };
    if (days <= 90) return { text: `${days}d`, color: 'text-orange-500 dark:text-orange-400' };
    return { text: `${days}d`, color: 'text-slate-500 dark:text-slate-400' };
}

function toCustomer(a: RDAccount): Customer {
    return {
        id: a.cif, name: a.holder, type: 'Individual',
        segment: a.installment >= 50000 ? 'HNI' : 'Retail',
        city: a.branch.split(' ')[0], accounts: 1, balance: a.totalDeposited,
        loans: 0, cards: 0,
        kycStatus: a.kycStatus === 'Verified' ? 'Verified' : 'Pending',
        risk: a.status === 'Defaulted' || a.missedInstallments > 2 ? 'High' : 'Low',
        joinDate: a.startDate, ltv: 0,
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
                <p key={p.name} style={{ color: p.color ?? '#10b981' }} className="font-medium">
                    {p.name}: {typeof p.value === 'number' ? (p.value < 10 ? `₹${p.value}Cr` : `₹${p.value}Cr`) : p.value}
                </p>
            ))}
        </div>
    );
};

// ─── Mini Progress Bar ────────────────────────────────────────────────────────
function ProgressBar({ pct, color = 'bg-emerald-500' }: { pct: number; color?: string }) {
    return (
        <div className="w-full h-1.5 bg-slate-100 dark:bg-neutral-700 rounded-full overflow-hidden">
            <div style={{ width: `${pct}%` }}
                className={cn('h-full rounded-full', color)}
            />
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function RecurringDepositAccounts() {
    const [search, setSearch] = useState('');
    const [statusFil, setStatusFil] = useState<'All' | RDStatus>('All');
    const [sortField, setSortField] = useState<keyof RDAccount>('installment');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<RDAccount | null>(null);
    const [view, setView] = useState<'list' | 'new'>('list');
    const [refreshing, setRefreshing] = useState(false);
    const PAGE = 8;

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        let r = ACCOUNTS.filter(a =>
            (statusFil === 'All' || a.status === statusFil) &&
            (!q || a.holder.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) ||
                a.cif.toLowerCase().includes(q) || a.branch.toLowerCase().includes(q))
        );
        return [...r].sort((a, b) => {
            const av = a[sortField] as any, bv = b[sortField] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, statusFil, sortField, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE));
    const hs = (k: keyof RDAccount) => { if (sortField === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortField(k); setSortDir('desc'); } };
    const doRefresh = () => { setRefreshing(true); setSearch(''); setStatusFil('All'); setPage(1); setTimeout(() => setRefreshing(false), 800); };

    // ─ KPIs
    const active = ACCOUNTS.filter(a => a.status === 'Active').length;
    const matured = ACCOUNTS.filter(a => a.status === 'Matured').length;
    const defaulted = ACCOUNTS.filter(a => a.status === 'Defaulted').length;
    const prematureClosed = ACCOUNTS.filter(a => a.status === 'Premature Closed').length;
    const totalCorpus = ACCOUNTS.reduce((s, a) => s + a.totalDeposited, 0);
    const totalMaturity = ACCOUNTS.filter(a => a.status === 'Active').reduce((s, a) => s + a.maturityAmount, 0);
    const totalMissed = ACCOUNTS.reduce((s, a) => s + a.missedInstallments, 0);
    const autoDebitCount = ACCOUNTS.filter(a => a.autoDebit).length;
    const monthlyCollection = ACCOUNTS.filter(a => a.status === 'Active').reduce((s, a) => s + a.installment, 0);

    // Guards
    if (view === 'new') return <OnboardCustomer onBack={() => setView('list')} />;
    if (selected) return <CustomerDetail customer={toCustomer(selected)} onBack={() => setSelected(null)} />;

    const SortTh = ({ field, label }: { field: keyof RDAccount; label: string }) => (
        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4 cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors whitespace-nowrap" onClick={() => hs(field)}>
            <span className="flex items-center gap-1">{label}
                {sortField === field ? (sortDir === 'desc' ? <ChevronDown size={10} /> : <ChevronUp size={10} />) : null}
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
                        <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
                            <RotateCcw size={19} className="text-violet-600 dark:text-violet-400" />
                        </div>
                        Recurring Deposit Accounts
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Monthly Installments · Flexi RD · Auto-Debit · Tax-Saver RD</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={doRefresh} className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} /> Refresh
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Export
                    </button>
                    <button onClick={() => setView('new')} className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-violet-600 hover:bg-violet-700 text-white transition-colors shadow-sm shadow-violet-200 dark:shadow-none">
                        <Plus size={13} /> New RD
                    </button>
                </div>
            </div>

            {/* ── KPI Cards ───────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-3">
                {[
                    { l: 'Total RDs', v: ACCOUNTS.length, icon: <RotateCcw size={15} />, col: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400', sub: 'All deposits' },
                    { l: 'Active', v: active, icon: <CheckCircle2 size={15} />, col: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', sub: 'Running' },
                    { l: 'Matured', v: matured, icon: <Target size={15} />, col: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', sub: 'Pending action' },
                    { l: 'Defaulted', v: defaulted, icon: <AlertTriangle size={15} />, col: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400', sub: 'Missed 3+' },
                    { l: 'Premature Exit', v: prematureClosed, icon: <Zap size={15} />, col: 'bg-pink-50 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400', sub: 'Penalty applied' },
                    { l: 'Total Corpus', v: fmt(totalCorpus), icon: <BadgeIndianRupee size={15} />, col: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', sub: 'Total deposited' },
                    { l: 'Maturity Pool', v: fmt(totalMaturity), icon: <TrendingUp size={15} />, col: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', sub: 'Projected payout' },
                    { l: 'Monthly Inflow', v: fmt(monthlyCollection), icon: <Banknote size={15} />, col: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', sub: 'Mar 2026 due' },
                    { l: 'Missed Installs', v: totalMissed, icon: <XCircle size={15} />, col: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', sub: 'Across portfolio' },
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
                {/* Corpus Growth */}
                <WCard delay={0.14} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">RD Corpus Growth</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">₹44.3 Cr</p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-1 rounded-lg">
                            <TrendingUp size={11} /> +9.1%
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <AreaChart data={corpusTrend}>
                            <defs>
                                <linearGradient id="rdCorpus" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                            <Tooltip content={<ChartTip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="corpus" name="Corpus" stroke="#8b5cf6" strokeWidth={2} fill="url(#rdCorpus)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Collection vs Missed */}
                <WCard delay={0.16} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Collections vs Missed</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Feb: ₹4.4Cr collected · ₹0.05Cr missed</p>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <BarChart data={installmentCollection} barSize={9} barGap={2}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}Cr`} />
                            <Tooltip content={<ChartTip />} />
                            <Bar isAnimationActive={false} dataKey="collected" name="Collected" fill="#10b981" radius={[3, 3, 0, 0]} />
                            <Bar isAnimationActive={false} dataKey="missed" name="Missed" fill="#ef4444" radius={[3, 3, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Status Donut */}
                <WCard delay={0.18} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Portfolio Status Distribution</p>
                    <div className="flex items-center gap-4">
                        <ResponsiveContainer width={110} height={110}>
                            <PieChart>
                                <Pie isAnimationActive={false} data={statusDistrib} cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={2} dataKey="value">
                                    {statusDistrib.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v} RDs`, '']} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex-1 space-y-1.5">
                            {statusDistrib.map(t => (
                                <div key={t.name} className="flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
                                        <span className="text-slate-500 dark:text-slate-400">{t.name}</span>
                                    </div>
                                    <span className="font-semibold text-slate-800 dark:text-white">{t.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </WCard>
            </div>

            {/* ── Charts Row 2 ─────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Maturity Forecast */}
                <WCard delay={0.20} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Maturity Payout Forecast</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">₹142.1 Cr projected over 18 months</p>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-violet-600 bg-violet-50 dark:bg-violet-900/20 dark:text-violet-400 px-2 py-1 rounded-lg">
                            <Calendar size={11} /> 6 Waves
                        </span>
                    </div>
                    <ResponsiveContainer width="100%" height={110}>
                        <BarChart data={maturityForecast} barSize={22}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                            <Tooltip formatter={(v: number, n: string) => [n === 'amount' ? `₹${v}Cr` : `${v} RDs`, n === 'amount' ? 'Payout' : 'Count']} />
                            <Bar isAnimationActive={false} dataKey="amount" name="amount" radius={[4, 4, 0, 0]}>
                                {maturityForecast.map((_, i) => (
                                    <Cell key={i} fill={i === 0 ? '#ef4444' : i === 1 ? '#f97316' : '#8b5cf6'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </WCard>

                {/* Completion Progress — Active RDs */}
                <WCard delay={0.22} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Active RD Completion Progress</p>
                    <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">
                        {completionData.map(r => (
                            <div key={r.id}>
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-[10px] text-slate-600 dark:text-slate-400 truncate max-w-[140px]">{ACCOUNTS.find(a => a.id === r.id)?.holder}</span>
                                    <span className="text-[10px] font-bold text-violet-600 dark:text-violet-400 ml-2 flex-shrink-0">{r.pct}%</span>
                                </div>
                                <ProgressBar
                                    pct={r.pct}
                                    color={r.pct >= 80 ? 'bg-emerald-500' : r.pct >= 50 ? 'bg-violet-500' : 'bg-orange-400'}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-50 dark:border-neutral-800 grid grid-cols-3 gap-2">
                        {[
                            { l: 'Avg Rate', v: `${(ACCOUNTS.filter(a => a.status === 'Active').reduce((s, a) => s + a.interestRate, 0) / active).toFixed(2)}%`, c: 'text-violet-600 dark:text-violet-400' },
                            { l: 'Auto-Debit', v: `${autoDebitCount}/${ACCOUNTS.length}`, c: 'text-emerald-600 dark:text-emerald-400' },
                            { l: 'Bounce Rate', v: `${((totalMissed / (ACCOUNTS.reduce((s, a) => s + a.installmentsPaid + a.missedInstallments, 0))) * 100).toFixed(1)}%`, c: 'text-red-600 dark:text-red-400' },
                        ].map(m => (
                            <div key={m.l} className="text-center">
                                <p className={cn('text-sm font-bold', m.c)}>{m.v}</p>
                                <p className="text-[9px] text-slate-400 mt-0.5">{m.l}</p>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── RD Table ────────────────────────────────────────────────────── */}
            <WCard delay={0.24} className="overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search holder, RD ID, branch..." className="pl-8 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30 transition-all w-52" />
                        </div>
                        <select value={statusFil} onChange={e => { setStatusFil(e.target.value as any); setPage(1); }} className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-400/30 transition-all">
                            <option value="All">All Status</option>
                            {(['Active', 'Matured', 'Defaulted', 'Premature Closed', 'Closed'] as RDStatus[]).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0">{filtered.length} RD accounts</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-50 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-800/30">
                                <th className="text-left pl-5 pt-3 pb-3"><span className="text-[10px] font-medium text-slate-400">Account Holder</span></th>
                                <SortTh field="id" label="RD ID" />
                                <SortTh field="installment" label="Installment" />
                                <SortTh field="interestRate" label="Rate" />
                                <SortTh field="tenureMonths" label="Tenure" />
                                <th className="text-[10px] font-medium text-slate-400 pb-3 pr-4 whitespace-nowrap">Progress</th>
                                <SortTh field="missedInstallments" label="Missed" />
                                <SortTh field="maturityAmount" label="Maturity Val." />
                                <SortTh field="daysToMaturity" label="Matures In" />
                                <SortTh field="status" label="Status" />
                                <th className="text-[10px] font-medium text-slate-400 pb-3 pr-4">Auto-Debit</th>
                                <th className="pb-3 pr-5" />
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((a, i) => {
                                const st = STATUS_CFG[a.status];
                                const dl = daysLabel(a.daysToMaturity);
                                const pct = Math.round((a.installmentsPaid / a.tenureMonths) * 100);
                                const progressColor = pct >= 80 ? 'bg-emerald-500' : pct >= 50 ? 'bg-violet-500' : 'bg-orange-400';
                                return (
                                    <tr key={a.id}
                                        onClick={() => setSelected(a)}
                                        className="border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/60 dark:hover:bg-neutral-800/30 cursor-pointer transition-colors group">
                                        <td className="pl-5 py-3.5">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-8 h-8 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center text-violet-700 dark:text-violet-400 text-[10px] font-bold flex-shrink-0">
                                                    {a.holder.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">{a.holder}</p>
                                                    <p className="text-[10px] text-slate-400">{a.cif} · {a.branch}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className="text-xs font-mono text-slate-700 dark:text-slate-300">{a.id}</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs font-bold text-slate-800 dark:text-white">{fmt(a.installment)}/mo</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{a.interestRate}%</span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs text-slate-600 dark:text-slate-400">{a.tenureMonths} mo</p>
                                        </td>
                                        <td className="pr-4 py-3.5 min-w-[100px]">
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-[10px]">
                                                    <span className="text-slate-400">{a.installmentsPaid}/{a.tenureMonths}</span>
                                                    <span className="font-semibold text-violet-600 dark:text-violet-400">{pct}%</span>
                                                </div>
                                                <ProgressBar pct={pct} color={progressColor} />
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-xs font-bold', a.missedInstallments > 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-400')}>
                                                {a.missedInstallments > 0 ? `${a.missedInstallments} ⚠️` : '—'}
                                            </span>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{fmt(a.maturityAmount)}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <p className="text-[10px] text-slate-400">{a.maturityDate}</p>
                                            <p className={cn('text-[10px] font-semibold', dl.color)}>{dl.text}</p>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <div className="flex items-center gap-1.5">
                                                <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', st.dot)} />
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', st.badge)}>{a.status}</span>
                                            </div>
                                        </td>
                                        <td className="pr-4 py-3.5">
                                            <span className={cn('text-[10px] font-semibold', a.autoDebit ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400')}>
                                                {a.autoDebit ? 'On' : 'Off'}
                                            </span>
                                        </td>
                                        <td className="pr-5 py-3.5">
                                            <button className="p-1.5 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-900/20 text-slate-400 hover:text-violet-600 transition-colors opacity-0 group-hover:opacity-100">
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
                            <button key={n} onClick={() => setPage(n)} className={cn('w-7 h-7 text-xs font-semibold rounded-lg transition-colors', n === page ? 'bg-violet-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{n}</button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors">Next</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
