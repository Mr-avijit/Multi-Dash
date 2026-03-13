import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, Download, CreditCard, CheckCircle2, AlertCircle,
    Calendar, Clock, ArrowUpRight, ArrowDownRight, FileText,
    TrendingUp, TrendingDown, DollarSign, RefreshCw, Filter, X,
    ShoppingCart, Plane, Coffee, Home, Fuel, MonitorSmartphone,
    Wifi, Utensils, Car, Check, AlertTriangle, ChevronDown,
    Eye, EyeOff
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import { FlippableCard, type CardNetwork } from '@/components/ui/flippable-card';

// ─── Types ───────────────────────────────────────────────────────────────────
export interface CreditCardInfo {
    cardNumber: string;
    cardHolder: string;
    expiry: string;
    cvv: string;
    network: CardNetwork;
    creditLimit: number;
    usedAmount: number;
    dueDate: string;
    minDue: number;
    totalDue: number;
    lastPayment: number;
    lastPaymentDate: string;
    accountNumber: string;
    statementDate: string;
}

interface Props {
    card: CreditCardInfo;
    onBack: () => void;
}

// ─── Mock Data ───────────────────────────────────────────────────────────────
const generateStatementTxns = (seed: number) => [
    { id: `CC-${seed}-001`, date: '28 Feb 2025', desc: 'Amazon Shopping', category: 'E-Commerce', icon: <ShoppingCart size={13} />, amount: 4299, type: 'debit', status: 'posted' },
    { id: `CC-${seed}-002`, date: '26 Feb 2025', desc: 'Swiggy Food Delivery', category: 'Dining', icon: <Utensils size={13} />, amount: 680, type: 'debit', status: 'posted' },
    { id: `CC-${seed}-003`, date: '25 Feb 2025', desc: 'Petrol – HP Station', category: 'Fuel', icon: <Fuel size={13} />, amount: 3200, type: 'debit', status: 'posted' },
    { id: `CC-${seed}-004`, date: '24 Feb 2025', desc: 'Netflix Subscription', category: 'Entertainment', icon: <MonitorSmartphone size={13} />, amount: 649, type: 'debit', status: 'posted' },
    { id: `CC-${seed}-005`, date: '23 Feb 2025', desc: 'Emirates – Dubai Trip', category: 'Travel', icon: <Plane size={13} />, amount: 52000, type: 'debit', status: 'posted' },
    { id: `CC-${seed}-006`, date: '22 Feb 2025', desc: 'Payment Received – NEFT', category: 'Payment', icon: <CheckCircle2 size={13} />, amount: 40000, type: 'credit', status: 'posted', rawDate: new Date('2025-02-22') } as any,
    { id: `CC-${seed}-007`, date: '20 Feb 2025', desc: 'Starbucks Coffee', category: 'Dining', icon: <Coffee size={13} />, amount: 520, type: 'debit', status: 'posted' },
    { id: `CC-${seed}-008`, date: '19 Feb 2025', desc: 'Airtel Bill Payment', category: 'Utilities', icon: <Wifi size={13} />, amount: 999, type: 'debit', status: 'posted' },
    { id: `CC-${seed}-009`, date: '18 Feb 2025', desc: 'Ola Ride', category: 'Transport', icon: <Car size={13} />, amount: 380, type: 'debit', status: 'posted' },
    { id: `CC-${seed}-010`, date: '17 Feb 2025', desc: 'Flipkart Electronics', category: 'E-Commerce', icon: <ShoppingCart size={13} />, amount: 12499, type: 'debit', status: 'posted' },
    { id: `CC-${seed}-011`, date: '15 Feb 2025', desc: 'Taj Hotel Stay', category: 'Travel', icon: <Home size={13} />, amount: 18600, type: 'debit', status: 'posted' },
    { id: `CC-${seed}-012`, date: '12 Feb 2025', desc: 'Cashback Credit – Q4', category: 'Reward', icon: <TrendingUp size={13} />, amount: 1200, type: 'credit', status: 'posted' },
];

const paymentHistory = [
    { month: 'Sep 2024', due: 32400, paid: 32400, paidOn: '03 Oct 2024', status: 'on-time', method: 'NEFT' },
    { month: 'Oct 2024', due: 41200, paid: 41200, paidOn: '02 Nov 2024', status: 'on-time', method: 'Auto Debit' },
    { month: 'Nov 2024', due: 28900, paid: 28900, paidOn: '04 Dec 2024', status: 'on-time', method: 'UPI' },
    { month: 'Dec 2024', due: 58600, paid: 20000, paidOn: '10 Jan 2025', status: 'partial', method: 'IMPS' },
    { month: 'Jan 2025', due: 44100, paid: 44100, paidOn: '03 Feb 2025', status: 'on-time', method: 'NEFT' },
    { month: 'Feb 2025', due: 73840, paid: 40000, paidOn: '22 Feb 2025', status: 'partial', method: 'Net Banking' },
];

const spendingTrend = [
    { month: 'Sep', spend: 32400 }, { month: 'Oct', spend: 41200 },
    { month: 'Nov', spend: 28900 }, { month: 'Dec', spend: 58600 },
    { month: 'Jan', spend: 44100 }, { month: 'Feb', spend: 73840 },
];

const categoryBreakdown = [
    { cat: 'Travel', amount: 70600, color: '#6366f1' },
    { cat: 'E-Commerce', amount: 16798, color: '#10b981' },
    { cat: 'Dining', amount: 1200, color: '#f59e0b' },
    { cat: 'Fuel', amount: 3200, color: '#f87171' },
    { cat: 'Utilities', amount: 1648, color: '#3b82f6' },
    { cat: 'Other', amount: 380, color: '#8b5cf6' },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.38, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

function Card({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div {...fadeUp(delay)} className={cn(
            'bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm',
            className
        )}>{children}</div>
    );
}

const fmt = (v: number) => `₹${v.toLocaleString('en-IN')}`;
const fmtL = (v: number) => v >= 100000 ? `₹${(v / 100000).toFixed(2)}L` : fmt(v);

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-semibold text-slate-700 dark:text-white mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-500">{p.name}:</span>
                    <span className="font-bold text-slate-800 dark:text-white">₹{Number(p.value).toLocaleString('en-IN')}</span>
                </div>
            ))}
        </div>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CreditCardStatement({ card, onBack }: Props) {
    const [activeTab, setActiveTab] = useState<'statement' | 'payments' | 'transactions' | 'details'>('statement');
    const [filterCat, setFilterCat] = useState('All');
    const [showSensitive, setShowSensitive] = useState(false);
    const [dateRange, setDateRange] = useState<'day' | 'week' | 'month' | 'year' | 'custom'>('month');
    const [customFrom, setCustomFrom] = useState('');
    const [customTo, setCustomTo] = useState('');

    // Masked helpers
    const maskedNumber = '•••• •••• •••• ' + card.cardNumber.replace(/\s/g, '').slice(-4);
    const maskedExpiry = '••/••';
    const maskedCvv = '•••';

    const seed = parseInt(card.accountNumber.replace(/\D/g, '') || '12345');
    const txns = generateStatementTxns(seed);

    const availableCredit = card.creditLimit - card.usedAmount;
    const utilizationPct = Math.round((card.usedAmount / card.creditLimit) * 100);
    const statementTotal = txns.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0);
    const creditsThisMonth = txns.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0);

    // ── Date-range filtering ─────────────────────────────────────────────────
    const parseDate = (d: string) => {
        const parts = d.split(' ');
        const months: Record<string, number> = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
        return new Date(parseInt(parts[2]), months[parts[1]], parseInt(parts[0]));
    };
    const now = new Date('2025-02-28');
    const rangeStart = (() => {
        const d = new Date(now);
        if (dateRange === 'day') { d.setDate(d.getDate() - 1); return d; }
        if (dateRange === 'week') { d.setDate(d.getDate() - 7); return d; }
        if (dateRange === 'month') { d.setMonth(d.getMonth() - 1); return d; }
        if (dateRange === 'year') { d.setFullYear(d.getFullYear() - 1); return d; }
        if (dateRange === 'custom' && customFrom) return new Date(customFrom);
        return new Date('2000-01-01');
    })();
    const rangeEnd = dateRange === 'custom' && customTo ? new Date(customTo) : now;
    const applyDateFilter = (list: typeof txns) =>
        list.filter(t => { const td = parseDate(t.date); return td >= rangeStart && td <= rangeEnd; });

    const filteredTxns = applyDateFilter(filterCat === 'All' ? txns : txns.filter(t => t.category === filterCat));
    const categories = ['All', ...Array.from(new Set(txns.map(t => t.category)))];
    const onTimeCount = paymentHistory.filter(p => p.status === 'on-time').length;

    const tabs = [
        { key: 'statement', label: 'Current Statement' },
        { key: 'payments', label: 'Payment History' },
        { key: 'transactions', label: 'All Transactions' },
        { key: 'details', label: 'Card Details' },
    ] as const;

    return (
        <div
            className="space-y-6 pb-10"
        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onBack}
                        className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group">
                        <div className="w-8 h-8 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center shadow-sm group-hover:border-indigo-300 transition-colors">
                            <ArrowLeft size={15} />
                        </div>
                        <span>Loans & Cards</span>
                    </button>
                    <span className="text-slate-300 dark:text-neutral-700">/</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-white">
                        {card.network} Credit Card ••{card.cardNumber.slice(-4)}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Download Statement
                    </button>
                </div>
            </div>

            {/* Hero: Card + KPIs */}
            <Card delay={0.05}>
                <div className="p-6">
                    <div className="flex flex-col lg:flex-row gap-8 items-start">

                        {/* Card Visual */}
                        <div className="flex flex-col items-center gap-4 flex-shrink-0">
                            <FlippableCard
                                cardholderName={card.cardHolder}
                                cardNumber={showSensitive ? card.cardNumber : maskedNumber}
                                expiryDate={showSensitive ? card.expiry : maskedExpiry}
                                cvv={showSensitive ? card.cvv : maskedCvv}
                                network={card.network}
                                cardType="credit"
                            />

                            {/* Reveal toggle */}
                            <button
                                type="button"
                                onClick={() => setShowSensitive(s => !s)}
                                className={cn(
                                    'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all',
                                    showSensitive
                                        ? 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/30'
                                        : 'bg-slate-50 dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-neutral-700'
                                )}
                            >
                                {showSensitive
                                    ? <><EyeOff size={13} /> Hide Card Details</>
                                    : <><Eye size={13} /> Reveal Card Details</>
                                }
                            </button>

                            <div className="text-center">
                                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Account No.</p>
                                <p className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">{card.accountNumber}</p>
                            </div>
                        </div>

                        {/* KPIs */}
                        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <div className="col-span-2 sm:col-span-3 mb-1">
                                <h2 className="text-sm font-bold text-slate-800 dark:text-white">{card.network} Credit Card</h2>
                                <p className="text-xs text-slate-400 mt-0.5">Statement period: 01–28 Feb 2025 · Due: {card.dueDate}</p>
                            </div>

                            {[
                                { label: 'Credit Limit', value: fmtL(card.creditLimit), sub: 'Total limit', color: 'text-slate-800 dark:text-white' },
                                { label: 'Amount Used', value: fmtL(card.usedAmount), sub: `${utilizationPct}% utilized`, color: utilizationPct > 80 ? 'text-red-600 dark:text-red-400' : utilizationPct > 50 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400' },
                                { label: 'Available Credit', value: fmtL(availableCredit), sub: 'Available to spend', color: 'text-sky-600 dark:text-sky-400' },
                                { label: 'Total Due', value: fmt(card.totalDue), sub: `Due: ${card.dueDate}`, color: 'text-rose-600 dark:text-rose-400' },
                                { label: 'Minimum Due', value: fmt(card.minDue), sub: 'Pay at least this', color: 'text-amber-600 dark:text-amber-400' },
                                { label: 'Last Payment', value: fmt(card.lastPayment), sub: card.lastPaymentDate, color: 'text-emerald-600 dark:text-emerald-400' },
                            ].map(k => (
                                <div key={k.label} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <p className="text-[10px] text-slate-400 mb-1">{k.label}</p>
                                    <p className={cn('text-sm font-bold', k.color)}>{k.value}</p>
                                    <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                                </div>
                            ))}

                            {/* Credit utilization bar */}
                            <div className="col-span-2 sm:col-span-3 mt-1">
                                <div className="flex items-center justify-between text-xs mb-1.5">
                                    <span className="text-slate-500 dark:text-slate-400">Credit Utilization</span>
                                    <span className={cn('font-bold',
                                        utilizationPct > 80 ? 'text-red-600' : utilizationPct > 50 ? 'text-amber-600' : 'text-emerald-600'
                                    )}>{utilizationPct}%</span>
                                </div>
                                <div className="h-2.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div
                                        className={cn('h-full rounded-full',
                                            utilizationPct > 80 ? 'bg-red-500' : utilizationPct > 50 ? 'bg-amber-500' : 'bg-emerald-500'
                                        )}
                                    />
                                </div>
                                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                                    <span>₹0</span><span>{fmtL(card.creditLimit)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Admin summary footer — no payment CTAs */}
                    <div className="mt-6 pt-5 border-t border-slate-100 dark:border-neutral-800 grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label: 'Outstanding Balance', value: fmt(card.totalDue), tag: `Due ${card.dueDate}`, c: 'text-rose-600 dark:text-rose-400' },
                            { label: 'Minimum Due', value: fmt(card.minDue), tag: 'Regulatory minimum', c: 'text-amber-600 dark:text-amber-400' },
                            { label: 'Last Payment', value: fmt(card.lastPayment), tag: card.lastPaymentDate, c: 'text-emerald-600 dark:text-emerald-400' },
                            { label: 'Statement Cycle', value: `${card.statementDate} of month`, tag: 'Billing date', c: 'text-slate-700 dark:text-slate-300' },
                        ].map(s => (
                            <div key={s.label}>
                                <p className="text-[10px] text-slate-400 mb-0.5">{s.label}</p>
                                <p className={cn('text-sm font-bold', s.c)}>{s.value}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">{s.tag}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </Card>

            {/* Tabs */}
            <div {...fadeUp(0.1)} className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-800 rounded-xl p-1 w-fit overflow-x-auto">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => setActiveTab(t.key)}
                        className={cn('px-4 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap',
                            activeTab === t.key
                                ? 'bg-white dark:bg-neutral-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                        )}>{t.label}</button>
                ))}
            </div>

            {/* Date Range Filter Bar */}
            <div {...fadeUp(0.12)} className="flex flex-col sm:flex-row sm:items-center gap-3 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm px-4 py-3">
                <div className="flex items-center gap-2 flex-shrink-0">
                    <Calendar size={14} className="text-slate-400" />
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Period</span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                    {([
                        { key: 'day', label: 'Today' },
                        { key: 'week', label: 'This Week' },
                        { key: 'month', label: 'This Month' },
                        { key: 'year', label: 'This Year' },
                        { key: 'custom', label: 'Custom' },
                    ] as const).map(r => (
                        <button key={r.key} onClick={() => setDateRange(r.key)}
                            className={cn(
                                'px-3 py-1.5 text-[11px] font-semibold rounded-lg border transition-all',
                                dateRange === r.key
                                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                                    : 'border-slate-200 dark:border-neutral-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                            )}>
                            {r.label}
                        </button>
                    ))}
                </div>

                {/* Custom date inputs */}
                <AnimatePresence>
                    {dateRange === 'custom' && (
                        <div
                            className="flex items-center gap-2 overflow-hidden">
                            <input type="date" value={customFrom} onChange={e => setCustomFrom(e.target.value)}
                                className="text-[11px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition whitespace-nowrap" />
                            <span className="text-[11px] text-slate-400 flex-shrink-0">to</span>
                            <input type="date" value={customTo} onChange={e => setCustomTo(e.target.value)}
                                className="text-[11px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition whitespace-nowrap" />
                        </div>
                    )}
                </AnimatePresence>

                {/* Result count + reset */}
                <div className="ml-auto flex items-center gap-2 flex-shrink-0">
                    <span className="text-[11px] text-slate-400">
                        <span className="font-bold text-slate-700 dark:text-slate-200">{filteredTxns.length}</span> txn{filteredTxns.length !== 1 ? 's' : ''}
                    </span>
                    {dateRange !== 'month' && (
                        <button onClick={() => { setDateRange('month'); setCustomFrom(''); setCustomTo(''); }}
                            className="w-6 h-6 rounded-full bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-colors">
                            <X size={11} />
                        </button>
                    )}
                </div>
            </div>

            {/* ══ TAB: CURRENT STATEMENT ══════════════════════════════════════════ */}
            {activeTab === 'statement' && (
                <div className="space-y-6">
                    {/* Summary banner */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { label: 'Total Billed This Month', value: fmt(statementTotal), icon: <TrendingUp size={18} />, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20' },
                            { label: 'Credits / Payments', value: fmt(creditsThisMonth), icon: <TrendingDown size={18} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                            { label: 'Statement Date', value: card.statementDate, icon: <Calendar size={18} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                        ].map(s => (
                            <Card key={s.label} delay={0.12} className="p-5 flex items-center gap-4">
                                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', s.bg)}>
                                    <span className={s.color}>{s.icon}</span>
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-400">{s.label}</p>
                                    <p className="text-base font-bold text-slate-800 dark:text-white mt-0.5">{s.value}</p>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Spending trend */}
                        <Card delay={0.15}>
                            <div className="px-5 pt-5 pb-3">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Spending Trend (6 Months)</h3>
                            </div>
                            <div className="px-3 pb-5 h-[200px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={spendingTrend} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                        <defs><linearGradient id="ccG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                        <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                        <Tooltip content={<ChartTip />} />
                                        <Area isAnimationActive={false} type="monotone" dataKey="spend" name="Spend" stroke="#6366f1" strokeWidth={2.5} fill="url(#ccG)" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>

                        {/* Category breakdown */}
                        <Card delay={0.18}>
                            <div className="px-5 pt-5 pb-4">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Spend by Category</h3>
                                <p className="text-xs text-slate-400 mt-0.5">Current statement period</p>
                            </div>
                            <div className="px-5 pb-5 space-y-2.5">
                                {categoryBreakdown.map(c => (
                                    <div key={c.cat}>
                                        <div className="flex items-center justify-between text-xs mb-1">
                                            <span className="font-medium text-slate-600 dark:text-slate-400">{c.cat}</span>
                                            <span className="font-bold text-slate-800 dark:text-white">{fmt(c.amount)}</span>
                                        </div>
                                        <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <div className="h-full rounded-full" style={{ backgroundColor: c.color }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Statement transactions */}
                    <Card delay={0.2}>
                        <div className="flex items-center justify-between px-5 pt-5 pb-4">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Statement Transactions</h3>
                                <p className="text-xs text-slate-400 mt-0.5">01 Feb – 28 Feb 2025</p>
                            </div>
                            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                                <Download size={13} /> Download
                            </button>
                        </div>
                        <div className="overflow-x-auto px-5 pb-5">
                            <table className="w-full text-left min-w-[540px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{['Date', 'Description', 'Category', 'Amount', 'Status'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 pb-3 pr-4">{h}</th>)}</tr></thead>
                                <tbody>
                                    {txns.map((t, i) => (
                                        <tr key={t.id}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                            <td className="py-3 pr-4 text-[10px] text-slate-400 whitespace-nowrap">{t.date}</td>
                                            <td className="py-3 pr-4">
                                                <div className="flex items-center gap-2">
                                                    <div className={cn('w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0',
                                                        t.type === 'credit' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500')}>
                                                        {t.icon}
                                                    </div>
                                                    <span className="text-xs text-slate-700 dark:text-slate-300">{t.desc}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 pr-4"><span className="text-[10px] font-medium text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md">{t.category}</span></td>
                                            <td className="py-3 pr-4">
                                                <span className={cn('text-xs font-bold', t.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-white')}>
                                                    {t.type === 'credit' ? '-' : '+'}₹{t.amount.toLocaleString('en-IN')}
                                                </span>
                                            </td>
                                            <td className="py-3"><span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full capitalize">{t.status}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr className="border-t-2 border-slate-200 dark:border-neutral-700">
                                        <td colSpan={3} className="pt-3 text-xs font-bold text-slate-600 dark:text-slate-400">Net Balance Due</td>
                                        <td className="pt-3 text-sm font-bold text-rose-600 dark:text-rose-400">₹{(statementTotal - creditsThisMonth).toLocaleString('en-IN')}</td>
                                        <td></td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </Card>
                </div>
            )}

            {/* ══ TAB: PAYMENT HISTORY ════════════════════════════════════════════ */}
            {activeTab === 'payments' && (
                <div className="space-y-6">
                    {/* Payment health */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { label: 'On-Time Payments', value: `${onTimeCount}/${paymentHistory.length}`, icon: <CheckCircle2 size={18} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                            { label: 'Total Paid (6M)', value: fmtL(paymentHistory.reduce((s, p) => s + p.paid, 0)), icon: <TrendingDown size={18} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                            { label: 'Payment Health', value: onTimeCount >= 5 ? 'Excellent' : onTimeCount >= 3 ? 'Good' : 'Poor', icon: <TrendingUp size={18} />, color: onTimeCount >= 5 ? 'text-emerald-600' : 'text-amber-600', bg: onTimeCount >= 5 ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-amber-50 dark:bg-amber-900/20' },
                        ].map(s => (
                            <Card key={s.label} delay={0.1} className="p-5 flex items-center gap-4">
                                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', s.bg)}>
                                    <span className={s.color}>{s.icon}</span>
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-400">{s.label}</p>
                                    <p className="text-base font-bold text-slate-800 dark:text-white mt-0.5">{s.value}</p>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Payment & Due bar chart */}
                    <Card delay={0.15}>
                        <div className="px-5 pt-5 pb-3">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Payment vs Amount Due</h3>
                        </div>
                        <div className="px-3 pb-5 h-[220px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={paymentHistory} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                    <Tooltip content={<ChartTip />} />
                                    <Bar isAnimationActive={false} dataKey="due" name="Amount Due" fill="#f87171" radius={[4, 4, 0, 0]} barSize={16} opacity={0.7} />
                                    <Bar isAnimationActive={false} dataKey="paid" name="Paid" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={16} opacity={0.9} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    {/* Payment history table */}
                    <Card delay={0.2}>
                        <div className="px-5 pt-5 pb-4">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Payment History</h3>
                            <p className="text-xs text-slate-400 mt-0.5">Last 6 billing cycles</p>
                        </div>
                        <div className="overflow-x-auto px-5 pb-5">
                            <table className="w-full text-left min-w-[480px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{['Billing Month', 'Amount Due', 'Amount Paid', 'Paid On', 'Method', 'Status'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 pb-3 pr-4">{h}</th>)}</tr></thead>
                                <tbody>
                                    {paymentHistory.map((p, i) => (
                                        <tr key={p.month}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                            <td className="py-3 pr-4 text-xs font-semibold text-slate-700 dark:text-slate-300">{p.month}</td>
                                            <td className="py-3 pr-4 text-xs text-slate-600 dark:text-slate-400">{fmt(p.due)}</td>
                                            <td className="py-3 pr-4 text-xs font-bold text-slate-800 dark:text-white">{fmt(p.paid)}</td>
                                            <td className="py-3 pr-4 text-[10px] text-slate-400">{p.paidOn}</td>
                                            <td className="py-3 pr-4 text-[10px] text-slate-400">{p.method}</td>
                                            <td className="py-3">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize',
                                                    p.status === 'on-time' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400')}>
                                                    {p.status === 'on-time' ? '✓ On Time' : '~ Partial'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            )}

            {/* ══ TAB: ALL TRANSACTIONS ═══════════════════════════════════════════ */}
            {activeTab === 'transactions' && (
                <Card delay={0.1}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">All Transactions</h3>
                            <p className="text-xs text-slate-400 mt-0.5">{filteredTxns.length} transactions</p>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                            {categories.map(c => (
                                <button key={c} onClick={() => setFilterCat(c)}
                                    className={cn('px-3 py-1.5 text-[10px] font-medium rounded-lg transition-all',
                                        filterCat === c ? 'bg-indigo-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="overflow-x-auto px-5 pb-5">
                        <table className="w-full text-left min-w-[540px]">
                            <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{['Txn ID', 'Date', 'Description', 'Category', 'Type', 'Amount'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 pb-3 pr-4">{h}</th>)}</tr></thead>
                            <tbody>
                                {filteredTxns.map((t, i) => (
                                    <tr key={t.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                        <td className="py-3 pr-4"><span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{t.id}</span></td>
                                        <td className="py-3 pr-4 text-[10px] text-slate-400 whitespace-nowrap">{t.date}</td>
                                        <td className="py-3 pr-4 text-xs text-slate-700 dark:text-slate-300">{t.desc}</td>
                                        <td className="py-3 pr-4"><span className="text-[10px] font-medium text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md">{t.category}</span></td>
                                        <td className="py-3 pr-4">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize',
                                                t.type === 'credit' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400')}>
                                                {t.type}
                                            </span>
                                        </td>
                                        <td className="py-3">
                                            <span className={cn('text-xs font-bold', t.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-white')}>
                                                {t.type === 'credit' ? '-' : '+'}₹{t.amount.toLocaleString('en-IN')}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* ══ TAB: CARD DETAILS ═══════════════════════════════════════════════ */}
            {activeTab === 'details' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card delay={0.1} className="p-6 space-y-4">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Card Information</h3>
                        {[
                            { label: 'Card Type', value: `${card.network} Credit Card`, mono: false },
                            { label: 'Card Number', value: showSensitive ? card.cardNumber : maskedNumber, mono: true },
                            { label: 'Account Number', value: card.accountNumber, mono: true },
                            { label: 'Valid Thru', value: showSensitive ? card.expiry : maskedExpiry, mono: true },
                            { label: 'CVV', value: showSensitive ? card.cvv : maskedCvv, mono: true },
                            { label: 'Card Holder', value: card.cardHolder, mono: false },
                            { label: 'Statement Date', value: `${card.statementDate} of every month`, mono: false },
                            { label: 'Payment Due Date', value: `${card.dueDate} of every month`, mono: false },
                            { label: 'Reward Program', value: `${card.network} Rewards · 2× points`, mono: false },
                        ].map(r => (
                            <div key={r.label} className="flex items-center justify-between py-2.5 border-b border-slate-50 dark:border-neutral-800 last:border-0">
                                <span className="text-xs text-slate-400">{r.label}</span>
                                <span className={cn('text-xs font-semibold text-slate-700 dark:text-slate-300', r.mono && 'font-mono')}>{r.value}</span>
                            </div>
                        ))}
                    </Card>
                    <Card delay={0.15} className="p-6 space-y-4">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Limits & Charges</h3>
                        {[
                            { label: 'Total Credit Limit', value: fmtL(card.creditLimit) },
                            { label: 'Cash Advance Limit', value: fmtL(Math.round(card.creditLimit * 0.3)) },
                            { label: 'Online Txn Limit', value: fmtL(card.creditLimit) },
                            { label: 'Interest Rate (APR)', value: '36% p.a. (3% p.m.)' },
                            { label: 'Cash Advance Fee', value: '2.5% or ₹500 min' },
                            { label: 'Late Payment Fee', value: '₹750' },
                            { label: 'Foreign Txn Fee', value: '3.5% of txn value' },
                            { label: 'Annual Fee', value: '₹999 + GST' },
                        ].map(r => (
                            <div key={r.label} className="flex items-center justify-between py-2.5 border-b border-slate-50 dark:border-neutral-800 last:border-0">
                                <span className="text-xs text-slate-400">{r.label}</span>
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.value}</span>
                            </div>
                        ))}
                    </Card>
                </div>
            )}
        </div>
    );
}
