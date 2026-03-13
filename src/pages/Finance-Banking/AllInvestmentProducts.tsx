import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    TrendingUp, Search, Filter, Download, ChevronRight, ChevronDown, ChevronUp,
    Clock, CheckCircle2, AlertCircle, DollarSign, Percent, BarChart3,
    Layers, Star, ArrowUpRight, RefreshCw, Zap, PieChart as PieIcon, Activity
} from 'lucide-react';
import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line
} from 'recharts';

type ProdType = 'FD' | 'RD' | 'Mutual Fund' | 'Stocks' | 'Bonds' | 'SIP';
type ProdStatus = 'Active' | 'Matured' | 'Redeemed' | 'Pending';

interface InvProduct {
    id: string; refNo: string; customer: string; customerId: string;
    type: ProdType; status: ProdStatus; investedAmount: number; currentValue: number;
    returns: number; tenure: string; startDate: string; maturityDate: string;
    rate: number; branch: string; riskProfile: 'Low' | 'Medium' | 'High';
    fundName?: string;
}

const INV_DATA: InvProduct[] = [
    { id: 'I001', refNo: 'INV-FD-2023-0011', customer: 'Rajan Mehta', customerId: 'CUS-10018', type: 'FD', status: 'Active', investedAmount: 500000, currentValue: 540000, returns: 7.8, tenure: '24M', startDate: 'Mar 2023', maturityDate: 'Mar 2025', rate: 7.8, branch: 'Andheri East', riskProfile: 'Low' },
    { id: 'I002', refNo: 'INV-MF-2022-0044', customer: 'Priya Shah', customerId: 'CUS-10137', type: 'Mutual Fund', status: 'Active', investedAmount: 200000, currentValue: 268000, returns: 18.4, tenure: '36M', startDate: 'Jan 2022', maturityDate: '—', rate: 0, branch: 'Dadar', riskProfile: 'High', fundName: 'Axis Bluechip Fund' },
    { id: 'I003', refNo: 'INV-RD-2024-0088', customer: 'Lakshmi Iyer', customerId: 'CUS-10256', type: 'RD', status: 'Active', investedAmount: 60000, currentValue: 61200, returns: 6.5, tenure: '12M', startDate: 'Jan 2024', maturityDate: 'Jan 2025', rate: 6.5, branch: 'Thane', riskProfile: 'Low' },
    { id: 'I004', refNo: 'INV-SIP-2023-0099', customer: 'Arjun Sharma', customerId: 'CUS-30011', type: 'SIP', status: 'Active', investedAmount: 120000, currentValue: 148000, returns: 14.2, tenure: '36M', startDate: 'Feb 2023', maturityDate: '—', rate: 0, branch: 'Andheri East', riskProfile: 'Medium', fundName: 'HDFC Mid-Cap Opp.' },
    { id: 'I005', refNo: 'INV-BND-2021-0033', customer: 'Suresh Tiwari', customerId: 'CUS-10126', type: 'Bonds', status: 'Active', investedAmount: 1000000, currentValue: 1082000, returns: 8.2, tenure: '60M', startDate: 'Apr 2021', maturityDate: 'Apr 2026', rate: 8.2, branch: 'Kurla', riskProfile: 'Low' },
    { id: 'I006', refNo: 'INV-STK-2022-0077', customer: 'Kavita Nair', customerId: 'CUS-10093', type: 'Stocks', status: 'Active', investedAmount: 150000, currentValue: 198000, returns: 22.1, tenure: '—', startDate: 'Jun 2022', maturityDate: '—', rate: 0, branch: 'Mulund', riskProfile: 'High' },
    { id: 'I007', refNo: 'INV-FD-2022-0155', customer: 'Bhavna Reddy', customerId: 'CUS-10181', type: 'FD', status: 'Matured', investedAmount: 300000, currentValue: 347000, returns: 7.5, tenure: '24M', startDate: 'Mar 2022', maturityDate: 'Mar 2024', rate: 7.5, branch: 'Bandra West', riskProfile: 'Low' },
    { id: 'I008', refNo: 'INV-MF-2023-0211', customer: 'Farhan Ahmed', customerId: 'CUS-20110', type: 'Mutual Fund', status: 'Active', investedAmount: 500000, currentValue: 582000, returns: 12.8, tenure: '24M', startDate: 'May 2023', maturityDate: '—', rate: 0, branch: 'Powai', riskProfile: 'Medium', fundName: 'SBI Flexicap Fund' },
    { id: 'I009', refNo: 'INV-FD-2024-0301', customer: 'Anjali Das', customerId: 'CUS-30077', type: 'FD', status: 'Active', investedAmount: 750000, currentValue: 773000, returns: 7.25, tenure: '12M', startDate: 'Jun 2024', maturityDate: 'Jun 2025', rate: 7.25, branch: 'Powai', riskProfile: 'Low' },
    { id: 'I010', refNo: 'INV-RD-2023-0188', customer: 'Rohit Gupta', customerId: 'CUS-20033', type: 'RD', status: 'Redeemed', investedAmount: 24000, currentValue: 25800, returns: 6.5, tenure: '12M', startDate: 'Jan 2023', maturityDate: 'Jan 2024', rate: 6.5, branch: 'Nariman Point', riskProfile: 'Low' },
    { id: 'I011', refNo: 'INV-SIP-2024-0122', customer: 'Nisha Reddy', customerId: 'CUS-30121', type: 'SIP', status: 'Active', investedAmount: 36000, currentValue: 38400, returns: 11.5, tenure: '12M', startDate: 'Mar 2024', maturityDate: '—', rate: 0, branch: 'Thane', riskProfile: 'Medium', fundName: 'Nippon India Growth' },
    { id: 'I012', refNo: 'INV-BND-2022-0044', customer: 'Deepak Jain', customerId: 'CUS-10223', type: 'Bonds', status: 'Pending', investedAmount: 500000, currentValue: 500000, returns: 8.5, tenure: '36M', startDate: '—', maturityDate: '—', rate: 8.5, branch: 'Fort', riskProfile: 'Low' },
];

const AUM_TREND = [
    { month: 'Oct', fd: 148, mf: 88, rd: 22, bonds: 180, stocks: 34, sip: 18 },
    { month: 'Nov', fd: 154, mf: 96, rd: 23, bonds: 184, stocks: 38, sip: 22 },
    { month: 'Dec', fd: 162, mf: 102, rd: 22, bonds: 188, stocks: 31, sip: 24 },
    { month: 'Jan', fd: 170, mf: 112, rd: 24, bonds: 192, stocks: 44, sip: 28 },
    { month: 'Feb', fd: 168, mf: 118, rd: 24, bonds: 196, stocks: 40, sip: 30 },
    { month: 'Mar', fd: 175, mf: 126, rd: 25, bonds: 200, stocks: 46, sip: 32 },
];
const RETURNS_COMPARE = [
    { type: 'FD', avg: 7.55, color: '#0ea5e9' },
    { type: 'RD', avg: 6.50, color: '#6366f1' },
    { type: 'Bonds', avg: 8.35, color: '#10b981' },
    { type: 'SIP', avg: 12.85, color: '#8b5cf6' },
    { type: 'Mutual Fund', avg: 15.60, color: '#f59e0b' },
    { type: 'Stocks', avg: 22.10, color: '#ef4444' },
];
const TYPE_PIE = [
    { name: 'FD', value: INV_DATA.filter(i => i.type === 'FD').reduce((s, i) => s + i.investedAmount, 0), color: '#0ea5e9' },
    { name: 'Bonds', value: INV_DATA.filter(i => i.type === 'Bonds').reduce((s, i) => s + i.investedAmount, 0), color: '#10b981' },
    { name: 'Mutual Fund', value: INV_DATA.filter(i => i.type === 'Mutual Fund').reduce((s, i) => s + i.investedAmount, 0), color: '#f59e0b' },
    { name: 'SIP', value: INV_DATA.filter(i => i.type === 'SIP').reduce((s, i) => s + i.investedAmount, 0), color: '#8b5cf6' },
    { name: 'Stocks', value: INV_DATA.filter(i => i.type === 'Stocks').reduce((s, i) => s + i.investedAmount, 0), color: '#ef4444' },
    { name: 'RD', value: INV_DATA.filter(i => i.type === 'RD').reduce((s, i) => s + i.investedAmount, 0), color: '#6366f1' },
];

const TYPE_CFG: Record<ProdType, { badge: string; color: string; icon: React.ReactNode }> = {
    'FD': { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', color: '#0ea5e9', icon: <DollarSign size={11} /> },
    'RD': { badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', color: '#6366f1', icon: <RefreshCw size={11} /> },
    'Mutual Fund': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', color: '#f59e0b', icon: <PieIcon size={11} /> },
    'Stocks': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', color: '#ef4444', icon: <TrendingUp size={11} /> },
    'Bonds': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', color: '#10b981', icon: <BarChart3 size={11} /> },
    'SIP': { badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400', color: '#8b5cf6', icon: <Zap size={11} /> },
};
const STATUS_CFG: Record<ProdStatus, { badge: string; dot: string }> = {
    'Active': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    'Matured': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
    'Redeemed': { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800', dot: 'bg-slate-400' },
    'Pending': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
};
const RISK_CFG = {
    'Low': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    'Medium': 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    'High': 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400',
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

export default function AllInvestmentProducts({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState<ProdType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<ProdStatus | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof InvProduct>('currentValue');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);

    const filtered = useMemo(() => {
        let d = [...INV_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(i => i.customer.toLowerCase().includes(q) || i.refNo.toLowerCase().includes(q) || (i.fundName?.toLowerCase().includes(q) ?? false)); }
        if (typeFilter !== 'All') d = d.filter(i => i.type === typeFilter);
        if (statusFilter !== 'All') d = d.filter(i => i.status === statusFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, typeFilter, statusFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof InvProduct) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('desc'); } setPage(1); };
    const SI = ({ k }: { k: keyof InvProduct }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const totalAUM = INV_DATA.reduce((s, i) => s + i.currentValue, 0);
    const totalInvested = INV_DATA.reduce((s, i) => s + i.investedAmount, 0);
    const totalGain = totalAUM - totalInvested;
    const gainPct = ((totalGain / totalInvested) * 100).toFixed(1);
    const activeCount = INV_DATA.filter(i => i.status === 'Active').length;
    const maturedCount = INV_DATA.filter(i => i.status === 'Matured').length;
    const topGainer = [...INV_DATA].sort((a, b) => b.returns - a.returns)[0];

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Investments</span>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">All Investment Products</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-200 dark:shadow-none">
                            <TrendingUp size={16} className="text-white" />
                        </div>
                        All Investment Products
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{INV_DATA.length} products · {fmtL(totalAUM)} AUM · {gainPct}% overall return · {maturedCount} matured pending renewal</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-amber-500 hover:bg-amber-600 text-white shadow-sm transition-colors">
                        <Zap size={13} /> New Investment
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* ─── Investment Sections Navigation Hub ───────────────────── */}
            <div {...fd(0.06)}>
                <div className="flex items-center justify-between mb-3">
                    <div>
                        <h2 className="text-sm font-bold text-slate-800 dark:text-white">Investment Sections</h2>
                        <p className="text-[11px] text-slate-400 mt-0.5">Navigate directly to any product category</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                        {
                            label: 'Fixed Deposits', sub: 'FD', route: 'Fixed Deposits (FD)',
                            icon: <DollarSign size={20} />, grad: 'from-sky-500 to-blue-700',
                            shadow: 'shadow-sky-200', glow: 'hover:shadow-sky-300/40',
                            stat: `${INV_DATA.filter(i => i.type === 'FD').length} accounts`,
                            val: fmtL(INV_DATA.filter(i => i.type === 'FD').reduce((s, i) => s + i.currentValue, 0)),
                            detail: 'Cumulative & Non-Cumulative FDs · Auto-renew tracking · Rate card',
                            bg: 'bg-sky-50 dark:bg-sky-900/10', border: 'border-sky-100 dark:border-sky-900/30',
                        },
                        {
                            label: 'Recurring Deposits', sub: 'RD', route: 'Recurring Deposits (RD)',
                            icon: <RefreshCw size={20} />, grad: 'from-indigo-500 to-violet-700',
                            shadow: 'shadow-indigo-200', glow: 'hover:shadow-indigo-300/40',
                            stat: `${INV_DATA.filter(i => i.type === 'RD').length} accounts`,
                            val: fmtL(INV_DATA.filter(i => i.type === 'RD').reduce((s, i) => s + i.currentValue, 0)),
                            detail: 'Monthly instalment tracking · Defaulted RDs · Maturity calendar',
                            bg: 'bg-indigo-50 dark:bg-indigo-900/10', border: 'border-indigo-100 dark:border-indigo-900/30',
                        },
                        {
                            label: 'Mutual Funds', sub: 'MF', route: 'Mutual Funds',
                            icon: <PieIcon size={20} />, grad: 'from-amber-400 to-orange-600',
                            shadow: 'shadow-amber-200', glow: 'hover:shadow-amber-300/40',
                            stat: `${INV_DATA.filter(i => i.type === 'Mutual Fund').length} folios`,
                            val: fmtL(INV_DATA.filter(i => i.type === 'Mutual Fund').reduce((s, i) => s + i.currentValue, 0)),
                            detail: 'NAV tracking · SIP integration · XIRR · Risk profiling',
                            bg: 'bg-amber-50 dark:bg-amber-900/10', border: 'border-amber-100 dark:border-amber-900/30',
                        },
                        {
                            label: 'Stocks & Equities', sub: 'Equities', route: 'Stocks & Equities',
                            icon: <TrendingUp size={20} />, grad: 'from-red-500 to-rose-700',
                            shadow: 'shadow-red-200', glow: 'hover:shadow-red-300/40',
                            stat: `${INV_DATA.filter(i => i.type === 'Stocks').length} holdings`,
                            val: fmtL(INV_DATA.filter(i => i.type === 'Stocks').reduce((s, i) => s + i.currentValue, 0)),
                            detail: 'Demat accounts · Sector allocation · Real-time P&L · Gainers/Losers',
                            bg: 'bg-red-50 dark:bg-red-900/10', border: 'border-red-100 dark:border-red-900/30',
                        },
                        {
                            label: 'Bonds & Securities', sub: 'Bonds', route: 'Bonds & Securities',
                            icon: <BarChart3 size={20} />, grad: 'from-emerald-500 to-teal-700',
                            shadow: 'shadow-emerald-200', glow: 'hover:shadow-emerald-300/40',
                            stat: `${INV_DATA.filter(i => i.type === 'Bonds').length} bonds`,
                            val: fmtL(INV_DATA.filter(i => i.type === 'Bonds').reduce((s, i) => s + i.currentValue, 0)),
                            detail: 'NCD · G-Sec · SGB · Coupon vs YTM · Credit rating badges',
                            bg: 'bg-emerald-50 dark:bg-emerald-900/10', border: 'border-emerald-100 dark:border-emerald-900/30',
                        },
                        {
                            label: 'Portfolio Mgmt', sub: 'PMS', route: 'Portfolio Management',
                            icon: <Layers size={20} />, grad: 'from-violet-500 to-purple-700',
                            shadow: 'shadow-violet-200', glow: 'hover:shadow-violet-300/40',
                            stat: '4 portfolios',
                            val: '₹1.27Cr',
                            detail: 'Discretionary & Advisory PMS · XIRR · Multi-asset allocation breakdown',
                            bg: 'bg-violet-50 dark:bg-violet-900/10', border: 'border-violet-100 dark:border-violet-900/30',
                        },
                        {
                            label: 'Inv. Applications', sub: 'Apply', route: 'Investment Applications',
                            icon: <CheckCircle2 size={20} />, grad: 'from-sky-400 to-indigo-600',
                            shadow: 'shadow-sky-200', glow: 'hover:shadow-indigo-300/40',
                            stat: '7 applications',
                            val: '₹20.6L',
                            detail: 'KYC status · Approval pipeline · Product × status bar · Activity feed',
                            bg: 'bg-sky-50 dark:bg-sky-900/10', border: 'border-sky-100 dark:border-sky-900/30',
                        },
                        {
                            label: 'Maturity Alerts', sub: 'Alerts', route: 'Maturity Alerts',
                            icon: <AlertCircle size={20} />, grad: 'from-orange-400 to-red-600',
                            shadow: 'shadow-orange-200', glow: 'hover:shadow-orange-300/40',
                            stat: '8 alerts',
                            val: '3 High Priority',
                            detail: 'Due-date buckets · FD/RD/Bond/SIP/NAV alerts · Mark contacted',
                            bg: 'bg-orange-50 dark:bg-orange-900/10', border: 'border-orange-100 dark:border-orange-900/30',
                        },
                    ].map((s, i) => (
                        <motion.button
                            key={s.route}
                            onClick={() => onNavigate?.(s.route)}
                            className={cn(
                                'group relative text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer',
                                'hover:shadow-xl shadow-sm',
                                s.bg, s.border, s.glow
                            )}
                        >
                            {/* Icon + Arrow */}
                            <div className="flex items-start justify-between mb-3">
                                <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-lg flex-shrink-0 text-white', s.grad, s.shadow)}>
                                    {s.icon}
                                </div>
                                <div
                                    className="w-7 h-7 rounded-lg bg-white/60 dark:bg-white/10 flex items-center justify-center text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 group-hover:bg-white dark:group-hover:bg-neutral-700 transition-all"
                                >
                                    <ArrowUpRight size={14} />
                                </div>
                            </div>
                            {/* Labels */}
                            <div>
                                <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight">{s.label}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5 uppercase tracking-wider">{s.sub}</p>
                            </div>
                            {/* Stats */}
                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/50 dark:border-white/10">
                                <div>
                                    <p className="text-base font-black text-slate-800 dark:text-white leading-tight">{s.val}</p>
                                    <p className="text-[10px] text-slate-400">{s.stat}</p>
                                </div>
                            </div>
                            {/* Tooltip detail */}
                            <div className="mt-2">
                                <p className="text-[9px] text-slate-400 leading-relaxed line-clamp-2">{s.detail}</p>
                            </div>
                            {/* Hover shimmer */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/0 to-white/20 dark:from-white/0 dark:to-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* ─── Summary strip ────────────────────────────────────────────── */}
            {/* Product Type Strip */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {(['FD', 'RD', 'Mutual Fund', 'Stocks', 'Bonds', 'SIP'] as ProdType[]).map((t, i) => {
                    const cfg = TYPE_CFG[t];
                    const cnt = INV_DATA.filter(p => p.type === t).length;
                    const val = INV_DATA.filter(p => p.type === t).reduce((s, p) => s + p.currentValue, 0);
                    return (
                        <div key={t} {...fd(i * 0.05)}
                            className={cn('rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 p-3.5 cursor-pointer hover:shadow-md transition-all', typeFilter === t && 'ring-2 ring-amber-400 ring-offset-1')}
                            onClick={() => { setTypeFilter(typeFilter === t ? 'All' : t); setPage(1); }}>
                            <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center mb-2', cfg.badge)}>{cfg.icon}</div>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{t}</p>
                            <p className="text-xl font-black mt-0.5" style={{ color: cfg.color }}>{cnt}</p>
                            <p className="text-[9px] text-slate-400 mt-0.5">{fmtL(val)}</p>
                        </div>
                    );
                })}
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total AUM', val: fmtL(totalAUM), sub: `${INV_DATA.length} product accounts`, icon: <DollarSign size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', trend: `+${gainPct}% overall gain`, up: true },
                    { label: 'Total Gain / P&L', val: fmtL(totalGain), sub: `${gainPct}% returns on invested`, icon: <TrendingUp size={18} />, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: 'Unrealised + Realised', up: true },
                    { label: 'Active Products', val: `${activeCount}`, sub: `${maturedCount} awaiting renewal`, icon: <Activity size={18} />, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: 'Running investments', up: true },
                    { label: 'Top Gainer', val: `${topGainer.returns}%`, sub: `${topGainer.customer} · ${topGainer.type}`, icon: <Star size={18} />, c: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20', trend: topGainer.fundName ?? topGainer.refNo, up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.c}>{k.icon}</span></div>
                        <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                            <p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5 leading-tight">{k.val}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                            <div className="flex items-center gap-1 mt-1.5 text-[10px] font-semibold text-emerald-600">
                                <TrendingUp size={10} /> {k.trend}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* AUM Trend Stacked */}
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">AUM by Product Type (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">6-month total assets under management trend</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {Object.entries(TYPE_CFG).map(([k, v]) => (
                                <span key={k} className="flex items-center gap-1 text-[9px] text-slate-500">
                                    <span className="w-2 h-2 rounded-sm" style={{ background: v.color }} />{k}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={AUM_TREND} margin={{ top: 5, right: 5, left: -12, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="bonds" name="Bonds" stackId="a" fill="#10b981" barSize={28} />
                                <Bar isAnimationActive={false} dataKey="fd" name="FD" stackId="a" fill="#0ea5e9" barSize={28} />
                                <Bar isAnimationActive={false} dataKey="mf" name="Mut. Fund" stackId="a" fill="#f59e0b" barSize={28} />
                                <Bar isAnimationActive={false} dataKey="sip" name="SIP" stackId="a" fill="#8b5cf6" barSize={28} />
                                <Bar isAnimationActive={false} dataKey="stocks" name="Stocks" stackId="a" fill="#ef4444" barSize={28} />
                                <Bar isAnimationActive={false} dataKey="rd" name="RD" stackId="a" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={28} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AUM allocation Pie */}
                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">AUM Allocation</h3>
                    <p className="text-[11px] text-slate-400 mb-2">By invested amount</p>
                    <div className="h-[120px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={TYPE_PIE} cx="50%" cy="50%" innerRadius={32} outerRadius={56} paddingAngle={3} dataKey="value">
                                    {TYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [fmtL(v)]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 mt-2">
                        {TYPE_PIE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-400 truncate">{e.name}</span>
                                <span className="text-[10px] font-bold ml-auto" style={{ color: e.color }}>{Math.round((e.value / totalInvested) * 100)}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Returns comparison + Risk Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Returns bar */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Avg. Returns by Product (%)</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Annualised return comparison — sorted ascending</p>
                    <div className="space-y-3">
                        {[...RETURNS_COMPARE].sort((a, b) => a.avg - b.avg).map((r, i) => (
                            <div key={r.type}>
                                <div className="flex justify-between mb-1.5">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.type}</span>
                                    <span className="text-xs font-black" style={{ color: r.color }}>{r.avg}%</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: r.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Risk Matrix / Maturity Alerts */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Maturity & Renewal Alerts</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Products maturing / matured, requiring action</p>
                    <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                        {INV_DATA.filter(i => i.status === 'Matured' || i.status === 'Pending').map((p, i) => {
                            const cfg = TYPE_CFG[p.type];
                            return (
                                <div key={p.id}
                                    className={cn('flex items-center gap-3 p-3 rounded-xl border', p.status === 'Matured' ? 'bg-blue-50 border-blue-100 dark:bg-blue-900/10 dark:border-blue-900/30' : 'bg-amber-50 border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/30')}>
                                    <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0', cfg.badge)}>{cfg.icon}</div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-semibold text-slate-800 dark:text-white truncate">{p.customer}</p>
                                        <p className="text-[10px] text-slate-400">{p.type} · {fmtL(p.currentValue)}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className={cn('text-[10px] font-bold', p.status === 'Matured' ? 'text-blue-600' : 'text-amber-600')}>{p.status}</p>
                                        <p className="text-[9px] text-slate-400">{p.maturityDate}</p>
                                    </div>
                                </div>
                            );
                        })}
                        {INV_DATA.filter(i => ['Matured', 'Pending'].includes(i.status)).length === 0 && (
                            <p className="text-xs text-slate-400 text-center py-4">No upcoming maturities</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div {...fd(0.22)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${maturedCount} FD/RD matured — contact customers to renew or credit proceeds`, color: 'bg-blue-50 border-blue-200 dark:bg-blue-900/10 dark:border-blue-800', icon: <Clock size={14} className="text-blue-500 flex-shrink-0" /> },
                    { msg: `${INV_DATA.filter(i => i.type === 'SIP' && i.status === 'Active').length} SIPs active — verify NACH mandates & monthly debit processed`, color: 'bg-violet-50 border-violet-200 dark:bg-violet-900/10 dark:border-violet-800', icon: <Zap size={14} className="text-violet-500 flex-shrink-0" /> },
                    { msg: `${INV_DATA.filter(i => i.riskProfile === 'High').length} high-risk (Equities) investments — flag for suitability review (AMFI)`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <AlertCircle size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${INV_DATA.filter(i => i.status === 'Pending').length} investment applications pending — complete KYC & collect cheques`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <AlertCircle size={14} className="text-amber-500 flex-shrink-0" /> },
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
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Investment Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {INV_DATA.length} records · click product chips to filter</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Customer / Fund / Ref No..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 w-48" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-amber-300 bg-amber-50 dark:bg-amber-900/20 text-amber-700' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                        {typeFilter !== 'All' && <button onClick={() => { setTypeFilter('All'); setPage(1); }} className="text-xs text-slate-500 hover:text-rose-600 px-2">✕ {typeFilter}</button>}
                        {statusFilter !== 'All' && <button onClick={() => { setStatusFilter('All'); setPage(1); }} className="text-xs text-slate-500 hover:text-rose-600 px-2">✕ {statusFilter}</button>}
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                {[
                                    { label: 'Product', val: typeFilter, set: setTypeFilter, opts: ['All', 'FD', 'RD', 'Mutual Fund', 'Stocks', 'Bonds', 'SIP'] },
                                    { label: 'Status', val: statusFilter, set: setStatusFilter, opts: ['All', 'Active', 'Matured', 'Redeemed', 'Pending'] },
                                ].map(f => (
                                    <div key={f.label}>
                                        <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">{f.label}</label>
                                        <select value={f.val} onChange={e => { f.set(e.target.value as any); setPage(1); }}
                                            className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-400/50">
                                            {f.opts.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                ))}
                                <button onClick={() => { setTypeFilter('All'); setStatusFilter('All'); setSearch(''); setPage(1); }} className="self-end px-3 py-2 text-xs text-slate-500 hover:text-rose-600">Clear</button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1080px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Ref No.', k: 'refNo' as keyof InvProduct },
                                    { label: 'Customer', k: 'customer' as keyof InvProduct },
                                    { label: 'Product', k: 'type' as keyof InvProduct },
                                    { label: 'Status', k: 'status' as keyof InvProduct },
                                    { label: 'Risk', k: 'riskProfile' as keyof InvProduct },
                                    { label: 'Invested', k: 'investedAmount' as keyof InvProduct },
                                    { label: 'Current Value', k: 'currentValue' as keyof InvProduct },
                                    { label: 'Gain / P&L', k: null },
                                    { label: 'Returns', k: 'returns' as keyof InvProduct },
                                    { label: 'Rate / Fund', k: null },
                                    { label: 'Start', k: 'startDate' as keyof InvProduct },
                                    { label: 'Maturity', k: 'maturityDate' as keyof InvProduct },
                                ].map(h => (
                                    <th key={h.label} onClick={() => h.k && doSort(h.k as keyof InvProduct)}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k ? 'cursor-pointer hover:text-slate-600 transition-colors select-none' : '')}>
                                        <span className="flex items-center gap-1">{h.label}{h.k && <SI k={h.k as keyof InvProduct} />}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((inv, i) => {
                                const tc = TYPE_CFG[inv.type];
                                const sc = STATUS_CFG[inv.status];
                                const gain = inv.currentValue - inv.investedAmount;
                                const gainPctRow = ((gain / inv.investedAmount) * 100).toFixed(1);
                                return (
                                    <tr key={inv.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-amber-50/20 dark:hover:bg-amber-900/5 transition-colors">
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{inv.refNo}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{inv.customer}</p>
                                            <p className="text-[10px] text-slate-400">{inv.branch}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 w-fit', tc.badge)}>
                                                {tc.icon}{inv.type}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{inv.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', RISK_CFG[inv.riskProfile])}>{inv.riskProfile}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{fmtL(inv.investedAmount)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(inv.currentValue)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-xs font-bold', gain >= 0 ? 'text-emerald-600' : 'text-red-600')}>
                                                {gain >= 0 ? '+' : ''}{fmtL(gain)}
                                                <span className="text-[10px] font-semibold ml-1 opacity-75">({gainPctRow}%)</span>
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-xs font-black tabular-nums', inv.returns >= 15 ? 'text-emerald-600' : inv.returns >= 8 ? 'text-amber-600' : 'text-slate-600 dark:text-slate-400')}>
                                                {inv.returns > 0 ? `${inv.returns}%` : '—'}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3 max-w-[130px]">
                                            {inv.fundName
                                                ? <span className="text-[10px] text-indigo-600 font-semibold truncate block">{inv.fundName}</span>
                                                : <span className="text-[10px] text-slate-500 dark:text-slate-400">{inv.rate}% p.a.</span>}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{inv.startDate}</span></td>
                                        <td className="py-3.5 pl-5 pr-5">
                                            <span className={cn('text-[10px] font-semibold', inv.status === 'Matured' ? 'text-blue-600' : 'text-slate-500 dark:text-slate-400')}>
                                                {inv.maturityDate}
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
                            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40">← Prev</button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)} className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-amber-500 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>{p}</button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40">Next →</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
