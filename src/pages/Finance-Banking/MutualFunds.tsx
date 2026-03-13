import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { PieChart as PIcon, Search, Filter, Download, ChevronRight, ChevronDown, ChevronUp, TrendingUp, TrendingDown, AlertCircle, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import SIPWizard from './SIPWizard';
import MFDetailView from './MFDetailView';

type MFStatus = 'Active' | 'Redeemed' | 'SIP Active';
type Risk = 'Low' | 'Moderate' | 'High' | 'Very High';
interface MF { id: string; folioNo: string; customer: string; customerId: string; fundName: string; amc: string; category: string; invested: number; currentNav: number; units: number; currentValue: number; returns: number; xirr: number; status: MFStatus; risk: Risk; branch: string; sipAmt?: number; }

const MF_DATA: MF[] = [
    { id: 'M001', folioNo: 'FOL-2022-000111', customer: 'Priya Shah', customerId: 'CUS-10137', fundName: 'Axis Bluechip Fund', amc: 'Axis MF', category: 'Large Cap', invested: 200000, currentNav: 58.42, units: 3847.2, currentValue: 224800, returns: 12.4, xirr: 14.2, status: 'Active', risk: 'Moderate', branch: 'Dadar' },
    { id: 'M002', folioNo: 'FOL-2023-000244', customer: 'Farhan Ahmed', customerId: 'CUS-20110', fundName: 'SBI Flexicap Fund', amc: 'SBI MF', category: 'Flexi Cap', invested: 500000, currentNav: 92.15, units: 5981.4, currentValue: 551200, returns: 10.2, xirr: 12.8, status: 'Active', risk: 'High', branch: 'Powai' },
    { id: 'M003', folioNo: 'FOL-2022-000388', customer: 'Arjun Sharma', customerId: 'CUS-30011', fundName: 'HDFC Mid-Cap Opportunities', amc: 'HDFC MF', category: 'Mid Cap', invested: 120000, currentNav: 112.80, units: 1240.3, currentValue: 139900, returns: 16.6, xirr: 18.4, status: 'SIP Active', risk: 'High', branch: 'Andheri East', sipAmt: 5000 },
    { id: 'M004', folioNo: 'FOL-2024-000511', customer: 'Nisha Reddy', customerId: 'CUS-30121', fundName: 'Nippon India Growth Fund', amc: 'Nippon MF', category: 'Mid Cap', invested: 36000, currentNav: 3188.50, units: 11.28, currentValue: 35960, returns: -0.1, xirr: -0.1, status: 'SIP Active', risk: 'High', branch: 'Thane', sipAmt: 3000 },
    { id: 'M005', folioNo: 'FOL-2021-000722', customer: 'Lakshmi Iyer', customerId: 'CUS-10256', fundName: 'ICICI Prudential Balanced Advantage', amc: 'ICICI MF', category: 'Balanced Advantage', invested: 300000, currentNav: 61.22, units: 4980.1, currentValue: 304900, returns: 1.6, xirr: 3.9, status: 'Redeemed', risk: 'Moderate', branch: 'Thane' },
    { id: 'M006', folioNo: 'FOL-2023-000819', customer: 'Rohit Gupta', customerId: 'CUS-20033', fundName: 'Mirae Asset Large & Midcap', amc: 'Mirae MF', category: 'Large & Mid Cap', invested: 150000, currentNav: 134.60, units: 1314.8, currentValue: 176950, returns: 17.9, xirr: 19.1, status: 'Active', risk: 'High', branch: 'Nariman Point' },
];

const NAV_TREND = [
    { month: 'Oct', largecp: 52, midcp: 98, flexicap: 85 }, { month: 'Nov', largecp: 54, midcp: 102, flexicap: 87 },
    { month: 'Dec', largecp: 53, midcp: 106, flexicap: 88 }, { month: 'Jan', largecp: 56, midcp: 109, flexicap: 89 },
    { month: 'Feb', largecp: 57, midcp: 111, flexicap: 91 }, { month: 'Mar', largecp: 58.4, midcp: 112.8, flexicap: 92.2 },
];
const RISK_PIE = [
    { name: 'Moderate', value: MF_DATA.filter(m => m.risk === 'Moderate').length, color: '#f59e0b' },
    { name: 'High', value: MF_DATA.filter(m => m.risk === 'High').length, color: '#ef4444' },
    { name: 'Very High', value: MF_DATA.filter(m => m.risk === 'Very High').length, color: '#7f1d1d' },
    { name: 'Low', value: MF_DATA.filter(m => m.risk === 'Low').length, color: '#10b981' },
];
const RISK_CFG: Record<Risk, string> = {
    'Low': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    'Moderate': 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    'High': 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400',
    'Very High': 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300',
};
const STATUS_CFG: Record<MFStatus, { badge: string; dot: string }> = {
    'Active': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    'SIP Active': { badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400', dot: 'bg-violet-500' },
    'Redeemed': { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800', dot: 'bg-slate-400' },
};
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const T = ({ active, payload, label }: any) => !active || !payload?.length ? null : (<div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs"><p className="font-bold mb-1">{label}</p>{payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color ?? p.stroke }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}</div>);

export default function MutualFunds({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState<keyof MF>('currentValue'); const [dir, setDir] = useState<'asc' | 'desc'>('desc');
    const [showWizard, setShowWizard] = useState(false);
    const [selectedMF, setSelectedMF] = useState<MF | null>(null);
    const filtered = useMemo(() => {
        let d = [...MF_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(m => m.customer.toLowerCase().includes(q) || m.fundName.toLowerCase().includes(q) || m.folioNo.toLowerCase().includes(q)); }
        d.sort((a, b) => { const av = a[sort], bv = b[sort]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return dir === 'asc' ? c : -c; });
        return d;
    }, [search, sort, dir]);
    const doSort = (k: keyof MF) => { if (sort === k) setDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setDir('desc'); } };
    const SI = ({ k }: { k: keyof MF }) => sort === k ? (dir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;
    const totalInv = MF_DATA.reduce((s, m) => s + m.invested, 0);
    const totalCurr = MF_DATA.reduce((s, m) => s + m.currentValue, 0);
    const gain = totalCurr - totalInv;
    const sipCount = MF_DATA.filter(m => m.status === 'SIP Active').length;
    const sipMonthly = MF_DATA.filter(m => m.sipAmt).reduce((s, m) => s + (m.sipAmt ?? 0), 0);
    return (
        <>
            {selectedMF ? (
                <MFDetailView mf={selectedMF} onBack={() => setSelectedMF(null)} />
            ) : showWizard ? (
                <SIPWizard onClose={() => setShowWizard(false)} onSuccess={() => setShowWizard(false)} />
            ) : (
                <div className="space-y-6 pb-10">
                    <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                                <button onClick={() => onNavigate?.('All Investment Products')} className="hover:text-amber-600 transition-colors">Investments</button>
                                <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Mutual Funds</span>
                            </div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-200 dark:shadow-none"><PIcon size={16} className="text-white" /></div>
                                Mutual Funds
                            </h1>
                            <p className="text-xs text-slate-400 mt-1">{MF_DATA.length} folios · {fmtL(totalCurr)} AUM · {sipCount} SIPs active · ₹{sipMonthly.toLocaleString('en-IN')}/mo SIP inflow</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => setShowWizard(true)} className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-amber-500 hover:bg-amber-600 text-white shadow-sm"><Zap size={13} /> New SIP</button>
                            <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50"><Download size={13} /> Export</button>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label: 'Total AUM', val: fmtL(totalCurr), sub: `${MF_DATA.length} folios`, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                            { label: 'Total Gain', val: fmtL(gain), sub: `${((gain / totalInv) * 100).toFixed(1)}% overall XIRR`, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                            { label: 'SIP Monthly', val: `₹${sipMonthly.toLocaleString('en-IN')}`, sub: `${sipCount} active SIPs`, c: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20' },
                            { label: 'Top XIRR', val: `${Math.max(...MF_DATA.map(m => m.xirr))}%`, sub: MF_DATA.sort((a, b) => b.xirr - a.xirr)[0].fundName.split(' ').slice(0, 2).join(' '), c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20' },
                        ].map((k, i) => (
                            <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                                <p className={cn('text-xl font-bold mt-0.5', k.c)}>{k.val}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div {...fd(0.12)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">NAV Trend — Key Funds</h3>
                            <p className="text-[11px] text-slate-400 mb-3">6-month NAV movement (Large Cap / Mid Cap / Flexi Cap)</p>
                            <div className="h-[180px]"><ResponsiveContainer width="100%" height="100%">
                                <LineChart data={NAV_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <Tooltip content={<T />} />
                                    <Line isAnimationActive={false} dataKey="largecp" name="Large Cap" stroke="#0ea5e9" strokeWidth={2.5} dot={{ r: 3, fill: '#0ea5e9' }} />
                                    <Line isAnimationActive={false} dataKey="midcp" name="Mid Cap" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 3, fill: '#ef4444' }} />
                                    <Line isAnimationActive={false} dataKey="flexicap" name="Flexi Cap" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3, fill: '#f59e0b' }} />
                                </LineChart>
                            </ResponsiveContainer></div>
                        </div>
                        <div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Risk Profile Mix</h3>
                            <p className="text-[11px] text-slate-400 mb-2">Suitability distribution</p>
                            <div className="h-[120px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie isAnimationActive={false} data={RISK_PIE.filter(r => r.value > 0)} cx="50%" cy="50%" innerRadius={28} outerRadius={50} paddingAngle={3} dataKey="value">{RISK_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
                            <div className="grid grid-cols-2 gap-1.5 mt-2">{RISK_PIE.filter(r => r.value > 0).map(r => <div key={r.name} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: r.color }} /><span className="text-[10px] text-slate-400">{r.name}</span><span className="text-[10px] font-bold ml-auto" style={{ color: r.color }}>{r.value}</span></div>)}</div>
                        </div>
                    </div>
                    <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                            <div><h2 className="text-sm font-semibold text-slate-800 dark:text-white">Mutual Fund Folios</h2><p className="text-xs text-slate-400 mt-0.5">{filtered.length} folios</p></div>
                            <div className="relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Customer / Fund / Folio..." className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 w-48" />
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[1000px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">
                                    {[{ l: 'Folio No.', k: 'folioNo' as keyof MF }, { l: 'Customer', k: 'customer' as keyof MF }, { l: 'Fund Name', k: 'fundName' as keyof MF }, { l: 'AMC', k: 'amc' as keyof MF }, { l: 'Category', k: 'category' as keyof MF }, { l: 'Status', k: 'status' as keyof MF }, { l: 'Risk', k: 'risk' as keyof MF }, { l: 'Invested', k: 'invested' as keyof MF }, { l: 'Current Value', k: 'currentValue' as keyof MF }, { l: 'Gain/Loss', k: null as any }, { l: 'Returns', k: 'returns' as keyof MF }, { l: 'XIRR', k: 'xirr' as keyof MF }, { l: 'SIP Amt', k: null as any }].map(h => (
                                        <th key={h.l} onClick={() => h.k && doSort(h.k)} className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 select-none')}><span className="flex items-center gap-1">{h.l}{h.k && <SI k={h.k} />}</span></th>
                                    ))}</tr>
                                </thead>
                                <tbody>{filtered.map((m, i) => {
                                    const s = STATUS_CFG[m.status]; const g = m.currentValue - m.invested;
                                    return (<tr key={m.id} onClick={() => setSelectedMF(m)} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-amber-50/30 dark:hover:bg-amber-900/10 transition-colors cursor-pointer">
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{m.folioNo}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><p className="text-xs font-semibold text-slate-800 dark:text-white">{m.customer}</p><p className="text-[10px] text-slate-400">{m.branch}</p></td>
                                        <td className="py-3.5 pl-5 pr-3 max-w-[160px]"><p className="text-xs font-semibold text-indigo-600 truncate">{m.fundName}</p></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{m.amc}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-300">{m.category}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', s.badge)}><span className={cn('w-1.5 h-1.5 rounded-full', s.dot)} />{m.status}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', RISK_CFG[m.risk])}>{m.risk}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{fmtL(m.invested)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(m.currentValue)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-xs font-bold', g >= 0 ? 'text-emerald-600' : 'text-red-600')}>{g >= 0 ? '+' : ''}{fmtL(g)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-xs font-black', m.returns >= 15 ? 'text-emerald-600' : m.returns >= 0 ? 'text-amber-600' : 'text-red-600')}>{m.returns}%</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-sky-600">{m.xirr}%</span></td>
                                        <td className="py-3.5 pl-5 pr-5"><span className="text-[10px] font-semibold text-violet-600">{m.sipAmt ? `₹${m.sipAmt.toLocaleString('en-IN')}/mo` : '—'}</span></td>
                                    </tr>);
                                })}</tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
