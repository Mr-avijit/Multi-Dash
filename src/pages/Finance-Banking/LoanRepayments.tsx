import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    CreditCard, Search, Filter, Download, ChevronRight, ChevronDown, ChevronUp,
    Clock, TrendingUp, TrendingDown, CheckCircle2, XCircle, AlertCircle,
    RefreshCw, DollarSign, Activity, Zap, AlertTriangle, BarChart3, Percent
} from 'lucide-react';
import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line
} from 'recharts';

type RepStatus = 'Paid' | 'Overdue' | 'Bounced' | 'Partial' | 'Upcoming' | 'Waived';
type LoanCat = 'Personal' | 'Home' | 'Auto' | 'Gold' | 'Business' | 'Education';
type PayMode = 'NACH' | 'UPI' | 'Net Banking' | 'Cash' | 'Cheque';

interface Repayment {
    id: string; refNo: string; borrower: string; loanNo: string; customerId: string;
    category: LoanCat; status: RepStatus; emiAmount: number; paidAmount: number;
    dueDate: string; paidDate: string; payMode: PayMode;
    bounceCount: number; overdueDays: number; branch: string; penaltyCharged: number;
}

const REPS: Repayment[] = [
    { id: 'R001', refNo: 'REP-2025-03-001', borrower: 'Rajan Mehta', loanNo: 'FCB-HL-2021-0088', customerId: 'CUS-10018', category: 'Home', status: 'Paid', emiAmount: 52000, paidAmount: 52000, dueDate: '01 Mar 2025', paidDate: '28 Feb 2025', payMode: 'NACH', bounceCount: 0, overdueDays: 0, branch: 'Andheri East', penaltyCharged: 0 },
    { id: 'R002', refNo: 'REP-2025-03-002', borrower: 'Smita Kulkarni', loanNo: 'FCB-PL-2023-0187', customerId: 'CUS-10034', category: 'Personal', status: 'Overdue', emiAmount: 14500, paidAmount: 0, dueDate: '25 Feb 2025', paidDate: '—', payMode: 'NACH', bounceCount: 1, overdueDays: 7, branch: 'Borivali', penaltyCharged: 500 },
    { id: 'R003', refNo: 'REP-2025-03-003', borrower: 'Kavita Nair', loanNo: 'FCB-AL-2022-0311', customerId: 'CUS-10093', category: 'Auto', status: 'Paid', emiAmount: 18400, paidAmount: 18400, dueDate: '10 Mar 2025', paidDate: '10 Mar 2025', payMode: 'UPI', bounceCount: 0, overdueDays: 0, branch: 'Mulund', penaltyCharged: 0 },
    { id: 'R004', refNo: 'REP-2025-03-004', borrower: 'Deepak Jain', loanNo: 'FCB-BL-2023-0099', customerId: 'CUS-10223', category: 'Business', status: 'Bounced', emiAmount: 68000, paidAmount: 0, dueDate: '20 Feb 2025', paidDate: '—', payMode: 'NACH', bounceCount: 2, overdueDays: 12, branch: 'Fort', penaltyCharged: 1200 },
    { id: 'R005', refNo: 'REP-2025-03-005', borrower: 'Priya Shah', loanNo: 'FCB-GL-2024-0044', customerId: 'CUS-10137', category: 'Gold', status: 'Paid', emiAmount: 9800, paidAmount: 9800, dueDate: '05 Mar 2025', paidDate: '05 Mar 2025', payMode: 'Cash', bounceCount: 0, overdueDays: 0, branch: 'Dadar', penaltyCharged: 0 },
    { id: 'R006', refNo: 'REP-2025-03-006', borrower: 'Arjun Sharma', loanNo: 'FCB-EL-2021-0034', customerId: 'CUS-30011', category: 'Education', status: 'Partial', emiAmount: 22000, paidAmount: 11000, dueDate: '10 Mar 2025', paidDate: '09 Mar 2025', payMode: 'Net Banking', bounceCount: 0, overdueDays: 0, branch: 'Andheri East', penaltyCharged: 0 },
    { id: 'R007', refNo: 'REP-2025-03-007', borrower: 'Suresh Tiwari', loanNo: 'FCB-BL-2022-0144', customerId: 'CUS-10126', category: 'Business', status: 'Overdue', emiAmount: 44000, paidAmount: 0, dueDate: '01 Feb 2025', paidDate: '—', payMode: 'Cheque', bounceCount: 1, overdueDays: 30, branch: 'Kurla', penaltyCharged: 2000 },
    { id: 'R008', refNo: 'REP-2025-03-008', borrower: 'Bhavna Reddy', loanNo: 'FCB-PL-2022-0266', customerId: 'CUS-10181', category: 'Personal', status: 'Paid', emiAmount: 11200, paidAmount: 11200, dueDate: '15 Mar 2025', paidDate: '14 Mar 2025', payMode: 'UPI', bounceCount: 0, overdueDays: 0, branch: 'Bandra West', penaltyCharged: 0 },
    { id: 'R009', refNo: 'REP-2025-03-009', borrower: 'Kiran Agarwal', loanNo: 'FCB-AL-2023-0201', customerId: 'CUS-10159', category: 'Auto', status: 'Upcoming', emiAmount: 28800, paidAmount: 0, dueDate: '20 Mar 2025', paidDate: '—', payMode: 'NACH', bounceCount: 0, overdueDays: 0, branch: 'Andheri East', penaltyCharged: 0 },
    { id: 'R010', refNo: 'REP-2025-03-010', borrower: 'Lakshmi Iyer', loanNo: 'FCB-HL-2020-0011', customerId: 'CUS-10256', category: 'Home', status: 'Paid', emiAmount: 44000, paidAmount: 44000, dueDate: '05 Mar 2025', paidDate: '04 Mar 2025', payMode: 'NACH', bounceCount: 0, overdueDays: 0, branch: 'Thane', penaltyCharged: 0 },
    { id: 'R011', refNo: 'REP-2025-03-011', borrower: 'Mohan Bansal', loanNo: 'FCB-BL-2023-0277', customerId: 'CUS-10267', category: 'Business', status: 'Bounced', emiAmount: 52000, paidAmount: 0, dueDate: '28 Feb 2025', paidDate: '—', payMode: 'Cheque', bounceCount: 3, overdueDays: 4, branch: 'Fort', penaltyCharged: 800 },
    { id: 'R012', refNo: 'REP-2025-03-012', borrower: 'Nisha Reddy', loanNo: 'FCB-EL-2023-0300', customerId: 'CUS-30121', category: 'Education', status: 'Paid', emiAmount: 2100, paidAmount: 2100, dueDate: '25 Mar 2025', paidDate: '25 Mar 2025', payMode: 'UPI', bounceCount: 0, overdueDays: 0, branch: 'Thane', penaltyCharged: 0 },
    { id: 'R013', refNo: 'REP-2025-03-013', borrower: 'Rohit Gupta', loanNo: 'FCB-GL-2023-0088', customerId: 'CUS-20033', category: 'Gold', status: 'Waived', emiAmount: 5600, paidAmount: 0, dueDate: '10 Mar 2025', paidDate: '—', payMode: 'Cash', bounceCount: 0, overdueDays: 0, branch: 'Nariman Point', penaltyCharged: 0 },
    { id: 'R014', refNo: 'REP-2025-03-014', borrower: 'Farhan Ahmed', loanNo: 'FCB-BL-2024-0188', customerId: 'CUS-20110', category: 'Business', status: 'Upcoming', emiAmount: 44000, paidAmount: 0, dueDate: '25 Mar 2025', paidDate: '—', payMode: 'NACH', bounceCount: 0, overdueDays: 0, branch: 'Powai', penaltyCharged: 0 },
    { id: 'R015', refNo: 'REP-2025-03-015', borrower: 'Anjali Das', loanNo: 'FCB-HL-2019-0009', customerId: 'CUS-30077', category: 'Home', status: 'Paid', emiAmount: 38000, paidAmount: 38000, dueDate: '08 Mar 2025', paidDate: '07 Mar 2025', payMode: 'Net Banking', bounceCount: 0, overdueDays: 0, branch: 'Powai', penaltyCharged: 0 },
];

const COLLECTION_TREND = [
    { month: 'Oct', collected: 42, overdue: 4, bounced: 3 },
    { month: 'Nov', collected: 58, overdue: 5, bounced: 4 },
    { month: 'Dec', collected: 37, overdue: 3, bounced: 2 },
    { month: 'Jan', collected: 71, overdue: 6, bounced: 5 },
    { month: 'Feb', collected: 65, overdue: 7, bounced: 6 },
    { month: 'Mar', collected: 29, overdue: 4, bounced: 3 },
];
const MODE_PIE = [
    { name: 'NACH', value: 6, color: '#6366f1' },
    { name: 'UPI', value: 4, color: '#10b981' },
    { name: 'Net Banking', value: 2, color: '#0ea5e9' },
    { name: 'Cash', value: 2, color: '#f59e0b' },
    { name: 'Cheque', value: 1, color: '#8b5cf6' },
];
const CAT_COLLECTION = [
    { cat: 'Home', rate: 98, color: '#0ea5e9' },
    { cat: 'Personal', rate: 87, color: '#6366f1' },
    { cat: 'Auto', rate: 94, color: '#f59e0b' },
    { cat: 'Gold', rate: 96, color: '#d97706' },
    { cat: 'Business', rate: 80, color: '#10b981' },
    { cat: 'Education', rate: 92, color: '#8b5cf6' },
];
const DAILY_TREND = [
    { day: '1', amt: 12 }, { day: '3', amt: 28 }, { day: '5', amt: 44 },
    { day: '8', amt: 38 }, { day: '10', amt: 62 }, { day: '12', amt: 51 },
    { day: '15', amt: 88 }, { day: '18', amt: 44 }, { day: '20', amt: 35 },
    { day: '22', amt: 22 }, { day: '25', amt: 18 }, { day: '28', amt: 10 },
];

const STATUS_CFG: Record<RepStatus, { badge: string; dot: string }> = {
    Paid: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Overdue: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    Bounced: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-600' },
    Partial: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-400' },
    Upcoming: { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-400' },
    Waived: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
};
const CAT_COLOR: Record<LoanCat, string> = {
    Personal: '#6366f1', Home: '#0ea5e9', Auto: '#f59e0b',
    Gold: '#d97706', Business: '#10b981', Education: '#8b5cf6',
};
const MODE_CFG: Record<PayMode, { bg: string; text: string }> = {
    NACH: { bg: 'bg-indigo-50 dark:bg-indigo-900/20', text: 'text-indigo-700 dark:text-indigo-400' },
    UPI: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400' },
    'Net Banking': { bg: 'bg-sky-50 dark:bg-sky-900/20', text: 'text-sky-700 dark:text-sky-400' },
    Cash: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400' },
    Cheque: { bg: 'bg-violet-50 dark:bg-violet-900/20', text: 'text-violet-700 dark:text-violet-400' },
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const PAGE_SIZE = 8;

const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}
    </div>
);

export default function LoanRepayments({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState<LoanCat | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<RepStatus | 'All'>('All');
    const [modeFilter, setModeFilter] = useState<PayMode | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof Repayment>('dueDate');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);

    const filtered = useMemo(() => {
        let d = [...REPS];
        if (search) { const q = search.toLowerCase(); d = d.filter(r => r.borrower.toLowerCase().includes(q) || r.loanNo.toLowerCase().includes(q) || r.refNo.toLowerCase().includes(q)); }
        if (catFilter !== 'All') d = d.filter(r => r.category === catFilter);
        if (statusFilter !== 'All') d = d.filter(r => r.status === statusFilter);
        if (modeFilter !== 'All') d = d.filter(r => r.payMode === modeFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, catFilter, statusFilter, modeFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof Repayment) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('asc'); } setPage(1); };
    const SI = ({ k }: { k: keyof Repayment }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const paid = REPS.filter(r => r.status === 'Paid');
    const overdue = REPS.filter(r => r.status === 'Overdue');
    const bounced = REPS.filter(r => r.status === 'Bounced');
    const partial = REPS.filter(r => r.status === 'Partial');
    const upcoming = REPS.filter(r => r.status === 'Upcoming');
    const totalEmi = REPS.reduce((s, r) => s + r.emiAmount, 0);
    const totalCollected = REPS.reduce((s, r) => s + r.paidAmount, 0);
    const totalPenalty = REPS.reduce((s, r) => s + r.penaltyCharged, 0);
    const collRate = Math.round((totalCollected / (totalEmi - REPS.filter(r => r.status === 'Upcoming' || r.status === 'Waived').reduce((s, r) => s + r.emiAmount, 0))) * 100);
    const bounceRate = Math.round(((bounced.length) / REPS.filter(r => r.payMode === 'NACH' || r.payMode === 'Cheque').length) * 100);

    return (
        <div className="space-y-6 pb-10">

            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-teal-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Loan Repayments</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-700 flex items-center justify-center shadow-lg shadow-teal-200 dark:shadow-none">
                            <CreditCard size={16} className="text-white" />
                        </div>
                        Loan Repayments
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{REPS.length} EMIs tracked · {fmtL(totalCollected)} collected this month · Bounce rate {bounceRate}%</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-teal-600 hover:bg-teal-700 text-white shadow-sm transition-colors">
                        <RefreshCw size={13} /> Trigger NACH
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* KPI Row 1 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total EMI Due', val: fmtL(totalEmi), sub: `${REPS.length} accounts`, icon: <DollarSign size={18} />, c: 'text-teal-600', bg: 'bg-teal-50 dark:bg-teal-900/20', trend: 'Mar 2025', up: true },
                    { label: 'Collected', val: fmtL(totalCollected), sub: `${collRate}% efficiency`, icon: <CheckCircle2 size={18} />, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: `+${collRate}% rate`, up: true },
                    { label: 'Overdue + Bounced', val: `${overdue.length + bounced.length}`, sub: `${fmtL(overdue.reduce((s, r) => s + r.emiAmount, 0) + bounced.reduce((s, r) => s + r.emiAmount, 0))} at risk`, icon: <AlertTriangle size={18} />, c: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', trend: 'Send reminders', up: false },
                    { label: 'Penalty Collected', val: fmtL(totalPenalty), sub: `${overdue.length + bounced.length} penalty accounts`, icon: <Percent size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', trend: '+22% vs last month', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.c}>{k.icon}</span></div>
                        <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                            <p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5 leading-tight">{k.val}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                            <div className={cn('flex items-center gap-1 mt-1.5 text-[10px] font-semibold', k.up ? 'text-emerald-600' : 'text-rose-500')}>
                                {k.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />} {k.trend}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* KPI Row 2 — status strip */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {[
                    { label: 'Paid', val: paid.length, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-900/30' },
                    { label: 'Overdue', val: overdue.length, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-900/30' },
                    { label: 'Bounced', val: bounced.length, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-900/30' },
                    { label: 'Partial', val: partial.length, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20 border-orange-100 dark:border-orange-900/30' },
                    { label: 'Upcoming', val: upcoming.length, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-900/30' },
                    { label: 'Waived', val: REPS.filter(r => r.status === 'Waived').length, color: 'text-slate-500', bg: 'bg-slate-50 dark:bg-neutral-800 border-slate-100 dark:border-neutral-700' },
                ].map((k, i) => (
                    <div key={k.label} {...fd(0.12 + i * 0.04)} className={cn('rounded-2xl border p-4 text-center cursor-pointer hover:shadow-md transition-shadow', k.bg)}
                        onClick={() => { setStatusFilter(k.label as RepStatus | 'All'); setPage(1); }}>
                        <p className={cn('text-2xl font-black', k.color)}>{k.val}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{k.label}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Collection Trend (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Monthly EMI collected vs overdue vs bounced</p>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={COLLECTION_TREND} margin={{ top: 5, right: 5, left: -12, bottom: 0 }} barGap={3}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="collected" name="Collected" fill="#14b8a6" radius={[4, 4, 0, 0]} barSize={18} />
                                <Bar isAnimationActive={false} dataKey="overdue" name="Overdue" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={18} />
                                <Bar isAnimationActive={false} dataKey="bounced" name="Bounced" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={18} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Payment Mode Split</h3>
                    <p className="text-[11px] text-slate-400 mb-2">By count</p>
                    <div className="h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={MODE_PIE} cx="50%" cy="50%" innerRadius={28} outerRadius={50} paddingAngle={3} dataKey="value">
                                    {MODE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v, n) => [`${v} EMIs`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-2">
                        {MODE_PIE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-400 truncate">{e.name}</span>
                                <span className="text-[10px] font-bold ml-auto text-slate-700 dark:text-slate-200">{e.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Daily Collection */}
                <div {...fd(0.18)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Daily Collections — Mar 2025 (₹L)</h3>
                    <p className="text-[11px] text-slate-400 mb-3">Day-wise EMI inflow pattern</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={DAILY_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="dailyGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} label={{ value: 'Day of month', position: 'insideBottom', offset: -2, fontSize: 9, fill: '#94a3b8' }} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip formatter={v => [`₹${v}L`, 'Collected']} />
                                <Area isAnimationActive={false} type="monotone" dataKey="amt" stroke="#14b8a6" strokeWidth={2.5} fill="url(#dailyGrad)" dot={{ r: 3, fill: '#14b8a6' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-3 text-[10px] text-slate-400">
                        <span>Peak: <strong className="text-teal-600">Day 15 — ₹88L</strong></span>
                        <span>NACH settlement: <strong className="text-indigo-600">1st, 5th, 10th, 15th</strong></span>
                    </div>
                </div>

                {/* Category-wise Collection Rate */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Collection Rate by Type</h3>
                    <p className="text-[11px] text-slate-400 mb-4">% EMIs collected on time</p>
                    <div className="space-y-3">
                        {CAT_COLLECTION.map(c => (
                            <div key={c.cat}>
                                <div className="flex justify-between mb-1.5">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{c.cat} Loans</span>
                                    <span className="text-xs font-black" style={{ color: c.color }}>{c.rate}%</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: c.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400">Bounce Rate</span>
                        <span className="text-sm font-black text-red-600">{bounceRate}%</span>
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div {...fd(0.22)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${bounced.length} NACH bounces — re-present within 30 days to avoid NPA classification`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <XCircle size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${overdue.length} overdue EMIs — send automated SMS reminders & call centre alerts`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <Clock size={14} className="text-amber-500 flex-shrink-0" /> },
                    { msg: `${upcoming.length} EMIs due in next 7 days — verify NACH mandate active`, color: 'bg-blue-50 border-blue-200 dark:bg-blue-900/10 dark:border-blue-800', icon: <AlertCircle size={14} className="text-blue-500 flex-shrink-0" /> },
                    { msg: `${partial.length} partial payments — follow up for remaining ${fmtL(partial.reduce((s, r) => s + (r.emiAmount - r.paidAmount), 0))}`, color: 'bg-orange-50 border-orange-200 dark:bg-orange-900/10 dark:border-orange-800', icon: <Activity size={14} className="text-orange-500 flex-shrink-0" /> },
                ].map((a, i) => (
                    <div key={i} className={cn('flex items-start gap-2.5 p-3 rounded-xl border text-xs text-slate-600 dark:text-slate-400', a.color)}>
                        {a.icon}<span>{a.msg}</span>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Repayment Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {REPS.length} records · click status chips above to filter</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Borrower / Loan No..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50 w-44" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-teal-300 bg-teal-50 dark:bg-teal-900/20 text-teal-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                        {statusFilter !== 'All' && (
                            <button onClick={() => { setStatusFilter('All'); setPage(1); }}
                                className="text-xs text-slate-500 hover:text-rose-600 transition-colors px-2">✕ {statusFilter}</button>
                        )}
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                {[
                                    { label: 'Category', val: catFilter, set: setCatFilter, opts: ['All', 'Personal', 'Home', 'Auto', 'Gold', 'Business', 'Education'] },
                                    { label: 'Status', val: statusFilter, set: setStatusFilter, opts: ['All', 'Paid', 'Overdue', 'Bounced', 'Partial', 'Upcoming', 'Waived'] },
                                    { label: 'Pay Mode', val: modeFilter, set: setModeFilter, opts: ['All', 'NACH', 'UPI', 'Net Banking', 'Cash', 'Cheque'] },
                                ].map(f => (
                                    <div key={f.label}>
                                        <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">{f.label}</label>
                                        <select value={f.val} onChange={e => { f.set(e.target.value as any); setPage(1); }}
                                            className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-400/50">
                                            {f.opts.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                ))}
                                <button onClick={() => { setCatFilter('All'); setStatusFilter('All'); setModeFilter('All'); setSearch(''); setPage(1); }}
                                    className="self-end px-3 py-2 text-xs text-slate-500 hover:text-rose-600 transition-colors">Clear</button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1080px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Ref No.', k: 'refNo' as keyof Repayment },
                                    { label: 'Borrower', k: 'borrower' as keyof Repayment },
                                    { label: 'Loan', k: 'loanNo' as keyof Repayment },
                                    { label: 'Category', k: 'category' as keyof Repayment },
                                    { label: 'Status', k: 'status' as keyof Repayment },
                                    { label: 'EMI Amount', k: 'emiAmount' as keyof Repayment },
                                    { label: 'Paid', k: 'paidAmount' as keyof Repayment },
                                    { label: 'Due Date', k: 'dueDate' as keyof Repayment },
                                    { label: 'Paid Date', k: 'paidDate' as keyof Repayment },
                                    { label: 'Mode', k: 'payMode' as keyof Repayment },
                                    { label: 'Bounces', k: 'bounceCount' as keyof Repayment },
                                    { label: 'Penalty', k: 'penaltyCharged' as keyof Repayment },
                                ].map(h => (
                                    <th key={h.label} onClick={() => h.k && doSort(h.k)}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap cursor-pointer hover:text-slate-600 transition-colors select-none')}>
                                        <span className="flex items-center gap-1">{h.label}<SI k={h.k} /></span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((rep, i) => {
                                const sc = STATUS_CFG[rep.status];
                                const mc = MODE_CFG[rep.payMode];
                                const catColor = CAT_COLOR[rep.category];
                                return (
                                    <tr key={rep.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-teal-50/30 dark:hover:bg-teal-900/5 transition-colors">
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{rep.refNo}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{rep.borrower}</p>
                                            <p className="text-[10px] text-slate-400">{rep.branch}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{rep.loanNo}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="flex items-center gap-1.5">
                                                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: catColor }} />
                                                <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">{rep.category}</span>
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{rep.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(rep.emiAmount)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <div>
                                                <span className={cn('text-xs font-semibold', rep.paidAmount >= rep.emiAmount ? 'text-emerald-600' : rep.paidAmount > 0 ? 'text-orange-500' : 'text-slate-400')}>{rep.paidAmount > 0 ? fmtL(rep.paidAmount) : '—'}</span>
                                                {rep.paidAmount > 0 && rep.paidAmount < rep.emiAmount && (
                                                    <div className="w-16 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                                                        <div className="h-full bg-orange-400 rounded-full" />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px]', rep.overdueDays > 0 ? 'font-bold text-red-600' : 'text-slate-500 dark:text-slate-400')}>{rep.dueDate}{rep.overdueDays > 0 && <span className="ml-1 text-[9px]">({rep.overdueDays}d late)</span>}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{rep.paidDate}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', mc.bg, mc.text)}>{rep.payMode}</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            {rep.bounceCount > 0
                                                ? <span className="text-xs font-black text-red-600 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded-full">×{rep.bounceCount}</span>
                                                : <span className="text-[10px] text-slate-400">—</span>}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-5">
                                            {rep.penaltyCharged > 0
                                                ? <span className="text-xs font-semibold text-amber-600">{fmtL(rep.penaltyCharged)}</span>
                                                : <span className="text-[10px] text-slate-400">—</span>}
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
                                <button key={p} onClick={() => setPage(p)} className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-teal-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>{p}</button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">Next →</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
