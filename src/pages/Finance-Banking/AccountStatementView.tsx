import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, Search, Download, Printer, Mail, RefreshCw,
    CheckCircle2, AlertTriangle, FileText, Calendar, Filter,
    ArrowUp, ArrowDown, TrendingUp, TrendingDown, Banknote,
    CreditCard, ChevronLeft, ChevronRight, Eye, X, ChevronDown, ChevronUp
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Statement } from './statementTypes';

// ─── Full transaction record ──────────────────────────────────────────────────
interface Txn {
    id: string; date: string; valueDate: string; desc: string; ref: string;
    debit: number; credit: number; balance: number; type: 'Dr' | 'Cr'; category: string;
}

// ─── Mock: generate transactions for any account ──────────────────────────────
function makeTxns(accountNo: string, from: string, to: string): Txn[] {
    const base: Txn[] = [
        { id: 'T001', date: '2026-02-28', valueDate: '2026-02-28', desc: 'UPI/Swiggy Food Order', ref: 'UPI2602281234', debit: 485, credit: 0, balance: 139200, type: 'Dr', category: 'Food' },
        { id: 'T002', date: '2026-02-27', valueDate: '2026-02-27', desc: 'NEFT/Infosys Technologies/Salary', ref: 'NEFT260227A12', debit: 0, credit: 85000, balance: 139685, type: 'Cr', category: 'Salary' },
        { id: 'T003', date: '2026-02-25', valueDate: '2026-02-25', desc: 'IMPS/Insurance Premium/LIC', ref: 'IMPS26022501', debit: 12500, credit: 0, balance: 54685, type: 'Dr', category: 'Insurance' },
        { id: 'T004', date: '2026-02-24', valueDate: '2026-02-24', desc: 'ATM/HDFC ATM/Bandra West', ref: 'ATM2602240092', debit: 5000, credit: 0, balance: 67185, type: 'Dr', category: 'Cash' },
        { id: 'T005', date: '2026-02-22', valueDate: '2026-02-22', desc: 'POS/DMart Superstore/Grocery', ref: 'POS2602221482', debit: 3420, credit: 0, balance: 72185, type: 'Dr', category: 'Grocery' },
        { id: 'T006', date: '2026-02-20', valueDate: '2026-02-20', desc: 'UPI/RentPay/House Rent Feb', ref: 'UPI2602201901', debit: 22000, credit: 0, balance: 75605, type: 'Dr', category: 'Rent' },
        { id: 'T007', date: '2026-02-18', valueDate: '2026-02-19', desc: 'NEFT/FD Interest Credit Q3', ref: 'NEFT260218INT', debit: 0, credit: 1875, balance: 97605, type: 'Cr', category: 'Interest' },
        { id: 'T008', date: '2026-02-15', valueDate: '2026-02-15', desc: 'POS/HP Petrol Pump/Fuel', ref: 'POS2602151203', debit: 3200, credit: 0, balance: 95730, type: 'Dr', category: 'Fuel' },
        { id: 'T009', date: '2026-02-12', valueDate: '2026-02-12', desc: 'UPI/Amazon Pay/Online Shopping', ref: 'UPI2602121023', debit: 2999, credit: 0, balance: 98930, type: 'Dr', category: 'Shopping' },
        { id: 'T010', date: '2026-02-10', valueDate: '2026-02-10', desc: 'NEFT/Mutual Fund/HDFC MF SIP', ref: 'MF26021001001', debit: 10000, credit: 0, balance: 101929, type: 'Dr', category: 'Investment' },
        { id: 'T011', date: '2026-02-08', valueDate: '2026-02-08', desc: 'UPI/Electricity Bill/MSEDCL', ref: 'BILL260208992', debit: 1840, credit: 0, balance: 111929, type: 'Dr', category: 'Utilities' },
        { id: 'T012', date: '2026-02-06', valueDate: '2026-02-06', desc: 'IMPS/Transfer from Joint A/c', ref: 'IMPS26020637A', debit: 0, credit: 15000, balance: 113769, type: 'Cr', category: 'Transfer' },
        { id: 'T013', date: '2026-02-05', valueDate: '2026-02-05', desc: 'UPI/Zomato/Restaurant', ref: 'UPI2602052204', debit: 720, credit: 0, balance: 98769, type: 'Dr', category: 'Food' },
        { id: 'T014', date: '2026-02-04', valueDate: '2026-02-04', desc: 'UPI/Mobile Recharge/Jio', ref: 'UPI2602042898', debit: 299, credit: 0, balance: 99489, type: 'Dr', category: 'Utilities' },
        { id: 'T015', date: '2026-02-03', valueDate: '2026-02-03', desc: 'POS/Apollo Pharmacy/Medical', ref: 'POS2602031921', debit: 1250, credit: 0, balance: 99788, type: 'Dr', category: 'Medical' },
        { id: 'T016', date: '2026-02-02', valueDate: '2026-02-02', desc: 'NEFT/Dividend Credit/HDFC Ltd', ref: 'DIV26020201DP', debit: 0, credit: 4200, balance: 101038, type: 'Cr', category: 'Dividend' },
        { id: 'T017', date: '2026-02-01', valueDate: '2026-02-01', desc: 'UPI/BookMyShow/Entertainment', ref: 'UPI2602013301', debit: 850, credit: 0, balance: 96838, type: 'Dr', category: 'Entertainment' },
        { id: 'T018', date: '2026-01-31', valueDate: '2026-01-31', desc: 'NACH/SBI Life Insurance Premium', ref: 'NACH260131SBI', debit: 5500, credit: 0, balance: 97688, type: 'Dr', category: 'Insurance' },
        { id: 'T019', date: '2026-01-28', valueDate: '2026-01-28', desc: 'UPI/FoodPanda/Food Delivery', ref: 'UPI2601280040', debit: 340, credit: 0, balance: 103188, type: 'Dr', category: 'Food' },
        { id: 'T020', date: '2026-01-27', valueDate: '2026-01-27', desc: 'NEFT/Infosys Technologies/Salary', ref: 'NEFT260127A12', debit: 0, credit: 85000, balance: 103528, type: 'Cr', category: 'Salary' },
        { id: 'T021', date: '2026-01-25', valueDate: '2026-01-25', desc: 'UPI/Spotify/Subscription', ref: 'UPI2601250291', debit: 149, credit: 0, balance: 18528, type: 'Dr', category: 'Entertainment' },
        { id: 'T022', date: '2026-01-22', valueDate: '2026-01-22', desc: 'ATM/ICICI ATM/Andheri', ref: 'ATM2601221019', debit: 10000, credit: 0, balance: 18677, type: 'Dr', category: 'Cash' },
        { id: 'T023', date: '2026-01-20', valueDate: '2026-01-20', desc: 'POS/Big Bazaar/Grocery', ref: 'POS2601201876', debit: 4280, credit: 0, balance: 28677, type: 'Dr', category: 'Grocery' },
        { id: 'T024', date: '2026-01-18', valueDate: '2026-01-18', desc: 'UPI/House Rent Jan/Owner', ref: 'UPI2601180229', debit: 22000, credit: 0, balance: 32957, type: 'Dr', category: 'Rent' },
    ];
    // Filter by date range
    return base.filter(t => {
        const td = new Date(t.date), fd = new Date(from), tod = new Date(to);
        return td >= fd && td <= tod;
    });
}

// ─── Spending category chart data ─────────────────────────────────────────────
const CATEGORY_COLORS: Record<string, string> = {
    Food: '#f59e0b', Salary: '#10b981', Insurance: '#6366f1', Cash: '#94a3b8',
    Grocery: '#14b8a6', Rent: '#ef4444', Interest: '#10b981', Fuel: '#f97316',
    Shopping: '#8b5cf6', Investment: '#0ea5e9', Utilities: '#64748b',
    Transfer: '#6366f1', Entertainment: '#ec4899', Medical: '#22c55e',
    Dividend: '#10b981', Other: '#94a3b8',
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fade = (d = 0) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

function fmt(n: number) {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    return `₹${n.toLocaleString('en-IN')}`;
}

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
            <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.dataKey} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                    <span className="text-slate-700 dark:text-slate-200 font-semibold">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

const PAGE_SIZE = 10;

// ─── Main Props ───────────────────────────────────────────────────────────────
interface Props {
    statement?: Statement;
    onBack: () => void;
}

// ─── Lookup Panel ─────────────────────────────────────────────────────────────
function LookupPanel({ onSearch }: { onSearch: (acc: string, from: string, to: string) => void }) {
    const [acc, setAcc] = useState('');
    const [from, setFrom] = useState('2026-01-01');
    const [to, setTo] = useState('2026-02-28');
    const [err, setErr] = useState('');

    const handle = () => {
        if (!acc.trim()) { setErr('Please enter an account number.'); return; }
        setErr('');
        onSearch(acc.trim().toUpperCase(), from, to);
    };

    return (
        <div {...fade(0.06)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center">
                    <Search size={15} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Account Statement Lookup</p>
                    <p className="text-[11px] text-slate-400">Enter account number and date range to fetch statement</p>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                {/* Account Number */}
                <div className="sm:col-span-1 flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Account Number <span className="text-rose-500">*</span></label>
                    <div className="relative">
                        <CreditCard size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={acc} onChange={e => { setAcc(e.target.value); setErr(''); }}
                            placeholder="e.g. SB1023847"
                            className={cn('w-full pl-8 pr-3 py-2.5 text-sm rounded-xl border bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all',
                                err ? 'border-rose-400 focus:ring-rose-400/30' : 'border-slate-200 dark:border-neutral-700 focus:ring-indigo-400/30 focus:border-indigo-400')} />
                    </div>
                    {err && <p className="text-[11px] text-rose-500 flex items-center gap-1"><AlertTriangle size={10} />{err}</p>}
                </div>
                {/* From */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">From Date</label>
                    <div className="relative">
                        <Calendar size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input type="date" value={from} onChange={e => setFrom(e.target.value)}
                            className="w-full pl-8 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 focus:border-indigo-400 transition-all" />
                    </div>
                </div>
                {/* To */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">To Date</label>
                    <div className="relative">
                        <Calendar size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input type="date" value={to} onChange={e => setTo(e.target.value)}
                            className="w-full pl-8 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 focus:border-indigo-400 transition-all" />
                    </div>
                </div>
            </div>
            {/* Quick range pills */}
            <div className="flex items-center gap-2 mb-4 flex-wrap">
                <span className="text-[10px] text-slate-400 font-medium">Quick:</span>
                {[
                    { label: 'Last 7 days', from: '2026-02-23', to: '2026-03-01' },
                    { label: 'Last 30 days', from: '2026-02-01', to: '2026-03-02' },
                    { label: 'Last 3 months', from: '2025-12-01', to: '2026-03-02' },
                    { label: 'This FY', from: '2025-04-01', to: '2026-03-31' },
                ].map(q => (
                    <button key={q.label} onClick={() => { setFrom(q.from); setTo(q.to); }}
                        className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-500 dark:text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-900/20 dark:hover:text-indigo-400 transition-all">
                        {q.label}
                    </button>
                ))}
            </div>
            <div className="flex items-center gap-3">
                <button onClick={handle}
                    className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                    <Search size={14} /> Fetch Statement
                </button>
                <button onClick={() => { setAcc(''); setFrom('2026-01-01'); setTo('2026-02-28'); setErr(''); }}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                    <X size={13} /> Clear
                </button>
            </div>
        </div>
    );
}

// ─── Full Statement View ──────────────────────────────────────────────────────
function StatementBody({ stmt, accNo, from, to }: { stmt?: Statement; accNo: string; from: string; to: string }) {
    const txns = useMemo(() => makeTxns(accNo, from, to), [accNo, from, to]);
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState('All');
    const [typeFilter, setTypeFilter] = useState('All');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);

    const categories = useMemo(() => ['All', ...Array.from(new Set(txns.map(t => t.category)))], [txns]);

    const filtered = useMemo(() => {
        let d = txns.filter(t => {
            const q = search.toLowerCase();
            const mQ = !q || t.desc.toLowerCase().includes(q) || t.ref.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
            const mC = catFilter === 'All' || t.category === catFilter;
            const mT = typeFilter === 'All' || t.type === typeFilter;
            return mQ && mC && mT;
        });
        d = [...d].sort((a, b) => sortDir === 'desc'
            ? new Date(b.date).getTime() - new Date(a.date).getTime()
            : new Date(a.date).getTime() - new Date(b.date).getTime());
        return d;
    }, [txns, search, catFilter, typeFilter, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const totalDebit = txns.reduce((s, t) => s + t.debit, 0);
    const totalCredit = txns.reduce((s, t) => s + t.credit, 0);
    const opening = txns.length ? (txns[txns.length - 1].balance + txns[txns.length - 1].debit - txns[txns.length - 1].credit) : 0;
    const closing = txns.length ? txns[0].balance : 0;
    const gain = closing >= opening;

    // Charts
    const dailyData = useMemo(() => {
        const map: Record<string, { date: string; debit: number; credit: number }> = {};
        txns.forEach(t => {
            const d = t.date.slice(5);
            if (!map[t.date]) map[t.date] = { date: d, debit: 0, credit: 0 };
            map[t.date].debit += t.debit;
            map[t.date].credit += t.credit;
        });
        return Object.values(map).sort((a, b) => a.date.localeCompare(b.date));
    }, [txns]);

    const catSpend = useMemo(() => {
        const map: Record<string, number> = {};
        txns.filter(t => t.type === 'Dr').forEach(t => { map[t.category] = (map[t.category] || 0) + t.debit; });
        return Object.entries(map).map(([name, value]) => ({ name, value, color: CATEGORY_COLORS[name] || '#94a3b8' }))
            .sort((a, b) => b.value - a.value).slice(0, 6);
    }, [txns]);

    const balanceLine = useMemo(() =>
        [...txns].reverse().map((t, i) => ({ day: i + 1, balance: t.balance })), [txns]);

    return (
        <div className="space-y-5">
            {/* Account Info Banner */}
            <div {...fade(0.04)}
                className="bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-2xl p-5 text-white shadow-lg shadow-indigo-200/40 dark:shadow-none">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <p className="text-indigo-200 text-xs font-medium mb-0.5">Account Statement</p>
                        <h2 className="text-2xl font-black tracking-wider">{accNo}</h2>
                        <p className="text-indigo-200 text-xs mt-1">
                            {stmt ? `${stmt.holderName} · ${stmt.accountType} · ${stmt.branch}` : 'Manual Lookup'}
                        </p>
                        <p className="text-indigo-200 text-xs mt-0.5">
                            Period: <span className="text-white font-bold">{from}</span> to <span className="text-white font-bold">{to}</span>
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors backdrop-blur-sm">
                            <Download size={13} /> PDF
                        </button>
                        <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors backdrop-blur-sm">
                            <Printer size={13} /> Print
                        </button>
                        <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors backdrop-blur-sm">
                            <Mail size={13} /> Email
                        </button>
                    </div>
                </div>
            </div>

            {/* Balance Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Opening Balance', value: fmt(opening), icon: <Banknote size={16} />, sub: 'Start of period', color: 'bg-slate-50 dark:bg-neutral-800/50 text-slate-700 dark:text-white', icolor: 'bg-slate-100 dark:bg-neutral-800 text-slate-500' },
                    { label: 'Total Credits', value: fmt(totalCredit), icon: <ArrowDown size={16} />, sub: `${txns.filter(t => t.type === 'Cr').length} transactions`, color: 'bg-emerald-50 dark:bg-emerald-900/10', icolor: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' },
                    { label: 'Total Debits', value: fmt(totalDebit), icon: <ArrowUp size={16} />, sub: `${txns.filter(t => t.type === 'Dr').length} transactions`, color: 'bg-rose-50 dark:bg-rose-900/10', icolor: 'bg-rose-100 dark:bg-rose-900/30 text-rose-600' },
                    { label: 'Closing Balance', value: fmt(closing), icon: gain ? <TrendingUp size={16} /> : <TrendingDown size={16} />, sub: gain ? `+${fmt(closing - opening)} net gain` : `${fmt(closing - opening)} net loss`, color: gain ? 'bg-emerald-50 dark:bg-emerald-900/10' : 'bg-rose-50 dark:bg-rose-900/10', icolor: gain ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' : 'bg-rose-100 dark:bg-rose-900/30 text-rose-600' },
                ].map((c, i) => (
                    <div key={c.label} {...fade(0.06 + i * 0.04)}
                        className={cn('rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', c.color)}>
                        <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center mb-3', c.icolor)}>{c.icon}</div>
                        <p className="text-lg font-black text-slate-900 dark:text-white">{c.value}</p>
                        <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">{c.label}</p>
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 mt-0.5">{c.sub}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Daily flow */}
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Daily Cash Flow</p>
                            <p className="text-[11px] text-slate-400">Credits vs Debits over the period</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px]">
                            {[['#10b981', 'Credits'], ['#ef4444', 'Debits']].map(([c, l]) => (
                                <div key={l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-slate-400">{l}</span></div>
                            ))}
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={180}>
                        <BarChart data={dailyData} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} barSize={14}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<ChartTip />} />
                            <Bar isAnimationActive={false} dataKey="credit" fill="#10b981" radius={[4, 4, 0, 0]} />
                            <Bar isAnimationActive={false} dataKey="debit" fill="#ef4444" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Spend by Category */}
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Spend by Category</p>
                    <p className="text-[11px] text-slate-400 mb-4">Debit breakdown</p>
                    <ResponsiveContainer width="100%" height={110}>
                        <PieChart>
                            <Pie isAnimationActive={false} data={catSpend} cx="50%" cy="50%" innerRadius={32} outerRadius={52} paddingAngle={3} dataKey="value">
                                {catSpend.map((c, i) => <Cell key={i} fill={c.color} />)}
                            </Pie>
                            <Tooltip formatter={(v: any) => [fmt(Number(v)), '']} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-1.5 mt-3">
                        {catSpend.slice(0, 5).map(c => (
                            <div key={c.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.color }} />
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400">{c.name}</span>
                                </div>
                                <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">{fmt(c.value)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Balance Trend */}
            <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Running Balance Trend</p>
                        <p className="text-[11px] text-slate-400">How your balance moved through the period</p>
                    </div>
                    <div className={cn('flex items-center gap-1 text-xs font-bold', gain ? 'text-emerald-500' : 'text-rose-500')}>
                        {gain ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {gain ? 'Growing' : 'Declining'}
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={130}>
                    <AreaChart data={balanceLine} margin={{ top: 4, right: 4, left: -14, bottom: 0 }}>
                        <defs>
                            <linearGradient id="gBal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={gain ? '#6366f1' : '#ef4444'} stopOpacity={0.18} />
                                <stop offset="95%" stopColor={gain ? '#6366f1' : '#ef4444'} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="day" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(v: any) => [fmt(Number(v)), 'Balance']} />
                        <Area isAnimationActive={false} type="monotone" dataKey="balance" stroke={gain ? '#6366f1' : '#ef4444'} strokeWidth={2} fill="url(#gBal)" dot={false} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Transaction Table */}
            <div {...fade(0.16)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row items-center gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="relative flex-1 w-full sm:max-w-xs">
                        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search by description, ref, category..."
                            className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 transition-all" />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400" />
                        {['All', 'Dr', 'Cr'].map(t => (
                            <button key={t} onClick={() => { setTypeFilter(t); setPage(1); }}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all',
                                    typeFilter === t
                                        ? t === 'Dr' ? 'bg-rose-500 text-white' : t === 'Cr' ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white'
                                        : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-neutral-700')}>
                                {t === 'Dr' ? '↑ Debit' : t === 'Cr' ? '↓ Credit' : 'All'}
                            </button>
                        ))}
                        <select value={catFilter} onChange={e => { setCatFilter(e.target.value); setPage(1); }}
                            className="text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none transition-all">
                            {categories.map(c => <option key={c}>{c}</option>)}
                        </select>
                        <button onClick={() => setSortDir(d => d === 'desc' ? 'asc' : 'desc')}
                            className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-500 hover:bg-slate-50 transition-all">
                            {sortDir === 'desc' ? <ChevronDown size={11} /> : <ChevronUp size={11} />}
                            Date {sortDir === 'desc' ? 'Newest' : 'Oldest'}
                        </button>
                    </div>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap">{filtered.length} transactions</span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50/70 dark:bg-neutral-800/40">
                                {['Date', 'Value Date', 'Description', 'Reference No.', 'Category', 'Debit', 'Credit', 'Balance'].map(h => (
                                    <th key={h} className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="wait">
                                {paginated.map((t, i) => (
                                    <tr key={t.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/60 dark:hover:bg-neutral-800/20 transition-colors">
                                        <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap font-medium">{t.date}</td>
                                        <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{t.valueDate}</td>
                                        <td className="px-4 py-3 max-w-[220px]">
                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{t.desc}</p>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">{t.ref}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg"
                                                style={{ background: (CATEGORY_COLORS[t.category] || '#94a3b8') + '22', color: CATEGORY_COLORS[t.category] || '#94a3b8' }}>
                                                {t.category}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            {t.debit > 0
                                                ? <span className="text-xs font-bold text-rose-500">₹{t.debit.toLocaleString('en-IN')}</span>
                                                : <span className="text-slate-300 dark:text-neutral-700 text-xs">—</span>}
                                        </td>
                                        <td className="px-4 py-3">
                                            {t.credit > 0
                                                ? <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">₹{t.credit.toLocaleString('en-IN')}</span>
                                                : <span className="text-slate-300 dark:text-neutral-700 text-xs">—</span>}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1">
                                                <span className="text-xs font-black text-slate-800 dark:text-white">₹{t.balance.toLocaleString('en-IN')}</span>
                                                <span className={cn('text-[9px] font-bold', t.type === 'Cr' ? 'text-emerald-500' : 'text-rose-400')}>
                                                    {t.type}
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                        {/* Totals footer */}
                        <tfoot>
                            <tr className="bg-slate-50/70 dark:bg-neutral-800/50 border-t-2 border-slate-100 dark:border-neutral-700">
                                <td colSpan={5} className="px-4 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Period Totals</td>
                                <td className="px-4 py-3 text-sm font-black text-rose-500">₹{totalDebit.toLocaleString('en-IN')}</td>
                                <td className="px-4 py-3 text-sm font-black text-emerald-600 dark:text-emerald-400">₹{totalCredit.toLocaleString('en-IN')}</td>
                                <td className="px-4 py-3 text-sm font-black text-slate-900 dark:text-white">{fmt(closing)}</td>
                            </tr>
                        </tfoot>
                    </table>

                    {filtered.length === 0 && (
                        <div className="py-16 text-center">
                            <FileText size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                            <p className="text-sm font-semibold text-slate-400">No transactions found</p>
                            <p className="text-xs text-slate-300 dark:text-neutral-600 mt-1">Adjust your filters or broaden the date range</p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-4 py-3 border-t border-slate-50 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">
                            Showing <strong>{Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong>
                        </p>
                        <div className="flex items-center gap-1.5">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all">
                                <ChevronLeft size={13} />
                            </button>
                            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)}
                                    className={cn('w-7 h-7 rounded-lg text-[11px] font-bold transition-all',
                                        p === page ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800')}>
                                    {p}
                                </button>
                            ))}
                            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all">
                                <ChevronRight size={13} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// ─── Root Export ──────────────────────────────────────────────────────────────
export default function AccountStatementView({ statement, onBack }: Props) {
    const [result, setResult] = useState<{ accNo: string; from: string; to: string } | null>(
        statement ? { accNo: statement.accountNo, from: statement.fromDate, to: statement.toDate } : null
    );

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fade(0)} className="flex items-center gap-3">
                <button onClick={onBack}
                    className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center shadow-sm hover:bg-slate-50 transition-colors">
                    <ArrowLeft size={15} className="text-slate-600 dark:text-slate-300" />
                </button>
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Account Management → Account Statements</p>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                        {statement ? `Statement — ${statement.holderName}` : 'Account Statement Viewer'}
                    </h1>
                </div>
            </div>

            {/* Lookup Panel — always visible */}
            <LookupPanel onSearch={(accNo, from, to) => setResult({ accNo, from, to })} />

            {/* Statement Body */}
            <AnimatePresence mode="wait">
                {result && (
                    <div key={`${result.accNo}-${result.from}-${result.to}`}>
                        <StatementBody stmt={statement} accNo={result.accNo} from={result.from} to={result.to} />
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
