import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Shield, Search, Filter, Download, ChevronRight, ChevronDown, ChevronUp,
    AlertTriangle, CheckCircle2, Clock, TrendingUp, TrendingDown,
    DollarSign, Home, Car, Gem, BarChart3, FileWarning, RefreshCw, Activity
} from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

type ColType = 'Property' | 'Vehicle' | 'Gold' | 'FD/LIC' | 'Machinery' | 'Stocks/Debtors';
type ColStatus = 'Active' | 'Revaluation Due' | 'Insurance Expired' | 'SARFAESI Attached' | 'Released';
type LoanCat = 'Personal' | 'Home' | 'Auto' | 'Gold' | 'Business' | 'Education';

interface Collateral {
    id: string; loanNo: string; borrower: string; customerId: string; category: LoanCat;
    colType: ColType; status: ColStatus; collateralValue: number; loanOutstanding: number;
    ltv: number; lastValuationDate: string; nextValuationDate: string;
    insuranceExpiry: string; insured: boolean; branch: string; surveyorName: string;
    location: string; sarfaesiAttached: boolean;
}

const DATA: Collateral[] = [
    { id: 'C001', loanNo: 'FCB-HL-2021-0088', borrower: 'Rajan Mehta', customerId: 'CUS-10018', category: 'Home', colType: 'Property', status: 'Active', collateralValue: 9500000, loanOutstanding: 7240000, ltv: 76, lastValuationDate: 'Jan 2024', nextValuationDate: 'Jan 2026', insuranceExpiry: 'Mar 2026', insured: true, branch: 'Andheri East', surveyorName: 'K. Sharma & Co.', location: '14-B, Lokhandwala, Mumbai', sarfaesiAttached: false },
    { id: 'C002', loanNo: 'FCB-BL-2021-0177', borrower: 'Horizon Exports Ltd.', customerId: 'CUS-20066', category: 'Business', colType: 'Property', status: 'SARFAESI Attached', collateralValue: 5000000, loanOutstanding: 3600000, ltv: 72, lastValuationDate: 'Aug 2023', nextValuationDate: 'Aug 2025', insuranceExpiry: 'Jun 2025', insured: true, branch: 'Fort', surveyorName: 'ValuePro Pvt. Ltd.', location: 'Plot 22, MIDC, Thane', sarfaesiAttached: true },
    { id: 'C003', loanNo: 'FCB-AL-2022-0311', borrower: 'Kavita Nair', customerId: 'CUS-10093', category: 'Auto', colType: 'Vehicle', status: 'Active', collateralValue: 900000, loanOutstanding: 520000, ltv: 58, lastValuationDate: 'Oct 2023', nextValuationDate: 'Oct 2025', insuranceExpiry: 'Nov 2025', insured: true, branch: 'Mulund', surveyorName: 'AutoVal India', location: 'RC in Borrower Name', sarfaesiAttached: false },
    { id: 'C004', loanNo: 'FCB-GL-2024-0044', borrower: 'Priya Shah', customerId: 'CUS-10137', category: 'Gold', colType: 'Gold', status: 'Active', collateralValue: 520000, loanOutstanding: 380000, ltv: 73, lastValuationDate: 'Mar 2025', nextValuationDate: 'Sep 2025', insuranceExpiry: 'Mar 2026', insured: true, branch: 'Dadar', surveyorName: 'In-branch Valuation', location: 'Vault — Dadar Branch', sarfaesiAttached: false },
    { id: 'C005', loanNo: 'FCB-BL-2023-0099', borrower: 'Deepak Jain', customerId: 'CUS-10223', category: 'Business', colType: 'Stocks/Debtors', status: 'Revaluation Due', collateralValue: 3200000, loanOutstanding: 2800000, ltv: 88, lastValuationDate: 'Jun 2023', nextValuationDate: 'Jun 2024', insuranceExpiry: 'Dec 2025', insured: false, branch: 'Fort', surveyorName: '—', location: 'Borrower Warehouse, Kurla', sarfaesiAttached: false },
    { id: 'C006', loanNo: 'FCB-BL-OLD-0033', borrower: 'Dinesh Pawar', customerId: 'CUS-10344', category: 'Business', colType: 'Machinery', status: 'SARFAESI Attached', collateralValue: 1200000, loanOutstanding: 1400000, ltv: 117, lastValuationDate: 'Apr 2022', nextValuationDate: 'Apr 2024', insuranceExpiry: 'Feb 2025', insured: false, branch: 'Kurla', surveyorName: 'TechVal Pvt.', location: 'Factory, Bhiwandi', sarfaesiAttached: true },
    { id: 'C007', loanNo: 'FCB-AL-OLD-0014', borrower: 'Rakesh Verma', customerId: 'CUS-10311', category: 'Auto', colType: 'Vehicle', status: 'Insurance Expired', collateralValue: 600000, loanOutstanding: 680000, ltv: 113, lastValuationDate: 'Sep 2023', nextValuationDate: 'Mar 2025', insuranceExpiry: 'Jan 2025', insured: false, branch: 'Mulund', surveyorName: 'AutoVal India', location: 'RC in Borrower Name', sarfaesiAttached: false },
    { id: 'C008', loanNo: 'FCB-HL-2020-0011', borrower: 'Lakshmi Iyer', customerId: 'CUS-10256', category: 'Home', colType: 'Property', status: 'Active', collateralValue: 7800000, loanOutstanding: 4200000, ltv: 54, lastValuationDate: 'Nov 2023', nextValuationDate: 'Nov 2025', insuranceExpiry: 'Mar 2027', insured: true, branch: 'Thane', surveyorName: 'K. Sharma & Co.', location: 'Flat 4C, Hiranandani, Thane', sarfaesiAttached: false },
    { id: 'C009', loanNo: 'FCB-EL-2021-0099', borrower: 'Farhan Khan', customerId: 'CUS-30088', category: 'Education', colType: 'Property', status: 'Revaluation Due', collateralValue: 4000000, loanOutstanding: 3200000, ltv: 80, lastValuationDate: 'Mar 2022', nextValuationDate: 'Mar 2024', insuranceExpiry: 'Aug 2025', insured: true, branch: 'Bandra West', surveyorName: 'CityVal Assoc.', location: '8A, Turner Road, Bandra', sarfaesiAttached: false },
    { id: 'C010', loanNo: 'FCB-BL-2022-0144', borrower: 'Suresh Tiwari', customerId: 'CUS-10126', category: 'Business', colType: 'Stocks/Debtors', status: 'Active', collateralValue: 1500000, loanOutstanding: 1900000, ltv: 127, lastValuationDate: 'Dec 2024', nextValuationDate: 'Jun 2025', insuranceExpiry: 'Oct 2025', insured: true, branch: 'Kurla', surveyorName: 'StockAudit Pro', location: 'Warehouse, Turbhe', sarfaesiAttached: false },
    { id: 'C011', loanNo: 'FCB-HL-OLD-0002', borrower: 'Ganesh Patkar', customerId: 'CUS-10300', category: 'Home', colType: 'Property', status: 'SARFAESI Attached', collateralValue: 1800000, loanOutstanding: 2100000, ltv: 117, lastValuationDate: 'Nov 2022', nextValuationDate: 'Nov 2024', insuranceExpiry: 'Dec 2024', insured: false, branch: 'Dadar', surveyorName: 'ValuePro Pvt. Ltd.', location: 'Plot 9, Bhoiwada, Dadar', sarfaesiAttached: true },
    { id: 'C012', loanNo: 'FCB-HL-2022-0201', borrower: 'Nisha Singh', customerId: 'CUS-10388', category: 'Home', colType: 'Property', status: 'Released', collateralValue: 0, loanOutstanding: 0, ltv: 0, lastValuationDate: 'Jul 2023', nextValuationDate: '—', insuranceExpiry: '—', insured: false, branch: 'Powai', surveyorName: '—', location: 'NOC Issued', sarfaesiAttached: false },
];

const TYPE_COLORS: Record<ColType, string> = {
    'Property': '#0ea5e9', 'Vehicle': '#f59e0b', 'Gold': '#d97706',
    'FD/LIC': '#10b981', 'Machinery': '#6366f1', 'Stocks/Debtors': '#8b5cf6',
};
const STATUS_CFG: Record<ColStatus, { badge: string; dot: string }> = {
    'Active': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    'Revaluation Due': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    'Insurance Expired': { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500' },
    'SARFAESI Attached': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-600' },
    'Released': { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800', dot: 'bg-slate-400' },
};
const CAT_COLOR: Record<LoanCat, string> = {
    Personal: '#6366f1', Home: '#0ea5e9', Auto: '#f59e0b', Gold: '#d97706', Business: '#10b981', Education: '#8b5cf6',
};

const TYPE_PIE = (['Property', 'Vehicle', 'Gold', 'FD/LIC', 'Machinery', 'Stocks/Debtors'] as ColType[]).map(t => ({
    name: t, value: DATA.filter(c => c.colType === t).length, color: TYPE_COLORS[t],
})).filter(e => e.value > 0);

const LTV_DIST = [
    { range: '<60%', count: DATA.filter(c => c.ltv > 0 && c.ltv < 60).length, color: '#10b981' },
    { range: '60–75%', count: DATA.filter(c => c.ltv >= 60 && c.ltv < 75).length, color: '#0ea5e9' },
    { range: '75–90%', count: DATA.filter(c => c.ltv >= 75 && c.ltv < 90).length, color: '#f59e0b' },
    { range: '90–100%', count: DATA.filter(c => c.ltv >= 90 && c.ltv <= 100).length, color: '#f97316' },
    { range: '>100%', count: DATA.filter(c => c.ltv > 100).length, color: '#ef4444' },
];

const COV_TREND = [
    { month: 'Oct', secured: 88, unsecured: 12 }, { month: 'Nov', secured: 87, unsecured: 13 },
    { month: 'Dec', secured: 85, unsecured: 15 }, { month: 'Jan', secured: 86, unsecured: 14 },
    { month: 'Feb', secured: 84, unsecured: 16 }, { month: 'Mar', secured: 83, unsecured: 17 },
];

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const PAGE_SIZE = 8;

const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}
    </div>
);

export default function CollateralManagement({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState<ColType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<ColStatus | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof Collateral>('ltv');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);

    const filtered = useMemo(() => {
        let d = [...DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(c => c.borrower.toLowerCase().includes(q) || c.loanNo.toLowerCase().includes(q) || c.location.toLowerCase().includes(q)); }
        if (typeFilter !== 'All') d = d.filter(c => c.colType === typeFilter);
        if (statusFilter !== 'All') d = d.filter(c => c.status === statusFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, typeFilter, statusFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof Collateral) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('desc'); } setPage(1); };
    const SI = ({ k }: { k: keyof Collateral }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const active = DATA.filter(c => c.status === 'Active');
    const revalDue = DATA.filter(c => c.status === 'Revaluation Due');
    const insExpired = DATA.filter(c => c.status === 'Insurance Expired' || (!c.insured && c.status !== 'Released'));
    const sarfaesi = DATA.filter(c => c.sarfaesiAttached);
    const totalColVal = DATA.filter(c => c.status !== 'Released').reduce((s, c) => s + c.collateralValue, 0);
    const totalOs = DATA.filter(c => c.status !== 'Released').reduce((s, c) => s + c.loanOutstanding, 0);
    const overLTV = DATA.filter(c => c.ltv > 100).length;
    const avgLTV = Math.round(DATA.filter(c => c.ltv > 0).reduce((s, c) => s + c.ltv, 0) / DATA.filter(c => c.ltv > 0).length);

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-sky-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Collateral Management</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-700 flex items-center justify-center shadow-lg shadow-sky-200 dark:shadow-none">
                            <Shield size={16} className="text-white" />
                        </div>
                        Collateral Management
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{DATA.filter(c => c.status !== 'Released').length} active collaterals · {fmtL(totalColVal)} secured · avg LTV {avgLTV}% · {overLTV} over-LTV accounts</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 text-white shadow-sm transition-colors">
                        <RefreshCw size={13} /> Schedule Valuation
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* Status Strip (clickable) */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                    { s: 'Active' as ColStatus, val: active.length, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-900/30', icon: <CheckCircle2 size={15} className="text-emerald-500" /> },
                    { s: 'Revaluation Due' as ColStatus, val: revalDue.length, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100 dark:bg-amber-900/20 dark:border-amber-900/30', icon: <RefreshCw size={15} className="text-amber-500" /> },
                    { s: 'Insurance Expired' as ColStatus, val: insExpired.length, color: 'text-orange-600', bg: 'bg-orange-50 border-orange-100 dark:bg-orange-900/20 dark:border-orange-900/30', icon: <FileWarning size={15} className="text-orange-500" /> },
                    { s: 'SARFAESI Attached' as ColStatus, val: sarfaesi.length, color: 'text-red-600', bg: 'bg-red-50 border-red-100 dark:bg-red-900/20 dark:border-red-900/30', icon: <AlertTriangle size={15} className="text-red-500" /> },
                    { s: 'Released' as ColStatus, val: DATA.filter(c => c.status === 'Released').length, color: 'text-slate-500', bg: 'bg-slate-50 border-slate-100 dark:bg-neutral-800 dark:border-neutral-700', icon: <Shield size={15} className="text-slate-400" /> },
                ].map((k, i) => (
                    <div key={k.s} {...fd(i * 0.05)}
                        className={cn('rounded-2xl border p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow', k.bg, statusFilter === k.s && 'ring-2 ring-offset-1 ring-current')}
                        onClick={() => { setStatusFilter(statusFilter === k.s ? 'All' : k.s); setPage(1); }}>
                        <div><p className={cn('text-2xl font-black', k.color)}>{k.val}</p><p className="text-[10px] text-slate-400 mt-0.5">{k.s}</p></div>
                        {k.icon}
                    </div>
                ))}
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Collateral Value', val: fmtL(totalColVal), sub: 'All active securities', icon: <DollarSign size={18} />, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: 'Last valued 2024', up: true },
                    { label: 'Loan Outstanding', val: fmtL(totalOs), sub: 'Secured portfolio', icon: <BarChart3 size={18} />, c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: 'Against collateral', up: false },
                    { label: 'Avg. LTV Ratio', val: `${avgLTV}%`, sub: `${overLTV} accounts over 100%`, icon: <Activity size={18} />, c: overLTV > 0 ? 'text-red-600' : 'text-emerald-600', bg: overLTV > 0 ? 'bg-red-50 dark:bg-red-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20', trend: overLTV > 0 ? 'Over-LTV: top-up required' : 'Within policy', up: overLTV === 0 },
                    { label: 'Uninsured Collaterals', val: `${DATA.filter(c => !c.insured && c.status !== 'Released').length}`, sub: 'Insurance lapsed / missing', icon: <FileWarning size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', trend: 'Risk escalation required', up: false },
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

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* LTV Distribution */}
                <div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">LTV Distribution</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Accounts by loan-to-value bucket</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={LTV_DIST} margin={{ top: 5, right: 5, left: -16, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="range" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} />
                                <Tooltip formatter={(v, n) => [v, 'Accounts']} />
                                <Bar isAnimationActive={false} dataKey="count" name="Accounts" radius={[4, 4, 0, 0]} barSize={24}>
                                    {LTV_DIST.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-3 p-2.5 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                        <p className="text-[10px] text-red-600 font-semibold">⚠ {overLTV} accounts LTV &gt;100% — collateral top-up notice required</p>
                    </div>
                </div>

                {/* Type Pie */}
                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Collateral Type Mix</h3>
                    <p className="text-[11px] text-slate-400 mb-2">By count</p>
                    <div className="h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={TYPE_PIE} cx="50%" cy="50%" innerRadius={28} outerRadius={50} paddingAngle={3} dataKey="value">
                                    {TYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 mt-2">
                        {TYPE_PIE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-400 truncate">{e.name}</span>
                                <span className="text-[10px] font-bold ml-auto" style={{ color: e.color }}>{e.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Secured vs Unsecured Trend */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Secured Portfolio %</h3>
                    <p className="text-[11px] text-slate-400 mb-3">Collateral coverage trend</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={COV_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="secGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[75, 95]} tickFormatter={v => `${v}%`} />
                                <Tooltip formatter={(v) => [`${v}%`]} />
                                <Area isAnimationActive={false} type="monotone" dataKey="secured" name="Secured %" stroke="#0ea5e9" strokeWidth={2.5} fill="url(#secGrad)" dot={{ r: 3, fill: '#0ea5e9' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* LTV Gauge cards for over-LTV accounts */}
            {overLTV > 0 && (
                <div {...fd(0.20)}>
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
                        <AlertTriangle size={14} className="text-red-500" /> Over-LTV Accounts (Top-Up Notice Required)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {DATA.filter(c => c.ltv > 100).map((c, i) => (
                            <div key={c.id}
                                className="bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-900/30 p-4">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <p className="text-xs font-bold text-slate-800 dark:text-white">{c.borrower}</p>
                                        <p className="text-[10px] font-mono text-slate-400">{c.loanNo}</p>
                                    </div>
                                    <span className="text-2xl font-black text-red-600">{c.ltv}%</span>
                                </div>
                                <div className="h-2 bg-red-200 dark:bg-red-900/40 rounded-full overflow-hidden mb-2">
                                    <div className="h-full rounded-full bg-red-500" />
                                </div>
                                <div className="flex justify-between text-[10px] text-slate-500">
                                    <span>Outstanding: <strong className="text-red-600">{fmtL(c.loanOutstanding)}</strong></span>
                                    <span>Collateral: <strong className="text-slate-600 dark:text-slate-300">{fmtL(c.collateralValue)}</strong></span>
                                </div>
                                <p className="text-[9px] text-red-500 font-semibold mt-2">Shortfall: {fmtL(c.loanOutstanding - c.collateralValue)} — demand top-up / additional security</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Alerts */}
            <div {...fd(0.22)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${revalDue.length} collaterals overdue for revaluation — arrange empanelled valuer visit`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <RefreshCw size={14} className="text-amber-500 flex-shrink-0" /> },
                    { msg: `${DATA.filter(c => !c.insured && c.status !== 'Released').length} uninsured/lapsed insurance — notify borrower to renew immediately`, color: 'bg-orange-50 border-orange-200 dark:bg-orange-900/10 dark:border-orange-800', icon: <FileWarning size={14} className="text-orange-500 flex-shrink-0" /> },
                    { msg: `${sarfaesi.length} collaterals under SARFAESI — possession notice u/s 13(4) issued · court monitoring`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <AlertTriangle size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${overLTV} accounts LTV >100% — collateral shortfall detected · top-up or additional security required`, color: 'bg-rose-50 border-rose-200 dark:bg-rose-900/10 dark:border-rose-800', icon: <AlertTriangle size={14} className="text-rose-600 flex-shrink-0" /> },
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
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Collateral Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {DATA.length} · click status chips to filter</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Borrower / Loan / Location..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 w-48" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-sky-300 bg-sky-50 dark:bg-sky-900/20 text-sky-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                        {statusFilter !== 'All' && <button onClick={() => { setStatusFilter('All'); setPage(1); }} className="text-xs text-slate-500 hover:text-rose-600 px-2">✕ {statusFilter}</button>}
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                {[
                                    { label: 'Type', val: typeFilter, set: setTypeFilter, opts: ['All', 'Property', 'Vehicle', 'Gold', 'FD/LIC', 'Machinery', 'Stocks/Debtors'] },
                                    { label: 'Status', val: statusFilter, set: setStatusFilter, opts: ['All', 'Active', 'Revaluation Due', 'Insurance Expired', 'SARFAESI Attached', 'Released'] },
                                ].map(f => (
                                    <div key={f.label}>
                                        <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">{f.label}</label>
                                        <select value={f.val} onChange={e => { f.set(e.target.value as any); setPage(1); }}
                                            className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400/50">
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
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Loan No.', k: 'loanNo' as keyof Collateral },
                                    { label: 'Borrower', k: 'borrower' as keyof Collateral },
                                    { label: 'Collateral Type', k: 'colType' as keyof Collateral },
                                    { label: 'Status', k: 'status' as keyof Collateral },
                                    { label: 'Col. Value', k: 'collateralValue' as keyof Collateral },
                                    { label: 'Outstanding', k: 'loanOutstanding' as keyof Collateral },
                                    { label: 'LTV %', k: 'ltv' as keyof Collateral },
                                    { label: 'Last Valued', k: 'lastValuationDate' as keyof Collateral },
                                    { label: 'Next Valuation', k: 'nextValuationDate' as keyof Collateral },
                                    { label: 'Insurance', k: 'insuranceExpiry' as keyof Collateral },
                                    { label: 'Surveyor', k: 'surveyorName' as keyof Collateral },
                                    { label: 'Location', k: 'location' as keyof Collateral },
                                ].map(h => (
                                    <th key={h.label} onClick={() => doSort(h.k)}
                                        className="text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap cursor-pointer hover:text-slate-600 transition-colors select-none">
                                        <span className="flex items-center gap-1">{h.label}<SI k={h.k} /></span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((col, i) => {
                                const sc = STATUS_CFG[col.status];
                                const tc = TYPE_COLORS[col.colType];
                                const ltvColor = col.ltv > 100 ? 'text-red-700 font-black' : col.ltv > 80 ? 'text-amber-600 font-bold' : 'text-emerald-600 font-bold';
                                return (
                                    <tr key={col.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-sky-50/20 dark:hover:bg-sky-900/5 transition-colors">
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{col.loanNo}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{col.borrower}</p>
                                            <p className="text-[10px] text-slate-400">{col.branch}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="flex items-center gap-1.5">
                                                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: tc }} />
                                                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{col.colType}</span>
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{col.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-xs font-bold', col.collateralValue === 0 ? 'text-slate-400' : 'text-sky-600')}>{col.collateralValue === 0 ? '—' : fmtL(col.collateralValue)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-xs font-semibold', col.loanOutstanding === 0 ? 'text-emerald-600' : 'text-slate-700 dark:text-slate-300')}>{col.loanOutstanding === 0 ? '✓ Closed' : fmtL(col.loanOutstanding)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            {col.ltv > 0 ? (
                                                <div>
                                                    <span className={cn('text-xs tabular-nums', ltvColor)}>{col.ltv}%</span>
                                                    <div className="w-14 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                        <div className="h-full rounded-full" style={{ background: col.ltv > 100 ? '#ef4444' : col.ltv > 80 ? '#f59e0b' : '#10b981' }} />
                                                    </div>
                                                </div>
                                            ) : <span className="text-[10px] text-slate-400">—</span>}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{col.lastValuationDate}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold', col.status === 'Revaluation Due' ? 'text-amber-600' : 'text-slate-500 dark:text-slate-400')}>
                                                {col.nextValuationDate}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold', !col.insured && col.status !== 'Released' ? 'text-red-600' : 'text-slate-500 dark:text-slate-400')}>
                                                {col.insured ? col.insuranceExpiry : <span className="text-red-600">Not Insured</span>}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{col.surveyorName}</span></td>
                                        <td className="py-3.5 pl-5 pr-5 max-w-[160px]"><span className="text-[10px] text-slate-500 dark:text-slate-400 truncate block">{col.location}</span></td>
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
                                <button key={p} onClick={() => setPage(p)} className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-sky-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>{p}</button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40">Next →</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
