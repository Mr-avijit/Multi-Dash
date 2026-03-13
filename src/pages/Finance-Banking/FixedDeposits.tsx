import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { DollarSign, Search, Filter, Download, ChevronRight, ChevronDown, ChevronUp, Clock, TrendingUp, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import FDOpeningWizard from './FDOpeningWizard';
import FDDetailView from './FDDetailView';

type FDStatus = 'Active' | 'Matured' | 'Premature Closure' | 'Renewed';
interface FD { id: string; fdNo: string; customer: string; customerId: string; principal: number; rate: number; tenure: string; tenureMonths: number; startDate: string; maturityDate: string; maturityAmount: number; status: FDStatus; type: 'Cumulative' | 'Non-Cumulative'; branch: string; nominee: string; autoRenew: boolean; }

const FD_DATA: FD[] = [
    { id: 'F001', fdNo: 'FD-2023-ANE-0011', customer: 'Rajan Mehta', customerId: 'CUS-10018', principal: 500000, rate: 7.8, tenure: '24M', tenureMonths: 24, startDate: 'Mar 2023', maturityDate: 'Mar 2025', maturityAmount: 582000, status: 'Matured', type: 'Cumulative', branch: 'Andheri East', nominee: 'Sunita Mehta', autoRenew: true },
    { id: 'F002', fdNo: 'FD-2024-POW-0088', customer: 'Anjali Das', customerId: 'CUS-30077', principal: 750000, rate: 7.25, tenure: '12M', tenureMonths: 12, startDate: 'Jun 2024', maturityDate: 'Jun 2025', maturityAmount: 804375, status: 'Active', type: 'Cumulative', branch: 'Powai', nominee: 'Raj Das', autoRenew: false },
    { id: 'F003', fdNo: 'FD-2022-BWS-0155', customer: 'Bhavna Reddy', customerId: 'CUS-10181', principal: 300000, rate: 7.5, tenure: '24M', tenureMonths: 24, startDate: 'Mar 2022', maturityDate: 'Mar 2024', maturityAmount: 347000, status: 'Renewed', type: 'Non-Cumulative', branch: 'Bandra West', nominee: 'Ramesh Reddy', autoRenew: true },
    { id: 'F004', fdNo: 'FD-2024-THN-0211', customer: 'Lakshmi Iyer', customerId: 'CUS-10256', principal: 200000, rate: 7.0, tenure: '36M', tenureMonths: 36, startDate: 'Jan 2024', maturityDate: 'Jan 2027', maturityAmount: 245000, status: 'Active', type: 'Cumulative', branch: 'Thane', nominee: 'Arvind Iyer', autoRenew: true },
    { id: 'F005', fdNo: 'FD-2023-DAD-0099', customer: 'Rohit Gupta', customerId: 'CUS-20033', principal: 1000000, rate: 8.0, tenure: '60M', tenureMonths: 60, startDate: 'Apr 2023', maturityDate: 'Apr 2028', maturityAmount: 1469000, status: 'Active', type: 'Cumulative', branch: 'Dadar', nominee: 'Pooja Gupta', autoRenew: false },
    { id: 'F006', fdNo: 'FD-2024-FOR-0305', customer: 'Deepak Jain', customerId: 'CUS-10223', principal: 500000, rate: 7.6, tenure: '18M', tenureMonths: 18, startDate: 'Sep 2024', maturityDate: 'Mar 2026', maturityAmount: 558000, status: 'Active', type: 'Non-Cumulative', branch: 'Fort', nominee: 'Meena Jain', autoRenew: false },
    { id: 'F007', fdNo: 'FD-2023-KRL-0077', customer: 'Suresh Tiwari', customerId: 'CUS-10126', principal: 150000, rate: 7.9, tenure: '12M', tenureMonths: 12, startDate: 'Jun 2023', maturityDate: 'Jun 2024', maturityAmount: 161850, status: 'Premature Closure', type: 'Cumulative', branch: 'Kurla', nominee: '—', autoRenew: false },
    { id: 'F008', fdNo: 'FD-2024-NRP-0412', customer: 'Nisha Singh', customerId: 'CUS-10388', principal: 400000, rate: 7.3, tenure: '24M', tenureMonths: 24, startDate: 'Aug 2024', maturityDate: 'Aug 2026', maturityAmount: 462000, status: 'Active', type: 'Cumulative', branch: 'Nariman Point', nominee: 'Amit Singh', autoRenew: true },
];

const RATE_DATA = [
    { tenure: '7-14D', rate: 4.5 }, { tenure: '15-30D', rate: 5.0 }, { tenure: '31-90D', rate: 5.75 },
    { tenure: '91-180D', rate: 6.5 }, { tenure: '181D-1Y', rate: 7.0 }, { tenure: '1-2Y', rate: 7.8 }, { tenure: '2-3Y', rate: 7.25 }, { tenure: '3-5Y', rate: 7.5 }, { tenure: '5Y+', rate: 8.0 },
];
const MATURITY_UPCOMING = [
    { month: 'Mar 25', count: 2, amt: 137 }, { month: 'Apr 25', count: 1, amt: 58 },
    { month: 'May 25', count: 0, amt: 0 }, { month: 'Jun 25', count: 2, amt: 181 },
    { month: 'Jul 25', count: 1, amt: 46 }, { month: 'Aug 25', count: 1, amt: 46 },
];
const STATUS_PIE = [
    { name: 'Active', value: FD_DATA.filter(f => f.status === 'Active').length, color: '#10b981' },
    { name: 'Matured', value: FD_DATA.filter(f => f.status === 'Matured').length, color: '#3b82f6' },
    { name: 'Renewed', value: FD_DATA.filter(f => f.status === 'Renewed').length, color: '#8b5cf6' },
    { name: 'Premature', value: FD_DATA.filter(f => f.status === 'Premature Closure').length, color: '#ef4444' },
];
const SC: Record<FDStatus, { badge: string; dot: string }> = {
    'Active': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    'Matured': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
    'Renewed': { badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400', dot: 'bg-violet-500' },
    'Premature Closure': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500' },
};
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const PAGE = 8;
const T = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color ?? p.fill }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}
    </div>
);

export default function FixedDeposits({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [showWizard, setShowWizard] = useState(false);
    const [selectedFD, setSelectedFD] = useState<FD | null>(null);
    const [search, setSearch] = useState(''); const [statusF, setStatusF] = useState<FDStatus | 'All'>('All');
    const [sort, setSort] = useState<keyof FD>('principal'); const [dir, setDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1); const [showF, setShowF] = useState(false);
    const filtered = useMemo(() => {
        let d = [...FD_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(f => f.customer.toLowerCase().includes(q) || f.fdNo.toLowerCase().includes(q)); }
        if (statusF !== 'All') d = d.filter(f => f.status === statusF);
        d.sort((a, b) => { const av = a[sort], bv = b[sort]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return dir === 'asc' ? c : -c; });
        return d;
    }, [search, statusF, sort, dir]);
    const totalP = Math.max(1, Math.ceil(filtered.length / PAGE));
    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const doSort = (k: keyof FD) => { if (sort === k) setDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setDir('desc'); } setPage(1); };
    const SI = ({ k }: { k: keyof FD }) => sort === k ? (dir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;
    const totPrincipal = FD_DATA.filter(f => f.status === 'Active').reduce((s, f) => s + f.principal, 0);
    const totMaturity = FD_DATA.filter(f => f.status === 'Active').reduce((s, f) => s + f.maturityAmount, 0);
    const matured = FD_DATA.filter(f => f.status === 'Matured');
    const avgRate = (FD_DATA.reduce((s, f) => s + f.rate, 0) / FD_DATA.length).toFixed(2);
    return (
        <>
            {selectedFD ? (
                <FDDetailView fd={selectedFD} onBack={() => setSelectedFD(null)} />
            ) : showWizard ? (
                <FDOpeningWizard onClose={() => setShowWizard(false)} onSuccess={() => setShowWizard(false)} />
            ) : (
                <div className="space-y-6 pb-10">
                    <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                                <button onClick={() => onNavigate?.('All Investment Products')} className="hover:text-sky-600 transition-colors">Investments</button>
                                <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Fixed Deposits (FD)</span>
                            </div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center shadow-lg shadow-sky-200 dark:shadow-none"><DollarSign size={16} className="text-white" /></div>
                                Fixed Deposits (FD)
                            </h1>
                            <p className="text-xs text-slate-400 mt-1">{FD_DATA.filter(f => f.status === 'Active').length} active · {fmtL(totPrincipal)} principal · avg {avgRate}% p.a. · {matured.length} matured pending renewal</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => setShowWizard(true)} className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 text-white shadow-sm">+ Open FD</button>
                            <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50"><Download size={13} /> Export</button>
                        </div>
                    </div>
                    {/* KPIs */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label: 'Active Principal', val: fmtL(totPrincipal), sub: `${FD_DATA.filter(f => f.status === 'Active').length} active FDs`, icon: <DollarSign size={18} />, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20' },
                            { label: 'Maturity Value', val: fmtL(totMaturity), sub: `Projected on maturity`, icon: <TrendingUp size={18} />, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                            { label: 'Interest Earned', val: fmtL(totMaturity - totPrincipal), sub: `Accrued interest`, icon: <ChevronRight size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                            { label: 'Avg Rate', val: `${avgRate}%`, sub: `Across all tenures`, icon: <AlertCircle size={18} />, c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                        ].map((k, i) => (
                            <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4">
                                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.c}>{k.icon}</span></div>
                                <div><p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p><p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5">{k.val}</p><p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p></div>
                            </div>
                        ))}
                    </div>
                    {/* Status chips */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {STATUS_PIE.map((s, i) => (
                            <div key={s.name} {...fd(0.1 + i * 0.04)} className={cn('rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow', statusF === s.name && 'ring-2 ring-offset-1')} style={statusF === s.name ? { '--tw-ring-color': s.color } as any : {}} onClick={() => { setStatusF(statusF === s.name as any ? 'All' : s.name as FDStatus); setPage(1); }}>
                                <div><p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p><p className="text-[10px] text-slate-400 mt-0.5">{s.name}</p></div>
                            </div>
                        ))}
                    </div>
                    {/* Charts */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">FD Rate Card by Tenure</h3>
                            <p className="text-[11px] text-slate-400 mb-3">Current applicable interest rates</p>
                            <div className="h-[180px]"><ResponsiveContainer width="100%" height="100%">
                                <BarChart data={RATE_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                    <XAxis dataKey="tenure" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[4, 8.5]} tickFormatter={v => `${v}%`} />
                                    <Tooltip content={<T />} />
                                    <Bar isAnimationActive={false} dataKey="rate" name="Rate %" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={22} />
                                </BarChart>
                            </ResponsiveContainer></div>
                        </div>
                        <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Upcoming Maturities (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mb-3">Next 6 months</p>
                            <div className="h-[150px]"><ResponsiveContainer width="100%" height="100%">
                                <BarChart data={MATURITY_UPCOMING} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                    <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                    <Tooltip formatter={(v: any) => [`₹${v}L`, 'Amount']} />
                                    <Bar isAnimationActive={false} dataKey="amt" name="Maturity" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={22} />
                                </BarChart>
                            </ResponsiveContainer></div>
                            <p className="text-[10px] text-slate-400 mt-2 text-center">Total: ₹{MATURITY_UPCOMING.reduce((s, m) => s + m.amt, 0)}L due in 6M</p>
                        </div>
                    </div>
                    {/* Alerts */}
                    <div {...fd(0.18)} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                            { msg: `${matured.length} FDs matured — contact customers for renewal / credit to account`, c: 'bg-blue-50 border-blue-200 dark:bg-blue-900/10 dark:border-blue-800', icon: <Clock size={14} className="text-blue-500 flex-shrink-0" /> },
                            { msg: `${FD_DATA.filter(f => f.autoRenew).length} FDs set to auto-renew — verify latest rate card applied`, c: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800', icon: <RefreshCw size={14} className="text-emerald-500 flex-shrink-0" /> },
                            { msg: `${FD_DATA.filter(f => f.status === 'Premature Closure').length} premature closures — penalty interest deducted (1% penal)`, c: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <AlertCircle size={14} className="text-red-500 flex-shrink-0" /> },
                        ].map((a, i) => (
                            <div key={i} className={cn('flex items-start gap-2.5 p-3 rounded-xl border text-xs text-slate-600 dark:text-slate-400', a.c)}>{a.icon}<span>{a.msg}</span></div>
                        ))}
                    </div>
                    {/* Table */}
                    <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                            <div><h2 className="text-sm font-semibold text-slate-800 dark:text-white">FD Register</h2><p className="text-xs text-slate-400 mt-0.5">{filtered.length} records</p></div>
                            <div className="flex gap-2 flex-wrap">
                                <div className="relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Customer / FD No..." className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 w-44" />
                                </div>
                                <button onClick={() => setShowF(f => !f)} className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showF ? 'border-sky-300 bg-sky-50 text-sky-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}><Filter size={12} /> Filter</button>
                                {statusF !== 'All' && <button onClick={() => { setStatusF('All'); setPage(1); }} className="text-xs text-slate-500 hover:text-rose-600 px-2">✕ {statusF}</button>}
                            </div>
                        </div>
                        <AnimatePresence>{showF && (
                            <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                                <div className="px-5 py-4 flex flex-wrap gap-3">
                                    <div><label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">Status</label>
                                        <select value={statusF} onChange={e => { setStatusF(e.target.value as any); setPage(1); }} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none">
                                            {['All', 'Active', 'Matured', 'Renewed', 'Premature Closure'].map(o => <option key={o}>{o}</option>)}
                                        </select></div>
                                    <button onClick={() => { setStatusF('All'); setSearch(''); setPage(1); }} className="self-end px-3 py-2 text-xs text-slate-500 hover:text-rose-600">Clear</button>
                                </div>
                            </div>
                        )}</AnimatePresence>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[950px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">
                                    {[{ l: 'FD No.', k: 'fdNo' as keyof FD }, { l: 'Customer', k: 'customer' as keyof FD }, { l: 'Type', k: 'type' as keyof FD }, { l: 'Status', k: 'status' as keyof FD }, { l: 'Principal', k: 'principal' as keyof FD }, { l: 'Rate', k: 'rate' as keyof FD }, { l: 'Tenure', k: 'tenure' as keyof FD }, { l: 'Maturity Amt', k: 'maturityAmount' as keyof FD }, { l: 'Start', k: 'startDate' as keyof FD }, { l: 'Maturity', k: 'maturityDate' as keyof FD }, { l: 'Auto Renew', k: null as any }, { l: 'Nominee', k: null as any }].map(h => (
                                        <th key={h.l} onClick={() => h.k && doSort(h.k)} className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 select-none')}>
                                            <span className="flex items-center gap-1">{h.l}{h.k && <SI k={h.k} />}</span>
                                        </th>
                                    ))}</tr>
                                </thead>
                                <tbody>{paged.map((f, i) => {
                                    const s = SC[f.status];
                                    return (<tr key={f.id} onClick={() => setSelectedFD(f)} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-sky-50/40 dark:hover:bg-sky-900/10 transition-colors cursor-pointer">
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{f.fdNo}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><p className="text-xs font-semibold text-slate-800 dark:text-white">{f.customer}</p><p className="text-[10px] text-slate-400">{f.branch}</p></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', f.type === 'Cumulative' ? 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400' : 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400')}>{f.type}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', s.badge)}><span className={cn('w-1.5 h-1.5 rounded-full', s.dot)} />{f.status}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(f.principal)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-black text-sky-600">{f.rate}%</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] text-slate-600 dark:text-slate-400">{f.tenure}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-emerald-600">{fmtL(f.maturityAmount)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{f.startDate}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold', f.status === 'Matured' ? 'text-blue-600' : 'text-slate-500 dark:text-slate-400')}>{f.maturityDate}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-bold', f.autoRenew ? 'text-emerald-600' : 'text-slate-400')}>{f.autoRenew ? '✓ Yes' : 'No'}</span></td>
                                        <td className="py-3.5 pl-5 pr-5"><span className="text-[10px] text-slate-500 dark:text-slate-400">{f.nominee}</span></td>
                                    </tr>);
                                })}</tbody>
                            </table>
                        </div>
                        {totalP > 1 && <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 dark:border-neutral-800">
                            <p className="text-[11px] text-slate-400">Showing {(page - 1) * PAGE + 1}–{Math.min(page * PAGE, filtered.length)} of {filtered.length}</p>
                            <div className="flex gap-1">
                                <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40">← Prev</button>
                                {Array.from({ length: totalP }, (_, i) => i + 1).map(p => <button key={p} onClick={() => setPage(p)} className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-sky-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>{p}</button>)}
                                <button disabled={page === totalP} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40">Next →</button>
                            </div>
                        </div>}
                    </div>
                </div>
            )}
        </>
    );
}
