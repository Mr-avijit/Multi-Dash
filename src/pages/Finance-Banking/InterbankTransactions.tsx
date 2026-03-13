import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowRightLeft, ChevronRight, Download, RefreshCw, Search,
    TrendingUp, TrendingDown, Clock, CheckCircle2, AlertCircle,
    XCircle, Banknote, Building2, FileText, Zap, Shield,
    ArrowUpRight, ArrowDownLeft, Filter, Bell, Activity
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell, ComposedChart, Line
} from 'recharts';
import {
    Pagination, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis
} from '@/components/ui/pagination';
import IBTxnDetailView from './IBTxnDetailView';

/* ── Types ── */
type TxnStatus = 'Settled' | 'Pending' | 'Failed' | 'In Transit';
type TxnChannel = 'RTGS' | 'NEFT' | 'SWIFT' | 'Repo' | 'Call Money' | 'CBLo';
type TxnDir = 'Inbound' | 'Outbound';

interface IBTxn {
    id: string; ref: string; channel: TxnChannel; direction: TxnDir;
    counterparty: string; amount: number; currency: string;
    status: TxnStatus; time: string; date: string; purpose: string; rate?: number;
}

/* ── Static Data ── */
const TXNS: IBTxn[] = [
    { id: 'T001', ref: 'RTGS-20250304-001', channel: 'RTGS', direction: 'Outbound', counterparty: 'HDFC Bank', amount: 250000000, currency: 'INR', status: 'Settled', time: '09:14', date: '04 Mar 2025', purpose: 'Corporate payroll disbursement', },
    { id: 'T002', ref: 'SWIFT-20250304-002', channel: 'SWIFT', direction: 'Inbound', counterparty: 'CitiBank NY', amount: 5200000, currency: 'USD', status: 'Settled', time: '09:42', date: '04 Mar 2025', purpose: 'Nostro funding — USD', },
    { id: 'T003', ref: 'REPO-20250304-001', channel: 'Repo', direction: 'Outbound', counterparty: 'RBI — LAF', amount: 500000000, currency: 'INR', status: 'Settled', time: '10:00', date: '04 Mar 2025', purpose: 'Overnight repo — G-Sec collateral', rate: 6.5 },
    { id: 'T004', ref: 'NEFT-20250304-101', channel: 'NEFT', direction: 'Inbound', counterparty: 'Axis Bank', amount: 18700000, currency: 'INR', status: 'Pending', time: '10:30', date: '04 Mar 2025', purpose: 'Inter-bank settlement batch', },
    { id: 'T005', ref: 'CALL-20250304-001', channel: 'Call Money', direction: 'Outbound', counterparty: 'Kotak Mahindra Bank', amount: 100000000, currency: 'INR', status: 'Settled', time: '11:00', date: '04 Mar 2025', purpose: 'Overnight call money lending', rate: 6.8 },
    { id: 'T006', ref: 'CBLO-20250304-001', channel: 'CBLo', direction: 'Inbound', counterparty: 'ICICI Bank', amount: 75000000, currency: 'INR', status: 'In Transit', time: '11:45', date: '04 Mar 2025', purpose: 'CBLo borrowing — T-Bill collateral', rate: 6.45 },
    { id: 'T007', ref: 'RTGS-20250304-002', channel: 'RTGS', direction: 'Inbound', counterparty: 'State Bank of India', amount: 380000000, currency: 'INR', status: 'Settled', time: '12:10', date: '04 Mar 2025', purpose: 'Interbank settlement — bulk', },
    { id: 'T008', ref: 'SWIFT-20250304-003', channel: 'SWIFT', direction: 'Outbound', counterparty: 'Deutsche Bank Frankfurt', amount: 2100000, currency: 'EUR', status: 'In Transit', time: '12:35', date: '04 Mar 2025', purpose: 'Vostro account funding', },
    { id: 'T009', ref: 'NEFT-20250304-202', channel: 'NEFT', direction: 'Outbound', counterparty: 'Punjab National Bank', amount: 9400000, currency: 'INR', status: 'Failed', time: '13:00', date: '04 Mar 2025', purpose: 'Batch settlement — failed IFSC', },
    { id: 'T010', ref: 'REPO-20250304-002', channel: 'Repo', direction: 'Inbound', counterparty: 'RBI — LAF', amount: 200000000, currency: 'INR', status: 'Pending', time: '14:00', date: '04 Mar 2025', purpose: 'Reverse repo — liquidity absorption', rate: 6.25 },
];

const VOLUME_7D = [
    { d: 'Mon', rtgs: 480, neft: 120, swift: 85, repo: 700 },
    { d: 'Tue', rtgs: 390, neft: 145, swift: 60, repo: 500 },
    { d: 'Wed', rtgs: 620, neft: 98, swift: 110, repo: 800 },
    { d: 'Thu', rtgs: 510, neft: 130, swift: 75, repo: 650 },
    { d: 'Fri', rtgs: 740, neft: 160, swift: 95, repo: 900 },
    { d: 'Sat', rtgs: 210, neft: 55, swift: 30, repo: 200 },
    { d: 'Sun', rtgs: 80, neft: 40, swift: 15, repo: 100 },
];

const CHANNEL_PIE = [
    { name: 'RTGS', value: 42, color: '#0ea5e9' },
    { name: 'Repo/Reverse Repo', value: 28, color: '#6366f1' },
    { name: 'SWIFT', value: 14, color: '#10b981' },
    { name: 'Call Money', value: 9, color: '#f59e0b' },
    { name: 'NEFT', value: 5, color: '#8b5cf6' },
    { name: 'CBLo', value: 2, color: '#94a3b8' },
];

const INTRADAY = [
    { t: '09:00', in: 38, out: 25 }, { t: '10:00', in: 52, out: 50 },
    { t: '11:00', in: 75, out: 100 }, { t: '12:00', in: 38, out: 19 },
    { t: '13:00', in: 20, out: 9 }, { t: '14:00', in: 20, out: 0 },
    { t: '15:00', in: 0, out: 0 },
];

const STATUS_CFG: Record<TxnStatus, { badge: string; icon: React.ReactNode; dot: string }> = {
    Settled: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <CheckCircle2 size={11} />, dot: 'bg-emerald-500' },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <Clock size={11} />, dot: 'bg-amber-500' },
    Failed: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', icon: <XCircle size={11} />, dot: 'bg-red-500' },
    'In Transit': { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', icon: <ArrowRightLeft size={11} />, dot: 'bg-sky-500' },
};

const CH_COLOR: Record<TxnChannel, string> = {
    RTGS: '#0ea5e9', NEFT: '#8b5cf6', SWIFT: '#10b981',
    Repo: '#6366f1', 'Call Money': '#f59e0b', CBLo: '#94a3b8',
};

const fmtCr = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fmtAmt = (n: number, cur: string) => cur !== 'INR' ? `${cur} ${(n / 1000000).toFixed(1)}M` : fmtCr(n);
const fd = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const Tip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2.5 text-xs">
            <p className="font-bold text-slate-600 dark:text-slate-300 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">₹{p.value}Cr</span>
                </div>
            ))}
        </div>
    );
};

const TABS = ['Register', 'Analytics', 'Repo & Call', 'Alerts'] as const;

export default function InterbankTransactions({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [tab, setTab] = useState<typeof TABS[number]>('Register');
    const [search, setSearch] = useState('');
    const [chFilter, setChFilter] = useState<TxnChannel | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<TxnStatus | 'All'>('All');
    const [dirFilter, setDirFilter] = useState<TxnDir | 'All'>('All');
    const [selectedTxn, setSelectedTxn] = useState<IBTxn | null>(null);
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 5;

    const filtered = useMemo(() => TXNS.filter(t =>
        (chFilter === 'All' || t.channel === chFilter) &&
        (statusFilter === 'All' || t.status === statusFilter) &&
        (dirFilter === 'All' || t.direction === dirFilter) &&
        (!search || t.counterparty.toLowerCase().includes(search.toLowerCase()) || t.ref.toLowerCase().includes(search.toLowerCase()))
    ), [chFilter, statusFilter, dirFilter, search]);

    const totalVol = TXNS.reduce((s, t) => s + (t.currency === 'INR' ? t.amount : 0), 0);
    const settled = TXNS.filter(t => t.status === 'Settled').length;
    const pending = TXNS.filter(t => t.status === 'Pending' || t.status === 'In Transit').length;
    const failed = TXNS.filter(t => t.status === 'Failed').length;

    if (selectedTxn) {
        return (
            <IBTxnDetailView
                txn={selectedTxn}
                allTxns={filtered}
                onBack={() => setSelectedTxn(null)}
                onSelectTxn={(t) => setSelectedTxn(t)}
            />
        );
    }

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const getVisiblePages = () => {
        const delta = 2;
        if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
        const range: (number | string)[] = [1];
        const start = Math.max(2, page - delta);
        const end = Math.min(totalPages - 1, page + delta);
        if (start > 2) range.push('...');
        for (let i = start; i <= end; i++) range.push(i);
        if (end < totalPages - 1) range.push('...');
        range.push(totalPages);
        return range;
    };

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('Cash & Liquidity Management')} className="hover:text-indigo-600 transition-colors">Treasury</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Interbank Transactions</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none" style={{ background: 'linear-gradient(135deg,#6366f1,#7c3aed)' }}>
                            <ArrowRightLeft size={15} className="text-white" />
                        </div>
                        Interbank Transactions
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {TXNS.length} txns today · <span className="text-indigo-600 font-bold">{fmtCr(totalVol)}</span> total volume ·
                        <span className="text-emerald-600 font-semibold"> {settled} settled</span> ·
                        <span className="text-amber-600 font-semibold"> {pending} pending</span> ·
                        {failed > 0 && <span className="text-red-600 font-bold"> {failed} failed</span>}
                    </p>
                </div>
                <div className="flex gap-2">
                    <motion.button
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-200 dark:shadow-none">
                        <RefreshCw size={13} /> Refresh
                    </motion.button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { l: 'Total Volume', v: fmtCr(totalVol), sub: 'INR — today', icon: <Banknote size={15} />, from: 'from-indigo-500', to: 'to-violet-600', delta: '+8.2%', up: true },
                    { l: 'Settled', v: `${settled}/${TXNS.length}`, sub: 'Transactions', icon: <CheckCircle2 size={15} />, from: 'from-emerald-500', to: 'to-teal-600', delta: '90%', up: true },
                    { l: 'Pending / Transit', v: pending, sub: 'Awaiting settlement', icon: <Clock size={15} />, from: 'from-amber-400', to: 'to-orange-500', delta: `${pending} active`, up: null },
                    { l: 'Failed', v: failed, sub: 'Require action', icon: <XCircle size={15} />, from: 'from-red-500', to: 'to-rose-600', delta: '1 critical', up: false },
                ].map((k, i) => (
                    <div key={k.l} {...fd(i * 0.07)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}>{k.icon}</div>
                            {k.up !== null && (
                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-red-50 text-red-600 dark:bg-red-900/20')}>
                                    {k.up ? <TrendingUp size={9} /> : <TrendingDown size={9} />} {k.delta}
                                </span>
                            )}
                        </div>
                        <p className="text-xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Status Summary Bar */}
            <div {...fd(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Settlement Progress — Today</p>
                    <span className="text-[10px] text-slate-400">04 Mar 2025 · 12:01 IST</span>
                </div>
                <div className="flex gap-1 h-3 rounded-full overflow-hidden w-full bg-slate-100 dark:bg-neutral-800">
                    {[
                        { pct: (settled / TXNS.length) * 100, color: 'bg-emerald-500' },
                        { pct: (pending / TXNS.length) * 100, color: 'bg-amber-400' },
                        { pct: (failed / TXNS.length) * 100, color: 'bg-red-500' },
                    ].map((s, i) => (
                        <div key={i} className={cn('h-full', s.color)} style={{ width: 0 }} />
                    ))}
                </div>
                <div className="flex gap-4 mt-2">
                    {[{ l: 'Settled', n: settled, c: 'text-emerald-600' }, { l: 'Pending/Transit', n: pending, c: 'text-amber-600' }, { l: 'Failed', n: failed, c: 'text-red-600' }].map(s => (
                        <div key={s.l} className="flex items-center gap-1.5"><span className="text-[10px] text-slate-400">{s.l}</span><span className={cn('text-[10px] font-black', s.c)}>{s.n}</span></div>
                    ))}
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/10')}>
                            {t}{t === 'Alerts' && failed > 0 && <span className="ml-1 text-[9px] bg-red-100 dark:bg-red-900/20 text-red-600 rounded-full px-1.5">{failed}</span>}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {/* ── REGISTER ── */}
                        {tab === 'Register' && (
                            <div className="space-y-4">
                                {/* Filters */}
                                <div className="flex flex-wrap gap-2">
                                    <div className="relative">
                                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Bank / reference..."
                                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 w-44" />
                                    </div>
                                    <select value={chFilter} onChange={e => setChFilter(e.target.value as any)}
                                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                                        {['All', 'RTGS', 'NEFT', 'SWIFT', 'Repo', 'Call Money', 'CBLo'].map(c => <option key={c}>{c}</option>)}
                                    </select>
                                    <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)}
                                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                                        {['All', 'Settled', 'Pending', 'In Transit', 'Failed'].map(s => <option key={s}>{s}</option>)}
                                    </select>
                                    {(['All', 'Inbound', 'Outbound'] as (TxnDir | 'All')[]).map(d => (
                                        <button key={d} onClick={() => setDirFilter(d as any)}
                                            className={cn('text-[10px] font-semibold px-2.5 py-1.5 rounded-xl border transition-all', dirFilter === d ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                            {d}
                                        </button>
                                    ))}
                                    <span className="ml-auto text-xs text-slate-400 self-center">{filtered.length} records</span>
                                </div>
                                {/* Table */}
                                <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-neutral-800">
                                    <table className="w-full text-left min-w-[900px]">
                                        <thead>
                                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                                {['Reference', 'Channel', 'Direction', 'Counterparty', 'Amount', 'Status', 'Time', 'Purpose'].map(h => (
                                                    <th key={h} className="text-[10px] font-medium text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap">{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {paginated.map((t, i) => {
                                                const sc = STATUS_CFG[t.status];
                                                return (
                                                    <tr key={t.id}
                                                        onClick={() => setSelectedTxn(t)}
                                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors cursor-pointer">
                                                        <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{t.ref}</span></td>
                                                        <td className="py-3.5 pl-4 pr-2">
                                                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: CH_COLOR[t.channel] }}>{t.channel}</span>
                                                        </td>
                                                        <td className="py-3.5 pl-4 pr-2">
                                                            <span className={cn('flex items-center gap-1 text-[10px] font-semibold', t.direction === 'Inbound' ? 'text-emerald-600' : 'text-red-500')}>
                                                                {t.direction === 'Inbound' ? <ArrowDownLeft size={10} /> : <ArrowUpRight size={10} />}{t.direction}
                                                            </span>
                                                        </td>
                                                        <td className="py-3.5 pl-4 pr-2"><p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{t.counterparty}</p></td>
                                                        <td className="py-3.5 pl-4 pr-2">
                                                            <p className="text-xs font-black text-slate-800 dark:text-white">{fmtAmt(t.amount, t.currency)}</p>
                                                            {t.rate && <p className="text-[9px] text-indigo-500">{t.rate}% p.a.</p>}
                                                        </td>
                                                        <td className="py-3.5 pl-4 pr-2">
                                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>{sc.icon}{t.status}</span>
                                                        </td>
                                                        <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] text-slate-500 dark:text-slate-400">{t.time}</span></td>
                                                        <td className="py-3.5 pl-4 pr-4"><span className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[180px] block">{t.purpose}</span></td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                                {/* reui Pagination */}
                                {totalPages > 1 && (
                                    <div className="w-full overflow-x-auto pt-3">
                                        <Pagination>
                                            <PaginationPrevious
                                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                                disabled={page === 1}
                                            />
                                            {getVisiblePages().map((p, i) =>
                                                p === '...' ? (
                                                    <PaginationEllipsis key={`e${i}`} />
                                                ) : (
                                                    <PaginationItem
                                                        key={p}
                                                        isActive={p === page}
                                                        onClick={() => setPage(p as number)}
                                                    >
                                                        {p}
                                                    </PaginationItem>
                                                )
                                            )}
                                            <PaginationNext
                                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                                disabled={page === totalPages}
                                            />
                                        </Pagination>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ── ANALYTICS ── */}
                        {tab === 'Analytics' && (
                            <div className="space-y-5">
                                <div className="grid lg:grid-cols-3 gap-4">
                                    {/* 7-Day Volume */}
                                    <div className="lg:col-span-2">
                                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">7-Day Transaction Volume (₹Cr)</p>
                                        <div className="h-[200px]">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={VOLUME_7D} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={2}>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                    <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                    <Tooltip content={<Tip />} />
                                                    <Bar isAnimationActive={false} dataKey="rtgs" name="RTGS" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={12} />
                                                    <Bar isAnimationActive={false} dataKey="swift" name="SWIFT" fill="#10b981" radius={[4, 4, 0, 0]} barSize={12} />
                                                    <Bar isAnimationActive={false} dataKey="neft" name="NEFT" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={12} />
                                                    <Bar isAnimationActive={false} dataKey="repo" name="Repo" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={12} />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                    {/* Channel Mix */}
                                    <div>
                                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">Channel Mix</p>
                                        <div className="h-[120px]">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie isAnimationActive={false} data={CHANNEL_PIE} cx="50%" cy="50%" innerRadius={28} outerRadius={52} paddingAngle={3} dataKey="value">
                                                        {CHANNEL_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                                    </Pie>
                                                    <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                        <div className="space-y-1 mt-2">
                                            {CHANNEL_PIE.map(c => (
                                                <div key={c.name} className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.color }} />
                                                    <span className="text-[10px] text-slate-500 flex-1">{c.name}</span>
                                                    <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full" style={{ background: c.color }} />
                                                    </div>
                                                    <span className="text-[10px] font-bold" style={{ color: c.color }}>{c.value}%</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                {/* Intraday */}
                                <div>
                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">Today — Intraday Inflow vs. Outflow (₹Cr)</p>
                                    <div className="h-[160px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <ComposedChart data={INTRADAY} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                                <defs>
                                                    <linearGradient id="gI" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.2} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="t" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                <Tooltip content={<Tip />} />
                                                <Area isAnimationActive={false} dataKey="in" name="Inflow" stroke="#10b981" strokeWidth={2} fill="url(#gI)" dot={false} />
                                                <Bar isAnimationActive={false} dataKey="out" name="Outflow" fill="#ef4444" opacity={0.7} radius={[4, 4, 0, 0]} barSize={16} />
                                            </ComposedChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ── REPO & CALL ── */}
                        {tab === 'Repo & Call' && (
                            <div className="space-y-4">
                                <p className="text-xs text-slate-400">Active money market positions — Repo, Reverse Repo, Call Money, CBLo</p>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {TXNS.filter(t => ['Repo', 'Call Money', 'CBLo'].includes(t.channel)).map((t, i) => {
                                        const sc = STATUS_CFG[t.status];
                                        return (
                                            <div key={t.id}
                                                className="p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/20 hover:shadow-md transition-all">
                                                <div className="flex items-start justify-between mb-3">
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: CH_COLOR[t.channel] }}>{t.channel}</span>
                                                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1', sc.badge)}>{sc.icon}{t.status}</span>
                                                        </div>
                                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1.5">{t.counterparty}</p>
                                                        <p className="text-[10px] font-mono text-slate-400">{t.ref}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-sm font-black text-slate-800 dark:text-white">{fmtCr(t.amount)}</p>
                                                        {t.rate && <p className="text-[10px] font-bold text-indigo-500">{t.rate}% p.a.</p>}
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-100 dark:border-neutral-700 pt-2">
                                                    <span className={cn('font-semibold', t.direction === 'Inbound' ? 'text-emerald-600' : 'text-red-500')}>{t.direction}</span>
                                                    <span>{t.purpose}</span>
                                                    <span className="font-semibold">{t.time}</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                                    <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400 mb-2">💡 Money Market Summary</p>
                                    <div className="grid grid-cols-3 gap-3 text-xs">
                                        <div><p className="text-slate-400">Net Repo Position</p><p className="font-black text-indigo-600">₹300Cr (Net lent)</p></div>
                                        <div><p className="text-slate-400">Weighted Avg Rate</p><p className="font-black text-indigo-600">6.55% p.a.</p></div>
                                        <div><p className="text-slate-400">Collateral Locked</p><p className="font-black text-indigo-600">₹520Cr G-Sec</p></div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ── ALERTS ── */}
                        {tab === 'Alerts' && (
                            <div className="space-y-3">
                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Settlement Alerts & Exceptions</p>
                                {[
                                    { sev: 'High', msg: `NEFT batch to Punjab National Bank FAILED — IFSC mismatch`, ref: 'NEFT-20250304-202', time: '13:02', action: 'Resubmit with corrected IFSC' },
                                    { sev: 'Medium', msg: 'SWIFT transfer to Deutsche Bank IN TRANSIT — >60 min', ref: 'SWIFT-20250304-003', time: '12:35', action: 'Check SWIFT GPI tracker' },
                                    { sev: 'Medium', msg: 'Reverse Repo from RBI LAF settlement pending', ref: 'REPO-20250304-002', time: '14:00', action: 'Confirm NDS-OM acknowledgment' },
                                    { sev: 'Low', msg: 'NEFT inbound batch from Axis Bank not yet credited', ref: 'NEFT-20250304-101', time: '10:30', action: 'Credit expected by 11:30 batch' },
                                ].map((a, i) => (
                                    <div key={i}
                                        className={cn('flex items-start gap-3 p-4 rounded-xl border',
                                            a.sev === 'High' ? 'bg-red-50 border-red-100 dark:bg-red-900/10 dark:border-red-900/30' :
                                                a.sev === 'Medium' ? 'bg-amber-50 border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/30' :
                                                    'bg-sky-50 border-sky-100 dark:bg-sky-900/10 dark:border-sky-900/30')}>
                                        <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0',
                                            a.sev === 'High' ? 'bg-red-100 dark:bg-red-900/30' : a.sev === 'Medium' ? 'bg-amber-100 dark:bg-amber-900/30' : 'bg-sky-100 dark:bg-sky-900/30')}>
                                            {a.sev === 'High' ? <XCircle size={14} className="text-red-600" /> : a.sev === 'Medium' ? <AlertCircle size={14} className="text-amber-600" /> : <Clock size={14} className="text-sky-600" />}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between gap-2">
                                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{a.sev} — {a.ref}</p>
                                                <span className="text-[10px] text-slate-400">{a.time}</span>
                                            </div>
                                            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{a.msg}</p>
                                            <div className="mt-2 flex items-center gap-2">
                                                <Zap size={9} className="text-indigo-500" />
                                                <p className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">{a.action}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>
        </div>
    );
}
