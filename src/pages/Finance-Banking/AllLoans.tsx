import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Search, Download, Filter, ChevronDown, ChevronUp, ChevronRight,
    Landmark, AlertTriangle, CheckCircle2, Clock, TrendingUp, TrendingDown,
    Home, Car, Briefcase, GraduationCap, Building2, ArrowLeft,
    BarChart3, FileText, RefreshCw, Shield, AlertCircle,
    Users, DollarSign, Activity, Zap, Plus, Eye, Gem
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
    LineChart, Line
} from 'recharts';
import LoanDetail, { type LoanProduct } from './LoanDetail';
import LoanApplication from './LoanApplication';

// ─── Types ────────────────────────────────────────────────────────────────────
type LoanType = 'Personal' | 'Home / Mortgage' | 'Auto' | 'Business' | 'Education';
type LoanStatus = 'Active' | 'Overdue' | 'Closed' | 'NPA' | 'Under Review';

interface Loan {
    id: string;
    loanNumber: string;
    customer: string;
    customerId: string;
    type: LoanType;
    status: LoanStatus;
    sanctionedAmount: number;
    outstanding: number;
    emi: number;
    rate: string;
    tenure: string;
    disbursedDate: string;
    nextDueDate: string;
    totalPaid: number;
    overdueDays: number;
    branch: string;
    cibil: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const LOANS: Loan[] = [
    { id: 'L-001', loanNumber: 'FCB-PL-2024-0081', customer: 'Priya Mehta', customerId: 'CUS-10012', type: 'Personal', status: 'Active', sanctionedAmount: 500000, outstanding: 342800, emi: 11200, rate: '12.5%', tenure: '48M', disbursedDate: 'Jan 2023', nextDueDate: '10 Mar 2025', totalPaid: 157200, overdueDays: 0, branch: 'Bandra West', cibil: 762 },
    { id: 'L-002', loanNumber: 'FCB-HL-2022-0033', customer: 'Rajan Mehta', customerId: 'CUS-10018', type: 'Home / Mortgage', status: 'Active', sanctionedAmount: 8500000, outstanding: 7210000, emi: 68400, rate: '8.9%', tenure: '240M', disbursedDate: 'Mar 2022', nextDueDate: '05 Mar 2025', totalPaid: 1290000, overdueDays: 0, branch: 'Andheri East', cibil: 801 },
    { id: 'L-003', loanNumber: 'FCB-AL-2023-0145', customer: 'Deepak Kulkarni', customerId: 'CUS-10034', type: 'Auto', status: 'Overdue', sanctionedAmount: 750000, outstanding: 580000, emi: 16800, rate: '10.2%', tenure: '60M', disbursedDate: 'Jul 2023', nextDueDate: '01 Feb 2025', totalPaid: 170000, overdueDays: 28, branch: 'Dadar', cibil: 634 },
    { id: 'L-004', loanNumber: 'FCB-BL-2021-0022', customer: 'TechStar Solutions', customerId: 'CUS-20009', type: 'Business', status: 'Active', sanctionedAmount: 5000000, outstanding: 3120000, emi: 98000, rate: '14.0%', tenure: '60M', disbursedDate: 'May 2021', nextDueDate: '15 Mar 2025', totalPaid: 1880000, overdueDays: 0, branch: 'Fort', cibil: 740 },
    { id: 'L-005', loanNumber: 'FCB-EL-2024-0209', customer: 'Neha Sharma', customerId: 'CUS-10051', type: 'Education', status: 'Active', sanctionedAmount: 1200000, outstanding: 1080000, emi: 15600, rate: '9.5%', tenure: '84M', disbursedDate: 'Aug 2024', nextDueDate: '20 Mar 2025', totalPaid: 120000, overdueDays: 0, branch: 'Kurla', cibil: 688 },
    { id: 'L-006', loanNumber: 'FCB-PL-2022-0067', customer: 'Sunita Rao', customerId: 'CUS-10063', type: 'Personal', status: 'NPA', sanctionedAmount: 300000, outstanding: 268000, emi: 9200, rate: '15.5%', tenure: '36M', disbursedDate: 'Feb 2022', nextDueDate: '01 Dec 2024', totalPaid: 32000, overdueDays: 97, branch: 'Vile Parle', cibil: 520 },
    { id: 'L-007', loanNumber: 'FCB-AL-2023-0087', customer: 'Mohan Patel', customerId: 'CUS-10072', type: 'Auto', status: 'Active', sanctionedAmount: 600000, outstanding: 412000, emi: 13200, rate: '9.9%', tenure: '60M', disbursedDate: 'Apr 2023', nextDueDate: '12 Mar 2025', totalPaid: 188000, overdueDays: 0, branch: 'Mulund', cibil: 755 },
    { id: 'L-008', loanNumber: 'FCB-HL-2019-0011', customer: 'Kamla Devi', customerId: 'CUS-10084', type: 'Home / Mortgage', status: 'Closed', sanctionedAmount: 3500000, outstanding: 0, emi: 0, rate: '8.5%', tenure: '180M', disbursedDate: 'Mar 2019', nextDueDate: '—', totalPaid: 3500000, overdueDays: 0, branch: 'Thane', cibil: 812 },
    { id: 'L-009', loanNumber: 'FCB-BL-2023-0198', customer: 'Global Traders Ltd', customerId: 'CUS-20015', type: 'Business', status: 'Under Review', sanctionedAmount: 10000000, outstanding: 10000000, emi: 0, rate: '13.5%', tenure: '84M', disbursedDate: '—', nextDueDate: '—', totalPaid: 0, overdueDays: 0, branch: 'Nariman Point', cibil: 710 },
    { id: 'L-010', loanNumber: 'FCB-PL-2023-0312', customer: 'Ramesh Kumar', customerId: 'CUS-10091', type: 'Personal', status: 'Active', sanctionedAmount: 250000, outstanding: 87000, emi: 7800, rate: '13.0%', tenure: '36M', disbursedDate: 'Nov 2022', nextDueDate: '08 Mar 2025', totalPaid: 163000, overdueDays: 0, branch: 'Borivali', cibil: 723 },
    { id: 'L-011', loanNumber: 'FCB-EL-2023-0077', customer: 'Ananya Singh', customerId: 'CUS-10102', type: 'Education', status: 'Overdue', sanctionedAmount: 800000, outstanding: 720000, emi: 11000, rate: '10.0%', tenure: '84M', disbursedDate: 'Jun 2023', nextDueDate: '15 Jan 2025', totalPaid: 80000, overdueDays: 45, branch: 'Powai', cibil: 601 },
    { id: 'L-012', loanNumber: 'FCB-HL-2020-0044', customer: 'Vijay Malhotra', customerId: 'CUS-10115', type: 'Home / Mortgage', status: 'Active', sanctionedAmount: 6000000, outstanding: 4830000, emi: 53200, rate: '9.1%', tenure: '240M', disbursedDate: 'Sep 2020', nextDueDate: '03 Mar 2025', totalPaid: 1170000, overdueDays: 0, branch: 'Chembur', cibil: 789 },
];

// ─── Config ───────────────────────────────────────────────────────────────────
const TYPE_CFG: Record<LoanType, { color: string; bg: string; darkBg: string; icon: React.ReactNode }> = {
    'Personal': { color: '#6366f1', bg: 'bg-indigo-50 text-indigo-700', darkBg: 'dark:bg-indigo-900/20 dark:text-indigo-400', icon: <Users size={14} /> },
    'Home / Mortgage': { color: '#0ea5e9', bg: 'bg-sky-50 text-sky-700', darkBg: 'dark:bg-sky-900/20 dark:text-sky-400', icon: <Home size={14} /> },
    'Auto': { color: '#f59e0b', bg: 'bg-amber-50 text-amber-700', darkBg: 'dark:bg-amber-900/20 dark:text-amber-400', icon: <Car size={14} /> },
    'Business': { color: '#10b981', bg: 'bg-emerald-50 text-emerald-700', darkBg: 'dark:bg-emerald-900/20 dark:text-emerald-400', icon: <Briefcase size={14} /> },
    'Education': { color: '#8b5cf6', bg: 'bg-violet-50 text-violet-700', darkBg: 'dark:bg-violet-900/20 dark:text-violet-400', icon: <GraduationCap size={14} /> },
};

const STATUS_CFG: Record<LoanStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Overdue: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    Closed: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    NPA: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-600' },
    'Under Review': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
};

// ─── Chart Data ───────────────────────────────────────────────────────────────
const DISBURSEMENT_TREND = [
    { month: 'Oct', disbursed: 42, collected: 38 },
    { month: 'Nov', disbursed: 55, collected: 49 },
    { month: 'Dec', disbursed: 38, collected: 41 },
    { month: 'Jan', disbursed: 68, collected: 57 },
    { month: 'Feb', disbursed: 74, collected: 62 },
    { month: 'Mar', disbursed: 31, collected: 28 },
];

const NPA_TREND = [
    { month: 'Oct', rate: 2.1 }, { month: 'Nov', rate: 2.4 }, { month: 'Dec', rate: 3.1 },
    { month: 'Jan', rate: 2.8 }, { month: 'Feb', rate: 2.5 }, { month: 'Mar', rate: 2.2 },
];

const TYPE_PIE = [
    { name: 'Personal', value: 3, color: '#6366f1' },
    { name: 'Home', value: 3, color: '#0ea5e9' },
    { name: 'Auto', value: 2, color: '#f59e0b' },
    { name: 'Business', value: 2, color: '#10b981' },
    { name: 'Education', value: 2, color: '#8b5cf6' },
];

const STATUS_PIE = [
    { name: 'Active', value: 7, color: '#10b981' },
    { name: 'Overdue', value: 2, color: '#f59e0b' },
    { name: 'NPA', value: 1, color: '#ef4444' },
    { name: 'Closed', value: 1, color: '#94a3b8' },
    { name: 'Review', value: 1, color: '#3b82f6' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fade = (d = 0) => ({
    initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any }
});
const fmtCr = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;

const ChartTip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => (
            <div key={p.dataKey} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                <span className="text-slate-400">{p.name}:</span>
                <span className="font-bold">{p.value}{typeof p.value === 'number' && p.value < 10 ? '%' : 'L'}</span>
            </div>
        ))}
    </div>
);

const PAGE_SIZE = 8;

// ─── Loan Hub Card ────────────────────────────────────────────────────────────
function LoanHubCard({ label, view, desc, stat, from, to, icon, onNavigate }: {
    label: string; view: string; desc: string; stat: string;
    from: string; to: string; icon: React.ReactNode;
    onNavigate?: (v: string) => void;
}) {
    return (
        <motion.button
            onClick={() => onNavigate?.(view)}
            className="group relative rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
            style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
        >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18) 0%, transparent 70%)' }} />
            <div className="p-4">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3 text-white">
                    {icon}
                </div>
                <p className="text-[12px] font-bold text-white leading-tight">{label}</p>
                <p className="text-[10px] text-white/70 mt-0.5 leading-tight">{desc}</p>
                <div className="flex items-center justify-between mt-3">
                    <span className="text-[10px] font-semibold text-white/80 bg-white/15 px-2 py-0.5 rounded-full">{stat}</span>
                    <ChevronRight size={14} className="text-white/70 group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </motion.button>
    );
}

// ─── Risk Badge ───────────────────────────────────────────────────────────────
function CibilBadge({ score }: { score: number }) {
    const color = score >= 750 ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400'
        : score >= 650 ? 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400'
            : 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400';
    return <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums', color)}>{score}</span>;
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function AllLoans({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState<LoanType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<LoanStatus | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof Loan>('id');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [selected, setSelected] = useState<Loan | null>(null);
    const [showApp, setShowApp] = useState(false);

    // ── Filtered + sorted data ─────────────────────────────────────────────
    const filtered = useMemo(() => {
        let d = [...LOANS];
        if (search) {
            const q = search.toLowerCase();
            d = d.filter(l => l.customer.toLowerCase().includes(q) || l.loanNumber.toLowerCase().includes(q) || l.customerId.toLowerCase().includes(q) || l.branch.toLowerCase().includes(q));
        }
        if (typeFilter !== 'All') d = d.filter(l => l.type === typeFilter);
        if (statusFilter !== 'All') d = d.filter(l => l.status === statusFilter);
        d.sort((a, b) => {
            const av = a[sortKey], bv = b[sortKey];
            const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv));
            return sortDir === 'asc' ? cmp : -cmp;
        });
        return d;
    }, [search, typeFilter, statusFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const doSort = (k: keyof Loan) => {
        if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortKey(k); setSortDir('asc'); }
        setPage(1);
    };
    const SI = ({ k }: { k: keyof Loan }) => sortKey === k
        ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />)
        : null;

    // ── Aggregate KPIs ─────────────────────────────────────────────────────
    const totalPortfolio = LOANS.reduce((s, l) => s + l.outstanding, 0);
    const totalDisbursed = LOANS.reduce((s, l) => s + l.sanctionedAmount, 0);
    const totalCollected = LOANS.reduce((s, l) => s + l.totalPaid, 0);
    const activeCount = LOANS.filter(l => l.status === 'Active').length;
    const overdueCount = LOANS.filter(l => l.status === 'Overdue').length;
    const npaCount = LOANS.filter(l => l.status === 'NPA').length;
    const npaAmount = LOANS.filter(l => l.status === 'NPA').reduce((s, l) => s + l.outstanding, 0);
    const collectionRate = Math.round((totalCollected / totalDisbursed) * 100);

    // ── Drill-down: convert to LoanProduct for LoanDetail ─────────────────
    const toLoanProduct = (l: Loan): LoanProduct => ({
        type: `${l.type} Loan`,
        outstanding: l.outstanding,
        emi: l.emi,
        tenure: l.tenure,
        rate: l.rate,
        icon: TYPE_CFG[l.type].icon as React.ReactNode,
        color: TYPE_CFG[l.type].color,
        loanNumber: l.loanNumber,
        sanctionedAmount: l.sanctionedAmount,
        disbursedDate: l.disbursedDate,
        nextDueDate: l.nextDueDate,
        totalPaid: l.totalPaid,
        overdueDays: l.overdueDays,
    });

    // ── Application View ───────────────────────────────────────────────────
    if (showApp) {
        return (
            <AnimatePresence mode="wait">
                <LoanApplication key="loan-app" onBack={() => setShowApp(false)} />
            </AnimatePresence>
        );
    }

    // ── Detail View ────────────────────────────────────────────────────────
    if (selected) {
        return (
            <AnimatePresence mode="wait">
                <LoanDetail key={selected.id} loan={toLoanProduct(selected)} onBack={() => setSelected(null)} />
            </AnimatePresence>
        );
    }

    return (
        <div className="space-y-6 pb-10">

            {/* ── Page Header ─────────────────────────────────────────────────── */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                        <Landmark size={20} className="text-indigo-500" /> All Loans
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {LOANS.length} loans · Portfolio: {fmtCr(totalPortfolio)} · Collection Rate: {collectionRate}%
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setShowApp(true)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm">
                        <Plus size={13} /> New Loan Application
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* ── KPI Widgets Row 1 ─────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Portfolio', value: fmtCr(totalPortfolio), sub: 'Outstanding principal', icon: <DollarSign size={18} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: '+4.2%', up: true },
                    { label: 'Active Loans', value: activeCount, sub: `${LOANS.length} total loans`, icon: <Activity size={18} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: '+2 this month', up: true },
                    { label: 'Overdue / NPA', value: `${overdueCount + npaCount}`, sub: `NPA: ${fmtL(npaAmount)}`, icon: <AlertTriangle size={18} />, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', trend: '−1 resolved', up: false },
                    { label: 'Collection Rate', value: `${collectionRate}%`, sub: `₹${(totalCollected / 10000000).toFixed(1)}Cr recovered`, icon: <Shield size={18} />, color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: '+1.3% vs last month', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fade(i * 0.07)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}>
                            <span className={k.color}>{k.icon}</span>
                        </div>
                        <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                            <p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5 leading-tight">{k.value}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                            <div className={cn('flex items-center gap-1 mt-1.5 text-[10px] font-semibold', k.up ? 'text-emerald-600' : 'text-rose-500')}>
                                {k.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                                {k.trend}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ── KPI Widgets Row 2 (secondary) ───────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Avg Interest Rate', value: '11.1%', sub: 'Weighted avg', color: 'text-amber-600' },
                    { label: 'NPA Ratio', value: '2.2%', sub: 'of total portfolio', color: 'text-red-600' },
                    { label: 'Avg CIBIL Score', value: '712', sub: 'All active borrowers', color: 'text-teal-600' },
                    { label: 'Loans Under Review', value: '1', sub: 'Pending sanction', color: 'text-blue-600' },
                ].map((k, i) => (
                    <div key={k.label} {...fade(0.1 + i * 0.05)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 flex flex-col justify-between">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                        <p className={cn('text-2xl font-bold mt-1 leading-tight', k.color)}>{k.value}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* ── Charts Row ───────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Disbursement vs Collection Trend */}
                <div {...fade(0.12)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Disbursement vs Collection (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Last 6 months · Monthly view</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px]">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" />Disbursed</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />Collected</span>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={DISBURSEMENT_TREND} margin={{ top: 5, right: 5, left: -10, bottom: 0 }} barGap={4}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={false} dataKey="disbursed" name="Disbursed" fill="#6366f1" radius={[5, 5, 0, 0]} barSize={16} opacity={0.9} />
                                <Bar isAnimationActive={false} dataKey="collected" name="Collected" fill="#10b981" radius={[5, 5, 0, 0]} barSize={16} opacity={0.85} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Loan Type Distribution */}
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Loan Type Distribution</h3>
                    <p className="text-[11px] text-slate-400 mb-3">By loan count</p>
                    <div className="h-[140px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={TYPE_PIE} cx="50%" cy="50%" innerRadius={38} outerRadius={62} paddingAngle={3} dataKey="value">
                                    {TYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v, n) => [`${v} loans`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2">
                        {TYPE_PIE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-500 dark:text-slate-400">{e.name}</span>
                                <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 ml-auto">{e.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Second Charts Row ─────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* NPA Rate Trend */}
                <div {...fade(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">NPA Rate Trend</h3>
                    <p className="text-[11px] text-slate-400 mb-3">% of total portfolio</p>
                    <div className="h-[150px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={NPA_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[1.5, 4]} />
                                <Tooltip formatter={(v) => [`${v}%`, 'NPA Rate']} />
                                <Line isAnimationActive={false} type="monotone" dataKey="rate" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 3, fill: '#ef4444' }} activeDot={{ r: 5 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Portfolio Status Split */}
                <div {...fade(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Loan Status Breakdown</h3>
                    <p className="text-[11px] text-slate-400 mb-3">By count</p>
                    <div className="h-[100px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={STATUS_PIE} cx="50%" cy="50%" outerRadius={48} paddingAngle={2} dataKey="value">
                                    {STATUS_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v, n) => [`${v} loans`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-3">
                        {STATUS_PIE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-500 dark:text-slate-400">{e.name}</span>
                                <span className="text-[10px] font-bold ml-auto text-slate-700 dark:text-slate-300">{e.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Alerts */}
                <div {...fade(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Risk & Alerts</h3>
                    <div className="space-y-2.5">
                        {[
                            { msg: `${npaCount} loan(s) classified as NPA`, color: 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800', icon: <AlertCircle size={13} className="text-red-500 flex-shrink-0" /> },
                            { msg: `${overdueCount} EMI(s) overdue — action needed`, color: 'bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800', icon: <Clock size={13} className="text-amber-500 flex-shrink-0" /> },
                            { msg: '1 high-value loan under sanction review', color: 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800', icon: <Eye size={13} className="text-blue-500 flex-shrink-0" /> },
                            { msg: 'CIBIL refresh scheduled for 3 accounts', color: 'bg-sky-50 dark:bg-sky-900/10 border-sky-200 dark:border-sky-800', icon: <RefreshCw size={13} className="text-sky-500 flex-shrink-0" /> },
                            { msg: 'Collection rate improved 1.3% this month', color: 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800', icon: <TrendingUp size={13} className="text-emerald-500 flex-shrink-0" /> },
                        ].map((a, i) => (
                            <div key={i}
                                className={cn('flex items-start gap-2.5 p-2.5 rounded-xl border text-xs text-slate-600 dark:text-slate-400', a.color)}>
                                {a.icon}
                                <span>{a.msg}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Loan Management Hub ───────────────────────────────────────────── */}
            <div {...fade(0.22)}>
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-sm font-bold text-slate-800 dark:text-white">Loan Management Hub</h2>
                        <p className="text-[11px] text-slate-400 mt-0.5">Quick access to all loan sections</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
                    {[
                        { label: 'Personal Loans', view: 'Personal Loans', desc: 'Consumer credit', stat: '3 active', from: '#6366f1', to: '#818cf8', icon: <Users size={18} />, isApp: false },
                        { label: 'Home Loans', view: 'Home / Mortgage Loans', desc: 'Mortgage & housing', stat: '3 active', from: '#0ea5e9', to: '#38bdf8', icon: <Home size={18} />, isApp: false },
                        { label: 'Auto Loans', view: 'Auto Loans', desc: 'Vehicle financing', stat: '2 active', from: '#f59e0b', to: '#fbbf24', icon: <Car size={18} />, isApp: false },
                        { label: 'Gold Loans', view: 'Gold Loans', desc: 'Quick gold-backed', stat: '48 hr TAT', from: '#d97706', to: '#f59e0b', icon: <Gem size={18} />, isApp: false },
                        { label: 'Business Loans', view: 'Business Loans', desc: 'Corporate credit', stat: '2 active', from: '#10b981', to: '#34d399', icon: <Briefcase size={18} />, isApp: false },
                        { label: 'Education Loans', view: 'Education Loans', desc: 'Study financing', stat: '2 active', from: '#8b5cf6', to: '#a78bfa', icon: <GraduationCap size={18} />, isApp: false },
                        { label: 'Applications', view: 'Loan Applications', desc: 'Pending approvals', stat: '3 pending', from: '#f43f5e', to: '#fb7185', icon: <FileText size={18} />, isApp: false },
                        { label: 'EMI Schedule', view: 'EMI Schedule', desc: 'Repayment calendar', stat: '24 EMIs due', from: '#14b8a6', to: '#2dd4bf', icon: <BarChart3 size={18} />, isApp: false },
                        { label: 'Overdue / NPA', view: 'Overdue / NPA Loans', desc: 'Stressed assets', stat: '3 loans', from: '#ef4444', to: '#f87171', icon: <AlertTriangle size={18} />, isApp: false },
                        { label: 'Restructuring', view: 'Loan Restructuring', desc: 'Modified terms', stat: '1 case', from: '#64748b', to: '#94a3b8', icon: <RefreshCw size={18} />, isApp: false },
                        { label: 'Repayments', view: 'Loan Repayments', desc: 'Payment tracking', stat: '₹6.2Cr/mo', from: '#0891b2', to: '#22d3ee', icon: <TrendingDown size={18} />, isApp: false },
                        { label: 'Collateral', view: 'Collateral Management', desc: 'Asset register', stat: '8 assets', from: '#c2410c', to: '#fb923c', icon: <Shield size={18} />, isApp: false },
                        { label: 'New Application', view: '', desc: 'Start new loan', stat: 'Quick apply', from: '#1d4ed8', to: '#60a5fa', icon: <Plus size={18} />, isApp: true },
                    ].map(item => item.isApp
                        ? <motion.button key="new-app-hub"
                            onClick={() => setShowApp(true)}
                            className="group relative rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-all duration-300"
                            style={{ background: 'linear-gradient(135deg, #1d4ed8, #60a5fa)' }}>
                            <div className="p-4">
                                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3 text-white"><Plus size={18} /></div>
                                <p className="text-[12px] font-bold text-white">New Application</p>
                                <p className="text-[10px] text-white/70 mt-0.5">Start new loan</p>
                                <div className="flex items-center justify-between mt-3">
                                    <span className="text-[10px] font-semibold text-white/80 bg-white/15 px-2 py-0.5 rounded-full">Quick apply</span>
                                    <ChevronRight size={14} className="text-white/70 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </motion.button>
                        : <LoanHubCard key={item.view + item.label} {...item} onNavigate={onNavigate} />
                    )}
                </div>
            </div>

            {/* ── Loan Table ────────────────────────────────────────────────────── */}
            <div {...fade(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Table Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">All Loans</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {LOANS.length} loans</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        {/* Search */}
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                                placeholder="Search loans..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 w-44 transition-all"
                            />
                        </div>
                        {/* Filter toggle */}
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all',
                                showFilters ? 'border-indigo-300 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                    </div>
                </div>

                {/* Filter bar */}
                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">Loan Type</label>
                                    <select value={typeFilter} onChange={e => { setTypeFilter(e.target.value as any); setPage(1); }}
                                        className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/50">
                                        <option value="All">All Types</option>
                                        {(['Personal', 'Home / Mortgage', 'Auto', 'Business', 'Education'] as LoanType[]).map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">Status</label>
                                    <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                                        className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/50">
                                        <option value="All">All Statuses</option>
                                        {(['Active', 'Overdue', 'Closed', 'NPA', 'Under Review'] as LoanStatus[]).map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </div>
                                <button onClick={() => { setTypeFilter('All'); setStatusFilter('All'); setSearch(''); setPage(1); }}
                                    className="self-end px-3 py-2 text-xs text-slate-500 dark:text-slate-400 hover:text-rose-600 transition-colors">
                                    Clear Filters
                                </button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Loan No.', key: 'loanNumber' as keyof Loan },
                                    { label: 'Customer', key: 'customer' as keyof Loan },
                                    { label: 'Type', key: 'type' as keyof Loan },
                                    { label: 'Status', key: 'status' as keyof Loan },
                                    { label: 'Outstanding', key: 'outstanding' as keyof Loan },
                                    { label: 'EMI / Month', key: 'emi' as keyof Loan },
                                    { label: 'Rate', key: 'rate' as keyof Loan },
                                    { label: 'Next Due', key: 'nextDueDate' as keyof Loan },
                                    { label: 'CIBIL', key: 'cibil' as keyof Loan },
                                    { label: '', key: null },
                                ].map(h => (
                                    <th key={h.label}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.key && 'cursor-pointer select-none hover:text-slate-600 transition-colors')}
                                        onClick={() => h.key && doSort(h.key)}>
                                        <span className="flex items-center gap-1">{h.label}{h.key && <SI k={h.key} />}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {pageData.map((loan, i) => {
                                const typeCfg = TYPE_CFG[loan.type];
                                const stCfg = STATUS_CFG[loan.status];
                                return (
                                    <tr key={loan.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 group transition-colors cursor-pointer"
                                        onClick={() => setSelected(loan)}>

                                        {/* Loan Number */}
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{loan.loanNumber}</span>
                                        </td>

                                        {/* Customer */}
                                        <td className="py-3.5 pl-5 pr-3">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-800 dark:text-white">{loan.customer}</p>
                                                <p className="text-[10px] text-slate-400">{loan.customerId} · {loan.branch}</p>
                                            </div>
                                        </td>

                                        {/* Type */}
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 w-fit', typeCfg.bg, typeCfg.darkBg)}>
                                                {typeCfg.icon}
                                                {loan.type.split(' / ')[0]}
                                            </span>
                                        </td>

                                        {/* Status */}
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit', stCfg.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', stCfg.dot)} />
                                                {loan.status}
                                            </span>
                                        </td>

                                        {/* Outstanding */}
                                        <td className="py-3.5 pl-5 pr-3">
                                            <div>
                                                <p className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(loan.outstanding)}</p>
                                                <div className="w-20 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                    <div
                                                        className="h-full rounded-full"
                                                        style={{ background: typeCfg.color }}
                                                    />
                                                </div>
                                            </div>
                                        </td>

                                        {/* EMI */}
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                                {loan.emi > 0 ? fmtL(loan.emi) : '—'}
                                            </span>
                                        </td>

                                        {/* Rate */}
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="text-xs text-slate-600 dark:text-slate-400">{loan.rate}</span>
                                        </td>

                                        {/* Next Due */}
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-xs', loan.overdueDays > 0 ? 'text-rose-600 dark:text-rose-400 font-semibold' : 'text-slate-500 dark:text-slate-400')}>
                                                {loan.nextDueDate}
                                                {loan.overdueDays > 0 && <span className="ml-1 text-[10px]">({loan.overdueDays}d late)</span>}
                                            </span>
                                        </td>

                                        {/* CIBIL */}
                                        <td className="py-3.5 pl-5 pr-3">
                                            {loan.cibil > 0 ? <CibilBadge score={loan.cibil} /> : <span className="text-[10px] text-slate-400">—</span>}
                                        </td>

                                        {/* View button */}
                                        <td className="py-3.5 pl-5 pr-5">
                                            <button
                                                onClick={e => { e.stopPropagation(); setSelected(loan); }}
                                                className="opacity-0 group-hover:opacity-100 flex items-center gap-1.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:underline transition-opacity">
                                                View <ChevronRight size={12} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">
                            Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
                        </p>
                        <div className="flex items-center gap-1">
                            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
                                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
                                ← Prev
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)}
                                    className={cn('w-8 h-8 text-xs rounded-lg transition-all',
                                        p === page ? 'bg-indigo-600 text-white shadow-sm' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                    {p}
                                </button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
                                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
                                Next →
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
