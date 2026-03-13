import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { TrendingUp, Search, Download, ChevronRight, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import StockDetailView from './StockDetailView';

interface Stock { id: string; accountNo: string; customer: string; customerId: string; symbol: string; company: string; sector: string; qty: number; avgBuyPrice: number; currentPrice: number; invested: number; currentValue: number; gainLoss: number; gainPct: number; branch: string; }
const STK: Stock[] = [
    { id: 'S001', accountNo: 'DMAT-ANE-0011', customer: 'Kavita Nair', customerId: 'CUS-10093', symbol: 'RELIANCE', company: 'Reliance Industries', sector: 'Energy', qty: 50, avgBuyPrice: 2440, currentPrice: 2892, invested: 122000, currentValue: 144600, gainLoss: 22600, gainPct: 18.5, branch: 'Mulund' },
    { id: 'S002', accountNo: 'DMAT-ANE-0011', customer: 'Kavita Nair', customerId: 'CUS-10093', symbol: 'HDFCBANK', company: 'HDFC Bank', sector: 'Banking', qty: 30, avgBuyPrice: 1580, currentPrice: 1648, invested: 47400, currentValue: 49440, gainLoss: 2040, gainPct: 4.3, branch: 'Mulund' },
    { id: 'S003', accountNo: 'DMAT-FOR-0044', customer: 'Rohit Gupta', customerId: 'CUS-20033', symbol: 'INFY', company: 'Infosys', sector: 'IT', qty: 100, avgBuyPrice: 1420, currentPrice: 1782, invested: 142000, currentValue: 178200, gainLoss: 36200, gainPct: 25.5, branch: 'Nariman Point' },
    { id: 'S004', accountNo: 'DMAT-FOR-0044', customer: 'Rohit Gupta', customerId: 'CUS-20033', symbol: 'TCS', company: 'Tata Consultancy Services', sector: 'IT', qty: 20, avgBuyPrice: 3680, currentPrice: 3412, invested: 73600, currentValue: 68240, gainLoss: -5360, gainPct: -7.3, branch: 'Nariman Point' },
    { id: 'S005', accountNo: 'DMAT-POW-0088', customer: 'Anjali Das', customerId: 'CUS-30077', symbol: 'TITAN', company: 'Titan Company', sector: 'Consumer', qty: 40, avgBuyPrice: 3200, currentPrice: 3798, invested: 128000, currentValue: 151920, gainLoss: 23920, gainPct: 18.7, branch: 'Powai' },
    { id: 'S006', accountNo: 'DMAT-POW-0088', customer: 'Anjali Das', customerId: 'CUS-30077', symbol: 'SUNPHARMA', company: 'Sun Pharmaceutical', sector: 'Pharma', qty: 75, avgBuyPrice: 1100, currentPrice: 1244, invested: 82500, currentValue: 93300, gainLoss: 10800, gainPct: 13.1, branch: 'Powai' },
];
const SECTOR_DATA = ['Energy', 'Banking', 'IT', 'Consumer', 'Pharma'].map(s => ({ name: s, value: STK.filter(st => st.sector === s).reduce((a, st) => a + st.currentValue, 0) }));
const PORTFOLIO_TREND = [{ m: 'Oct', val: 580 }, { m: 'Nov', val: 614 }, { m: 'Dec', val: 592 }, { m: 'Jan', val: 638 }, { m: 'Feb', val: 654 }, { m: 'Mar', val: 685 }];
const COLORS = ['#f59e0b', '#0ea5e9', '#8b5cf6', '#10b981', '#ef4444', '#6366f1'];
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const T = ({ active, payload, label }: any) => !active || !payload?.length ? null : (<div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs"><p className="font-bold mb-1">{label}</p>{payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><span className="text-slate-400">{p.name}:</span><span className="font-bold">{typeof p.value === 'number' && p.value > 1000 ? fmtL(p.value) : p.value}</span></div>)}</div>);

export default function StocksEquities({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState<keyof Stock>('currentValue'); const [dir, setDir] = useState<'asc' | 'desc'>('desc');
    const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
    const filtered = useMemo(() => { let d = [...STK]; if (search) { const q = search.toLowerCase(); d = d.filter(s => s.customer.toLowerCase().includes(q) || s.symbol.toLowerCase().includes(q) || s.company.toLowerCase().includes(q)); } d.sort((a, b) => { const av = a[sort], bv = b[sort]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return dir === 'asc' ? c : -c; }); return d; }, [search, sort, dir]);
    const doSort = (k: keyof Stock) => { if (sort === k) setDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setDir('desc'); } };
    const SI = ({ k }: { k: keyof Stock }) => sort === k ? (dir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;
    const totalInv = STK.reduce((s, st) => s + st.invested, 0); const totalCurr = STK.reduce((s, st) => s + st.currentValue, 0);
    const gain = totalCurr - totalInv; const gainers = STK.filter(s => s.gainLoss > 0).length; const losers = STK.filter(s => s.gainLoss < 0).length;
    return (
        <>
            {selectedStock ? (
                <StockDetailView stock={selectedStock} onBack={() => setSelectedStock(null)} />
            ) : (
                <div className="space-y-6 pb-10">
                    <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1"><button onClick={() => onNavigate?.('All Investment Products')} className="hover:text-red-600 transition-colors">Investments</button><ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Stocks & Equities</span></div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-rose-700 flex items-center justify-center shadow-lg shadow-red-200 dark:shadow-none"><TrendingUp size={16} className="text-white" /></div>
                                Stocks & Equities
                            </h1>
                            <p className="text-xs text-slate-400 mt-1">{STK.length} holdings · {fmtL(totalCurr)} portfolio value · {gainers} gainers, {losers} losers</p>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 self-start sm:self-auto"><Download size={13} /> Export</button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[{ label: 'Portfolio Value', val: fmtL(totalCurr), c: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' }, { label: 'Total P&L', val: `${gain >= 0 ? '+' : ''}${fmtL(gain)}`, c: gain >= 0 ? 'text-emerald-600' : 'text-red-600', bg: gain >= 0 ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-red-50 dark:bg-red-900/20' }, { label: 'Gainers', val: `${gainers}`, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' }, { label: 'Losers', val: `${losers}`, c: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' }].map((k, i) => (
                            <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5"><p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p><p className={cn('text-xl font-bold mt-0.5', k.c)}>{k.val}</p></div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div {...fd(0.12)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Portfolio Value Trend (₹K)</h3>
                            <div className="h-[180px]"><ResponsiveContainer width="100%" height="100%"><LineChart data={PORTFOLIO_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} /><XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}K`} /><Tooltip content={<T />} /><Line isAnimationActive={false} dataKey="val" name="Portfolio" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 3, fill: '#ef4444' }} /></LineChart></ResponsiveContainer></div>
                        </div>
                        <div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Sector Allocation</h3>
                            <div className="h-[120px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie isAnimationActive={false} data={SECTOR_DATA} cx="50%" cy="50%" innerRadius={28} outerRadius={50} paddingAngle={3} dataKey="value">{SECTOR_DATA.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip formatter={(v: any) => [fmtL(v)]} /></PieChart></ResponsiveContainer></div>
                            <div className="grid grid-cols-2 gap-1 mt-2">{SECTOR_DATA.map((s, i) => <div key={s.name} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} /><span className="text-[9px] text-slate-400 truncate">{s.name}</span></div>)}</div>
                        </div>
                    </div>
                    <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                            <div><h2 className="text-sm font-semibold text-slate-800 dark:text-white">Holdings Register</h2></div>
                            <div className="relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Customer / Symbol..." className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/50 w-44" /></div>
                        </div>
                        <div className="overflow-x-auto"><table className="w-full text-left min-w-[900px]">
                            <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{[{ l: 'Account', k: 'accountNo' as keyof Stock }, { l: 'Customer', k: 'customer' as keyof Stock }, { l: 'Symbol', k: 'symbol' as keyof Stock }, { l: 'Company', k: 'company' as keyof Stock }, { l: 'Sector', k: 'sector' as keyof Stock }, { l: 'Qty', k: 'qty' as keyof Stock }, { l: 'Avg Buy', k: 'avgBuyPrice' as keyof Stock }, { l: 'CMP', k: 'currentPrice' as keyof Stock }, { l: 'Invested', k: 'invested' as keyof Stock }, { l: 'Curr Value', k: 'currentValue' as keyof Stock }, { l: 'P&L', k: 'gainLoss' as keyof Stock }, { l: '%', k: 'gainPct' as keyof Stock }].map(h => <th key={h.l} onClick={() => doSort(h.k)} className="text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap cursor-pointer hover:text-slate-600 select-none"><span className="flex items-center gap-1">{h.l}<SI k={h.k} /></span></th>)}</tr></thead>
                            <tbody>{filtered.map((s, i) => (
                                <tr key={s.id} onClick={() => setSelectedStock(s)} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-red-50/30 dark:hover:bg-red-900/10 transition-colors cursor-pointer">
                                    <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{s.accountNo}</span></td>
                                    <td className="py-3.5 pl-5 pr-3"><p className="text-xs font-semibold text-slate-800 dark:text-white">{s.customer}</p><p className="text-[10px] text-slate-400">{s.branch}</p></td>
                                    <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-black text-red-600">{s.symbol}</span></td>
                                    <td className="py-3.5 pl-5 pr-3 max-w-[140px]"><span className="text-[11px] text-slate-600 dark:text-slate-400 truncate block">{s.company}</span></td>
                                    <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-300">{s.sector}</span></td>
                                    <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{s.qty}</span></td>
                                    <td className="py-3.5 pl-5 pr-3"><span className="text-xs text-slate-600 dark:text-slate-400">₹{s.avgBuyPrice.toLocaleString('en-IN')}</span></td>
                                    <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-slate-800 dark:text-white">₹{s.currentPrice.toLocaleString('en-IN')}</span></td>
                                    <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{fmtL(s.invested)}</span></td>
                                    <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(s.currentValue)}</span></td>
                                    <td className="py-3.5 pl-5 pr-3"><span className={cn('text-xs font-bold', s.gainLoss >= 0 ? 'text-emerald-600' : 'text-red-600')}>{s.gainLoss >= 0 ? '+' : ''}{fmtL(s.gainLoss)}</span></td>
                                    <td className="py-3.5 pl-5 pr-5"><span className={cn('text-xs font-black tabular-nums', s.gainPct >= 0 ? 'text-emerald-600' : 'text-red-600')}>{s.gainPct >= 0 ? '+' : ''}{s.gainPct}%</span></td>
                                </tr>
                            ))}</tbody>
                        </table></div>
                    </div>
                </div>
            )}
        </>
    );
}
