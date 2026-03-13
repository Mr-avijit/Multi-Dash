import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Layers, Search, Download, ChevronRight, ChevronDown, ChevronUp,
    TrendingUp, TrendingDown, DollarSign, Zap, Users, Target, BarChart2, User
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import PortfolioDetailView from './PortfolioDetailView';
import PortfolioWizard from './PortfolioWizard';

interface Portfolio {
    id: string; portfolioId: string; customer: string; customerId: string; type: string;
    totalValue: number; invested: number; returns: number; xirr: number; manager: string;
    risk: string; fdPct: number; mfPct: number; stockPct: number; bondPct: number;
    branch: string; since: string;
}
const PMS: Portfolio[] = [
    { id: 'P001', portfolioId: 'PMS-ANE-0011', customer: 'Rajan Mehta', customerId: 'CUS-10018', type: 'Discretionary', totalValue: 3820000, invested: 3000000, returns: 27.3, xirr: 14.8, manager: 'Anjali Kapoor', risk: 'Moderate', fdPct: 20, mfPct: 35, stockPct: 35, bondPct: 10, branch: 'Andheri East', since: 'Jan 2021' },
    { id: 'P002', portfolioId: 'PMS-FOR-0044', customer: 'Rohit Gupta', customerId: 'CUS-20033', type: 'Non-Discretionary', totalValue: 2142000, invested: 2000000, returns: 7.1, xirr: 7.1, manager: 'Sunil Mathur', risk: 'Low', fdPct: 40, mfPct: 20, stockPct: 10, bondPct: 30, branch: 'Nariman Point', since: 'Mar 2022' },
    { id: 'P003', portfolioId: 'PMS-POW-0088', customer: 'Anjali Das', customerId: 'CUS-30077', type: 'Discretionary', totalValue: 1680000, invested: 1500000, returns: 12.0, xirr: 11.4, manager: 'Priya Verma', risk: 'High', fdPct: 10, mfPct: 25, stockPct: 55, bondPct: 10, branch: 'Powai', since: 'Jun 2023' },
    { id: 'P004', portfolioId: 'PMS-THN-0122', customer: 'Lakshmi Iyer', customerId: 'CUS-10256', type: 'Advisory', totalValue: 5100000, invested: 4500000, returns: 13.3, xirr: 12.8, manager: 'Arun Mehta', risk: 'Moderate', fdPct: 25, mfPct: 30, stockPct: 30, bondPct: 15, branch: 'Thane', since: 'Aug 2020' },
    { id: 'P005', portfolioId: 'PMS-KUR-0155', customer: 'Suresh Tiwari', customerId: 'CUS-10126', type: 'Discretionary', totalValue: 9200000, invested: 7500000, returns: 22.7, xirr: 18.2, manager: 'Anjali Kapoor', risk: 'High', fdPct: 5, mfPct: 30, stockPct: 50, bondPct: 15, branch: 'Kurla', since: 'Nov 2019' },
    { id: 'P006', portfolioId: 'PMS-MUL-0190', customer: 'Kavita Nair', customerId: 'CUS-10093', type: 'Advisory', totalValue: 1420000, invested: 1200000, returns: 18.3, xirr: 13.6, manager: 'Sunil Mathur', risk: 'Moderate', fdPct: 30, mfPct: 40, stockPct: 20, bondPct: 10, branch: 'Mulund', since: 'Feb 2022' },
];

const PERF_TREND = [
    { m: 'Oct', p1: 34, p2: 19, p3: 14, p4: 44, p5: 82, p6: 12.4 },
    { m: 'Nov', p1: 36, p2: 20, p3: 15, p4: 47, p5: 86, p6: 12.9 },
    { m: 'Dec', p1: 35, p2: 20, p3: 14, p4: 46, p5: 85, p6: 13.1 },
    { m: 'Jan', p1: 37, p2: 21, p3: 16, p4: 49, p5: 88, p6: 13.4 },
    { m: 'Feb', p1: 38, p2: 21, p3: 16, p4: 51, p5: 90, p6: 14.0 },
    { m: 'Mar', p1: 38.2, p2: 21.4, p3: 16.8, p4: 51, p5: 92, p6: 14.2 },
];
const ALLOC_PIE = [
    { name: 'MF', color: '#f59e0b', total: PMS.reduce((s, p) => s + p.totalValue * p.mfPct / 100, 0) },
    { name: 'Stocks', color: '#ef4444', total: PMS.reduce((s, p) => s + p.totalValue * p.stockPct / 100, 0) },
    { name: 'FD', color: '#0ea5e9', total: PMS.reduce((s, p) => s + p.totalValue * p.fdPct / 100, 0) },
    { name: 'Bonds', color: '#10b981', total: PMS.reduce((s, p) => s + p.totalValue * p.bondPct / 100, 0) },
];
const RISK_CFG: Record<string, string> = {
    Low: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    Moderate: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    High: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400',
};
const TYPE_CFG: Record<string, string> = {
    Discretionary: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400',
    'Non-Discretionary': 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
    Advisory: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
};
const ALLOC_COLORS = ['#0ea5e9', '#f59e0b', '#ef4444', '#10b981'];
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const T = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color ?? p.stroke }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{fmtL(p.value * 100000)}</span></div>)}
    </div>
);

export default function PortfolioManagement({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState<keyof Portfolio>('totalValue');
    const [dir, setDir] = useState<'asc' | 'desc'>('desc');
    const [filterType, setFilterType] = useState('All');
    const [filterRisk, setFilterRisk] = useState('All');
    const [selectedPortfolio, setSelectedPortfolio] = useState<Portfolio | null>(null);
    const [showWizard, setShowWizard] = useState(false);

    const filtered = useMemo(() => {
        let d = [...PMS];
        if (search) { const q = search.toLowerCase(); d = d.filter(p => p.customer.toLowerCase().includes(q) || p.portfolioId.toLowerCase().includes(q) || p.manager.toLowerCase().includes(q)); }
        if (filterType !== 'All') d = d.filter(p => p.type === filterType);
        if (filterRisk !== 'All') d = d.filter(p => p.risk === filterRisk);
        d.sort((a, b) => { const av = a[sort], bv = b[sort]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return dir === 'asc' ? c : -c; });
        return d;
    }, [search, sort, dir, filterType, filterRisk]);

    const doSort = (k: keyof Portfolio) => { if (sort === k) setDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setDir('desc'); } };
    const SI = ({ k }: { k: keyof Portfolio }) => sort === k ? (dir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const totalAUM = PMS.reduce((s, p) => s + p.totalValue, 0);
    const totalInv = PMS.reduce((s, p) => s + p.invested, 0);
    const totalGain = totalAUM - totalInv;
    const avgXIRR = (PMS.reduce((s, p) => s + p.xirr, 0) / PMS.length).toFixed(1);
    const discCount = PMS.filter(p => p.type === 'Discretionary').length;

    return (
        <>
            {showWizard ? (
                <PortfolioWizard onClose={() => setShowWizard(false)} onSuccess={() => setShowWizard(false)} />
            ) : selectedPortfolio ? (
                <PortfolioDetailView portfolio={selectedPortfolio} onBack={() => setSelectedPortfolio(null)} />
            ) : (
                <div className="space-y-6 pb-10">
                    {/* Header */}
                    <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                                <button onClick={() => onNavigate?.('All Investment Products')} className="hover:text-violet-600 transition-colors">Investments</button>
                                <ChevronRight size={12} />
                                <span className="text-slate-700 dark:text-slate-300 font-medium">Portfolio Management</span>
                            </div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-violet-200 dark:shadow-none"><Layers size={16} className="text-white" /></div>
                                Portfolio Management
                            </h1>
                            <p className="text-xs text-slate-400 mt-1">{PMS.length} portfolios · {fmtL(totalAUM)} AUM · {fmtL(totalGain)} total gain · avg {avgXIRR}% XIRR</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => setShowWizard(true)} className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-violet-600 hover:bg-violet-700 text-white shadow-sm"><Zap size={13} /> New Portfolio</button>
                            <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50"><Download size={13} /> Export</button>
                        </div>
                    </div>

                    {/* KPI Row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label: 'Total AUM', val: fmtL(totalAUM), sub: `${PMS.length} portfolios`, c: 'text-violet-600', icon: <Layers size={15} />, from: 'from-violet-500', to: 'to-purple-600' },
                            { label: 'Total Gain', val: `+${fmtL(totalGain)}`, sub: `${((totalGain / totalInv) * 100).toFixed(1)}% overall`, c: 'text-emerald-600', icon: <TrendingUp size={15} />, from: 'from-emerald-500', to: 'to-teal-600' },
                            { label: 'Avg XIRR', val: `${avgXIRR}%`, sub: 'vs ~11% benchmark', c: 'text-amber-600', icon: <BarChart2 size={15} />, from: 'from-amber-400', to: 'to-orange-600' },
                            { label: 'Discretionary', val: `${discCount}`, sub: `${PMS.length - discCount} non-disc / advisory`, c: 'text-sky-600', icon: <Users size={15} />, from: 'from-sky-500', to: 'to-blue-600' },
                        ].map((k, i) => (
                            <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                                <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white mb-2 shadow-sm', k.from, k.to)}>{k.icon}</div>
                                <p className={cn('text-xl font-bold', k.c)}>{k.val}</p>
                                <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                                <p className="text-[10px] text-slate-400">{k.sub}</p>
                            </div>
                        ))}
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div {...fd(0.12)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">AUM Trend — Top Portfolios (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mb-3">Lakshmi · Suresh · Rajan — 6 months</p>
                            <div className="h-[170px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={PERF_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                        <defs>
                                            {[['pg1', '#8b5cf6'], ['pg2', '#0ea5e9'], ['pg3', '#10b981']].map(([id, c]) => (
                                                <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor={c} stopOpacity={0.2} /><stop offset="95%" stopColor={c} stopOpacity={0} />
                                                </linearGradient>
                                            ))}
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<T />} />
                                        <Area isAnimationActive={false} dataKey="p5" name="Suresh" stroke="#8b5cf6" strokeWidth={2} fill="url(#pg1)" dot={false} />
                                        <Area isAnimationActive={false} dataKey="p4" name="Lakshmi" stroke="#0ea5e9" strokeWidth={2} fill="url(#pg2)" dot={false} />
                                        <Area isAnimationActive={false} dataKey="p1" name="Rajan" stroke="#10b981" strokeWidth={2} fill="url(#pg3)" dot={false} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">AUM by Asset Class</h3>
                            <div className="h-[120px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie isAnimationActive={false} data={ALLOC_PIE} cx="50%" cy="50%" innerRadius={30} outerRadius={54} paddingAngle={3} dataKey="total">
                                            {ALLOC_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                        </Pie>
                                        <Tooltip formatter={(v: any) => [fmtL(v)]} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="grid grid-cols-2 gap-x-3 gap-y-1 mt-2">
                                {ALLOC_PIE.map(a => (
                                    <div key={a.name} className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-sm flex-shrink-0" style={{ background: a.color }} />
                                        <span className="text-[9px] text-slate-400">{a.name} <strong className="text-slate-600 dark:text-slate-300">{fmtL(a.total)}</strong></span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Register Table */}
                    <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        {/* Toolbar */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                            <div>
                                <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Portfolio Register</h2>
                                <p className="text-[11px] text-slate-400">{filtered.length} portfolios · Click any row to view details</p>
                            </div>
                            <div className="flex flex-wrap gap-2 sm:ml-auto">
                                {/* Search */}
                                <div className="relative">
                                    <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Customer / Manager..." className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50 w-44" />
                                </div>
                                {/* Type filter */}
                                <select value={filterType} onChange={e => setFilterType(e.target.value)} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none">
                                    {['All', 'Discretionary', 'Non-Discretionary', 'Advisory'].map(o => <option key={o}>{o}</option>)}
                                </select>
                                {/* Risk filter */}
                                <select value={filterRisk} onChange={e => setFilterRisk(e.target.value)} className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none">
                                    {['All', 'Low', 'Moderate', 'High'].map(o => <option key={o}>{o}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[1080px]">
                                <thead>
                                    <tr className="border-b border-slate-100 dark:border-neutral-800">
                                        {[
                                            { l: 'Portfolio ID', k: 'portfolioId' as keyof Portfolio },
                                            { l: 'Customer', k: 'customer' as keyof Portfolio },
                                            { l: 'Type', k: 'type' as keyof Portfolio },
                                            { l: 'Manager', k: 'manager' as keyof Portfolio },
                                            { l: 'Risk', k: 'risk' as keyof Portfolio },
                                            { l: 'Invested', k: 'invested' as keyof Portfolio },
                                            { l: 'Curr Value', k: 'totalValue' as keyof Portfolio },
                                            { l: 'Returns', k: 'returns' as keyof Portfolio },
                                            { l: 'XIRR', k: 'xirr' as keyof Portfolio },
                                            { l: 'Allocation', k: 'fdPct' as keyof Portfolio },
                                            { l: 'Branch', k: 'branch' as keyof Portfolio },
                                            { l: 'Since', k: 'since' as keyof Portfolio },
                                        ].map(h => (
                                            <th key={h.l} onClick={() => doSort(h.k)} className="text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap cursor-pointer hover:text-slate-600 select-none">
                                                <span className="flex items-center gap-1">{h.l}<SI k={h.k} /></span>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((p, i) => {
                                        const g = p.totalValue - p.invested;
                                        const gPct = ((g / p.invested) * 100).toFixed(1);
                                        const alloc = [{ v: p.fdPct, c: '#0ea5e9' }, { v: p.mfPct, c: '#f59e0b' }, { v: p.stockPct, c: '#ef4444' }, { v: p.bondPct, c: '#10b981' }];
                                        return (
                                            <tr key={p.id}
                                                onClick={() => setSelectedPortfolio(p)}
                                                className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-violet-50/30 dark:hover:bg-violet-900/10 transition-colors cursor-pointer">
                                                <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{p.portfolioId}</span></td>
                                                <td className="py-3.5 pl-5 pr-3">
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-white">{p.customer}</p>
                                                    <p className="text-[10px] text-slate-400">{p.customerId}</p>
                                                </td>
                                                <td className="py-3.5 pl-5 pr-3">
                                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap', TYPE_CFG[p.type])}>{p.type}</span>
                                                </td>
                                                <td className="py-3.5 pl-5 pr-3">
                                                    <div className="flex items-center gap-1.5"><User size={11} className="text-slate-400" /><span className="text-[11px] text-slate-600 dark:text-slate-400">{p.manager}</span></div>
                                                </td>
                                                <td className="py-3.5 pl-5 pr-3">
                                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', RISK_CFG[p.risk])}>{p.risk}</span>
                                                </td>
                                                <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{fmtL(p.invested)}</span></td>
                                                <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-violet-600">{fmtL(p.totalValue)}</span></td>
                                                <td className="py-3.5 pl-5 pr-3">
                                                    <span className={cn('text-xs font-black', g >= 0 ? 'text-emerald-600' : 'text-red-600')}>
                                                        {g >= 0 ? '+' : ''}{gPct}%
                                                    </span>
                                                </td>
                                                <td className="py-3.5 pl-5 pr-3">
                                                    <span className={cn('text-xs font-black', p.xirr >= 11 ? 'text-emerald-600' : 'text-amber-600')}>{p.xirr}%</span>
                                                </td>
                                                <td className="py-3.5 pl-5 pr-3 min-w-[100px]">
                                                    <div className="flex h-2 rounded-full overflow-hidden gap-px w-[80px]">
                                                        {alloc.map((a, idx) => <div key={idx} className="h-full" style={{ width: `${a.v}%`, background: a.c }} />)}
                                                    </div>
                                                    <p className="text-[8px] text-slate-400 mt-0.5">FD·MF·Stk·Bnd</p>
                                                </td>
                                                <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] text-slate-500">{p.branch}</span></td>
                                                <td className="py-3.5 pl-5 pr-5"><span className="text-[11px] text-slate-400">{p.since}</span></td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Manager Performance Summary */}
                    <div {...fd(0.22)} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {['Anjali Kapoor', 'Sunil Mathur', 'Priya Verma'].map((mgr, i) => {
                            const mgrPortfolios = PMS.filter(p => p.manager === mgr);
                            const mgrAUM = mgrPortfolios.reduce((s, p) => s + p.totalValue, 0);
                            const mgrXIRR = mgrPortfolios.length > 0 ? (mgrPortfolios.reduce((s, p) => s + p.xirr, 0) / mgrPortfolios.length).toFixed(1) : '0';
                            const colors = ['from-violet-500 to-purple-600', 'from-sky-500 to-blue-600', 'from-emerald-500 to-teal-600'];
                            return (
                                <div key={mgr} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className={cn('w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center text-white font-bold text-sm shadow-sm', colors[i])}>{mgr[0]}</div>
                                        <div><p className="text-xs font-bold text-slate-800 dark:text-white">{mgr}</p><p className="text-[10px] text-slate-400">Portfolio Manager</p></div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        {[['AUM', fmtL(mgrAUM)], ['Clients', `${mgrPortfolios.length}`], ['XIRR', `${mgrXIRR}%`]].map(([l, v]) => (
                                            <div key={l} className="text-center p-2 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                                <p className="text-[10px] text-slate-400">{l}</p>
                                                <p className="text-xs font-black text-slate-800 dark:text-white mt-0.5">{v}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </>
    );
}
