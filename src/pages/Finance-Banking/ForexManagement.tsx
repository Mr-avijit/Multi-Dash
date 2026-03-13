import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Globe, ChevronRight, Download, RefreshCw, Search, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, CheckCircle2, Clock, XCircle, Zap, BarChart3, Activity, Shield } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Pagination, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis } from '@/components/ui/pagination';
import FxDealDetailView from './FxDealDetailView';

type DealStatus = 'Settled' | 'Pending' | 'Open' | 'Cancelled';
interface FxDeal { id: string; pair: string; type: 'Spot' | 'Forward' | 'Swap' | 'Option'; direction: 'Buy' | 'Sell'; amount: number; rate: number; counterparty: string; status: DealStatus; maturity: string; pnl: number; }

const DEALS: FxDeal[] = [
    { id: 'FX001', pair: 'USD/INR', type: 'Spot', direction: 'Buy', amount: 5000000, rate: 82.45, counterparty: 'CitiBank', status: 'Settled', maturity: '04 Mar 2025', pnl: 28000 },
    { id: 'FX002', pair: 'EUR/INR', type: 'Forward', direction: 'Sell', amount: 2000000, rate: 89.20, counterparty: 'Deutsche Bank', status: 'Open', maturity: '28 Mar 2025', pnl: -12000 },
    { id: 'FX003', pair: 'GBP/INR', type: 'Spot', direction: 'Buy', amount: 1500000, rate: 104.75, counterparty: 'Barclays', status: 'Settled', maturity: '04 Mar 2025', pnl: 9500 },
    { id: 'FX004', pair: 'USD/INR', type: 'Swap', direction: 'Sell', amount: 10000000, rate: 82.65, counterparty: 'HSBC', status: 'Pending', maturity: '11 Mar 2025', pnl: 0 },
    { id: 'FX005', pair: 'JPY/INR', type: 'Option', direction: 'Buy', amount: 500000000, rate: 0.556, counterparty: 'SBI', status: 'Open', maturity: '31 Mar 2025', pnl: 4200 },
    { id: 'FX006', pair: 'EUR/INR', type: 'Spot', direction: 'Buy', amount: 3000000, rate: 89.05, counterparty: 'BNP Paribas', status: 'Settled', maturity: '04 Mar 2025', pnl: 18000 },
    { id: 'FX007', pair: 'USD/INR', type: 'Forward', direction: 'Buy', amount: 7500000, rate: 83.10, counterparty: 'Standard Chartered', status: 'Open', maturity: '30 Jun 2025', pnl: 0 },
    { id: 'FX008', pair: 'AED/INR', type: 'Spot', direction: 'Sell', amount: 2000000, rate: 22.45, counterparty: 'ICICI Bank', status: 'Cancelled', maturity: '04 Mar 2025', pnl: -3200 },
];

const RATE_TREND = [
    { d: 'Mon', usd: 82.10, eur: 88.90, gbp: 104.20 },
    { d: 'Tue', usd: 82.25, eur: 89.05, gbp: 104.50 },
    { d: 'Wed', usd: 82.45, eur: 89.20, gbp: 104.75 },
    { d: 'Thu', usd: 82.38, eur: 89.10, gbp: 104.60 },
    { d: 'Fri', usd: 82.55, eur: 89.35, gbp: 104.90 },
    { d: 'Sat', usd: 82.48, eur: 89.25, gbp: 104.80 },
    { d: 'Sun', usd: 82.52, eur: 89.30, gbp: 104.85 },
];

const EXPOSURE = [
    { name: 'USD', value: 55, color: '#0ea5e9' },
    { name: 'EUR', value: 22, color: '#6366f1' },
    { name: 'GBP', value: 13, color: '#10b981' },
    { name: 'JPY', value: 6, color: '#f59e0b' },
    { name: 'Others', value: 4, color: '#94a3b8' },
];

const STATUS_CFG: Record<DealStatus, { badge: string; icon: React.ReactNode }> = {
    Settled: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <CheckCircle2 size={10} /> },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <Clock size={10} /> },
    Open: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', icon: <Activity size={10} /> },
    Cancelled: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', icon: <XCircle size={10} /> },
};

const fmtM = (n: number) => n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : `$${(n / 1000).toFixed(0)}K`;
const fmtINR = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : `₹${(n / 100000).toFixed(1)}L`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const Tip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-600 mb-1">{label}</p>
            {payload.map((p: any) => <div key={p.name} className="flex gap-1.5 mt-0.5"><span className="w-1.5 h-1.5 rounded-full mt-0.5 flex-shrink-0" style={{ background: p.stroke || p.fill }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span></div>)}
        </div>
    );
};

const TYPE_COLOR: Record<string, string> = { Spot: '#0ea5e9', Forward: '#6366f1', Swap: '#10b981', Option: '#f59e0b' };
const PAGE_SIZE = 5;

export default function ForexManagement({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [tab, setTab] = useState<'Positions' | 'Deals' | 'Rates' | 'Hedging'>('Positions');
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [page, setPage] = useState(1);
    const [selectedDeal, setSelectedDeal] = useState<FxDeal | null>(null);

    const filtered = useMemo(() => DEALS.filter(d =>
        (typeFilter === 'All' || d.type === typeFilter) &&
        (!search || d.pair.toLowerCase().includes(search.toLowerCase()) || d.counterparty.toLowerCase().includes(search.toLowerCase()))
    ), [typeFilter, search]);

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPnL = DEALS.reduce((s, d) => s + d.pnl, 0);
    const openDeals = DEALS.filter(d => d.status === 'Open').length;

    if (selectedDeal) return <FxDealDetailView deal={selectedDeal} allDeals={filtered} onBack={() => setSelectedDeal(null)} onSelect={setSelectedDeal} />;

    const pages = totalPages <= 7 ? Array.from({ length: totalPages }, (_, i) => i + 1) : (() => {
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
                        <button onClick={() => onNavigate?.('Cash & Liquidity Management')} className="hover:text-emerald-600 transition-colors">Treasury</button>
                        <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Foreign Exchange (Forex)</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}><Globe size={15} /></div>
                        Foreign Exchange (Forex)
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{DEALS.length} deals · <span className={cn('font-bold', totalPnL >= 0 ? 'text-emerald-600' : 'text-red-600')}>{totalPnL >= 0 ? '+' : ''}₹{totalPnL.toLocaleString('en-IN')} P&L</span> · {openDeals} open positions</p>
                </div>
                <div className="flex gap-2">
                    <motion.button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}>
                        <RefreshCw size={13} /> Refresh Rates
                    </motion.button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* KPI */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { l: 'Total FX Volume', v: '$29.5M', sub: 'Today', from: 'from-emerald-500', to: 'to-teal-600', delta: '+11%', up: true },
                    { l: 'Open Positions', v: openDeals, sub: 'Active deals', from: 'from-sky-500', to: 'to-blue-600', delta: `${openDeals} deals`, up: null },
                    { l: 'Today\'s P&L', v: totalPnL >= 0 ? `+₹${(totalPnL / 100).toFixed(0)}` : `₹${(totalPnL / 100).toFixed(0)}`, sub: 'Realised + Unrealised', from: totalPnL >= 0 ? 'from-emerald-500' : 'from-red-500', to: totalPnL >= 0 ? 'to-teal-600' : 'to-rose-600', delta: totalPnL >= 0 ? '+ve' : '-ve', up: totalPnL >= 0 },
                    { l: 'USD/INR Rate', v: '82.52', sub: 'Live rate', from: 'from-amber-400', to: 'to-orange-500', delta: '+0.07', up: true },
                ].map((k, i) => (
                    <div key={k.l} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white shadow-sm text-xs font-bold', k.from, k.to)}>₿</div>
                            {k.up !== null && <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>{k.up ? <TrendingUp size={8} className="inline" /> : <TrendingDown size={8} className="inline" />} {k.delta}</span>}
                        </div>
                        <p className="text-xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Live Rates Banner */}
            <div {...fd(0.1)} className="flex flex-wrap gap-3 p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/10 dark:to-teal-900/10 border border-emerald-100 dark:border-emerald-900/30">
                {[{ pair: 'USD/INR', bid: '82.48', ask: '82.52', chg: '+0.07', up: true }, { pair: 'EUR/INR', bid: '89.28', ask: '89.32', chg: '+0.14', up: true }, { pair: 'GBP/INR', bid: '104.79', ask: '104.85', chg: '-0.12', up: false }, { pair: 'JPY/INR', bid: '0.554', ask: '0.558', chg: '+0.002', up: true }, { pair: 'AED/INR', bid: '22.43', ask: '22.46', chg: '-0.02', up: false }].map((r) => (
                    <div key={r.pair} className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 shadow-sm min-w-[160px]">
                        <div>
                            <p className="text-xs font-black text-slate-800 dark:text-white">{r.pair}</p>
                            <p className="text-[10px] text-slate-400">Bid: {r.bid} / Ask: {r.ask}</p>
                        </div>
                        <span className={cn('ml-auto text-xs font-bold', r.up ? 'text-emerald-600' : 'text-red-600')}>{r.chg}</span>
                    </div>
                ))}
            </div>

            {/* Charts row */}
            <div className="grid lg:grid-cols-3 gap-4">
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-4">USD / EUR / GBP vs INR — 7 Day Trend</p>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={RATE_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                                <Tooltip content={<Tip />} />
                                <Line isAnimationActive={false} dataKey="usd" name="USD/INR" stroke="#0ea5e9" strokeWidth={2} dot={false} />
                                <Line isAnimationActive={false} dataKey="eur" name="EUR/INR" stroke="#6366f1" strokeWidth={2} dot={false} />
                                <Line isAnimationActive={false} dataKey="gbp" name="GBP/INR" stroke="#10b981" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">Currency Exposure</p>
                    <div className="h-[100px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart><Pie isAnimationActive={false} data={EXPOSURE} cx="50%" cy="50%" innerRadius={26} outerRadius={46} paddingAngle={3} dataKey="value">{EXPOSURE.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip formatter={(v: any) => [`${v}%`, '']} /></PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1 mt-2">
                        {EXPOSURE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-500 w-8">{e.name}</span>
                                <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: e.color }} />
                                </div>
                                <span className="text-[10px] font-bold" style={{ color: e.color }}>{e.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Deal Register */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                    <p className="text-sm font-semibold text-slate-800 dark:text-white flex-1">FX Deal Register</p>
                    <div className="relative"><Search size={11} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pair / counterparty..." className="pl-7 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 w-44" /></div>
                    <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                        {['All', 'Spot', 'Forward', 'Swap', 'Option'].map(t => <option key={t}>{t}</option>)}
                    </select>
                </div>
                <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-neutral-800">
                    <table className="w-full text-left min-w-[750px]">
                        <thead><tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                            {['Deal ID', 'Pair', 'Type', 'Direction', 'Amount', 'Rate', 'Counterparty', 'Status', 'P&L', 'Maturity'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap">{h}</th>)}
                        </tr></thead>
                        <tbody>
                            {paginated.map((d, i) => {
                                const sc = STATUS_CFG[d.status];
                                return (
                                    <tr key={d.id}
                                        onClick={() => setSelectedDeal(d)}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-emerald-50/20 dark:hover:bg-emerald-900/5 transition-colors cursor-pointer">
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] font-mono text-slate-500">{d.id}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-black text-slate-700 dark:text-slate-300">{d.pair}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: TYPE_COLOR[d.type] }}>{d.type}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className={cn('text-[10px] font-bold flex items-center gap-0.5', d.direction === 'Buy' ? 'text-emerald-600' : 'text-red-500')}>{d.direction === 'Buy' ? <ArrowDownLeft size={9} /> : <ArrowUpRight size={9} />}{d.direction}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{fmtM(d.amount)}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{d.rate.toFixed(3)}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-xs text-slate-600 dark:text-slate-400">{d.counterparty}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>{sc.icon}{d.status}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className={cn('text-xs font-bold', d.pnl > 0 ? 'text-emerald-600' : d.pnl < 0 ? 'text-red-600' : 'text-slate-400')}>{d.pnl === 0 ? '—' : d.pnl > 0 ? `+₹${d.pnl.toLocaleString()}` : `₹${d.pnl.toLocaleString()}`}</span></td>
                                        <td className="py-3.5 pl-4 pr-4"><span className="text-[10px] text-slate-400">{d.maturity}</span></td>
                                    </tr>
                                );
                            })}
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
