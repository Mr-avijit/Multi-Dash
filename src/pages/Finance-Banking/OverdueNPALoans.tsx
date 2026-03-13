import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    AlertTriangle, Search, Filter, Download, ChevronRight, ChevronDown, ChevronUp,
    Clock, TrendingUp, TrendingDown, XCircle, AlertCircle, Shield,
    DollarSign, Activity, Gavel, FileWarning, Eye, Users, RefreshCw
} from 'lucide-react';
import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';

type NPAClass = 'SMA-0' | 'SMA-1' | 'SMA-2' | 'Sub-Standard' | 'Doubtful' | 'Loss';
type LoanCat = 'Personal' | 'Home' | 'Auto' | 'Gold' | 'Business' | 'Education';
type Action = 'Reminder Sent' | 'Legal Notice' | 'SARFAESI' | 'OTS Offered' | 'Lok Adalat' | 'Recovery Agent' | 'None';

interface NPALoan {
    id: string; loanNo: string; borrower: string; customerId: string;
    category: LoanCat; npaClass: NPAClass; overdueDays: number;
    outstanding: number; provision: number; collateral: string; collateralValue: number;
    action: Action; lastActionDate: string; assignedOfficer: string; branch: string;
    recoveryExpected: number; dueDate: string; rate: string;
}

const NPA_DATA: NPALoan[] = [
    { id: 'N001', loanNo: 'FCB-BL-2021-0177', borrower: 'Horizon Exports Ltd.', customerId: 'CUS-20066', category: 'Business', npaClass: 'Doubtful', overdueDays: 145, outstanding: 3600000, provision: 1800000, collateral: 'Property', collateralValue: 5000000, action: 'SARFAESI', lastActionDate: '15 Feb 2025', assignedOfficer: 'Anjali Rao', branch: 'Fort', recoveryExpected: 3200000, dueDate: '01 Jul 2024', rate: '14.5%' },
    { id: 'N002', loanNo: 'FCB-EL-2021-0099', borrower: 'Farhan Khan', customerId: 'CUS-30088', category: 'Education', npaClass: 'Sub-Standard', overdueDays: 210, outstanding: 3200000, provision: 640000, collateral: 'Property', collateralValue: 4000000, action: 'Legal Notice', lastActionDate: '01 Feb 2025', assignedOfficer: 'Ramesh Iyer', branch: 'Bandra West', recoveryExpected: 2800000, dueDate: '01 Feb 2024', rate: '11.0%' },
    { id: 'N003', loanNo: 'FCB-PL-2023-0187', borrower: 'Smita Kulkarni', customerId: 'CUS-10034', category: 'Personal', npaClass: 'SMA-2', overdueDays: 58, outstanding: 226800, provision: 22680, collateral: 'None', collateralValue: 0, action: 'Reminder Sent', lastActionDate: '28 Feb 2025', assignedOfficer: 'Priya Desai', branch: 'Borivali', recoveryExpected: 200000, dueDate: '25 Jan 2025', rate: '15.5%' },
    { id: 'N004', loanNo: 'FCB-BL-2023-0099', borrower: 'Deepak Jain', customerId: 'CUS-10223', category: 'Business', npaClass: 'SMA-1', overdueDays: 42, outstanding: 2800000, provision: 140000, collateral: 'Stock + Debtors', collateralValue: 3200000, action: 'Recovery Agent', lastActionDate: '03 Mar 2025', assignedOfficer: 'Arun Mehta', branch: 'Fort', recoveryExpected: 2600000, dueDate: '20 Jan 2025', rate: '13.0%' },
    { id: 'N005', loanNo: 'FCB-BL-2022-0144', borrower: 'Suresh Tiwari', customerId: 'CUS-10126', category: 'Business', npaClass: 'SMA-2', overdueDays: 30, outstanding: 1900000, provision: 95000, collateral: 'Stock', collateralValue: 1500000, action: 'OTS Offered', lastActionDate: '25 Feb 2025', assignedOfficer: 'Anjali Rao', branch: 'Kurla', recoveryExpected: 1600000, dueDate: '01 Feb 2025', rate: '15.0%' },
    { id: 'N006', loanNo: 'FCB-HL-OLD-0002', borrower: 'Ganesh Patkar', customerId: 'CUS-10300', category: 'Home', npaClass: 'Loss', overdueDays: 420, outstanding: 2100000, provision: 2100000, collateral: 'Property', collateralValue: 1800000, action: 'SARFAESI', lastActionDate: '10 Jan 2025', assignedOfficer: 'Suresh Patil', branch: 'Dadar', recoveryExpected: 1800000, dueDate: '01 Jan 2023', rate: '12.0%' },
    { id: 'N007', loanNo: 'FCB-AL-OLD-0014', borrower: 'Rakesh Verma', customerId: 'CUS-10311', category: 'Auto', npaClass: 'Doubtful', overdueDays: 180, outstanding: 680000, provision: 340000, collateral: 'Vehicle', collateralValue: 600000, action: 'Lok Adalat', lastActionDate: '20 Feb 2025', assignedOfficer: 'Meera Joshi', branch: 'Mulund', recoveryExpected: 580000, dueDate: '01 Sep 2024', rate: '13.5%' },
    { id: 'N008', loanNo: 'FCB-PL-OLD-0018', borrower: 'Kavya Singh', customerId: 'CUS-10322', category: 'Personal', npaClass: 'SMA-0', overdueDays: 15, outstanding: 180000, provision: 9000, collateral: 'None', collateralValue: 0, action: 'Reminder Sent', lastActionDate: '03 Mar 2025', assignedOfficer: 'Meera Joshi', branch: 'Bandra West', recoveryExpected: 175000, dueDate: '18 Feb 2025', rate: '16.0%' },
    { id: 'N009', loanNo: 'FCB-GL-OLD-0020', borrower: 'Ramesh Bose', customerId: 'CUS-10333', category: 'Gold', npaClass: 'SMA-1', overdueDays: 38, outstanding: 420000, provision: 21000, collateral: 'Gold Ornaments', collateralValue: 480000, action: 'Recovery Agent', lastActionDate: '01 Mar 2025', assignedOfficer: 'Sonal Rao', branch: 'Fort', recoveryExpected: 400000, dueDate: '25 Jan 2025', rate: '14.0%' },
    { id: 'N010', loanNo: 'FCB-BL-OLD-0033', borrower: 'Dinesh Pawar', customerId: 'CUS-10344', category: 'Business', npaClass: 'Sub-Standard', overdueDays: 120, outstanding: 1400000, provision: 280000, collateral: 'Machinery', collateralValue: 1200000, action: 'Legal Notice', lastActionDate: '05 Feb 2025', assignedOfficer: 'Arun Mehta', branch: 'Kurla', recoveryExpected: 1100000, dueDate: '01 Nov 2024', rate: '14.5%' },
];

const NPA_TREND = [
    { month: 'Oct', npa: 8.2, overdue: 11.4 },
    { month: 'Nov', npa: 8.8, overdue: 12.1 },
    { month: 'Dec', npa: 9.4, overdue: 13.0 },
    { month: 'Jan', npa: 8.9, overdue: 12.4 },
    { month: 'Feb', npa: 8.5, overdue: 11.8 },
    { month: 'Mar', npa: 8.1, overdue: 11.2 },
];
const AGING_DATA = [
    { bucket: '1-30d', count: 2, amount: 407, color: '#f59e0b' },
    { bucket: '31-60d', count: 3, amount: 491, color: '#f97316' },
    { bucket: '61-90d', count: 1, amount: 227, color: '#ef4444' },
    { bucket: '91-180d', count: 2, amount: 420, color: '#dc2626' },
    { bucket: '180d+', count: 2, amount: 573, color: '#7f1d1d' },
];
const CAT_NPA = [
    { cat: 'Business', count: 4, amt: NPA_DATA.filter(n => n.category === 'Business').reduce((s, n) => s + n.outstanding, 0), color: '#10b981' },
    { cat: 'Personal', count: 2, amt: NPA_DATA.filter(n => n.category === 'Personal').reduce((s, n) => s + n.outstanding, 0), color: '#6366f1' },
    { cat: 'Education', count: 1, amt: NPA_DATA.filter(n => n.category === 'Education').reduce((s, n) => s + n.outstanding, 0), color: '#8b5cf6' },
    { cat: 'Home', count: 1, amt: NPA_DATA.filter(n => n.category === 'Home').reduce((s, n) => s + n.outstanding, 0), color: '#0ea5e9' },
    { cat: 'Auto', count: 1, amt: NPA_DATA.filter(n => n.category === 'Auto').reduce((s, n) => s + n.outstanding, 0), color: '#f59e0b' },
    { cat: 'Gold', count: 1, amt: NPA_DATA.filter(n => n.category === 'Gold').reduce((s, n) => s + n.outstanding, 0), color: '#d97706' },
];

const NPA_CLASS_CFG: Record<NPAClass, { badge: string; order: number; provPct: string }> = {
    'SMA-0': { badge: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400', order: 1, provPct: '5%' },
    'SMA-1': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', order: 2, provPct: '5%' },
    'SMA-2': { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', order: 3, provPct: '5%' },
    'Sub-Standard': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', order: 4, provPct: '20%' },
    'Doubtful': { badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/20 dark:text-rose-400', order: 5, provPct: '50%' },
    'Loss': { badge: 'bg-slate-800 text-white dark:bg-slate-700', order: 6, provPct: '100%' },
};
const ACTION_CFG: Record<Action, { badge: string }> = {
    'None': { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800' },
    'Reminder Sent': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' },
    'Legal Notice': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
    'SARFAESI': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' },
    'OTS Offered': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Lok Adalat': { badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400' },
    'Recovery Agent': { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' },
};
const CAT_COLOR: Record<LoanCat, string> = {
    Personal: '#6366f1', Home: '#0ea5e9', Auto: '#f59e0b',
    Gold: '#d97706', Business: '#10b981', Education: '#8b5cf6',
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

export default function OverdueNPALoans({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState<LoanCat | 'All'>('All');
    const [classFilter, setClassFilter] = useState<NPAClass | 'All'>('All');
    const [actionFilter, setActionFilter] = useState<Action | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof NPALoan>('overdueDays');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);

    const filtered = useMemo(() => {
        let d = [...NPA_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(n => n.borrower.toLowerCase().includes(q) || n.loanNo.toLowerCase().includes(q)); }
        if (catFilter !== 'All') d = d.filter(n => n.category === catFilter);
        if (classFilter !== 'All') d = d.filter(n => n.npaClass === classFilter);
        if (actionFilter !== 'All') d = d.filter(n => n.action === actionFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, catFilter, classFilter, actionFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof NPALoan) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('desc'); } setPage(1); };
    const SI = ({ k }: { k: keyof NPALoan }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const totalOutstanding = NPA_DATA.reduce((s, n) => s + n.outstanding, 0);
    const totalProvision = NPA_DATA.reduce((s, n) => s + n.provision, 0);
    const totalCollateral = NPA_DATA.reduce((s, n) => s + n.collateralValue, 0);
    const totalRecoveryExp = NPA_DATA.reduce((s, n) => s + n.recoveryExpected, 0);
    const trueNPA = NPA_DATA.filter(n => ['Sub-Standard', 'Doubtful', 'Loss'].includes(n.npaClass));
    const smaAccounts = NPA_DATA.filter(n => n.npaClass.startsWith('SMA'));
    const sarfaesi = NPA_DATA.filter(n => n.action === 'SARFAESI');
    const coverageRatio = Math.round((totalProvision / totalOutstanding) * 100);

    const CLASS_SUMMARY = (['SMA-0', 'SMA-1', 'SMA-2', 'Sub-Standard', 'Doubtful', 'Loss'] as NPAClass[]).map(c => ({
        cls: c, count: NPA_DATA.filter(n => n.npaClass === c).length,
        amt: NPA_DATA.filter(n => n.npaClass === c).reduce((s, n) => s + n.outstanding, 0),
        cfg: NPA_CLASS_CFG[c],
    }));

    return (
        <div className="space-y-6 pb-10">

            {/* Header — red tone */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-red-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Overdue / NPA Loans</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-rose-700 flex items-center justify-center shadow-lg shadow-red-200 dark:shadow-none">
                            <AlertTriangle size={16} className="text-white" />
                        </div>
                        Overdue / NPA Loans
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{NPA_DATA.length} accounts · {trueNPA.length} classified NPA · {fmtL(totalOutstanding)} at risk · {smaAccounts.length} SMA watchlist</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-red-600 hover:bg-red-700 text-white shadow-sm transition-colors">
                        <Gavel size={13} /> Initiate SARFAESI
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* NPA Classification Strip */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {CLASS_SUMMARY.map((c, i) => (
                    <div key={c.cls} {...fd(i * 0.05)}
                        className={cn('rounded-2xl border p-3.5 cursor-pointer hover:shadow-md transition-all', classFilter === c.cls ? 'ring-2 ring-red-400 ring-offset-1' : 'border-slate-100 dark:border-neutral-800')}
                        style={{ background: c.cls === 'Loss' ? '#1e293b' : undefined }}
                        onClick={() => { setClassFilter(classFilter === c.cls ? 'All' : c.cls); setPage(1); }}>
                        <p className={cn('text-[9px] font-bold uppercase tracking-wider mb-1', c.cls === 'Loss' ? 'text-slate-400' : 'text-slate-500')}>{c.cls}</p>
                        <p className={cn('text-2xl font-black', c.cls === 'Loss' ? 'text-white' : c.cls === 'SMA-0' ? 'text-yellow-600' : c.cls === 'SMA-1' ? 'text-amber-600' : c.cls === 'SMA-2' ? 'text-orange-600' : c.cls === 'Sub-Standard' ? 'text-red-600' : c.cls === 'Doubtful' ? 'text-rose-700' : 'text-white')}>{c.count}</p>
                        <p className={cn('text-[9px] mt-1 font-medium', c.cls === 'Loss' ? 'text-slate-400' : 'text-slate-400')}>{fmtL(c.amt)}</p>
                        <p className={cn('text-[9px] mt-0.5 font-semibold', c.cls === 'Loss' ? 'text-red-400' : 'text-slate-400')}>Prov: {c.cfg.provPct}</p>
                    </div>
                ))}
            </div>

            {/* KPI Row 1 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Gross NPA', val: fmtL(trueNPA.reduce((s, n) => s + n.outstanding, 0)), sub: `${trueNPA.length} classified NPA accounts`, icon: <XCircle size={18} />, c: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20', trend: 'RBI reporting required', up: false },
                    { label: 'Total Provision', val: fmtL(totalProvision), sub: `${coverageRatio}% PCR (provision coverage)`, icon: <Shield size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', trend: 'RBI min 70% req', up: true },
                    { label: 'Total Collateral', val: fmtL(totalCollateral), sub: 'Secured NPA coverage', icon: <DollarSign size={18} />, c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: 'Property + Vehicle + Gold', up: true },
                    { label: 'Recovery Expected', val: fmtL(totalRecoveryExp), sub: `${Math.round((totalRecoveryExp / totalOutstanding) * 100)}% of outstanding`, icon: <TrendingUp size={18} />, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: 'SARFAESI + OTS pipeline', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.c}>{k.icon}</span></div>
                        <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                            <p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5 leading-tight">{k.val}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                            <div className={cn('flex items-center gap-1 mt-1.5 text-[10px] font-semibold', k.up ? 'text-emerald-600' : 'text-red-500')}>
                                {k.up ? <TrendingUp size={10} /> : <AlertCircle size={10} />} {k.trend}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* KPI Row 2 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'SMA Watchlist', val: `${smaAccounts.length}`, sub: 'Pre-NPA early warning', color: 'text-amber-600' },
                    { label: 'SARFAESI Initiated', val: `${sarfaesi.length}`, sub: 'Action u/s 13(4)', color: 'text-red-600' },
                    { label: 'Coverage Ratio', val: `${coverageRatio}%`, sub: `Provisions vs NPA outstanding`, color: coverageRatio >= 70 ? 'text-emerald-600' : 'text-red-600' },
                    { label: 'Worst DPD', val: `${Math.max(...NPA_DATA.map(n => n.overdueDays))}d`, sub: 'Days past due (max)', color: 'text-red-700' },
                ].map((k, i) => (
                    <div key={k.label} {...fd(0.12 + i * 0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                        <p className={cn('text-2xl font-black mt-1', k.color)}>{k.val}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* NPA Trend */}
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="mb-4">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">NPA & Overdue Trend (%)</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">Portfolio NPA rate vs gross overdue — last 6 months</p>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={NPA_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="npaG" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="overdueG" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[7, 14]} tickFormatter={v => `${v}%`} />
                                <Tooltip content={<Tip />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="npa" name="NPA Rate" stroke="#ef4444" strokeWidth={2.5} fill="url(#npaG)" dot={{ r: 3, fill: '#ef4444' }} />
                                <Area isAnimationActive={false} type="monotone" dataKey="overdue" name="Overdue Rate" stroke="#f97316" strokeWidth={2} fill="url(#overdueG)" dot={{ r: 3, fill: '#f97316' }} strokeDasharray="4 2" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-2 text-[10px] text-slate-400">
                        <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-red-500 inline-block rounded" />NPA Rate</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-orange-500 inline-block rounded border-dashed" />Overdue Rate</span>
                        <span className="flex items-center gap-1.5 ml-auto text-emerald-600 font-semibold">✓ Improving trend Mar 2025</span>
                    </div>
                </div>

                {/* Aging Buckets */}
                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Aging Buckets</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Days past due exposure (₹L)</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={AGING_DATA} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }}>
                                <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <YAxis dataKey="bucket" type="category" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={40} />
                                <Tooltip formatter={(v) => [`₹${v}L`, 'Amount']} />
                                <Bar isAnimationActive={false} dataKey="amount" radius={[0, 4, 4, 0]} barSize={14}>
                                    {AGING_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-3 space-y-1">
                        {AGING_DATA.map(a => (
                            <div key={a.bucket} className="flex items-center justify-between">
                                <span className="flex items-center gap-1.5 text-[10px] text-slate-500"><span className="w-2 h-2 rounded-full" style={{ background: a.color }} />{a.bucket}</span>
                                <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{a.count} loans</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Category NPA breakdown */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">NPA by Loan Category</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Outstanding amount breakdown</p>
                    <div className="space-y-3">
                        {CAT_NPA.sort((a, b) => b.amt - a.amt).map(c => (
                            <div key={c.cat}>
                                <div className="flex justify-between mb-1.5">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{c.cat}</span>
                                    <span className="text-xs font-black" style={{ color: c.color }}>{fmtL(c.amt)} <span className="text-slate-400 font-normal text-[10px]">({c.count})</span></span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: c.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Provision Coverage */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Provision Coverage</h3>
                    <p className="text-[11px] text-slate-400 mb-4">RBI minimum 70% PCR requirement</p>
                    <div className="flex items-center justify-center mb-4">
                        <div className="relative w-28 h-28">
                            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="12" />
                                <circle cx="50" cy="50" r="40" fill="none"
                                    stroke={coverageRatio >= 70 ? '#10b981' : '#ef4444'} strokeWidth="12"
                                    strokeLinecap="round"
                                    strokeDasharray={`${2 * Math.PI * 40}`} />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className={cn('text-2xl font-black', coverageRatio >= 70 ? 'text-emerald-600' : 'text-red-600')}>{coverageRatio}%</span>
                                <span className="text-[9px] text-slate-400">PCR</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        {[
                            { label: 'NPA Outstanding', val: fmtL(totalOutstanding), color: 'text-red-600' },
                            { label: 'Total Provision', val: fmtL(totalProvision), color: 'text-amber-600' },
                        ].map(r => (
                            <div key={r.label} className="p-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800 text-center">
                                <p className="text-[9px] text-slate-400">{r.label}</p>
                                <p className={cn('text-xs font-black mt-0.5', r.color)}>{r.val}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-[10px] text-center mt-3 text-slate-400">
                        {coverageRatio >= 70 ? <span className="text-emerald-600 font-semibold">✓ PCR compliant (RBI ≥ 70%)</span> : <span className="text-red-600 font-semibold">⚠ Below RBI threshold — increase provisions</span>}
                    </p>
                </div>

                {/* Recovery Actions */}
                <div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Recovery Actions</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Active resolution strategies</p>
                    <div className="space-y-2.5">
                        {(['SARFAESI', 'Legal Notice', 'OTS Offered', 'Lok Adalat', 'Recovery Agent', 'Reminder Sent'] as Action[]).map(a => {
                            const count = NPA_DATA.filter(n => n.action === a).length;
                            if (count === 0) return null;
                            return (
                                <div key={a} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800 hover:bg-red-50/50 dark:hover:bg-red-900/10 transition-colors">
                                    <div className="flex items-center gap-2">
                                        {a === 'SARFAESI' && <Gavel size={12} className="text-red-600" />}
                                        {a === 'Legal Notice' && <FileWarning size={12} className="text-amber-600" />}
                                        {a === 'OTS Offered' && <RefreshCw size={12} className="text-emerald-600" />}
                                        {a === 'Lok Adalat' && <Users size={12} className="text-violet-600" />}
                                        {a === 'Recovery Agent' && <Eye size={12} className="text-orange-600" />}
                                        {a === 'Reminder Sent' && <AlertCircle size={12} className="text-blue-600" />}
                                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a}</span>
                                    </div>
                                    <span className={cn('text-[10px] font-black px-2 py-0.5 rounded-full', ACTION_CFG[a].badge)}>{count} loans</span>
                                </div>
                            );
                        }).filter(Boolean)}
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div {...fd(0.24)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${trueNPA.filter(n => n.npaClass === 'Loss').length} Loss category NPA — 100% provision mandatory · write-off consideration`, color: 'bg-slate-800 border-slate-700 text-slate-300', icon: <XCircle size={14} className="text-red-400 flex-shrink-0" /> },
                    { msg: `${sarfaesi.length} SARFAESI action initiated · 60-day notice period applies · attach collateral`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <Gavel size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${NPA_DATA.filter(n => n.action === 'OTS Offered').length} OTS (One Time Settlement) offered · board approval needed >₹1Cr`, color: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800', icon: <RefreshCw size={14} className="text-emerald-500 flex-shrink-0" /> },
                    { msg: `${smaAccounts.length} SMA accounts — pre-NPA watchlist · intervene now to prevent downgrade`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <AlertTriangle size={14} className="text-amber-500 flex-shrink-0" /> },
                ].map((a, i) => (
                    <div key={i} className={cn('flex items-start gap-2.5 p-3 rounded-xl border text-xs', a.color)}>
                        {a.icon}<span>{a.msg}</span>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">NPA & Overdue Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {NPA_DATA.length} accounts · click classification chips to filter</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Borrower / Loan No..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/50 w-44" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-red-300 bg-red-50 dark:bg-red-900/20 text-red-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                        {classFilter !== 'All' && <button onClick={() => { setClassFilter('All'); setPage(1); }} className="text-xs text-slate-500 hover:text-rose-600 px-2">✕ {classFilter}</button>}
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden border-b border-slate-100 dark:border-neutral-800"
                        >
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                {[
                                    { label: 'Category', val: catFilter, set: setCatFilter, opts: ['All', 'Personal', 'Home', 'Auto', 'Gold', 'Business', 'Education'] },
                                    { label: 'NPA Class', val: classFilter, set: setClassFilter, opts: ['All', 'SMA-0', 'SMA-1', 'SMA-2', 'Sub-Standard', 'Doubtful', 'Loss'] },
                                    { label: 'Action', val: actionFilter, set: setActionFilter, opts: ['All', 'Reminder Sent', 'Legal Notice', 'SARFAESI', 'OTS Offered', 'Lok Adalat', 'Recovery Agent', 'None'] },
                                ].map(f => (
                                    <div key={f.label}>
                                        <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">{f.label}</label>
                                        <select value={f.val} onChange={e => { f.set(e.target.value as any); setPage(1); }}
                                            className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-400/50">
                                            {f.opts.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                ))}
                                <button onClick={() => { setCatFilter('All'); setClassFilter('All'); setActionFilter('All'); setSearch(''); setPage(1); }} className="self-end px-3 py-2 text-xs text-slate-500 hover:text-rose-600 transition-colors">Clear</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1150px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Loan No.', k: 'loanNo' as keyof NPALoan },
                                    { label: 'Borrower', k: 'borrower' as keyof NPALoan },
                                    { label: 'Category', k: 'category' as keyof NPALoan },
                                    { label: 'NPA Class', k: 'npaClass' as keyof NPALoan },
                                    { label: 'DPD', k: 'overdueDays' as keyof NPALoan },
                                    { label: 'Outstanding', k: 'outstanding' as keyof NPALoan },
                                    { label: 'Provision', k: 'provision' as keyof NPALoan },
                                    { label: 'Collateral', k: 'collateral' as keyof NPALoan },
                                    { label: 'Coll. Value', k: 'collateralValue' as keyof NPALoan },
                                    { label: 'Recovery Exp.', k: 'recoveryExpected' as keyof NPALoan },
                                    { label: 'Action', k: 'action' as keyof NPALoan },
                                    { label: 'Officer', k: 'assignedOfficer' as keyof NPALoan },
                                ].map(h => (
                                    <th key={h.label} onClick={() => doSort(h.k)}
                                        className="text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap cursor-pointer hover:text-slate-600 transition-colors select-none">
                                        <span className="flex items-center gap-1">{h.label}<SI k={h.k} /></span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((loan, i) => {
                                const nc = NPA_CLASS_CFG[loan.npaClass];
                                const ac = ACTION_CFG[loan.action];
                                const catColor = CAT_COLOR[loan.category];
                                const recovPct = Math.round((loan.recoveryExpected / loan.outstanding) * 100);
                                return (
                                    <tr key={loan.id}
                                        className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-red-50/20 dark:hover:bg-red-900/5 transition-colors', loan.npaClass === 'Loss' && 'bg-slate-900/5 dark:bg-slate-800/20')}>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{loan.loanNo}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{loan.borrower}</p>
                                            <p className="text-[10px] text-slate-400">{loan.branch} · {loan.rate}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="flex items-center gap-1.5">
                                                <span className="w-2 h-2 rounded-full" style={{ background: catColor }} />
                                                <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">{loan.category}</span>
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full', nc.badge)}>{loan.npaClass}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-xs font-black tabular-nums', loan.overdueDays > 90 ? 'text-red-700' : loan.overdueDays > 30 ? 'text-red-500' : 'text-amber-600')}>{loan.overdueDays}d</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-red-600">{fmtL(loan.outstanding)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <div>
                                                <span className="text-xs font-semibold text-amber-600">{fmtL(loan.provision)}</span>
                                                <div className="text-[9px] text-slate-400">{nc.provPct} req.</div>
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-600 dark:text-slate-400">{loan.collateral}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-xs font-semibold', loan.collateralValue >= loan.outstanding ? 'text-emerald-600' : 'text-amber-600')}>
                                                {loan.collateralValue > 0 ? fmtL(loan.collateralValue) : '—'}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <div>
                                                <span className="text-xs font-semibold text-indigo-600">{fmtL(loan.recoveryExpected)}</span>
                                                <div className="w-16 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${recovPct}%` }} />
                                                </div>
                                                <div className="text-[9px] text-slate-400">{recovPct}% of outstanding</div>
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', ac.badge)}>{loan.action}</span></td>
                                        <td className="py-3.5 pl-5 pr-5"><span className="text-[10px] text-slate-500 dark:text-slate-400">{loan.assignedOfficer}</span></td>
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
                                <button key={p} onClick={() => setPage(p)} className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-red-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>{p}</button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">Next →</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
