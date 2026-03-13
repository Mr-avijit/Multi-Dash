import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { BarChart3, ChevronRight, Download, RefreshCw, Search, TrendingUp, TrendingDown, CheckCircle2, Clock, AlertCircle, Shield, Zap } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Pagination, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis } from '@/components/ui/pagination';
import HoldingDetailView from './HoldingDetailView';

type HoldingType = 'G-Sec' | 'SDL' | 'T-Bill' | 'Corporate Bond' | 'Equity' | 'MF';
interface Holding { id: string; isin: string; name: string; type: HoldingType; qty: number; face: number; cost: number; mktValue: number; ytm: number; maturity: string; rating: string; pnl: number; }

const HOLDINGS: Holding[] = [
    { id: 'H001', isin: 'IN0020231234', name: '7.26% GS 2033', type: 'G-Sec', qty: 5000, face: 1000, cost: 510000000, mktValue: 524500000, ytm: 6.98, maturity: '14 Jan 2033', rating: 'SOV', pnl: 14500000 },
    { id: 'H002', isin: 'IN0220241234', name: '7.09% GS 2054', type: 'G-Sec', qty: 2500, face: 1000, cost: 248000000, mktValue: 251800000, ytm: 7.06, maturity: '08 Aug 2054', rating: 'SOV', pnl: 3800000 },
    { id: 'H003', isin: 'IN1120231345', name: 'MH SDL 7.55% 2030', type: 'SDL', qty: 1000, face: 1000, cost: 104000000, mktValue: 106200000, ytm: 7.12, maturity: '22 Mar 2030', rating: 'SOV', pnl: 2200000 },
    { id: 'H004', isin: 'IN0012025001', name: '91-Day T-Bill', type: 'T-Bill', qty: 5000, face: 1000, cost: 491500000, mktValue: 493000000, ytm: 6.58, maturity: '30 May 2025', rating: 'SOV', pnl: 1500000 },
    { id: 'H005', isin: 'INE134E08KG3', name: 'HDFC Bank Bond 7.95% 2027', type: 'Corporate Bond', qty: 500, face: 10000, cost: 51200000, mktValue: 50900000, ytm: 8.05, maturity: '15 Jun 2027', rating: 'AAA', pnl: -300000 },
    { id: 'H006', isin: 'INE040A01034', name: 'HDFC Bank Equity', type: 'Equity', qty: 10000, face: 1, cost: 15800000, mktValue: 17200000, ytm: 0, maturity: '—', rating: 'N/A', pnl: 1400000 },
    { id: 'H007', isin: 'INF173K01FV4', name: 'SBI Liquid Fund – Growth', type: 'MF', qty: 250000, face: 10, cost: 2800000, mktValue: 3050000, ytm: 0, maturity: '—', rating: 'AAAmfs', pnl: 250000 },
    { id: 'H008', isin: 'INE001A07VQ2', name: 'TATA Capital NCD 8.35%', type: 'Corporate Bond', qty: 300, face: 10000, cost: 30500000, mktValue: 30200000, ytm: 8.52, maturity: '30 Sep 2026', rating: 'AA+', pnl: -300000 },
];

const MKT_TREND = [
    { d: 'Mon', value: 1340 }, { d: 'Tue', value: 1358 }, { d: 'Wed', value: 1372 },
    { d: 'Thu', value: 1365 }, { d: 'Fri', value: 1384 }, { d: 'Sat', value: 1391 }, { d: 'Sun', value: 1396 },
];

const TYPE_PIE = [
    { name: 'G-Sec', value: 56, color: '#6366f1' }, { name: 'SDL', value: 9, color: '#0ea5e9' },
    { name: 'T-Bill', value: 21, color: '#8b5cf6' }, { name: 'Corp Bond', value: 7, color: '#f59e0b' },
    { name: 'Equity', value: 5, color: '#10b981' }, { name: 'MF', value: 2, color: '#94a3b8' },
];

const TYPE_COLOR: Record<HoldingType, string> = { 'G-Sec': '#6366f1', SDL: '#0ea5e9', 'T-Bill': '#8b5cf6', 'Corporate Bond': '#f59e0b', Equity: '#10b981', MF: '#94a3b8' };
const fmtCr = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : `₹${(n / 100000).toFixed(1)}L`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const Tip = ({ active, payload, label }: any) => active && payload?.length ? <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs"><p className="font-bold text-slate-600 mb-1">{label}</p>{payload.map((p: any) => <div key={p.name} className="flex gap-1.5"><span className="text-slate-400">{p.name}:</span><span className="font-bold">₹{p.value}Cr</span></div>)}</div> : null;
const PAGE_SIZE = 5;

export default function TreasuryInvestmentPortfolio({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [page, setPage] = useState(1);
    const [selectedHolding, setSelectedHolding] = useState<Holding | null>(null);

    const filtered = useMemo(() => HOLDINGS.filter(h =>
        (typeFilter === 'All' || h.type === typeFilter) &&
        (!search || h.name.toLowerCase().includes(search.toLowerCase()) || h.isin.toLowerCase().includes(search.toLowerCase()))
    ), [typeFilter, search]);

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalMktVal = HOLDINGS.reduce((s, h) => s + h.mktValue, 0);
    const totalPnL = HOLDINGS.reduce((s, h) => s + h.pnl, 0);

    if (selectedHolding) return <HoldingDetailView holding={selectedHolding} allHoldings={filtered} onBack={() => setSelectedHolding(null)} onSelect={setSelectedHolding} />;

    const pages = (() => {
        if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
        const r: (number | string)[] = [1];
        const s = Math.max(2, page - 2), e = Math.min(totalPages - 1, page + 2);
        if (s > 2) r.push('...');
        for (let i = s; i <= e; i++) r.push(i);
        if (e < totalPages - 1) r.push('...');
        r.push(totalPages);
        return r;
    })();

    return (
        <div className="space-y-6 pb-10">
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('Cash & Liquidity Management')} className="hover:text-indigo-600 transition-colors">Treasury</button>
                        <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Investment Portfolio</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}><BarChart3 size={15} /></div>
                        Investment Portfolio
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{HOLDINGS.length} holdings · <span className="text-indigo-600 font-bold">{fmtCr(totalMktVal)}</span> market value · <span className={cn('font-bold', totalPnL >= 0 ? 'text-emerald-600' : 'text-red-600')}>{fmtCr(totalPnL)} unrealised P&L</span></p>
                </div>
                <div className="flex gap-2">
                    <motion.button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}><RefreshCw size={13} /> Refresh MTM</motion.button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50"><Download size={13} /> Export</button>
                </div>
            </div>

            {/* KPI */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { l: 'Market Value', v: fmtCr(totalMktVal), sub: 'MTM — today', from: 'from-indigo-500', to: 'to-violet-700', delta: '+2.4%', up: true },
                    { l: 'Unrealised P&L', v: fmtCr(totalPnL), sub: '8 securities', from: 'from-emerald-500', to: 'to-teal-600', delta: '+12bps', up: true },
                    { l: 'Holdings', v: HOLDINGS.length, sub: 'Instruments', from: 'from-sky-500', to: 'to-blue-600', delta: '2 G-Sec', up: null },
                    { l: 'Avg Modified Duration', v: '3.84 yrs', sub: 'Interest rate risk', from: 'from-amber-400', to: 'to-orange-500', delta: '-0.2 yrs', up: false },
                ].map((k, i) => (
                    <div key={k.l} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}><Shield size={12} /></div>
                            {k.up !== null && <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>{k.up ? '▲' : '▼'} {k.delta}</span>}
                        </div>
                        <p className="text-xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-3 gap-4">
                <div {...fd(0.12)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">Portfolio MTM — 7 Day (₹Cr)</p>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={MKT_TREND} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                <defs><linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                                <Tooltip content={<Tip />} />
                                <Area isAnimationActive={false} dataKey="value" name="Portfolio Value" stroke="#6366f1" strokeWidth={2.5} fill="url(#gp)" dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">Asset Class Mix</p>
                    <div className="h-[100px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart><Pie isAnimationActive={false} data={TYPE_PIE} cx="50%" cy="50%" innerRadius={26} outerRadius={46} paddingAngle={3} dataKey="value">{TYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip formatter={(v: any) => [`${v}%`, '']} /></PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1 mt-2">
                        {TYPE_PIE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-500 flex-1">{e.name}</span>
                                <div className="w-16 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ background: e.color }} /></div>
                                <span className="text-[10px] font-bold" style={{ color: e.color }}>{e.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Holdings Table */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                    <p className="text-sm font-semibold text-slate-800 dark:text-white flex-1">Holdings Register</p>
                    <div className="relative"><Search size={11} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Name / ISIN..." className="pl-7 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 w-44" /></div>
                    <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                        {['All', 'G-Sec', 'SDL', 'T-Bill', 'Corporate Bond', 'Equity', 'MF'].map(t => <option key={t}>{t}</option>)}
                    </select>
                </div>
                <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-neutral-800">
                    <table className="w-full text-left min-w-[900px]">
                        <thead><tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                            {['ISIN', 'Security Name', 'Type', 'Qty', 'Cost', 'Mkt Value', 'YTM', 'Rating', 'Maturity', 'P&L'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap">{h}</th>)}
                        </tr></thead>
                        <tbody>
                            {paginated.map((h, i) => (
                                <tr key={h.id}
                                    onClick={() => setSelectedHolding(h)}
                                    className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/20 dark:hover:bg-indigo-900/5 transition-colors cursor-pointer">
                                    <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] font-mono text-slate-400">{h.isin}</span></td>
                                    <td className="py-3.5 pl-4 pr-2"><p className="text-xs font-semibold text-slate-700 dark:text-slate-300 max-w-[200px] truncate">{h.name}</p></td>
                                    <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: TYPE_COLOR[h.type] }}>{h.type}</span></td>
                                    <td className="py-3.5 pl-4 pr-2"><span className="text-xs text-slate-600 dark:text-slate-400">{h.qty.toLocaleString('en-IN')}</span></td>
                                    <td className="py-3.5 pl-4 pr-2"><span className="text-xs text-slate-600 dark:text-slate-400">{fmtCr(h.cost)}</span></td>
                                    <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-black text-slate-800 dark:text-white">{fmtCr(h.mktValue)}</span></td>
                                    <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-semibold text-indigo-600">{h.ytm > 0 ? `${h.ytm}%` : '—'}</span></td>
                                    <td className="py-3.5 pl-4 pr-2"><span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded', h.rating === 'SOV' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' : h.rating.startsWith('AA') ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600')}>{h.rating}</span></td>
                                    <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] text-slate-400">{h.maturity}</span></td>
                                    <td className="py-3.5 pl-4 pr-4"><span className={cn('text-xs font-black', h.pnl > 0 ? 'text-emerald-600' : h.pnl < 0 ? 'text-red-600' : 'text-slate-400')}>{h.pnl > 0 ? '+' : ''}{fmtCr(h.pnl)}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {totalPages > 1 && <div className="pt-3 overflow-x-auto"><Pagination>
                    <PaginationPrevious onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} />
                    {pages.map((p, i) => p === '...' ? <PaginationEllipsis key={`e${i}`} /> : <PaginationItem key={p} isActive={p === page} onClick={() => setPage(p as number)}>{p}</PaginationItem>)}
                    <PaginationNext onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} />
                </Pagination></div>}
            </div>
        </div>
    );
}
