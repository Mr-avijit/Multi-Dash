import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Calendar, Search, Filter, Download, ChevronRight, ChevronDown, ChevronUp,
    Clock, TrendingUp, TrendingDown, AlertCircle, DollarSign,
    Layers, BarChart3, Percent, RefreshCw, CheckCircle2, ZapOff, Zap
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, AreaChart, Area, LineChart, Line, PieChart, Pie, Cell
} from 'recharts';

type ScheduleStatus = 'Paid' | 'Upcoming' | 'Overdue' | 'Prepaid';
type LoanCat = 'Personal' | 'Home' | 'Auto' | 'Gold' | 'Business' | 'Education';

interface EMIRow {
    id: string; loanNo: string; borrower: string; customerId: string;
    category: LoanCat; installmentNo: number; totalInstallments: number;
    dueDate: string; principal: number; interest: number; emi: number;
    paidDate: string; status: ScheduleStatus; closingBalance: number;
    branch: string; overdueDays: number;
}

// Amortization schedule (selected loan detail)
interface AmortEntry { month: number; emi: number; principal: number; interest: number; balance: number; }

function buildAmort(principal: number, rate: number, months: number, paid: number): AmortEntry[] {
    const r = rate / 12 / 100;
    const emi = Math.round(principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1));
    const rows: AmortEntry[] = [];
    let bal = principal;
    for (let i = 1; i <= Math.min(months, 24); i++) {
        const int = Math.round(bal * r);
        const pri = emi - int;
        bal = Math.max(0, bal - pri);
        rows.push({ month: i, emi, principal: pri, interest: int, balance: bal });
    }
    return rows;
}

const SCHEDULES: EMIRow[] = [
    { id: 'E001', loanNo: 'FCB-HL-2021-0088', borrower: 'Rajan Mehta', customerId: 'CUS-10018', category: 'Home', installmentNo: 46, totalInstallments: 240, dueDate: '01 Mar 2025', principal: 14200, interest: 37800, emi: 52000, paidDate: '28 Feb 2025', status: 'Paid', closingBalance: 7240000, branch: 'Andheri East', overdueDays: 0 },
    { id: 'E002', loanNo: 'FCB-PL-2023-0187', borrower: 'Smita Kulkarni', customerId: 'CUS-10034', category: 'Personal', installmentNo: 19, totalInstallments: 60, dueDate: '25 Feb 2025', principal: 9800, interest: 4700, emi: 14500, paidDate: '—', status: 'Overdue', closingBalance: 226800, branch: 'Borivali', overdueDays: 7 },
    { id: 'E003', loanNo: 'FCB-AL-2022-0311', borrower: 'Kavita Nair', customerId: 'CUS-10093', category: 'Auto', installmentNo: 31, totalInstallments: 60, dueDate: '10 Mar 2025', principal: 12600, interest: 5800, emi: 18400, paidDate: '10 Mar 2025', status: 'Paid', closingBalance: 520000, branch: 'Mulund', overdueDays: 0 },
    { id: 'E004', loanNo: 'FCB-BL-2023-0099', borrower: 'Deepak Jain', customerId: 'CUS-10223', category: 'Business', installmentNo: 24, totalInstallments: 48, dueDate: '20 Feb 2025', principal: 38200, interest: 29800, emi: 68000, paidDate: '—', status: 'Overdue', closingBalance: 2800000, branch: 'Fort', overdueDays: 12 },
    { id: 'E005', loanNo: 'FCB-EL-2021-0034', borrower: 'Arjun Sharma', customerId: 'CUS-30011', category: 'Education', installmentNo: 15, totalInstallments: 84, dueDate: '10 Mar 2025', principal: 7900, interest: 14100, emi: 22000, paidDate: '09 Mar 2025', status: 'Paid', closingBalance: 920000, branch: 'Andheri East', overdueDays: 0 },
    { id: 'E006', loanNo: 'FCB-HL-2020-0011', borrower: 'Lakshmi Iyer', customerId: 'CUS-10256', category: 'Home', installmentNo: 61, totalInstallments: 240, dueDate: '05 Mar 2025', principal: 16400, interest: 27600, emi: 44000, paidDate: '04 Mar 2025', status: 'Paid', closingBalance: 4200000, branch: 'Thane', overdueDays: 0 },
    { id: 'E007', loanNo: 'FCB-BL-2022-0144', borrower: 'Suresh Tiwari', customerId: 'CUS-10126', category: 'Business', installmentNo: 36, totalInstallments: 48, dueDate: '01 Feb 2025', principal: 28800, interest: 15200, emi: 44000, paidDate: '—', status: 'Overdue', closingBalance: 1900000, branch: 'Kurla', overdueDays: 30 },
    { id: 'E008', loanNo: 'FCB-AL-2023-0201', borrower: 'Kiran Agarwal', customerId: 'CUS-10159', category: 'Auto', installmentNo: 24, totalInstallments: 48, dueDate: '20 Mar 2025', principal: 19200, interest: 9600, emi: 28800, paidDate: '—', status: 'Upcoming', closingBalance: 780000, branch: 'Andheri East', overdueDays: 0 },
    { id: 'E009', loanNo: 'FCB-PL-2022-0266', borrower: 'Bhavna Reddy', customerId: 'CUS-10181', category: 'Personal', installmentNo: 28, totalInstallments: 48, dueDate: '15 Mar 2025', principal: 7400, interest: 3800, emi: 11200, paidDate: '14 Mar 2025', status: 'Paid', closingBalance: 148000, branch: 'Bandra West', overdueDays: 0 },
    { id: 'E010', loanNo: 'FCB-BL-2024-0188', borrower: 'Farhan Ahmed', customerId: 'CUS-20110', category: 'Business', installmentNo: 5, totalInstallments: 48, dueDate: '25 Mar 2025', principal: 24000, interest: 20000, emi: 44000, paidDate: '—', status: 'Upcoming', closingBalance: 1780000, branch: 'Powai', overdueDays: 0 },
    { id: 'E011', loanNo: 'FCB-HL-2019-0009', borrower: 'Anjali Das', customerId: 'CUS-30077', category: 'Home', installmentNo: 72, totalInstallments: 60, dueDate: '08 Mar 2025', principal: 38000, interest: 0, emi: 38000, paidDate: '07 Mar 2025', status: 'Prepaid', closingBalance: 0, branch: 'Powai', overdueDays: 0 },
    { id: 'E012', loanNo: 'FCB-GL-2024-0044', borrower: 'Priya Shah', customerId: 'CUS-10137', category: 'Gold', installmentNo: 14, totalInstallments: 12, dueDate: '05 Mar 2025', principal: 9800, interest: 0, emi: 9800, paidDate: '05 Mar 2025', status: 'Prepaid', closingBalance: 0, branch: 'Dadar', overdueDays: 0 },
];

const AMORT_LOAN = buildAmort(8000000, 9.0, 240, 46);

const MONTHLY_EMI = [
    { month: 'Oct', principal: 182, interest: 284, total: 466 },
    { month: 'Nov', principal: 195, interest: 280, total: 475 },
    { month: 'Dec', principal: 168, interest: 276, total: 444 },
    { month: 'Jan', principal: 221, interest: 272, total: 493 },
    { month: 'Feb', principal: 218, interest: 268, total: 486 },
    { month: 'Mar', principal: 98, interest: 118, total: 216 },
];
const STATUS_PIE = [
    { name: 'Paid', value: SCHEDULES.filter(e => e.status === 'Paid').length, color: '#10b981' },
    { name: 'Overdue', value: SCHEDULES.filter(e => e.status === 'Overdue').length, color: '#f59e0b' },
    { name: 'Upcoming', value: SCHEDULES.filter(e => e.status === 'Upcoming').length, color: '#3b82f6' },
    { name: 'Prepaid', value: SCHEDULES.filter(e => e.status === 'Prepaid').length, color: '#8b5cf6' },
];
const INTEREST_TREND = AMORT_LOAN.slice(0, 12).map(a => ({ month: `M${a.month}`, principal: a.principal / 1000, interest: a.interest / 1000 }));

const STATUS_CFG: Record<ScheduleStatus, { badge: string; dot: string }> = {
    Paid: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Overdue: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    Upcoming: { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-400' },
    Prepaid: { badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400', dot: 'bg-violet-500' },
};
const CAT_COLOR: Record<LoanCat, string> = {
    Personal: '#6366f1', Home: '#0ea5e9', Auto: '#f59e0b',
    Gold: '#d97706', Business: '#10b981', Education: '#8b5cf6',
};
const CAT_BG: Record<LoanCat, string> = {
    Personal: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400',
    Home: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
    Auto: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    Gold: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400',
    Business: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    Education: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400',
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fmtK = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${(n / 1000).toFixed(0)}K`;
const PAGE_SIZE = 8;

const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}
    </div>
);

export default function EMISchedule({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState<LoanCat | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<ScheduleStatus | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof EMIRow>('dueDate');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [showAmort, setShowAmort] = useState(false);
    const [amortPage, setAmortPage] = useState(1);
    const AMORT_PAGE = 12;

    const filtered = useMemo(() => {
        let d = [...SCHEDULES];
        if (search) { const q = search.toLowerCase(); d = d.filter(e => e.borrower.toLowerCase().includes(q) || e.loanNo.toLowerCase().includes(q)); }
        if (catFilter !== 'All') d = d.filter(e => e.category === catFilter);
        if (statusFilter !== 'All') d = d.filter(e => e.status === statusFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, catFilter, statusFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof EMIRow) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('asc'); } setPage(1); };
    const SI = ({ k }: { k: keyof EMIRow }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const paid = SCHEDULES.filter(e => e.status === 'Paid');
    const overdue = SCHEDULES.filter(e => e.status === 'Overdue');
    const upcoming = SCHEDULES.filter(e => e.status === 'Upcoming');
    const prepaid = SCHEDULES.filter(e => e.status === 'Prepaid');
    const totalEmi = SCHEDULES.reduce((s, e) => s + e.emi, 0);
    const totalPrincipal = SCHEDULES.reduce((s, e) => s + e.principal, 0);
    const totalInterest = SCHEDULES.reduce((s, e) => s + e.interest, 0);
    const totalBalance = SCHEDULES.filter(e => e.status !== 'Prepaid').reduce((s, e) => s + e.closingBalance, 0);
    const amortTotalPages = Math.ceil(AMORT_LOAN.length / AMORT_PAGE);
    const amortPaged = AMORT_LOAN.slice((amortPage - 1) * AMORT_PAGE, amortPage * AMORT_PAGE);

    return (
        <div className="space-y-6 pb-10">

            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-purple-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">EMI Schedule</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-purple-200 dark:shadow-none">
                            <Calendar size={16} className="text-white" />
                        </div>
                        EMI Schedule
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{SCHEDULES.length} installments tracked · {fmtL(totalEmi)} total due · {paid.length} paid · {overdue.length} overdue</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setShowAmort(v => !v)}
                        className={cn('flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl transition-colors shadow-sm', showAmort ? 'bg-purple-600 text-white' : 'bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50')}>
                        <BarChart3 size={13} /> Amortization Table
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* KPI Row 1 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total EMI Due', val: fmtL(totalEmi), sub: `${SCHEDULES.length} installments this month`, icon: <DollarSign size={18} />, c: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20', trend: 'Mar 2025', up: true },
                    { label: 'Principal Component', val: fmtL(totalPrincipal), sub: `${Math.round((totalPrincipal / totalEmi) * 100)}% of total EMI`, icon: <Layers size={18} />, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: 'Debt reduction', up: true },
                    { label: 'Interest Component', val: fmtL(totalInterest), sub: `${Math.round((totalInterest / totalEmi) * 100)}% of total EMI`, icon: <Percent size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', trend: 'Revenue earned', up: true },
                    { label: 'Total Outstanding', val: fmtL(totalBalance), sub: `${overdue.length} overdue accounts`, icon: <TrendingDown size={18} />, c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: 'Closing balance', up: false },
                ].map((k, i) => (
                    <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.c}>{k.icon}</span></div>
                        <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                            <p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5 leading-tight">{k.val}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                            <div className={cn('flex items-center gap-1 mt-1.5 text-[10px] font-semibold', k.up ? 'text-emerald-600' : 'text-amber-500')}>
                                {k.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />} {k.trend}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* KPI Row 2 — clickable status chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Paid', val: paid.length, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-900/30', s: 'Paid' as ScheduleStatus },
                    { label: 'Overdue', val: overdue.length, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100 dark:bg-amber-900/20 dark:border-amber-900/30', s: 'Overdue' as ScheduleStatus },
                    { label: 'Upcoming', val: upcoming.length, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100 dark:bg-blue-900/20 dark:border-blue-900/30', s: 'Upcoming' as ScheduleStatus },
                    { label: 'Prepaid', val: prepaid.length, color: 'text-violet-600', bg: 'bg-violet-50 border-violet-100 dark:bg-violet-900/20 dark:border-violet-900/30', s: 'Prepaid' as ScheduleStatus },
                ].map((k, i) => (
                    <div key={k.label} {...fd(0.12 + i * 0.04)} className={cn('rounded-2xl border p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow', k.bg, statusFilter === k.s && 'ring-2 ring-offset-1 ring-current')}
                        onClick={() => { setStatusFilter(statusFilter === k.s ? 'All' : k.s); setPage(1); }}>
                        <div>
                            <p className={cn('text-3xl font-black', k.color)}>{k.val}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.label} installments</p>
                        </div>
                        <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center', k.bg)}>
                            {k.s === 'Paid' && <CheckCircle2 size={16} className={k.color} />}
                            {k.s === 'Overdue' && <AlertCircle size={16} className={k.color} />}
                            {k.s === 'Upcoming' && <Clock size={16} className={k.color} />}
                            {k.s === 'Prepaid' && <Zap size={16} className={k.color} />}
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Principal vs Interest Stacked Bar */}
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Principal vs Interest — Monthly (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">EMI composition trend · principal share rising over time</p>
                        </div>
                        <div className="flex gap-3 text-[10px] text-slate-500">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />Principal</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block" />Interest</span>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MONTHLY_EMI} margin={{ top: 5, right: 5, left: -12, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="principal" name="Principal" stackId="a" fill="#0ea5e9" radius={[0, 0, 0, 0]} barSize={28} />
                                <Bar isAnimationActive={false} dataKey="interest" name="Interest" stackId="a" fill="#fbbf24" radius={[4, 4, 0, 0]} barSize={28} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Status Pie */}
                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Schedule Status</h3>
                    <p className="text-[11px] text-slate-400 mb-2">This month's installments</p>
                    <div className="h-[120px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={STATUS_PIE} cx="50%" cy="50%" innerRadius={30} outerRadius={54} paddingAngle={3} dataKey="value">
                                    {STATUS_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v, n) => [`${v}`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 mt-2">
                        {STATUS_PIE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-400">{e.name}</span>
                                <span className="text-[10px] font-bold ml-auto text-slate-700 dark:text-slate-200">{e.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Amortization P vs I area chart (sample loan) */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-1">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Amortization Curve</h3>
                            <p className="text-[11px] text-slate-400">Sample: Home Loan ₹80L @ 9% / 20Y · first 12 months</p>
                        </div>
                    </div>
                    <div className="h-[170px] mt-3">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={INTEREST_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="priGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="intGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}K`} />
                                <Tooltip formatter={(v: any) => [`₹${Number(v).toFixed(1)}K`]} />
                                <Area isAnimationActive={false} type="monotone" dataKey="principal" name="Principal" stroke="#0ea5e9" strokeWidth={2} fill="url(#priGrad)" />
                                <Area isAnimationActive={false} type="monotone" dataKey="interest" name="Interest" stroke="#fbbf24" strokeWidth={2} fill="url(#intGrad)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2">📌 Interest dominates early; principal share increases over time.</p>
                </div>

                {/* Upcoming EMIs calendar-style */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Upcoming Due Dates</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Next 7 days EMI calendar</p>
                    <div className="space-y-2.5">
                        {[
                            { date: '10 Mar', borrower: 'Kavita Nair', loan: 'Auto Loan', amt: 18400, cat: 'Auto' as LoanCat },
                            { date: '10 Mar', borrower: 'Arjun Sharma', loan: 'Education', amt: 22000, cat: 'Education' as LoanCat },
                            { date: '15 Mar', borrower: 'Bhavna Reddy', loan: 'Personal', amt: 11200, cat: 'Personal' as LoanCat },
                            { date: '20 Mar', borrower: 'Kiran Agarwal', loan: 'Auto Loan', amt: 28800, cat: 'Auto' as LoanCat },
                            { date: '25 Mar', borrower: 'Farhan Ahmed', loan: 'Business', amt: 44000, cat: 'Business' as LoanCat },
                        ].map((e, i) => (
                            <div key={i}
                                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-colors">
                                <div className="text-center w-10 flex-shrink-0">
                                    <p className="text-[10px] text-slate-400 leading-none">{e.date.split(' ')[1]}</p>
                                    <p className="text-sm font-black text-purple-600 leading-tight">{e.date.split(' ')[0]}</p>
                                </div>
                                <div className="w-0.5 h-8 bg-slate-200 dark:bg-neutral-700 rounded-full flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-semibold text-slate-800 dark:text-white truncate">{e.borrower}</p>
                                    <span className={cn('text-[9px] font-semibold px-1.5 py-0.5 rounded-full', CAT_BG[e.cat])}>{e.loan}</span>
                                </div>
                                <span className="text-xs font-black text-slate-800 dark:text-white flex-shrink-0">{fmtL(e.amt)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Amortization Table (toggle) */}
            <AnimatePresence>
                {showAmort && (
                    <div {...fd(0)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                        <div className="px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Amortization Schedule</h3>
                                <p className="text-[11px] text-slate-400 mt-0.5">Home Loan ₹80L @ 9% p.a. · 240 months · FCB-HL-2021-0088</p>
                            </div>
                            <div className="flex gap-4 text-[10px] text-slate-500">
                                <span>Total Interest: <strong className="text-amber-600">₹{((8000000 * 0.0075 * Math.pow(1.0075, 240) / (Math.pow(1.0075, 240) - 1)) * 240 - 8000000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</strong></span>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[700px]">
                                <thead>
                                    <tr className="border-b border-slate-100 dark:border-neutral-800">
                                        {['Month', 'EMI Amount', 'Principal', 'Interest', 'Closing Balance', 'P/I Ratio'].map(h => (
                                            <th key={h} className="text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {amortPaged.map((row, i) => (
                                        <tr key={row.month}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-purple-50/30 dark:hover:bg-purple-900/5 transition-colors">
                                            <td className="py-3 pl-5 pr-3">
                                                <span className="text-[11px] font-bold text-purple-600">M{row.month}</span>
                                            </td>
                                            <td className="py-3 pl-5 pr-3"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{fmtL(row.emi)}</span></td>
                                            <td className="py-3 pl-5 pr-3">
                                                <div>
                                                    <span className="text-xs font-bold text-sky-600">{fmtK(row.principal)}</span>
                                                    <div className="w-20 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                        <div className="h-full bg-sky-500 rounded-full" style={{ width: `${(row.principal / row.emi) * 100}%` }} />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 pl-5 pr-3">
                                                <div>
                                                    <span className="text-xs font-bold text-amber-500">{fmtK(row.interest)}</span>
                                                    <div className="w-20 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                        <div className="h-full bg-amber-400 rounded-full" style={{ width: `${(row.interest / row.emi) * 100}%` }} />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 pl-5 pr-3"><span className="text-xs text-slate-600 dark:text-slate-400 font-semibold">{fmtL(row.balance)}</span></td>
                                            <td className="py-3 pl-5 pr-5">
                                                <div className="flex items-center gap-1.5">
                                                    <div className="flex-1 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden w-16">
                                                        <div className="h-full bg-sky-500 rounded-l-full" style={{ width: `${(row.principal / row.emi) * 100}%` }} />
                                                    </div>
                                                    <span className="text-[10px] text-slate-400">{Math.round((row.principal / row.emi) * 100)}:{Math.round((row.interest / row.emi) * 100)}</span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {amortTotalPages > 1 && (
                            <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 dark:border-neutral-800">
                                <p className="text-[11px] text-slate-400">Showing month {(amortPage - 1) * AMORT_PAGE + 1}–{Math.min(amortPage * AMORT_PAGE, AMORT_LOAN.length)} of {AMORT_LOAN.length}</p>
                                <div className="flex gap-1">
                                    <button disabled={amortPage === 1} onClick={() => setAmortPage(p => p - 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40">← Prev</button>
                                    <button disabled={amortPage === amortTotalPages} onClick={() => setAmortPage(p => p + 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40">Next →</button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </AnimatePresence>

            {/* Alerts */}
            <div {...fd(0.22)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                    { msg: `${overdue.length} overdue installments — total ${fmtL(overdue.reduce((s, e) => s + e.emi, 0))} at risk · initiate collection calls`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <AlertCircle size={14} className="text-amber-500 flex-shrink-0" /> },
                    { msg: `${upcoming.length} EMIs due next 7 days: ${fmtL(upcoming.reduce((s, e) => s + e.emi, 0))} · verify NACH mandates active`, color: 'bg-blue-50 border-blue-200 dark:bg-blue-900/10 dark:border-blue-800', icon: <Clock size={14} className="text-blue-500 flex-shrink-0" /> },
                    { msg: `${prepaid.length} loans fully prepaid · close accounts · release collateral · issue NOC`, color: 'bg-violet-50 border-violet-200 dark:bg-violet-900/10 dark:border-violet-800', icon: <Zap size={14} className="text-violet-500 flex-shrink-0" /> },
                ].map((a, i) => (
                    <div key={i} className={cn('flex items-start gap-2.5 p-3 rounded-xl border text-xs text-slate-600 dark:text-slate-400', a.color)}>
                        {a.icon}<span>{a.msg}</span>
                    </div>
                ))}
            </div>

            {/* Schedule Table */}
            <div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">EMI Installment Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {SCHEDULES.length} records · click status chips to filter</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Borrower / Loan No..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-400/50 w-44" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-purple-300 bg-purple-50 dark:bg-purple-900/20 text-purple-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                        {statusFilter !== 'All' && (
                            <button onClick={() => { setStatusFilter('All'); setPage(1); }} className="text-xs text-slate-500 hover:text-rose-600 transition-colors px-2">✕ {statusFilter}</button>
                        )}
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                {[
                                    { label: 'Category', val: catFilter, set: setCatFilter, opts: ['All', 'Personal', 'Home', 'Auto', 'Gold', 'Business', 'Education'] },
                                    { label: 'Status', val: statusFilter, set: setStatusFilter, opts: ['All', 'Paid', 'Overdue', 'Upcoming', 'Prepaid'] },
                                ].map(f => (
                                    <div key={f.label}>
                                        <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">{f.label}</label>
                                        <select value={f.val} onChange={e => { f.set(e.target.value as any); setPage(1); }}
                                            className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-purple-400/50">
                                            {f.opts.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                ))}
                                <button onClick={() => { setCatFilter('All'); setStatusFilter('All'); setSearch(''); setPage(1); }}
                                    className="self-end px-3 py-2 text-xs text-slate-500 hover:text-rose-600 transition-colors">Clear</button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Loan No.', k: 'loanNo' as keyof EMIRow },
                                    { label: 'Borrower', k: 'borrower' as keyof EMIRow },
                                    { label: 'Category', k: 'category' as keyof EMIRow },
                                    { label: 'Inst. No.', k: 'installmentNo' as keyof EMIRow },
                                    { label: 'Progress', k: null },
                                    { label: 'Status', k: 'status' as keyof EMIRow },
                                    { label: 'EMI', k: 'emi' as keyof EMIRow },
                                    { label: 'Principal', k: 'principal' as keyof EMIRow },
                                    { label: 'Interest', k: 'interest' as keyof EMIRow },
                                    { label: 'Due Date', k: 'dueDate' as keyof EMIRow },
                                    { label: 'Paid Date', k: 'paidDate' as keyof EMIRow },
                                    { label: 'Closing Bal.', k: 'closingBalance' as keyof EMIRow },
                                ].map(h => (
                                    <th key={h.label} onClick={() => h.k && doSort(h.k as keyof EMIRow)}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 transition-colors select-none')}>
                                        <span className="flex items-center gap-1">{h.label}{h.k && <SI k={h.k as keyof EMIRow} />}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((row, i) => {
                                const sc = STATUS_CFG[row.status];
                                const catColor = CAT_COLOR[row.category];
                                const pct = Math.round((row.installmentNo / row.totalInstallments) * 100);
                                return (
                                    <tr key={row.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-purple-50/20 dark:hover:bg-purple-900/5 transition-colors">
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{row.loanNo}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{row.borrower}</p>
                                            <p className="text-[10px] text-slate-400">{row.branch}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="flex items-center gap-1.5">
                                                <span className="w-2 h-2 rounded-full" style={{ background: catColor }} />
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', CAT_BG[row.category])}>{row.category}</span>
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{row.installmentNo}</span>
                                            <span className="text-[10px] text-slate-400"> / {row.totalInstallments}</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <div className="w-20">
                                                <div className="flex justify-between mb-1"><span className="text-[9px] text-slate-400">{pct}%</span></div>
                                                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full" style={{ background: catColor }} />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{row.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(row.emi)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-sky-600">{row.principal > 0 ? fmtK(row.principal) : '—'}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-amber-500">{row.interest > 0 ? fmtK(row.interest) : '—'}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px]', row.overdueDays > 0 ? 'font-bold text-red-600' : 'text-slate-500 dark:text-slate-400')}>
                                                {row.dueDate}{row.overdueDays > 0 && ` (${row.overdueDays}d late)`}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{row.paidDate}</span></td>
                                        <td className="py-3.5 pl-5 pr-5">
                                            <span className={cn('text-xs font-semibold', row.closingBalance === 0 ? 'text-emerald-600' : 'text-slate-700 dark:text-slate-300')}>
                                                {row.closingBalance === 0 ? '✓ Closed' : fmtL(row.closingBalance)}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</p>
                        <div className="flex items-center gap-1">
                            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">← Prev</button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)} className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-purple-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>{p}</button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">Next →</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
