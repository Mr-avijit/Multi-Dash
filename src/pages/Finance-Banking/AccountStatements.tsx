import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Search, RefreshCw, Download, ChevronDown, ChevronUp,
    FileText, Mail, Smartphone, Globe, Printer, Filter,
    ArrowUpRight, ArrowDownRight, TrendingUp, Calendar,
    ChevronRight, Eye, AlertCircle, CheckCircle2, Clock,
    CreditCard, Banknote, ArrowUp, ArrowDown, X
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend
} from 'recharts';
import AccountStatementViewPage from './AccountStatementView';

// ─── Types ────────────────────────────────────────────────────────────────────
import { Statement } from './statementTypes';
export type { Statement };


interface Txn { date: string; desc: string; debit: number; credit: number; balance: number; type: 'Dr' | 'Cr'; }

// ─── Mock Data ────────────────────────────────────────────────────────────────
const STATEMENTS: Statement[] = [
    { id: 'STM-10441', accountNo: 'SB1023847', holderName: 'Priya Mehta', accountType: 'Savings', branch: 'Bandra West', period: 'Monthly', fromDate: '2026-02-01', toDate: '2026-02-28', generatedOn: '2026-03-01', channel: 'Email', status: 'Delivered', txnCount: 42, openingBal: 124500, closingBal: 139200, size: '428 KB' },
    { id: 'STM-10442', accountNo: 'CR4892310', holderName: 'Rajan Industries', accountType: 'Current', branch: 'Nariman Point', period: 'Monthly', fromDate: '2026-02-01', toDate: '2026-02-28', generatedOn: '2026-03-01', channel: 'NetBanking', status: 'Delivered', txnCount: 118, openingBal: 2850000, closingBal: 2640000, size: '1.2 MB' },
    { id: 'STM-10443', accountNo: 'FD7291038', holderName: 'Suresh Iyer', accountType: 'Fixed Deposit', branch: 'Koramangala', period: 'Quarterly', fromDate: '2025-12-01', toDate: '2026-02-28', generatedOn: '2026-03-01', channel: 'Print', status: 'Delivered', txnCount: 3, openingBal: 500000, closingBal: 509375, size: '180 KB' },
    { id: 'STM-10444', accountNo: 'NR1029384', holderName: 'Sunita Rao', accountType: 'NRI', branch: 'MG Road', period: 'Monthly', fromDate: '2026-02-01', toDate: '2026-02-28', generatedOn: '2026-03-01', channel: 'Email', status: 'Delivered', txnCount: 15, openingBal: 1240000, closingBal: 1195000, size: '312 KB' },
    { id: 'STM-10445', accountNo: 'JT8472910', holderName: 'Ramesh & Sunita Kumar', accountType: 'Joint', branch: 'Anna Nagar', period: 'Monthly', fromDate: '2026-02-01', toDate: '2026-02-28', generatedOn: '2026-03-01', channel: 'Download', status: 'Delivered', txnCount: 28, openingBal: 290000, closingBal: 307500, size: '390 KB' },
    { id: 'STM-10446', accountNo: 'SA9201847', holderName: 'TechStar Solutions', accountType: 'Salary', branch: 'Whitefield', period: 'Monthly', fromDate: '2026-02-01', toDate: '2026-02-28', generatedOn: '2026-03-02', channel: 'Email', status: 'Pending', txnCount: 9, openingBal: 34200, closingBal: 62200, size: '210 KB' },
    { id: 'STM-10447', accountNo: 'SC1029384', holderName: 'Mohan Patel', accountType: 'Senior Citizen', branch: 'Matunga', period: 'Annual', fromDate: '2025-04-01', toDate: '2026-03-31', generatedOn: '2026-03-01', channel: 'Print', status: 'Delivered', txnCount: 96, openingBal: 420000, closingBal: 498000, size: '2.1 MB' },
    { id: 'STM-10448', accountNo: 'SB6310928', holderName: 'Neha Sharma', accountType: 'Savings', branch: 'Indiranagar', period: 'Monthly', fromDate: '2026-02-01', toDate: '2026-02-28', generatedOn: '2026-03-01', channel: 'SMS', status: 'Failed', txnCount: 7, openingBal: 56000, closingBal: 49000, size: '190 KB' },
    { id: 'STM-10449', accountNo: 'RD2847109', holderName: 'Arvind Shah', accountType: 'Recurring Deposit', branch: 'Satellite', period: 'Quarterly', fromDate: '2025-12-01', toDate: '2026-02-28', generatedOn: '2026-03-01', channel: 'NetBanking', status: 'Delivered', txnCount: 3, openingBal: 180000, closingBal: 192000, size: '165 KB' },
    { id: 'STM-10450', accountNo: 'CR5920183', holderName: 'Global Traders Ltd', accountType: 'Current', branch: 'Fort', period: 'Monthly', fromDate: '2026-02-01', toDate: '2026-02-28', generatedOn: '2026-03-02', channel: 'Email', status: 'Pending', txnCount: 241, openingBal: 4100000, closingBal: 3980000, size: '3.8 MB' },
    { id: 'STM-10451', accountNo: 'SB2934810', holderName: 'Deepak Kulkarni', accountType: 'Savings', branch: 'Pune Camp', period: 'Monthly', fromDate: '2026-02-01', toDate: '2026-02-28', generatedOn: '2026-03-01', channel: 'Download', status: 'Delivered', txnCount: 19, openingBal: 88000, closingBal: 76400, size: '268 KB' },
    { id: 'STM-10452', accountNo: 'SB3847291', holderName: 'Kamla Devi', accountType: 'Savings', branch: 'Connaught Place', period: 'Monthly', fromDate: '2026-02-01', toDate: '2026-02-28', generatedOn: '2026-03-01', channel: 'Email', status: 'Delivered', txnCount: 12, openingBal: 0, closingBal: 0, size: '195 KB' },
];

const SAMPLE_TXNS: Txn[] = [
    { date: '2026-02-28', desc: 'UPI/Swiggy/Food Order', debit: 485, credit: 0, balance: 139200, type: 'Dr' },
    { date: '2026-02-27', desc: 'NEFT/Infosys Salary', debit: 0, credit: 85000, balance: 139685, type: 'Cr' },
    { date: '2026-02-24', desc: 'ATM/HDFC ATM/Bandra', debit: 5000, credit: 0, balance: 54685, type: 'Dr' },
    { date: '2026-02-22', desc: 'POS/DMart/Grocery', debit: 3420, credit: 0, balance: 59685, type: 'Dr' },
    { date: '2026-02-20', desc: 'UPI/RentPay/House Rent', debit: 22000, credit: 0, balance: 63105, type: 'Dr' },
    { date: '2026-02-18', desc: 'NEFT/FD Interest', debit: 0, credit: 1875, balance: 85105, type: 'Cr' },
    { date: '2026-02-15', desc: 'POS/Petrol Pump/HP', debit: 3200, credit: 0, balance: 83230, type: 'Dr' },
    { date: '2026-02-12', desc: 'UPI/Amazon Pay', debit: 2999, credit: 0, balance: 86430, type: 'Dr' },
];

// ─── Chart Data ───────────────────────────────────────────────────────────────
const trendData = [
    { month: 'Sep', generated: 1240, delivered: 1190, failed: 18 },
    { month: 'Oct', generated: 1380, delivered: 1340, failed: 22 },
    { month: 'Nov', generated: 1120, delivered: 1080, failed: 15 },
    { month: 'Dec', generated: 1580, delivered: 1510, failed: 31 },
    { month: 'Jan', generated: 1420, delivered: 1380, failed: 19 },
    { month: 'Feb', generated: 1640, delivered: 1600, failed: 24 },
];

const channelData = [
    { name: 'Email', value: 42, color: '#6366f1' },
    { name: 'Download', value: 26, color: '#10b981' },
    { name: 'NetBanking', value: 18, color: '#f59e0b' },
    { name: 'Print', value: 9, color: '#94a3b8' },
    { name: 'SMS', value: 5, color: '#14b8a6' },
];

const typeData = [
    { type: 'Savings', count: 580, color: '#6366f1' },
    { type: 'Current', count: 340, color: '#f59e0b' },
    { type: 'FD/RD', count: 210, color: '#10b981' },
    { type: 'NRI', count: 145, color: '#14b8a6' },
    { type: 'Joint', count: 98, color: '#8b5cf6' },
    { type: 'Other', count: 72, color: '#94a3b8' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fade = (d = 0) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

function fmt(n: number) {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    return `₹${n.toLocaleString('en-IN')}`;
}

const STATUS_CFG = {
    Delivered: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', icon: <CheckCircle2 size={10} /> },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400', icon: <Clock size={10} /> },
    Failed: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500', icon: <AlertCircle size={10} /> },
};

const CHANNEL_ICON: Record<Channel, React.ReactNode> = {
    Email: <Mail size={12} />,
    Download: <Download size={12} />,
    SMS: <Smartphone size={12} />,
    NetBanking: <Globe size={12} />,
    Print: <Printer size={12} />,
};

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
            <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.dataKey} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                    <span className="text-slate-500 capitalize">{p.dataKey}:</span>
                    <span className="font-bold text-slate-800 dark:text-white">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

function SortTh({ col, sort, setSort, children }: { col: string; sort: any; setSort: any; children: React.ReactNode }) {
    const active = sort.col === col;
    return (
        <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap group"
            onClick={() => setSort((s: any) => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}>
            <div className="flex items-center gap-1">
                {children}
                <span className={cn('transition-colors', active ? 'text-indigo-500' : 'text-slate-300')}>
                    {active && sort.dir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </span>
            </div>
        </th>
    );
}

// ─── Mini Transaction Viewer ──────────────────────────────────────────────────
function TxnViewer({ stmt, onClose }: { stmt: Statement; onClose: () => void }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
            <div
                className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
                {/* Modal Header */}
                <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div>
                        <p className="text-[10px] text-slate-400 font-medium">{stmt.accountNo} · {stmt.accountType}</p>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">{stmt.holderName}</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">{stmt.fromDate} → {stmt.toDate} · {stmt.txnCount} transactions</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors">
                            <Download size={12} /> PDF
                        </button>
                        <button onClick={onClose} className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors">
                            <X size={14} />
                        </button>
                    </div>
                </div>
                {/* Balance Summary */}
                <div className="grid grid-cols-3 gap-3 p-4 border-b border-slate-100 dark:border-neutral-800">
                    {[
                        { label: 'Opening Balance', value: fmt(stmt.openingBal), color: 'text-slate-800 dark:text-white' },
                        { label: 'Closing Balance', value: fmt(stmt.closingBal), color: stmt.closingBal >= stmt.openingBal ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500' },
                        { label: 'Net Change', value: `${stmt.closingBal >= stmt.openingBal ? '+' : ''}${fmt(stmt.closingBal - stmt.openingBal)}`, color: stmt.closingBal >= stmt.openingBal ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500' },
                    ].map(s => (
                        <div key={s.label} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-3">
                            <p className="text-[10px] text-slate-400 mb-1">{s.label}</p>
                            <p className={cn('text-sm font-black', s.color)}>{s.value}</p>
                        </div>
                    ))}
                </div>
                {/* Transaction List */}
                <div className="overflow-y-auto flex-1">
                    <table className="w-full text-xs">
                        <thead className="sticky top-0 bg-slate-50 dark:bg-neutral-800/80 backdrop-blur-sm z-10">
                            <tr>
                                {['Date', 'Description', 'Debit', 'Credit', 'Balance'].map(h => (
                                    <th key={h} className="px-4 py-2 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {SAMPLE_TXNS.map((t, i) => (
                                <tr key={i}
                                    className="border-b border-slate-50 dark:border-neutral-800 hover:bg-slate-50/60 dark:hover:bg-neutral-800/30 transition-colors">
                                    <td className="px-4 py-2.5 text-slate-400 whitespace-nowrap">{t.date.slice(5)}</td>
                                    <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300 max-w-[180px] truncate">{t.desc}</td>
                                    <td className="px-4 py-2.5 text-rose-500 font-semibold">{t.debit ? `₹${t.debit.toLocaleString('en-IN')}` : '—'}</td>
                                    <td className="px-4 py-2.5 text-emerald-600 dark:text-emerald-400 font-semibold">{t.credit ? `₹${t.credit.toLocaleString('en-IN')}` : '—'}</td>
                                    <td className="px-4 py-2.5 font-bold text-slate-800 dark:text-white">₹{t.balance.toLocaleString('en-IN')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p className="text-center text-[10px] text-slate-300 dark:text-neutral-600 py-4">Showing 8 of {stmt.txnCount} transactions · Download PDF for full statement</p>
                </div>
            </div>
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AccountStatements() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [typeFilter, setTypeFilter] = useState('All');
    const [periodFilter, setPeriodFilter] = useState('All');
    const [sort, setSort] = useState({ col: 'generatedOn', dir: 'desc' as 'asc' | 'desc' });
    const [viewStmt, setViewStmt] = useState<Statement | null>(null);
    const [viewPage, setViewPage] = useState(false);

    // ── Account Lookup state ──
    const [lookupAcc, setLookupAcc] = useState('');
    const [lookupFrom, setLookupFrom] = useState('2026-02-01');
    const [lookupTo, setLookupTo] = useState('2026-02-28');
    const [lookupErr, setLookupErr] = useState('');

    const handleLookup = () => {
        if (!lookupAcc.trim()) { setLookupErr('Please enter an account number.'); return; }
        // Check if account exists in records
        const match = STATEMENTS.find(s => s.accountNo.toLowerCase() === lookupAcc.trim().toLowerCase());
        const fakeStmt: Statement = match ?? {
            id: 'LOOKUP', accountNo: lookupAcc.trim().toUpperCase(),
            holderName: 'Manual Lookup', accountType: 'Savings', branch: '—',
            period: 'Custom', fromDate: lookupFrom, toDate: lookupTo,
            generatedOn: new Date().toISOString().slice(0,10),
            channel: 'Download', status: 'Delivered',
            txnCount: 0, openingBal: 0, closingBal: 0, size: '—',
        };
        const viewStmtOverride = { ...fakeStmt, fromDate: lookupFrom, toDate: lookupTo };
        setViewStmt(viewStmtOverride);
        setViewPage(true);
    };

    const statuses = ['All', 'Delivered', 'Pending', 'Failed'];
    const types = ['All', 'Savings', 'Current', 'Fixed Deposit', 'NRI', 'Joint', 'Salary', 'Recurring Deposit', 'Senior Citizen'];
    const periods = ['All', 'Monthly', 'Quarterly', 'Annual'];

    const filtered = useMemo(() => {
        let d = STATEMENTS.filter(s => {
            const q = search.toLowerCase();
            const mQ = !q || s.holderName.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.accountNo.toLowerCase().includes(q);
            const mS = statusFilter === 'All' || s.status === statusFilter;
            const mT = typeFilter === 'All' || s.accountType === typeFilter;
            const mP = periodFilter === 'All' || s.period === periodFilter;
            return mQ && mS && mT && mP;
        });
        d.sort((a, b) => {
            let av: any = (a as any)[sort.col], bv: any = (b as any)[sort.col];
            if (typeof av === 'string') av = av.toLowerCase();
            if (typeof bv === 'string') bv = bv.toLowerCase();
            return sort.dir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
        return d;
    }, [search, statusFilter, typeFilter, periodFilter, sort]);

    const kpis = useMemo(() => ({
        total: STATEMENTS.length,
        delivered: STATEMENTS.filter(s => s.status === 'Delivered').length,
        pending: STATEMENTS.filter(s => s.status === 'Pending').length,
        failed: STATEMENTS.filter(s => s.status === 'Failed').length,
        emailPct: 42,
        avgTxns: Math.round(STATEMENTS.reduce((s, r) => s + r.txnCount, 0) / STATEMENTS.length),
        totalSize: '12.4 MB',
        monthly: STATEMENTS.filter(s => s.period === 'Monthly').length,
    }), []);

    // ── Navigate to statement detail page ──
    if (viewPage && viewStmt) {
        return (
            <AccountStatementViewPage statement={viewStmt} onBack={() => { setViewPage(false); setViewStmt(null); }} />
        );
    }

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ────────────────────────────────────────────────────── */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Account Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                            <FileText size={18} className="text-indigo-600 dark:text-indigo-400" />
                        </div>
                        Account Statements
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        Generate, deliver and track account statements · Feb 2026
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Calendar size={13} /> Custom Range
                    </button>
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors">
                        <FileText size={13} /> Generate Bulk
                    </button>
                </div>
            </div>

            {/* ── Account Lookup ──────────────────────────────────── */}
            <div {...fade(0.05)}
                className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center flex-shrink-0">
                        <Search size={15} className="text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Quick Account Lookup</p>
                        <p className="text-[11px] text-slate-400">Enter an account number and date range to view its statement directly</p>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <CreditCard size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            value={lookupAcc}
                            onChange={e => { setLookupAcc(e.target.value); setLookupErr(''); }}
                            onKeyDown={e => e.key === 'Enter' && handleLookup()}
                            placeholder="Account number  e.g. SB1023847"
                            className={cn(
                                'w-full pl-8 pr-3 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all',
                                lookupErr ? 'border-rose-400 focus:ring-rose-400/30' : 'border-slate-200 dark:border-neutral-700 focus:ring-indigo-400/30 focus:border-indigo-400'
                            )}
                        />
                    </div>
                    <div className="relative">
                        <Calendar size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input type="date" value={lookupFrom} onChange={e => setLookupFrom(e.target.value)}
                            className="pl-8 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 focus:border-indigo-400 transition-all" />
                    </div>
                    <div className="relative">
                        <Calendar size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input type="date" value={lookupTo} onChange={e => setLookupTo(e.target.value)}
                            className="pl-8 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 focus:border-indigo-400 transition-all" />
                    </div>
                    <button onClick={handleLookup}
                        className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none whitespace-nowrap">
                        <Search size={14} /> View Statement
                    </button>
                    {lookupAcc && (
                        <button onClick={() => { setLookupAcc(''); setLookupErr(''); }}
                            className="flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">
                            <X size={13} />
                        </button>
                    )}
                </div>
                {lookupErr && (
                    <motion.p
                        className="text-[11px] text-rose-500 flex items-center gap-1 mt-2">
                        <AlertCircle size={10} /> {lookupErr}
                    </motion.p>
                )}
                {/* Quick picks from existing statements */}
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                    <span className="text-[10px] text-slate-400 font-medium">Recent:</span>
                    {STATEMENTS.slice(0, 5).map(s => (
                        <button key={s.id} onClick={() => { setLookupAcc(s.accountNo); setLookupErr(''); }}
                            className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-900/20 dark:hover:text-indigo-400 transition-all">
                            {s.accountNo}
                        </button>
                    ))}
                </div>
            </div>
            {/* ── KPI Widgets ───────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Total Generated', value: '1,640', sub: 'This month', icon: <FileText size={17} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', trend: '+8.3%', up: true },
                    { label: 'Successfully Delivered', value: '1,600', sub: `${kpis.delivered} statements`, icon: <CheckCircle2 size={17} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', trend: '97.6% rate', up: true },
                    { label: 'Delivery Pending', value: kpis.pending, sub: 'Awaiting delivery', icon: <Clock size={17} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', trend: 'In queue', up: false },
                    { label: 'Failed Delivery', value: kpis.failed, sub: 'Retry required', icon: <AlertCircle size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: '-2 vs avg', up: true },
                    { label: 'Email Channel', value: `${kpis.emailPct}%`, sub: 'Most popular', icon: <Mail size={17} />, color: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', trend: '+3% MoM', up: true },
                    { label: 'Avg Transactions', value: kpis.avgTxns, sub: 'Per statement', icon: <TrendingUp size={17} />, color: 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400', trend: 'Healthy', up: true },
                    { label: 'Total Data Size', value: kpis.totalSize, sub: 'Batch size', icon: <FileText size={17} />, color: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', trend: '↓ 5% optimized', up: true },
                    { label: 'Monthly Statements', value: kpis.monthly, sub: 'Of total batch', icon: <Calendar size={17} />, color: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400', trend: 'Auto-scheduled', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fade(i * 0.04)}
                        className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', k.color)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-semibold flex items-center gap-0.5', k.up ? 'text-emerald-500' : 'text-rose-400')}>
                                {k.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}{k.trend}
                            </span>
                        </div>
                        <p className="text-xl font-black text-slate-900 dark:text-white">{k.value}</p>
                        <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{k.label}</p>
                        <p className="text-[9px] text-slate-300 dark:text-neutral-600 mt-0.5">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* ── Charts Row ────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Generation Trend */}
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Statement Generation Trend</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">Generated vs Delivered vs Failed (last 6 months)</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px]">
                            {[['#6366f1', 'Generated'], ['#10b981', 'Delivered'], ['#ef4444', 'Failed']].map(([c, l]) => (
                                <div key={l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-slate-400">{l}</span></div>
                            ))}
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={trendData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                                <linearGradient id="gD" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.15} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<ChartTip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="generated" stroke="#6366f1" strokeWidth={2} fill="url(#gG)" dot={{ r: 3, fill: '#6366f1' }} />
                            <Area isAnimationActive={false} type="monotone" dataKey="delivered" stroke="#10b981" strokeWidth={2} fill="url(#gD)" dot={{ r: 3, fill: '#10b981' }} />
                            <Line isAnimationActive={false} type="monotone" dataKey="failed" stroke="#ef4444" strokeWidth={2} dot={{ r: 3, fill: '#ef4444' }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Channel Distribution */}
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Delivery Channels</p>
                    <p className="text-[11px] text-slate-400 mb-4">How customers receive statements</p>
                    <ResponsiveContainer width="100%" height={130}>
                        <PieChart>
                            <Pie isAnimationActive={false} data={channelData} cx="50%" cy="50%" innerRadius={38} outerRadius={60} paddingAngle={3} dataKey="value">
                                {channelData.map((c, i) => <Cell key={i} fill={c.color} />)}
                            </Pie>
                            <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-3">
                        {channelData.map(c => (
                            <div key={c.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: c.color }} />
                                    <span className="text-[11px] text-slate-600 dark:text-slate-400">{c.name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-14 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full" style={{ width: `${c.value}%`, background: c.color }} />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-500">{c.value}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Account Type Volume Chart ──────────────────────────────────── */}
            <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Statements by Account Type</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">Volume distribution across account categories this month</p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg">1,640 Total</span>
                </div>
                <ResponsiveContainer width="100%" height={130}>
                    <BarChart data={typeData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={36}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="type" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(v: any) => [v, 'Statements']} />
                        <Bar isAnimationActive={false} dataKey="count" radius={[6, 6, 0, 0]}>
                            {typeData.map((d, i) => <Cell key={i} fill={d.color} />)}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* ── Statement Table ────────────────────────────────────────────── */}
            <div {...fade(0.16)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row items-center gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="relative flex-1 w-full sm:max-w-xs">
                        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, ID, account no..."
                            className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 transition-all" />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400 flex-shrink-0" />
                        {statuses.map(s => (
                            <button key={s} onClick={() => setStatusFilter(s)}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all',
                                    statusFilter === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200')}>
                                {s}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
                            className="text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none transition-all">
                            {types.map(t => <option key={t}>{t}</option>)}
                        </select>
                        <select value={periodFilter} onChange={e => setPeriodFilter(e.target.value)}
                            className="text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none transition-all">
                            {periods.map(p => <option key={p}>{p}</option>)}
                        </select>
                    </div>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap">{filtered.length} of {STATEMENTS.length}</span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50/70 dark:bg-neutral-800/40">
                                <SortTh col="id" sort={sort} setSort={setSort}>Statement ID</SortTh>
                                <SortTh col="holderName" sort={sort} setSort={setSort}>Account Holder</SortTh>
                                <SortTh col="accountType" sort={sort} setSort={setSort}>Type</SortTh>
                                <SortTh col="period" sort={sort} setSort={setSort}>Period</SortTh>
                                <SortTh col="fromDate" sort={sort} setSort={setSort}>From — To</SortTh>
                                <SortTh col="channel" sort={sort} setSort={setSort}>Channel</SortTh>
                                <SortTh col="txnCount" sort={sort} setSort={setSort}>Txns</SortTh>
                                <SortTh col="closingBal" sort={sort} setSort={setSort}>Closing Bal</SortTh>
                                <SortTh col="status" sort={sort} setSort={setSort}>Status</SortTh>
                                <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((s, i) => {
                                const st = STATUS_CFG[s.status];
                                const balGain = s.closingBal >= s.openingBal;
                                return (
                                    <tr key={s.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/80 dark:hover:bg-neutral-800/30 transition-colors">
                                        <td className="px-4 py-3">
                                            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{s.id}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center text-white text-[10px] font-black flex-shrink-0">
                                                    {s.holderName.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">{s.holderName}</p>
                                                    <p className="text-[10px] text-slate-400">{s.accountNo}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">{s.accountType}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400 font-semibold">{s.period}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="text-[10px] text-slate-500 dark:text-slate-400 whitespace-nowrap">{s.fromDate.slice(5)} → {s.toDate.slice(5)}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                                                {CHANNEL_ICON[s.channel]}{s.channel}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{s.txnCount}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1">
                                                {s.closingBal > 0
                                                    ? <span className={cn('text-xs font-bold', balGain ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500')}>{fmt(s.closingBal)}</span>
                                                    : <span className="text-xs text-slate-400">—</span>}
                                                {s.closingBal > 0 && (balGain
                                                    ? <ArrowUp size={10} className="text-emerald-500" />
                                                    : <ArrowDown size={10} className="text-rose-500" />)}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}>
                                                <div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />{s.status}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1.5">
                                                <button onClick={() => { setViewStmt(s); setViewPage(true); }}
                                                    className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors">
                                                    <Eye size={10} /> View
                                                </button>
                                                <button className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 transition-colors">
                                                    <Download size={10} /> PDF
                                                </button>
                                                {s.status === 'Failed' && (
                                                    <button className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-600 hover:bg-amber-100 transition-colors">
                                                        <RefreshCw size={10} /> Retry
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    {filtered.length === 0 && (
                        <div className="py-16 text-center">
                            <FileText size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                            <p className="text-sm font-semibold text-slate-400">No statements found</p>
                            <p className="text-xs text-slate-300 dark:text-neutral-600 mt-1">Try adjusting your search or filters</p>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
}

