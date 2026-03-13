import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { BarChart3, Search, Download, ChevronRight, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import BondDetailView from './BondDetailView';

interface Bond { id: string; isin: string; customer: string; customerId: string; bondName: string; type: string; faceValue: number; qty: number; couponRate: number; yieldToMaturity: number; purchasePrice: number; currentPrice: number; invested: number; currentValue: number; maturityDate: string; status: 'Active' | 'Matured' | 'Redeemed'; branch: string; rating: string; }
const BONDS: Bond[] = [
    { id: 'B001', isin: 'INE002A07508', customer: 'Suresh Tiwari', customerId: 'CUS-10126', bondName: 'RIL NCD Series 8', type: 'NCD', faceValue: 1000, qty: 1000, couponRate: 8.2, yieldToMaturity: 8.4, purchasePrice: 1000, currentPrice: 1020, invested: 1000000, currentValue: 1020000, maturityDate: 'Apr 2026', status: 'Active', branch: 'Kurla', rating: 'AAA' },
    { id: 'B002', isin: 'IN2220190001', customer: 'Rajan Mehta', customerId: 'CUS-10018', bondName: 'GoI Sovereign Gold Bond', type: 'SGB', faceValue: 6200, qty: 80, couponRate: 2.5, yieldToMaturity: 11.2, purchasePrice: 6200, currentPrice: 7100, invested: 496000, currentValue: 568000, maturityDate: 'Mar 2031', status: 'Active', branch: 'Andheri East', rating: 'Sovereign' },
    { id: 'B003', isin: 'INE040A09494', customer: 'Lakshmi Iyer', customerId: 'CUS-10256', bondName: 'HDFC Ltd NCD', type: 'NCD', faceValue: 1000, qty: 250, couponRate: 8.0, yieldToMaturity: 8.0, purchasePrice: 1000, currentPrice: 1000, invested: 250000, currentValue: 250000, maturityDate: 'Jun 2024', status: 'Matured', branch: 'Thane', rating: 'AAA' },
    { id: 'B004', isin: 'IN0020201120', customer: 'Rohit Gupta', customerId: 'CUS-20033', bondName: 'GoI 7.26% 2033', type: 'G-Sec', faceValue: 100, qty: 5000, couponRate: 7.26, yieldToMaturity: 7.18, purchasePrice: 101.5, currentPrice: 99.8, invested: 507500, currentValue: 499000, maturityDate: 'Aug 2033', status: 'Active', branch: 'Nariman Point', rating: 'Sovereign' },
    { id: 'B005', isin: 'INE134E08KG0', customer: 'Anjali Das', customerId: 'CUS-30077', bondName: 'Power Finance Corp', type: 'NCD', faceValue: 1000, qty: 500, couponRate: 8.5, yieldToMaturity: 8.6, purchasePrice: 1000, currentPrice: 1012, invested: 500000, currentValue: 506000, maturityDate: 'Mar 2027', status: 'Active', branch: 'Powai', rating: 'AAA' },
];
const TYPE_PIE = [{ name: 'NCD', value: BONDS.filter(b => b.type === 'NCD').length, color: '#10b981' }, { name: 'G-Sec', value: BONDS.filter(b => b.type === 'G-Sec').length, color: '#0ea5e9' }, { name: 'SGB', value: BONDS.filter(b => b.type === 'SGB').length, color: '#f59e0b' }];
const COUPON_DATA = BONDS.filter(b => b.status === 'Active').map(b => ({ name: b.bondName.split(' ').slice(0, 2).join(' '), coupon: b.couponRate, ytm: b.yieldToMaturity }));
const RATING_COLOR: Record<string, string> = { 'AAA': 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20', 'Sovereign': 'text-blue-600 bg-blue-50 dark:bg-blue-900/20', 'AA+': 'text-sky-600 bg-sky-50 dark:bg-sky-900/20' };
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const T = ({ active, payload, label }: any) => !active || !payload?.length ? null : (<div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs"><p className="font-bold mb-1">{label}</p>{payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color ?? p.fill }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}%</span></div>)}</div>);
export default function BondsSecurities({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState<keyof Bond>('currentValue'); const [dir, setDir] = useState<'asc' | 'desc'>('desc');
    const [selectedBond, setSelectedBond] = useState<Bond | null>(null);
    const filtered = [...BONDS].filter(b => !search || (b.customer.toLowerCase().includes(search.toLowerCase()) || b.bondName.toLowerCase().includes(search.toLowerCase()))).sort((a, b) => { const av = a[sort], bv = b[sort]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return dir === 'asc' ? c : -c; });
    const doSort = (k: keyof Bond) => { if (sort === k) setDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setDir('desc'); } };
    const SI = ({ k }: { k: keyof Bond }) => sort === k ? (dir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;
    const totalInv = BONDS.filter(b => b.status === 'Active').reduce((s, b) => s + b.invested, 0);
    const totalCurr = BONDS.filter(b => b.status === 'Active').reduce((s, b) => s + b.currentValue, 0);
    const annualCoupon = BONDS.filter(b => b.status === 'Active').reduce((s, b) => s + (b.invested * b.couponRate / 100), 0);
    return (
        <>
            {selectedBond ? (
                <BondDetailView bond={selectedBond} onBack={() => setSelectedBond(null)} />
            ) : (
                <div className="space-y-6 pb-10">
                    <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1"><button onClick={() => onNavigate?.('All Investment Products')} className="hover:text-emerald-600 transition-colors">Investments</button><ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Bonds & Securities</span></div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-200 dark:shadow-none"><BarChart3 size={16} className="text-white" /></div>
                                Bonds & Securities
                            </h1>
                            <p className="text-xs text-slate-400 mt-1">{BONDS.filter(b => b.status === 'Active').length} active bonds · {fmtL(totalCurr)} portfolio · {fmtL(annualCoupon)} annual coupon income</p>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 self-start sm:self-auto"><Download size={13} /> Export</button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[{ label: 'Bond AUM', val: fmtL(totalCurr), c: 'text-emerald-600' }, { label: 'Annual Coupon', val: fmtL(annualCoupon), c: 'text-amber-600' }, { label: 'Gain (P&L)', val: fmtL(totalCurr - totalInv), c: totalCurr >= totalInv ? 'text-emerald-600' : 'text-red-600' }, { label: 'Matured', val: `${BONDS.filter(b => b.status === 'Matured').length}`, c: 'text-blue-600' }].map((k, i) => (
                            <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5"><p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p><p className={cn('text-xl font-bold mt-0.5', k.c)}>{k.val}</p></div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div {...fd(0.12)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Coupon Rate vs YTM</h3>
                            <div className="h-[170px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={COUPON_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={4}><CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} /><XAxis dataKey="name" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} /><Tooltip content={<T />} /><Bar isAnimationActive={false} dataKey="coupon" name="Coupon %" fill="#10b981" radius={[4, 4, 0, 0]} barSize={18} /><Bar isAnimationActive={false} dataKey="ytm" name="YTM %" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={18} /></BarChart></ResponsiveContainer></div>
                        </div>
                        <div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Bond Type Mix</h3>
                            <div className="h-[120px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie isAnimationActive={false} data={TYPE_PIE.filter(t => t.value > 0)} cx="50%" cy="50%" innerRadius={28} outerRadius={50} paddingAngle={3} dataKey="value">{TYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
                            <div className="grid grid-cols-2 gap-1 mt-2">{TYPE_PIE.filter(t => t.value > 0).map(t => <div key={t.name} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: t.color }} /><span className="text-[10px] text-slate-400">{t.name}</span><span className="text-[10px] font-bold ml-auto" style={{ color: t.color }}>{t.value}</span></div>)}</div>
                        </div>
                    </div>
                    <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                            <div><h2 className="text-sm font-semibold text-slate-800 dark:text-white">Bond Register</h2></div>
                            <div className="relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Customer / Bond..." className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 w-44" /></div>
                        </div>
                        <div className="overflow-x-auto"><table className="w-full text-left min-w-[1000px]">
                            <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{[{ l: 'ISIN', k: 'isin' as keyof Bond }, { l: 'Customer', k: 'customer' as keyof Bond }, { l: 'Bond Name', k: 'bondName' as keyof Bond }, { l: 'Type', k: 'type' as keyof Bond }, { l: 'Rating', k: 'rating' as keyof Bond }, { l: 'Status', k: 'status' as keyof Bond }, { l: 'Qty', k: 'qty' as keyof Bond }, { l: 'Coupon', k: 'couponRate' as keyof Bond }, { l: 'YTM', k: 'yieldToMaturity' as keyof Bond }, { l: 'Invested', k: 'invested' as keyof Bond }, { l: 'Curr Value', k: 'currentValue' as keyof Bond }, { l: 'Maturity', k: 'maturityDate' as keyof Bond }].map(h => <th key={h.l} onClick={() => doSort(h.k)} className="text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap cursor-pointer hover:text-slate-600 select-none"><span className="flex items-center gap-1">{h.l}<SI k={h.k} /></span></th>)}</tr></thead>
                            <tbody>{filtered.map((b, i) => {
                                const g = b.currentValue - b.invested; return (
                                    <tr key={b.id} onClick={() => setSelectedBond(b)} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/10 transition-colors cursor-pointer">
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{b.isin}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><p className="text-xs font-semibold text-slate-800 dark:text-white">{b.customer}</p><p className="text-[10px] text-slate-400">{b.branch}</p></td>
                                        <td className="py-3.5 pl-5 pr-3 max-w-[140px]"><p className="text-xs font-semibold text-indigo-600 truncate">{b.bondName}</p></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 dark:bg-neutral-800">{b.type}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', RATING_COLOR[b.rating] ?? 'bg-slate-100 text-slate-600')}>{b.rating}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', b.status === 'Active' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : b.status === 'Matured' ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' : 'bg-slate-100 text-slate-500 dark:bg-neutral-800')}>{b.status}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs text-slate-600 dark:text-slate-400">{b.qty.toLocaleString('en-IN')}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-black text-emerald-600">{b.couponRate}%</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-sky-600">{b.yieldToMaturity}%</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{fmtL(b.invested)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-xs font-bold', g >= 0 ? 'text-emerald-600' : 'text-red-600')}>{fmtL(b.currentValue)}</span></td>
                                        <td className="py-3.5 pl-5 pr-5"><span className={cn('text-[10px] font-semibold', b.status === 'Matured' ? 'text-blue-600' : 'text-slate-500 dark:text-slate-400')}>{b.maturityDate}</span></td>
                                    </tr>
                                );
                            })}</tbody>
                        </table></div>
                    </div>
                </div>
            )}
        </>
    );
}
