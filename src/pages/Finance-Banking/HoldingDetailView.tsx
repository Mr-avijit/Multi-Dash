import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, BarChart3, CheckCircle2, Shield, Download, AlertCircle, RefreshCw, Check, TrendingUp, TrendingDown, FileText, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type HoldingType = 'G-Sec' | 'SDL' | 'T-Bill' | 'Corporate Bond' | 'Equity' | 'MF';
interface Holding { id: string; isin: string; name: string; type: HoldingType; qty: number; face: number; cost: number; mktValue: number; ytm: number; maturity: string; rating: string; pnl: number; }

const TYPE_COLOR: Record<HoldingType, string> = { 'G-Sec': '#6366f1', SDL: '#0ea5e9', 'T-Bill': '#8b5cf6', 'Corporate Bond': '#f59e0b', Equity: '#10b981', MF: '#94a3b8' };
const TYPE_DESC: Record<HoldingType, string> = {
    'G-Sec': 'Central government dated security issued by RBI. Sovereign-rated (SOV). Eligible for SLR.',
    SDL: 'State Development Loan — state government bond. Quasi-sovereign, slightly higher yield vs G-Sec.',
    'T-Bill': 'Short-term RBI treasury bill (91D/182D/364D). Zero-coupon; issued at discount.',
    'Corporate Bond': 'Debt instrument issued by corporates or PSUs. Rated by CRISIL/ICRA/CARE.',
    Equity: 'Listed equity shares held under FEMA limits. Market-to-market daily.',
    MF: 'Mutual Fund units — liquid/debt scheme investments for short-term surplus deployment.',
};

const PRICE_HISTORY = [
    { d: 'Mon', price: 98.2 }, { d: 'Tue', price: 98.4 }, { d: 'Wed', price: 98.7 },
    { d: 'Thu', price: 98.5 }, { d: 'Fri', price: 98.9 }, { d: 'Sat', price: 99.1 }, { d: 'Sun', price: 99.3 },
];

const fmtCr = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : `₹${(n / 100000).toFixed(2)}L`;
const TABS = ['Overview', 'Price History', 'Coupon & Accrual', 'Risk Metrics', 'Actions', 'Notes'] as const;

interface Props { holding: Holding; allHoldings: Holding[]; onBack: () => void; onSelect: (h: Holding) => void; }

export default function HoldingDetailView({ holding: h, allHoldings, onBack, onSelect }: Props) {
    const [tab, setTab] = useState<typeof TABS[number]>('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([{ time: '04 Mar 12:00', text: 'Security added from primary auction.' }]);
    const [actionDone, setActionDone] = useState<string | null>(null);

    const idx = allHoldings.findIndex(x => x.id === h.id);
    const costPerUnit = h.cost / h.qty;
    const mktPerUnit = h.mktValue / h.qty;
    const pnlPct = ((h.mktValue - h.cost) / h.cost * 100).toFixed(2);
    const annualCoupon = h.ytm > 0 ? h.mktValue * h.ytm / 100 : 0;
    const accrued = annualCoupon / 2 * 0.41; // approx half-year accrued

    return (
        <div className="space-y-5 pb-10">
            <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                    <button onClick={onBack} className="hover:text-indigo-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Investment Portfolio</button>
                    <span>/</span><span className="text-slate-700 dark:text-slate-300 font-medium font-mono">{h.isin}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: TYPE_COLOR[h.type] }}><BarChart3 size={15} /></div>
                            {h.name}
                        </h1>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: TYPE_COLOR[h.type] }}>{h.type}</span>
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded', h.rating === 'SOV' ? 'bg-indigo-100 text-indigo-700' : h.rating.startsWith('AA') ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600')}>
                                <Shield size={8} className="inline mr-0.5" />{h.rating}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500 font-mono">{h.isin}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => idx > 0 && onSelect(allHoldings[idx - 1])} disabled={idx === 0} className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={13} /> Prev</button>
                        <span className="text-xs text-slate-400">{idx + 1}/{allHoldings.length}</span>
                        <button onClick={() => idx < allHoldings.length - 1 && onSelect(allHoldings[idx + 1])} disabled={idx === allHoldings.length - 1} className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">Next <ChevronRight size={13} /></button>
                    </div>
                </div>
            </div>

            {/* KPI */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Market Value', v: fmtCr(h.mktValue) },
                    { l: 'Cost / Book Value', v: fmtCr(h.cost) },
                    { l: 'Unrealised P&L', v: (h.pnl >= 0 ? '+' : '') + fmtCr(h.pnl), color: h.pnl >= 0 ? 'text-emerald-600' : 'text-red-600' },
                    { l: 'P&L %', v: `${parseFloat(pnlPct) >= 0 ? '+' : ''}${pnlPct}%`, color: parseFloat(pnlPct) >= 0 ? 'text-emerald-600' : 'text-red-600' },
                ].map((k, i) => (
                    <div key={k.l}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 shadow-sm p-4">
                        <p className={cn('text-sm font-black', k.color ?? 'text-slate-800 dark:text-white')}>{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">{k.l}</p>
                    </div>
                ))}
            </div>

            {/* Tabs */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => <button key={t} onClick={() => setTab(t)} className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')} style={tab === t ? { background: TYPE_COLOR[h.type] } : {}}>{t}</button>)}
                </div>
                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {tab === 'Overview' && (
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Security Details</p>
                                    {[['ISIN', h.isin], ['Security Name', h.name], ['Asset Type', h.type], ['Quantity', h.qty.toLocaleString('en-IN')], ['Face Value', `₹${h.face} per unit`], ['Cost Price / Unit', `₹${costPerUnit.toFixed(2)}`], ['Mkt Price / Unit', `₹${mktPerUnit.toFixed(2)}`], ['YTM / Return', h.ytm > 0 ? `${h.ytm}% p.a.` : 'N/A'], ['Rating', h.rating], ['Maturity', h.maturity]].map(([l, v]) => (
                                        <div key={l} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0">
                                            <span className="text-[11px] text-slate-400">{l}</span>
                                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 max-w-[55%] text-right">{v}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-4">
                                    <div className="p-4 rounded-xl border border-slate-100 dark:border-neutral-700" style={{ background: `${TYPE_COLOR[h.type]}10` }}>
                                        <p className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: TYPE_COLOR[h.type] }}>About {h.type}</p>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{TYPE_DESC[h.type]}</p>
                                    </div>
                                    <div className={cn('p-4 rounded-xl border', h.pnl >= 0 ? 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/30' : 'bg-red-50 border-red-100 dark:bg-red-900/10 dark:border-red-900/30')}>
                                        <div className="flex items-center gap-2 mb-1">{h.pnl >= 0 ? <TrendingUp size={12} className="text-emerald-600" /> : <TrendingDown size={12} className="text-red-600" />}<p className="text-xs font-bold text-slate-700 dark:text-slate-300">Unrealised P&L</p></div>
                                        <p className={cn('text-2xl font-black', h.pnl >= 0 ? 'text-emerald-600' : 'text-red-600')}>{h.pnl >= 0 ? '+' : ''}{fmtCr(h.pnl)}</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">{pnlPct}% return on cost</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {tab === 'Price History' && (
                            <div>
                                <p className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Clean Price — 7 Day Trend</p>
                                <div className="h-[200px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={PRICE_HISTORY} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                            <defs><linearGradient id="gph" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={TYPE_COLOR[h.type]} stopOpacity={0.2} /><stop offset="95%" stopColor={TYPE_COLOR[h.type]} stopOpacity={0} /></linearGradient></defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                            <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                                            <Tooltip formatter={(v: any) => [`₹${v}`, 'Clean Price']} />
                                            <Area isAnimationActive={false} dataKey="price" name="Price" stroke={TYPE_COLOR[h.type]} strokeWidth={2} fill="url(#gph)" dot={false} />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="grid grid-cols-3 gap-3 mt-4">
                                    {[{ l: '7D Low', v: '₹98.20' }, { l: 'Current', v: `₹${mktPerUnit.toFixed(2)}` }, { l: '7D High', v: '₹99.30' }].map(x => (
                                        <div key={x.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700 text-center">
                                            <p className="text-xs font-black text-slate-800 dark:text-white">{x.v}</p>
                                            <p className="text-[10px] text-slate-400">{x.l}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {tab === 'Coupon & Accrual' && (
                            <div className="space-y-4">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">Coupon & Interest Accrual</p>
                                {h.ytm > 0 ? (
                                    <>
                                        <div className="grid sm:grid-cols-3 gap-3">
                                            {[{ l: 'Annual Coupon', v: `₹${(annualCoupon / 100000).toFixed(2)}L` }, { l: 'Semi-Annual Payment', v: `₹${(annualCoupon / 2 / 100000).toFixed(2)}L` }, { l: 'Accrued Interest', v: `₹${(accrued / 100000).toFixed(2)}L` }].map(x => (
                                                <div key={x.l} className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                                                    <p className="text-sm font-black text-indigo-700 dark:text-indigo-400">{x.v}</p>
                                                    <p className="text-[10px] text-slate-400">{x.l}</p>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700 text-xs text-slate-600 dark:text-slate-400">
                                            <p className="font-bold text-slate-700 dark:text-slate-300 mb-1">Full Price (Dirty Price)</p>
                                            <p>= Clean Price × Qty + Accrued Interest = <span className="font-bold text-indigo-600">{fmtCr(h.mktValue + accrued)}</span></p>
                                        </div>
                                    </>
                                ) : <p className="text-xs text-slate-400">Not applicable — {h.type} is a zero-coupon / non-debt instrument.</p>}
                            </div>
                        )}

                        {tab === 'Risk Metrics' && (
                            <div className="space-y-4">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">Interest Rate & Market Risk</p>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { l: 'Modified Duration', v: h.ytm > 0 ? `${(3.2 + Math.random()).toFixed(2)} yrs` : 'N/A' },
                                        { l: 'DV01 (per ₹Cr)', v: h.ytm > 0 ? `₹${(1800 + Math.random() * 400).toFixed(0)}` : 'N/A' },
                                        { l: 'Convexity', v: h.ytm > 0 ? `${(12 + Math.random() * 4).toFixed(2)}` : 'N/A' },
                                        { l: 'Spread vs Benchmark', v: h.type === 'G-Sec' ? 'Benchmark' : `+${(20 + Math.random() * 100).toFixed(0)}bps` },
                                        { l: 'Liquidity Category', v: h.type === 'G-Sec' || h.type === 'T-Bill' ? 'Highly Liquid' : h.type === 'SDL' ? 'Moderately Liquid' : 'Less Liquid' },
                                        { l: 'SLR Eligible', v: ['G-Sec', 'SDL', 'T-Bill'].includes(h.type) ? 'Yes ✓' : 'No' },
                                        { l: 'Haircut (Repo)', v: h.type === 'G-Sec' ? '2.5%' : h.type === 'SDL' ? '5%' : 'N/A' },
                                        { l: 'VaR (99%, 10D)', v: `₹${((h.mktValue * 0.012) / 100000).toFixed(1)}L` },
                                    ].map(x => (
                                        <div key={x.l} className="flex justify-between p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                            <span className="text-xs text-slate-500">{x.l}</span>
                                            <span className="text-xs font-bold text-slate-800 dark:text-white">{x.v}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { l: 'Mark to Market (MTM)', c: 'bg-indigo-600 hover:bg-indigo-700 text-white', d: false },
                                        { l: 'Sell / Divest', c: 'bg-red-600 hover:bg-red-700 text-white', d: false },
                                        { l: 'Use as Repo Collateral', c: 'bg-amber-500 hover:bg-amber-600 text-white', d: !['G-Sec', 'SDL', 'T-Bill'].includes(h.type) },
                                        { l: 'Download Holding Statement', c: 'bg-emerald-600 hover:bg-emerald-700 text-white', d: false },
                                        { l: 'Soft-Lock for SLR', c: 'bg-violet-600 hover:bg-violet-700 text-white', d: !['G-Sec', 'SDL', 'T-Bill'].includes(h.type) },
                                        { l: 'Escalate / Flag for Review', c: 'bg-rose-600 hover:bg-rose-700 text-white', d: false },
                                    ].map(ac => (
                                        <motion.button key={ac.l} disabled={ac.d} onClick={() => setActionDone(ac.l)}
                                            className={cn('p-4 rounded-xl text-xs font-bold transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed', ac.c)}>{ac.l}</motion.button>
                                    ))}
                                </div>
                                {actionDone && <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 text-xs text-emerald-700 flex items-center gap-2"><CheckCircle2 size={13} /> {actionDone} executed.</div>}
                            </div>
                        )}

                        {tab === 'Notes' && (
                            <div className="space-y-4">
                                {notes.map((n, i) => <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700"><div className="flex justify-between mb-1"><span className="text-[10px] font-semibold text-slate-500">Portfolio Manager</span><span className="text-[10px] text-slate-400">{n.time}</span></div><p className="text-xs text-slate-700 dark:text-slate-300">{n.text}</p></div>)}
                                <div className="flex gap-2">
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={2} placeholder="Add note..." className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 resize-none" />
                                    <button disabled={!note.trim()} onClick={() => { setNotes(p => [...p, { time: 'Now', text: note }]); setNote(''); }} className="px-3 py-2 rounded-xl text-white text-xs font-bold disabled:opacity-40 self-end" style={{ background: TYPE_COLOR[h.type] }}>Save</button>
                                </div>
                            </div>
                        )}
                    </div>
                </AnimatePresence>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 shadow-sm">
                <button onClick={() => idx > 0 && onSelect(allHoldings[idx - 1])} disabled={idx === 0} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={14} />{idx > 0 ? allHoldings[idx - 1].isin : 'Previous'}</button>
                <span className="text-xs text-slate-400">{idx + 1} of {allHoldings.length}</span>
                <button onClick={() => idx < allHoldings.length - 1 && onSelect(allHoldings[idx + 1])} disabled={idx === allHoldings.length - 1} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 transition-all">{idx < allHoldings.length - 1 ? allHoldings[idx + 1].isin : 'Next'}<ChevronRight size={14} /></button>
            </div>
        </div>
    );
}
