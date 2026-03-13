import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowUpRight, ArrowDownRight, ChevronRight, Download,
    RefreshCw, Search, Activity, AlertTriangle, CheckCircle2,
    TrendingUp, TrendingDown, Zap, Filter, CreditCard,
    ArrowLeftRight, Banknote, Globe, Shield, Clock, FileText,
    BarChart2, Eye, XCircle
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
    LineChart, Line, ComposedChart
} from 'recharts';
import TransactionDetailView from './TransactionDetailView';
import type { TxnReport as TxnReportType } from './TransactionDetailView';
import GenerateTransactionReport from './GenerateTransactionReport';

/* ── Types ── */
type TxnChannel = 'RTGS' | 'NEFT' | 'IMPS' | 'UPI' | 'SWIFT' | 'Card' | 'NACH' | 'CTS';
type TxnStatus = 'Success' | 'Failed' | 'Pending' | 'Reversed' | 'Flagged';
type TxnType = 'Credit' | 'Debit';

interface TxnReport {
    id: string; ref: string; date: string; channel: TxnChannel;
    type: TxnType; amount: number; status: TxnStatus;
    sender: string; receiver: string; purpose: string;
    ifsc: string; utr: string; remarks: string;
}

/* ── Static Data ── */
const TRANSACTIONS: TxnReport[] = [
    { id: 'T01', ref: 'TXN-RTGS-250305-001', date: '05 Mar 2025 09:12', channel: 'RTGS', type: 'Debit', amount: 28500000, status: 'Flagged', sender: 'Apex Industries Ltd', receiver: 'Offshore Holdings LLC', purpose: 'Trade Payment', ifsc: 'HDFC0001234', utr: 'HDFC25030500001', remarks: 'FRM flagged — offshore beneficiary, large value' },
    { id: 'T02', ref: 'TXN-UPI-250305-002', date: '05 Mar 2025 09:18', channel: 'UPI', type: 'Credit', amount: 4900000, status: 'Flagged', sender: 'Suresh Kumar M', receiver: 'Savings A/C 9012', purpose: 'UPI Transfer', ifsc: 'N/A', utr: 'UPI250305000002', remarks: 'Structuring pattern — 6 txns just below ₹50L' },
    { id: 'T03', ref: 'TXN-NEFT-250305-003', date: '05 Mar 2025 09:35', channel: 'NEFT', type: 'Debit', amount: 1250000, status: 'Success', sender: 'Current A/C 4823', receiver: 'Vendor Pvt Ltd', purpose: 'Invoice Payment', ifsc: 'ICIC0002345', utr: 'NEFT250305000003', remarks: 'Routine vendor payment — cleared' },
    { id: 'T04', ref: 'TXN-SWIFT-250305-004', date: '05 Mar 2025 09:42', channel: 'SWIFT', type: 'Debit', amount: 120000000, status: 'Success', sender: 'Export Finance Cell', receiver: 'JP Morgan NY', purpose: 'NOSTRO Funding', ifsc: 'SWIFT:CHASUS33', utr: 'SWIFT250305004', remarks: 'Approved NOSTRO reconciliation — correspondent bank' },
    { id: 'T05', ref: 'TXN-IMPS-250305-005', date: '05 Mar 2025 10:05', channel: 'IMPS', type: 'Credit', amount: 75000, status: 'Success', sender: 'Priya Sharma', receiver: 'Savings A/C 7821', purpose: 'Family Remittance', ifsc: 'SBIN0003456', utr: 'IMPS25030500005', remarks: 'Normal retail transfer' },
    { id: 'T06', ref: 'TXN-NACH-250305-006', date: '05 Mar 2025 10:12', channel: 'NACH', type: 'Debit', amount: 5000000, status: 'Success', sender: 'Bulk Payroll Batch 03', receiver: '320 Employee Accounts', purpose: 'Salary Disbursement', ifsc: 'Multiple', utr: 'NACH25030500006', remarks: 'March payroll — 320 beneficiaries processed' },
    { id: 'T07', ref: 'TXN-CARD-250305-007', date: '05 Mar 2025 10:22', channel: 'Card', type: 'Debit', amount: 285000, status: 'Failed', sender: 'Rohit Mehta - Card 4521', receiver: 'International Merchant', purpose: 'POS Transaction', ifsc: 'N/A', utr: 'CARD25030500007', remarks: 'Declined — card blocked for international use' },
    { id: 'T08', ref: 'TXN-RTGS-250305-008', date: '05 Mar 2025 10:31', channel: 'RTGS', type: 'Credit', amount: 50000000, status: 'Success', sender: 'RBI Settlement', receiver: 'SLR Account', purpose: 'Govt Securities Settlement', ifsc: 'RBIS0000001', utr: 'RTGS25030500008', remarks: 'RBI-approved G-Sec purchase settlement' },
    { id: 'T09', ref: 'TXN-CTS-250305-009', date: '05 Mar 2025 10:45', channel: 'CTS', type: 'Debit', amount: 350000, status: 'Reversed', sender: 'OD A/C 6612', receiver: 'Cheque Clearing', purpose: 'Cheque Clearance', ifsc: 'CTS Zone — Mumbai', utr: 'CTS25030500009', remarks: 'Returned — insufficient funds in drawer account' },
    { id: 'T10', ref: 'TXN-UPI-250305-010', date: '05 Mar 2025 11:00', channel: 'UPI', type: 'Credit', amount: 15000, status: 'Success', sender: 'Meera Nair', receiver: 'Savings A/C 1234', purpose: 'UPI Transfer', ifsc: 'N/A', utr: 'UPI250305000010', remarks: 'Small value — normal' },
    { id: 'T11', ref: 'TXN-NEFT-250305-011', date: '05 Mar 2025 11:15', channel: 'NEFT', type: 'Debit', amount: 2800000, status: 'Pending', sender: 'Loan Disbursement Unit', receiver: 'M/s Builders World', purpose: 'Term Loan Drawdown', ifsc: 'PUNB0004567', utr: 'NEFT250305000011', remarks: 'Pending — awaiting HOD approval for >₹25L' },
    { id: 'T12', ref: 'TXN-SWIFT-250305-012', date: '05 Mar 2025 11:28', channel: 'SWIFT', type: 'Credit', amount: 85000000, status: 'Success', sender: 'Citibank London', receiver: 'Trade Finance A/C', purpose: 'Export Bill Realisation', ifsc: 'SWIFT:CITIUS33', utr: 'SWIFT250305012', remarks: 'Export proceeds realised — FEMA compliance OK' },
    { id: 'T13', ref: 'TXN-IMPS-250305-013', date: '05 Mar 2025 11:40', channel: 'IMPS', type: 'Debit', amount: 49800000, status: 'Flagged', sender: 'Cash A/C 3301', receiver: 'Multiple Mobile Wallets', purpose: 'Wallet Load', ifsc: 'Multiple', utr: 'IMPS25030500013', remarks: 'AML flag — structuring near STR threshold ₹50L' },
    { id: 'T14', ref: 'TXN-NACH-250305-014', date: '05 Mar 2025 11:55', channel: 'NACH', type: 'Debit', amount: 1200000, status: 'Success', sender: 'EMI Collection Batch', receiver: 'Home Loan Portfolio', purpose: 'EMI Auto-debit', ifsc: 'Multiple', utr: 'NACH25030500014', remarks: '480 EMI collections — 99.2% success rate' },
];

/* ── Chart Data ── */
const HOURLY_VOL = [
    { h: '00', vol: 42, value: 180 }, { h: '01', vol: 18, value: 62 },
    { h: '02', vol: 8, value: 28 }, { h: '03', vol: 5, value: 15 },
    { h: '04', vol: 12, value: 44 }, { h: '05', vol: 28, value: 96 },
    { h: '06', vol: 84, value: 310 }, { h: '07', vol: 210, value: 820 },
    { h: '08', vol: 480, value: 2200 }, { h: '09', vol: 640, value: 3400 },
    { h: '10', vol: 720, value: 4100 }, { h: '11', vol: 540, value: 2800 },
];
const CHANNEL_MIX = [
    { name: 'UPI', value: 38.4, color: '#1d4ed8' },
    { name: 'NEFT', value: 22.1, color: '#7c3aed' },
    { name: 'RTGS', value: 18.6, color: '#059669' },
    { name: 'IMPS', value: 10.2, color: '#0ea5e9' },
    { name: 'SWIFT', value: 5.8, color: '#f59e0b' },
    { name: 'Card', value: 3.1, color: '#ef4444' },
    { name: 'NACH', value: 1.8, color: '#64748b' },
];
const DAILY_TREND = [
    { d: 'Mon', success: 4820, failed: 142, flagged: 18, value: 42000 },
    { d: 'Tue', success: 5210, failed: 98, flagged: 12, value: 48000 },
    { d: 'Wed', success: 4980, failed: 115, flagged: 22, value: 45000 },
    { d: 'Thu', success: 5640, failed: 87, flagged: 8, value: 52000 },
    { d: 'Fri', success: 6120, failed: 210, flagged: 32, value: 68000 },
    { d: 'Sat', success: 3280, failed: 64, flagged: 6, value: 28000 },
    { d: 'Sun', success: 1840, failed: 42, flagged: 4, value: 14000 },
];
const STATUS_DATA = [
    { name: 'Success', value: 91.2, color: '#059669' },
    { name: 'Failed', value: 3.8, color: '#ef4444' },
    { name: 'Pending', value: 2.4, color: '#f59e0b' },
    { name: 'Reversed', value: 1.6, color: '#6366f1' },
    { name: 'Flagged', value: 1.0, color: '#dc2626' },
];
const SUCCESS_RATE_TREND = [
    { d: 'W1', rtgs: 99.8, neft: 98.6, imps: 97.4, upi: 99.2 },
    { d: 'W2', rtgs: 99.9, neft: 98.9, imps: 97.8, upi: 99.4 },
    { d: 'W3', rtgs: 99.7, neft: 99.1, imps: 98.2, upi: 99.1 },
    { d: 'W4', rtgs: 99.9, neft: 99.3, imps: 98.6, upi: 99.5 },
];
const VALUE_BY_CHANNEL = [
    { channel: 'SWIFT', value: 2050 }, { channel: 'RTGS', value: 1240 },
    { channel: 'NACH', value: 380 }, { channel: 'NEFT', value: 285 },
    { channel: 'IMPS', value: 142 }, { channel: 'UPI', value: 68 },
    { channel: 'Card', value: 22 }, { channel: 'CTS', value: 18 },
];

/* ── Config ── */
const CH_CFG: Record<TxnChannel, { icon: React.ReactNode; bg: string; text: string; dot: string }> = {
    RTGS: { icon: <ArrowLeftRight size={12} />, bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
    NEFT: { icon: <Banknote size={12} />, bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-400', dot: 'bg-blue-500' },
    IMPS: { icon: <Zap size={12} />, bg: 'bg-violet-50 dark:bg-violet-900/20', text: 'text-violet-700 dark:text-violet-400', dot: 'bg-violet-500' },
    UPI: { icon: <Activity size={12} />, bg: 'bg-sky-50 dark:bg-sky-900/20', text: 'text-sky-700 dark:text-sky-400', dot: 'bg-sky-500' },
    SWIFT: { icon: <Globe size={12} />, bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400', dot: 'bg-amber-500' },
    Card: { icon: <CreditCard size={12} />, bg: 'bg-rose-50 dark:bg-rose-900/20', text: 'text-rose-700 dark:text-rose-400', dot: 'bg-rose-500' },
    NACH: { icon: <RefreshCw size={12} />, bg: 'bg-slate-100 dark:bg-neutral-800', text: 'text-slate-600 dark:text-slate-400', dot: 'bg-slate-400' },
    CTS: { icon: <FileText size={12} />, bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-700 dark:text-orange-400', dot: 'bg-orange-500' },
};
const ST_CFG: Record<TxnStatus, { badge: string; dot: string; icon: React.ReactNode }> = {
    Success: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', icon: <CheckCircle2 size={11} /> },
    Failed: { badge: 'bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500', icon: <XCircle size={11} /> },
    Pending: { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400', icon: <Clock size={11} /> },
    Reversed: { badge: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400', dot: 'bg-indigo-500', icon: <RefreshCw size={11} /> },
    Flagged: { badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500 animate-pulse', icon: <AlertTriangle size={11} /> },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

const PAGE_SIZE = 10;

export default function TransactionReports() {
    const [search, setSearch] = useState('');
    const [chFilter, setChFilter] = useState<TxnChannel | 'All'>('All');
    const [stFilter, setStFilter] = useState<TxnStatus | 'All'>('All');
    const [typeFilter, setTypeFilter] = useState<TxnType | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<TxnReport | null>(null);
    const [showWizard, setShowWizard] = useState(false);

    const filtered = useMemo(() => TRANSACTIONS.filter(t =>
        (chFilter === 'All' || t.channel === chFilter) &&
        (stFilter === 'All' || t.status === stFilter) &&
        (typeFilter === 'All' || t.type === typeFilter) &&
        (!search || t.ref.toLowerCase().includes(search.toLowerCase()) ||
            t.sender.toLowerCase().includes(search.toLowerCase()) ||
            t.receiver.toLowerCase().includes(search.toLowerCase()) ||
            t.utr.toLowerCase().includes(search.toLowerCase()))
    ), [chFilter, stFilter, typeFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const flagged = TRANSACTIONS.filter(t => t.status === 'Flagged').length;
    const failed = TRANSACTIONS.filter(t => t.status === 'Failed').length;
    const pending = TRANSACTIONS.filter(t => t.status === 'Pending').length;
    const totalValue = TRANSACTIONS.reduce((s, t) => s + t.amount, 0);
    const avgValue = Math.round(totalValue / TRANSACTIONS.length);

    const kpiCards = [
        { l: 'Total Transactions', v: `${TRANSACTIONS.length.toLocaleString()}`, sub: 'Today so far', delta: '+8.4%', up: true, from: 'from-slate-700 to-slate-900', icon: <Activity size={15} /> },
        { l: 'Total Value', v: fmt(totalValue), sub: 'Gross debits + credits', delta: '+6.2%', up: true, from: 'from-blue-600 to-indigo-700', icon: <Banknote size={15} /> },
        { l: 'Success Rate', v: '91.2%', sub: 'All channels — Today', delta: '+0.4%', up: true, from: 'from-emerald-500 to-teal-600', icon: <CheckCircle2 size={15} /> },
        { l: 'Flagged / AML', v: `${flagged}`, sub: 'FRM / AML alerts', delta: '-1', up: false, from: 'from-rose-500 to-red-700', icon: <AlertTriangle size={15} /> },
        { l: 'Failed Txns', v: `${failed}`, sub: 'Across all channels', delta: '-2', up: false, from: 'from-orange-500 to-amber-600', icon: <XCircle size={15} /> },
        { l: 'Avg Txn Value', v: fmt(avgValue), sub: 'Mean transaction size', delta: '+3.1%', up: true, from: 'from-violet-500 to-purple-700', icon: <BarChart2 size={15} /> },
    ];

    /* ── Page Guards ── */
    if (showWizard) return <GenerateTransactionReport onClose={() => setShowWizard(false)} />;
    if (selected) return (
        <TransactionDetailView
            txn={selected as TxnReportType}
            allTxns={filtered as TxnReportType[]}
            onBack={() => setSelected(null)}
            onSelect={(t) => setSelected(t as TxnReport)}
        />
    );

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <BarChart2 size={11} />
                        <span className="font-medium text-slate-500">Reports & Analytics</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Transaction Reports</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' }}>
                            <ArrowLeftRight size={18} />
                        </div>
                        Transaction Reports
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        <span className="text-slate-600 dark:text-slate-400 font-semibold">{TRANSACTIONS.length} transactions</span> ·
                        <span className="text-rose-600 font-bold"> {flagged} flagged</span> ·
                        <span className="text-amber-500 font-bold"> {pending} pending</span> ·
                        <span className="text-slate-500 font-bold"> {failed} failed</span>
                        <span className="ml-2 text-[10px] bg-blue-50 dark:bg-blue-900/20 text-blue-600 px-2 py-0.5 rounded-full font-semibold">Live · 05 Mar 2025</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {[{ l: 'Export', i: <Download size={13} /> }, { l: 'Refresh', i: <RefreshCw size={13} /> }].map(b => (
                        <motion.button key={b.l} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                            {b.i} {b.l}
                        </motion.button>
                    ))}
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setShowWizard(true)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' }}>
                        <FileText size={13} /> Generate Report
                    </motion.button>
                </div>
            </motion.div>

            {/* Alert banner */}
            <motion.div {...fd(0.04)} className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50 dark:bg-rose-900/10">
                <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse flex-shrink-0" />
                <AlertTriangle size={14} className="text-rose-600 flex-shrink-0" />
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 flex-1">
                    <span className="font-black">3 AML Alerts Active:</span> Structuring near ₹50L threshold (UPI + IMPS) · RTGS to unapproved offshore — FRM review required
                </p>
                <button className="text-[10px] font-bold px-3 py-1 rounded-lg bg-rose-600 text-white flex-shrink-0">Review Now</button>
            </motion.div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {kpiCards.map((k, i) => (
                    <motion.div key={k.l} {...fd(0.06 + i * 0.04)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>
                                {k.up ? <ArrowUpRight size={8} /> : <ArrowDownRight size={8} />} {k.delta}
                            </span>
                        </div>
                        <p className="text-xl font-black text-slate-800 dark:text-white leading-tight">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* Strip Cards */}
            <div className="grid sm:grid-cols-4 gap-3">
                {[
                    { label: 'RTGS Volume', value: '₹785 Cr', sub: 'High-value — 12 txns today', border: 'border-l-emerald-500', text: 'text-emerald-600' },
                    { label: 'UPI Transactions', value: '5,384', sub: '38.4% channel share · 99.2% success', border: 'border-l-blue-500', text: 'text-blue-600' },
                    { label: 'SWIFT Settlements', value: '₹2,050 Cr', sub: 'Cross-border — 2 NOSTRO txns', border: 'border-l-amber-500', text: 'text-amber-600' },
                    { label: 'NACH Auto-debits', value: '802 Batches', sub: 'EMI + Payroll — 99.2% success', border: 'border-l-slate-400', text: 'text-slate-600 dark:text-white' },
                ].map((s, i) => (
                    <motion.div key={s.label} {...fd(0.16 + i * 0.02)}
                        className={cn('border-l-4 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', s.border)}>
                        <p className={cn('text-2xl font-black', s.text)}>{s.value}</p>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{s.label}</p>
                        <p className="text-[11px] text-slate-400">{s.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Hourly Volume */}
                <motion.div {...fd(0.2)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Hourly Transaction Volume & Value</p>
                            <p className="text-[11px] text-slate-400">Count of transactions · Value in ₹ Lakh — 00:00 to 11:00</p>
                        </div>
                        <div className="flex gap-3">
                            {[{ l: 'Volume', c: '#1d4ed8' }, { l: 'Value (₹L)', c: '#059669' }].map(x => (
                                <div key={x.l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: x.c }} /><span className="text-[10px] text-slate-400">{x.l}</span></div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={HOURLY_VOL} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gVol" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="h" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}h`} />
                                <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<ChartTip />} />
                                <Area yAxisId="left" isAnimationActive dataKey="vol" name="Volume" stroke="#1d4ed8" strokeWidth={2.5} fill="url(#gVol)" dot={false} />
                                <Bar yAxisId="right" isAnimationActive dataKey="value" name="Value (₹L)" fill="#059669" radius={[3, 3, 0, 0]} barSize={16} fillOpacity={0.75} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Channel Mix Donut */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Channel Mix</p>
                    <p className="text-[11px] text-slate-400 mb-3">Transaction count share — Today</p>
                    <div className="h-[120px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive data={CHANNEL_MIX} cx="50%" cy="50%" innerRadius={32} outerRadius={54} paddingAngle={2} dataKey="value">
                                    {CHANNEL_MIX.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, 'Share']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-2 space-y-1.5">
                        {CHANNEL_MIX.map(c => (
                            <div key={c.name} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
                                <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${c.value * 2.2}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} style={{ background: c.color }} />
                                </div>
                                <span className="text-[10px] text-slate-500 w-8">{c.name}</span>
                                <span className="text-[10px] font-bold w-8 text-right" style={{ color: c.color }}>{c.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* 7-Day Trend */}
                <motion.div {...fd(0.24)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">7-Day Transaction Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Success · Failed · Flagged — Mon to Sun</p>
                    <div className="h-[190px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={DAILY_TREND} margin={{ top: 5, right: 5, left: -18, bottom: 0 }} barGap={2}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive dataKey="success" name="Success" fill="#059669" radius={[3, 3, 0, 0]} barSize={14} />
                                <Bar isAnimationActive dataKey="failed" name="Failed" fill="#ef4444" radius={[3, 3, 0, 0]} barSize={14} />
                                <Bar isAnimationActive dataKey="flagged" name="Flagged" fill="#dc2626" radius={[3, 3, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-2 flex-wrap">
                        {[{ l: 'Success', c: '#059669' }, { l: 'Failed', c: '#ef4444' }, { l: 'Flagged', c: '#dc2626' }].map(m => (
                            <div key={m.l} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full" style={{ background: m.c }} />
                                <span className="text-[10px] text-slate-400">{m.l}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Status Distribution + Value by Channel */}
                <motion.div {...fd(0.26)} className="space-y-4">
                    {/* Status donut */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-xs font-bold text-slate-800 dark:text-white mb-0.5">Status Distribution</p>
                        <p className="text-[10px] text-slate-400 mb-2">Today across all channels</p>
                        <div className="flex items-center gap-3">
                            <div className="w-[80px] h-[80px] flex-shrink-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie isAnimationActive data={STATUS_DATA} cx="50%" cy="50%" innerRadius={22} outerRadius={38} paddingAngle={2} dataKey="value">
                                            {STATUS_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="space-y-1.5 flex-1">
                                {STATUS_DATA.map(s => (
                                    <div key={s.name} className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                                        <span className="text-[10px] text-slate-500 flex-1">{s.name}</span>
                                        <span className="text-[10px] font-bold" style={{ color: s.color }}>{s.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* Value by channel */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-xs font-bold text-slate-800 dark:text-white mb-3">Value by Channel (₹ Cr)</p>
                        <div className="space-y-2">
                            {VALUE_BY_CHANNEL.slice(0, 5).map(v => {
                                const pct = (v.value / VALUE_BY_CHANNEL[0].value) * 100;
                                const cfg = CH_CFG[v.channel as TxnChannel];
                                return (
                                    <div key={v.channel}>
                                        <div className="flex justify-between text-[10px] mb-0.5">
                                            <span className="text-slate-500 flex items-center gap-1">{cfg.icon} {v.channel}</span>
                                            <span className="font-bold text-slate-700 dark:text-slate-300">₹{v.value}Cr</span>
                                        </div>
                                        <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                                                transition={{ duration: 0.9, ease: 'easeOut' }}
                                                style={{ background: cfg.dot === 'bg-amber-500' ? '#f59e0b' : cfg.dot === 'bg-emerald-500' ? '#059669' : cfg.dot === 'bg-blue-500' ? '#1d4ed8' : '#94a3b8' }} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Success Rate by Channel */}
            <motion.div {...fd(0.28)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Channel Success Rate Trend (%)</p>
                <p className="text-[11px] text-slate-400 mb-4">RTGS · NEFT · IMPS · UPI — 4 weeks</p>
                <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={SUCCESS_RATE_TREND} margin={{ top: 5, right: 8, left: -22, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                            <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[96, 100.5]} tickFormatter={v => `${v}%`} />
                            <Tooltip content={<ChartTip />} />
                            <Line isAnimationActive dataKey="rtgs" name="RTGS" stroke="#059669" strokeWidth={2} dot={{ fill: '#059669', r: 3 }} />
                            <Line isAnimationActive dataKey="neft" name="NEFT" stroke="#1d4ed8" strokeWidth={2} dot={{ fill: '#1d4ed8', r: 3 }} />
                            <Line isAnimationActive dataKey="imps" name="IMPS" stroke="#7c3aed" strokeWidth={2} dot={{ fill: '#7c3aed', r: 3 }} />
                            <Line isAnimationActive dataKey="upi" name="UPI" stroke="#0ea5e9" strokeWidth={2} dot={{ fill: '#0ea5e9', r: 3 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-4 mt-2">
                    {[{ l: 'RTGS', c: '#059669', v: '99.9%' }, { l: 'NEFT', c: '#1d4ed8', v: '99.3%' }, { l: 'IMPS', c: '#7c3aed', v: '98.6%' }, { l: 'UPI', c: '#0ea5e9', v: '99.5%' }].map(m => (
                        <div key={m.l} className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: m.c }} />
                            <span className="text-[10px] text-slate-400">{m.l}:</span>
                            <span className="text-[10px] font-black" style={{ color: m.c }}>{m.v}</span>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Live Flagged Feed */}
            <motion.div {...fd(0.3)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-rose-100 dark:border-rose-900/30 shadow-sm p-5">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    <p className="text-sm font-bold text-slate-800 dark:text-white">Live Flagged / AML Alerts</p>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/20 text-rose-600">{flagged} active</span>
                </div>
                <div className="space-y-2.5">
                    {TRANSACTIONS.filter(t => t.status === 'Flagged').map(t => (
                        <motion.div key={t.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                            className="flex items-start gap-3 p-4 rounded-xl border border-rose-100 dark:border-rose-900/30 bg-rose-50/50 dark:bg-rose-900/10">
                            <AlertTriangle size={14} className="text-rose-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                                <div className="flex gap-2 items-center flex-wrap">
                                    <span className="text-[11px] font-bold text-rose-700 dark:text-rose-400">{t.ref}</span>
                                    <span className={cn('text-[10px] font-semibold px-1.5 py-0.5 rounded-full', CH_CFG[t.channel].bg, CH_CFG[t.channel].text)}>{t.channel}</span>
                                    <span className="text-[11px] font-black text-slate-800 dark:text-white">{fmt(t.amount)}</span>
                                </div>
                                <p className="text-[10px] text-slate-500 mt-0.5">{t.sender} → {t.receiver}</p>
                                <p className="text-[10px] text-rose-600 dark:text-rose-400 mt-1 font-medium">{t.remarks}</p>
                            </div>
                            <span className="text-[10px] font-mono text-slate-400 flex-shrink-0">{t.date.split(' ')[1]}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Transaction Register */}
            <motion.div {...fd(0.34)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <ArrowLeftRight size={16} className="text-blue-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Transaction Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-bold">{filtered.length} records</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="UTR / Sender / Ref..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 w-44" />
                    </div>
                    {[
                        { val: chFilter, set: (v: any) => { setChFilter(v); setPage(1); }, opts: ['All', 'RTGS', 'NEFT', 'IMPS', 'UPI', 'SWIFT', 'Card', 'NACH', 'CTS'], ph: 'Channel' },
                        { val: stFilter, set: (v: any) => { setStFilter(v); setPage(1); }, opts: ['All', 'Success', 'Failed', 'Pending', 'Reversed', 'Flagged'], ph: 'Status' },
                        { val: typeFilter, set: (v: any) => { setTypeFilter(v); setPage(1); }, opts: ['All', 'Credit', 'Debit'], ph: 'Type' },
                    ].map(f => (
                        <select key={f.ph} value={f.val} onChange={e => f.set(e.target.value)}
                            className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                            {f.opts.map(o => <option key={o}>{o}</option>)}
                        </select>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Reference', 'Date & Time', 'Channel', 'Type', 'Amount', 'Status', 'Sender', 'Receiver', 'Purpose', 'UTR', 'Remarks'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((t, i) => {
                                    const ch = CH_CFG[t.channel];
                                    const st = ST_CFG[t.status];
                                    return (
                                        <motion.tr key={t.id}
                                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.03, duration: 0.2 }}
                                            onClick={() => setSelected(t)}
                                            className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 cursor-pointer transition-colors hover:bg-blue-50/20 dark:hover:bg-blue-900/5',
                                                t.status === 'Flagged' && 'bg-rose-50/30 dark:bg-rose-900/5')}>
                                            <td className="py-3 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', st.dot)} />
                                                    <span className="text-[10px] font-mono text-slate-500 whitespace-nowrap">{t.ref.split('-').slice(-1)[0]}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 pl-4 pr-2 whitespace-nowrap">
                                                <span className="text-[10px] font-mono text-slate-500">{t.date}</span>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', ch.bg, ch.text)}>
                                                    {ch.icon} {t.channel}
                                                </span>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full',
                                                    t.type === 'Credit' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700')}>
                                                    {t.type === 'Credit' ? '↑' : '↓'} {t.type}
                                                </span>
                                            </td>
                                            <td className="py-3 pl-4 pr-2 whitespace-nowrap">
                                                <span className={cn('text-[11px] font-black', t.amount >= 10000000 ? 'text-slate-800 dark:text-white' : 'text-slate-600 dark:text-slate-300')}>{fmt(t.amount)}</span>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}>
                                                    {st.icon} {t.status}
                                                </span>
                                            </td>
                                            <td className="py-3 pl-4 pr-2 max-w-[110px]">
                                                <p className="text-[10px] text-slate-600 dark:text-slate-400 truncate">{t.sender}</p>
                                            </td>
                                            <td className="py-3 pl-4 pr-2 max-w-[110px]">
                                                <p className="text-[10px] text-slate-600 dark:text-slate-400 truncate">{t.receiver}</p>
                                            </td>
                                            <td className="py-3 pl-4 pr-2 max-w-[100px]">
                                                <p className="text-[10px] text-slate-500 truncate">{t.purpose}</p>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">{t.utr.slice(-8)}</span>
                                            </td>
                                            <td className="py-3 pl-4 pr-4 max-w-[140px]">
                                                <p className={cn('text-[10px] line-clamp-1', t.status === 'Flagged' ? 'text-rose-600 font-semibold' : 'text-slate-400')}>{t.remarks}</p>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {filtered.length === 0 && (
                    <div className="py-16 text-center">
                        <ArrowLeftRight size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No transactions match your filters</p>
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2 justify-center">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">← Prev</button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                            <button key={p} onClick={() => setPage(p)}
                                className={cn('w-7 h-7 text-xs rounded-lg font-semibold transition-all', p === page ? 'text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}
                                style={p === page ? { background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' } : {}}>
                                {p}
                            </button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">Next →</button>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
