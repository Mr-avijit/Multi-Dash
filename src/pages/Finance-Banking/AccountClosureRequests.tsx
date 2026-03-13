import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Search, RefreshCw, Download, ChevronDown, ChevronUp,
    CheckCircle2, XCircle, Clock, AlertTriangle, User, Briefcase,
    ArrowUpRight, ArrowDownRight, FileX, ShieldAlert, AlertCircle,
    ChevronRight, Banknote, TrendingDown, Filter, Eye, Percent
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';

// ─── Types ────────────────────────────────────────────────────────────────────
type Status = 'Pending' | 'Under Review' | 'Approved' | 'Rejected' | 'Processed' | 'On Hold';
type Reason = 'Switching Bank' | 'Dissatisfied' | 'High Charges' | 'Relocation' | 'Deceased' | 'Merged Account' | 'Other';

interface ClosureRequest {
    id: string; accountNo: string; holderName: string;
    accountType: string; branch: string; rm: string;
    requestDate: string; status: Status; reason: Reason;
    balance: number; daysOpen: number; kycVerified: boolean;
    closureFee: number; lienExists: boolean;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const REQUESTS: ClosureRequest[] = [
    { id: 'CLR-2401', accountNo: 'SB1023847', holderName: 'Priya Mehta', accountType: 'Savings', branch: 'Bandra West', rm: 'Ankit Shah', requestDate: '2026-02-18', status: 'Under Review', reason: 'Switching Bank', balance: 124500, daysOpen: 12, kycVerified: true, closureFee: 500, lienExists: false },
    { id: 'CLR-2402', accountNo: 'CR4892310', holderName: 'Rajan Industries Pvt Ltd', accountType: 'Current', branch: 'Nariman Point', rm: 'Sneha Patil', requestDate: '2026-02-14', status: 'Pending', reason: 'High Charges', balance: 2850000, daysOpen: 16, kycVerified: true, closureFee: 1000, lienExists: true },
    { id: 'CLR-2403', accountNo: 'FD7291038', holderName: 'Suresh Iyer', accountType: 'Fixed Deposit', branch: 'Koramangala', rm: 'Raj Kumar', requestDate: '2026-02-20', status: 'Approved', reason: 'Relocation', balance: 500000, daysOpen: 8, kycVerified: true, closureFee: 0, lienExists: false },
    { id: 'CLR-2404', accountNo: 'SB3847291', holderName: 'Kamla Devi', accountType: 'Savings', branch: 'Connaught Place', rm: 'Meera Joshi', requestDate: '2026-02-10', status: 'Processed', reason: 'Deceased', balance: 0, daysOpen: 20, kycVerified: true, closureFee: 0, lienExists: false },
    { id: 'CLR-2405', accountNo: 'SA9201847', holderName: 'TechStar Solutions', accountType: 'Salary', branch: 'Whitefield', rm: 'Arjun Nair', requestDate: '2026-02-22', status: 'On Hold', reason: 'Merged Account', balance: 34200, daysOpen: 6, kycVerified: false, closureFee: 500, lienExists: false },
    { id: 'CLR-2406', accountNo: 'SB2934810', holderName: 'Deepak Kulkarni', accountType: 'Savings', branch: 'Pune Camp', rm: 'Vijay More', requestDate: '2026-02-08', status: 'Rejected', reason: 'Dissatisfied', balance: 88000, daysOpen: 22, kycVerified: true, closureFee: 500, lienExists: false },
    { id: 'CLR-2407', accountNo: 'NR1029384', holderName: 'Sunita Rao', accountType: 'NRI', branch: 'MG Road', rm: 'Priya Nair', requestDate: '2026-02-25', status: 'Pending', reason: 'Relocation', balance: 1240000, daysOpen: 3, kycVerified: true, closureFee: 1000, lienExists: false },
    { id: 'CLR-2408', accountNo: 'JT8472910', holderName: 'Ramesh & Sunita Kumar', accountType: 'Joint', branch: 'Anna Nagar', rm: 'Ravi Sundaram', requestDate: '2026-02-12', status: 'Under Review', reason: 'Switching Bank', balance: 290000, daysOpen: 18, kycVerified: true, closureFee: 500, lienExists: true },
    { id: 'CLR-2409', accountNo: 'RD2847109', holderName: 'Arvind Shah', accountType: 'Recurring Deposit', branch: 'Satellite', rm: 'Hiral Patel', requestDate: '2026-02-19', status: 'Approved', reason: 'Other', balance: 180000, daysOpen: 9, kycVerified: true, closureFee: 250, lienExists: false },
    { id: 'CLR-2410', accountNo: 'CR5920183', holderName: 'Global Traders Ltd', accountType: 'Current', branch: 'Fort', rm: 'Ankit Shah', requestDate: '2026-02-06', status: 'Pending', reason: 'High Charges', balance: 4100000, daysOpen: 24, kycVerified: false, closureFee: 1000, lienExists: true },
    { id: 'CLR-2411', accountNo: 'SB6310928', holderName: 'Neha Sharma', accountType: 'Savings', branch: 'Indiranagar', rm: 'Kavya R', requestDate: '2026-02-27', status: 'Pending', reason: 'Switching Bank', balance: 56000, daysOpen: 1, kycVerified: true, closureFee: 500, lienExists: false },
    { id: 'CLR-2412', accountNo: 'SC1029384', holderName: 'Mohan Patel', accountType: 'Senior Citizen', branch: 'Matunga', rm: 'Vijay More', requestDate: '2026-02-15', status: 'Processed', reason: 'Deceased', balance: 0, daysOpen: 15, kycVerified: true, closureFee: 0, lienExists: false },
];

// ─── Charts Data ──────────────────────────────────────────────────────────────
const trendData = [
    { month: 'Sep', requests: 18, processed: 14, rejected: 2 },
    { month: 'Oct', requests: 22, processed: 17, rejected: 3 },
    { month: 'Nov', requests: 19, processed: 15, rejected: 2 },
    { month: 'Dec', requests: 28, processed: 21, rejected: 4 },
    { month: 'Jan', requests: 24, processed: 18, rejected: 3 },
    { month: 'Feb', requests: 31, processed: 23, rejected: 5 },
];

const reasonData = [
    { name: 'Switching Bank', value: 38, color: '#6366f1' },
    { name: 'High Charges', value: 22, color: '#f59e0b' },
    { name: 'Relocation', value: 18, color: '#10b981' },
    { name: 'Deceased', value: 10, color: '#ef4444' },
    { name: 'Other', value: 12, color: '#94a3b8' },
];

const balanceAtRisk = [
    { type: 'Savings', amount: 4.2 },
    { type: 'Current', amount: 12.8 },
    { type: 'FD', amount: 8.5 },
    { type: 'NRI', amount: 6.1 },
    { type: 'Joint', amount: 2.9 },
    { type: 'Other', amount: 1.4 },
];

// ─── Config ───────────────────────────────────────────────────────────────────
const STATUS_CFG: Record<Status, { dot: string; badge: string; icon: React.ReactNode }> = {
    'Pending': { dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <Clock size={11} /> },
    'Under Review': { dot: 'bg-sky-500', badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', icon: <Eye size={11} /> },
    'Approved': { dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <CheckCircle2 size={11} /> },
    'Rejected': { dot: 'bg-rose-500', badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', icon: <XCircle size={11} /> },
    'Processed': { dot: 'bg-indigo-500', badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', icon: <CheckCircle2 size={11} /> },
    'On Hold': { dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', icon: <AlertCircle size={11} /> },
};

const fade = (d = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.38, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any },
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
                    <span className="text-slate-500 dark:text-slate-400 capitalize">{p.dataKey}:</span>
                    <span className="font-bold text-slate-800 dark:text-white">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

// ─── SortTh ──────────────────────────────────────────────────────────────────
function SortTh({ col, sort, setSort, children }: { col: string; sort: { col: string; dir: 'asc' | 'desc' }; setSort: any; children: React.ReactNode }) {
    const active = sort.col === col;
    return (
        <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap group"
            onClick={() => setSort((s: any) => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}>
            <div className="flex items-center gap-1">
                {children}
                <span className={cn('transition-colors', active ? 'text-indigo-500' : 'text-slate-300 group-hover:text-slate-400')}>
                    {active && sort.dir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </span>
            </div>
        </th>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AccountClosureRequests() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('All');
    const [typeFilter, setTypeFilter] = useState<string>('All');
    const [sort, setSort] = useState<{ col: string; dir: 'asc' | 'desc' }>({ col: 'requestDate', dir: 'desc' });
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const statuses: string[] = ['All', 'Pending', 'Under Review', 'Approved', 'Rejected', 'Processed', 'On Hold'];
    const types: string[] = ['All', 'Savings', 'Current', 'Fixed Deposit', 'NRI', 'Joint', 'Salary', 'Recurring Deposit', 'Senior Citizen'];

    const filtered = useMemo(() => {
        let d = REQUESTS.filter(r => {
            const q = search.toLowerCase();
            const matchQ = !q || r.holderName.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.accountNo.toLowerCase().includes(q);
            const matchS = statusFilter === 'All' || r.status === statusFilter;
            const matchT = typeFilter === 'All' || r.accountType === typeFilter;
            return matchQ && matchS && matchT;
        });
        d.sort((a, b) => {
            let av: any = (a as any)[sort.col], bv: any = (b as any)[sort.col];
            if (typeof av === 'string') av = av.toLowerCase();
            if (typeof bv === 'string') bv = bv.toLowerCase();
            return sort.dir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
        return d;
    }, [search, statusFilter, typeFilter, sort]);

    const kpis = useMemo(() => ({
        total: REQUESTS.length,
        pending: REQUESTS.filter(r => r.status === 'Pending').length,
        processed: REQUESTS.filter(r => r.status === 'Processed').length,
        onHold: REQUESTS.filter(r => r.status === 'On Hold').length,
        balanceAtRisk: REQUESTS.filter(r => ['Pending', 'Under Review'].includes(r.status)).reduce((s, r) => s + r.balance, 0),
        withLien: REQUESTS.filter(r => r.lienExists).length,
        avgDays: Math.round(REQUESTS.reduce((s, r) => s + r.daysOpen, 0) / REQUESTS.length),
        approvalRate: Math.round((REQUESTS.filter(r => r.status === 'Approved' || r.status === 'Processed').length / REQUESTS.length) * 100),
    }), []);

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ────────────────────────────────────────────────────── */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Account Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
                            <FileX size={18} className="text-rose-600 dark:text-rose-400" />
                        </div>
                        Account Closure Requests
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        Manage and process account closure requests · {REQUESTS.length} total requests
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Export
                    </button>
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <RefreshCw size={13} /> Refresh
                    </button>
                </div>
            </div>

            {/* ── KPI Widgets ───────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Total Requests', value: kpis.total, sub: 'This month', icon: <FileX size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: '+12%', up: false },
                    { label: 'Pending Review', value: kpis.pending, sub: `${kpis.pending} need action`, icon: <Clock size={17} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', trend: '+3', up: false },
                    { label: 'Processed', value: kpis.processed, sub: 'Completed closures', icon: <CheckCircle2 size={17} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', trend: `${kpis.approvalRate}% rate`, up: true },
                    { label: 'Balance at Risk', value: fmt(kpis.balanceAtRisk), sub: 'Pending + Under Review', icon: <Banknote size={17} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', trend: 'High priority', up: false },
                    { label: 'On Hold', value: kpis.onHold, sub: 'Awaiting resolution', icon: <AlertCircle size={17} />, color: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', trend: 'SLA paused', up: false },
                    { label: 'With Lien', value: kpis.withLien, sub: 'Requires lien clearance', icon: <ShieldAlert size={17} />, color: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', trend: 'Legal review', up: false },
                    { label: 'Avg Processing', value: `${kpis.avgDays}d`, sub: 'Average days open', icon: <TrendingDown size={17} />, color: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', trend: '-2d vs last mo', up: true },
                    { label: 'Approval Rate', value: `${kpis.approvalRate}%`, sub: 'Approved / Total', icon: <Percent size={17} />, color: 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400', trend: '+4% MoM', up: true },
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

                {/* Trend Chart */}
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Monthly Closure Trends</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">Requests vs Processed vs Rejected (last 6 months)</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px]">
                            {[['#6366f1', 'Requests'], ['#10b981', 'Processed'], ['#ef4444', 'Rejected']].map(([c, l]) => (
                                <div key={l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-slate-400">{l}</span></div>
                            ))}
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={trendData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                            <defs>
                                <linearGradient id="gReq" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                                <linearGradient id="gPro" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.15} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<ChartTip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="requests" stroke="#6366f1" strokeWidth={2} fill="url(#gReq)" dot={{ r: 3, fill: '#6366f1' }} />
                            <Area isAnimationActive={false} type="monotone" dataKey="processed" stroke="#10b981" strokeWidth={2} fill="url(#gPro)" dot={{ r: 3, fill: '#10b981' }} />
                            <Line isAnimationActive={false} type="monotone" dataKey="rejected" stroke="#ef4444" strokeWidth={2} dot={{ r: 3, fill: '#ef4444' }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Reason Breakdown */}
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Closure Reasons</p>
                    <p className="text-[11px] text-slate-400 mb-4">Why customers are leaving</p>
                    <ResponsiveContainer width="100%" height={130}>
                        <PieChart>
                            <Pie isAnimationActive={false} data={reasonData} cx="50%" cy="50%" innerRadius={38} outerRadius={60} paddingAngle={3} dataKey="value">
                                {reasonData.map((r, i) => <Cell key={i} fill={r.color} />)}
                            </Pie>
                            <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-3">
                        {reasonData.map(r => (
                            <div key={r.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: r.color }} />
                                    <span className="text-[11px] text-slate-600 dark:text-slate-400">{r.name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-16 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full" style={{ width: `${r.value}%`, background: r.color }} />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-500">{r.value}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Balance at Risk Chart ──────────────────────────────────────── */}
            <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Balance at Risk by Account Type</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">Estimated funds pending closure approval (in Lakhs ₹)</p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-1 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 rounded-lg">
                        Total: {fmt(kpis.balanceAtRisk)}
                    </span>
                </div>
                <ResponsiveContainer width="100%" height={140}>
                    <BarChart data={balanceAtRisk} margin={{ top: 4, right: 4, left: -24, bottom: 0 }} barSize={32}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="type" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(v: any) => [`₹${v}L`, 'Balance']} />
                        <Bar isAnimationActive={false} dataKey="amount" radius={[6, 6, 0, 0]}>
                            {balanceAtRisk.map((_, i) => (
                                <Cell key={i} fill={['#6366f1', '#f59e0b', '#10b981', '#14b8a6', '#8b5cf6', '#94a3b8'][i]} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* ── Filters + Table ───────────────────────────────────────────── */}
            <div {...fade(0.16)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row items-center gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="relative flex-1 w-full sm:max-w-xs">
                        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search requests, holders, accounts..."
                            className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400/30 transition-all" />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400" />
                        {statuses.map(s => (
                            <button key={s} onClick={() => setStatusFilter(s)}
                                className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all',
                                    statusFilter === s ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-neutral-700')}>
                                {s}
                            </button>
                        ))}
                    </div>
                    <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
                        className="text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400/30 transition-all">
                        {types.map(t => <option key={t}>{t}</option>)}
                    </select>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap">{filtered.length} of {REQUESTS.length} results</span>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50/70 dark:bg-neutral-800/40">
                                <SortTh col="id" sort={sort} setSort={setSort}>Request ID</SortTh>
                                <SortTh col="holderName" sort={sort} setSort={setSort}>Account Holder</SortTh>
                                <SortTh col="accountType" sort={sort} setSort={setSort}>Type</SortTh>
                                <SortTh col="branch" sort={sort} setSort={setSort}>Branch</SortTh>
                                <SortTh col="requestDate" sort={sort} setSort={setSort}>Date</SortTh>
                                <SortTh col="reason" sort={sort} setSort={setSort}>Reason</SortTh>
                                <SortTh col="balance" sort={sort} setSort={setSort}>Balance</SortTh>
                                <SortTh col="daysOpen" sort={sort} setSort={setSort}>Days</SortTh>
                                <SortTh col="status" sort={sort} setSort={setSort}>Status</SortTh>
                                <th className="px-4 py-3" />
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {filtered.map((r, i) => {
                                    const st = STATUS_CFG[r.status];
                                    const isExp = expandedId === r.id;
                                    return (
                                        <React.Fragment key={r.id}>
                                            <tr
                                                onClick={() => setExpandedId(isExp ? null : r.id)}
                                                className={cn('border-b border-slate-50 dark:border-neutral-800/60 cursor-pointer transition-colors',
                                                    isExp ? 'bg-rose-50/40 dark:bg-rose-900/5' : 'hover:bg-slate-50/80 dark:hover:bg-neutral-800/30')}>
                                                <td className="px-4 py-3">
                                                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{r.id}</span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-black flex-shrink-0',
                                                            r.accountType === 'Current' ? 'bg-sky-500' : r.accountType === 'NRI' ? 'bg-teal-500' : 'bg-indigo-500')}>
                                                            {r.holderName.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                                                        </div>
                                                        <div>
                                                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">{r.holderName}</p>
                                                            <p className="text-[10px] text-slate-400">{r.accountNo}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">{r.accountType}</span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="text-[10px] text-slate-400 whitespace-nowrap">{r.branch}</span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="text-[10px] text-slate-500 dark:text-slate-400 whitespace-nowrap">{r.requestDate}</span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="text-[10px] text-slate-500 dark:text-slate-400">{r.reason}</span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={cn('text-xs font-bold', r.balance > 1000000 ? 'text-rose-600' : r.balance > 100000 ? 'text-amber-600' : 'text-slate-700 dark:text-slate-300')}>
                                                        {r.balance === 0 ? '—' : fmt(r.balance)}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={cn('text-xs font-bold', r.daysOpen > 14 ? 'text-rose-500' : r.daysOpen > 7 ? 'text-amber-500' : 'text-slate-600 dark:text-slate-300')}>
                                                        {r.daysOpen}d
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}>
                                                        <div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />{r.status}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <ChevronRight size={14} className={cn('text-slate-300 transition-transform', isExp && 'rotate-90 text-rose-500')} />
                                                </td>
                                            </tr>

                                            {/* Expanded Row */}
                                            <AnimatePresence>
                                                {isExp && (
                                                    <tr key={`exp-${r.id}`}>
                                                        <td colSpan={10} className="px-4 pb-4 pt-0 bg-rose-50/30 dark:bg-rose-900/5">
                                                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                                                                {[
                                                                    { label: 'Relationship Manager', value: r.rm },
                                                                    { label: 'KYC Verified', value: r.kycVerified ? '✅ Verified' : '❌ Pending' },
                                                                    { label: 'Closure Fee', value: r.closureFee === 0 ? 'Waived' : `₹${r.closureFee}` },
                                                                    { label: 'Lien Exists', value: r.lienExists ? '⚠️ Yes — Legal Hold' : 'No Lien' },
                                                                ].map(f => (
                                                                    <div key={f.label} className="bg-white dark:bg-neutral-900 rounded-xl p-3 border border-slate-100 dark:border-neutral-800 shadow-sm">
                                                                        <p className="text-[9px] text-slate-400 font-medium mb-1 uppercase tracking-wider">{f.label}</p>
                                                                        <p className="text-xs font-bold text-slate-800 dark:text-white">{f.value}</p>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                            {r.lienExists && (
                                                                <div className="mt-3 flex items-start gap-2 p-3 bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800 rounded-xl">
                                                                    <AlertTriangle size={13} className="text-orange-500 flex-shrink-0 mt-0.5" />
                                                                    <p className="text-[11px] text-orange-700 dark:text-orange-400">
                                                                        A legal lien exists on this account. Closure cannot proceed until the lien is resolved by the legal team.
                                                                    </p>
                                                                </div>
                                                            )}
                                                            {(r.status === 'Pending' || r.status === 'Under Review') && (
                                                                <div className="mt-3 flex items-center gap-2">
                                                                    <button className="px-4 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors flex items-center gap-1.5">
                                                                        <CheckCircle2 size={12} /> Approve Closure
                                                                    </button>
                                                                    <button className="px-4 py-2 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-600 text-white transition-colors flex items-center gap-1.5">
                                                                        <AlertCircle size={12} /> Put on Hold
                                                                    </button>
                                                                    <button className="px-4 py-2 text-xs font-bold rounded-xl bg-rose-500 hover:bg-rose-600 text-white transition-colors flex items-center gap-1.5">
                                                                        <XCircle size={12} /> Reject
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </td>
                                                    </tr>
                                                )}
                                            </AnimatePresence>
                                        </React.Fragment>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                    {filtered.length === 0 && (
                        <div className="py-16 text-center">
                            <FileX size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                            <p className="text-sm font-semibold text-slate-400">No closure requests found</p>
                            <p className="text-xs text-slate-300 dark:text-neutral-600 mt-1">Try adjusting your search or filters</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
