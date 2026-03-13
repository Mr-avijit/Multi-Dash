import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Layers, ChevronRight, Download, RefreshCw, Search, TrendingUp, TrendingDown, CheckCircle2, Clock, XCircle, Activity, Zap } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Pagination, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis } from '@/components/ui/pagination';
import MMOpDetailView from './MMOpDetailView';

type OpStatus = 'Active' | 'Matured' | 'Pending' | 'Cancelled';
type OpType = 'Call Money' | 'Notice Money' | 'CBLo' | 'T-Bill' | 'CP' | 'CD' | 'Repo' | 'Rev Repo';
interface MMOp { id: string; type: OpType; counterparty: string; amount: number; rate: number; start: string; maturity: string; tenor: string; status: OpStatus; dir: 'Lend' | 'Borrow'; }

const OPS: MMOp[] = [
    { id: 'MM001', type: 'Call Money', counterparty: 'HDFC Bank', amount: 100000000, rate: 6.85, start: '04 Mar 2025', maturity: '05 Mar 2025', tenor: 'O/N', status: 'Active', dir: 'Lend' },
    { id: 'MM002', type: 'CBLo', counterparty: 'ICICI Bank', amount: 75000000, rate: 6.45, start: '04 Mar 2025', maturity: '05 Mar 2025', tenor: 'O/N', status: 'Active', dir: 'Borrow' },
    { id: 'MM003', type: 'T-Bill', counterparty: 'RBI Primary Market', amount: 500000000, rate: 6.60, start: '01 Mar 2025', maturity: '30 May 2025', tenor: '91D', status: 'Active', dir: 'Lend' },
    { id: 'MM004', type: 'CP', counterparty: 'Tata Motors Finance', amount: 200000000, rate: 7.25, start: '15 Feb 2025', maturity: '15 May 2025', tenor: '90D', status: 'Active', dir: 'Lend' },
    { id: 'MM005', type: 'CD', counterparty: 'Kotak Bank', amount: 150000000, rate: 7.10, start: '01 Feb 2025', maturity: '01 Aug 2025', tenor: '180D', status: 'Active', dir: 'Borrow' },
    { id: 'MM006', type: 'Repo', counterparty: 'RBI – LAF', amount: 500000000, rate: 6.50, start: '04 Mar 2025', maturity: '05 Mar 2025', tenor: 'O/N', status: 'Active', dir: 'Borrow' },
    { id: 'MM007', type: 'Notice Money', counterparty: 'Axis Bank', amount: 50000000, rate: 6.75, start: '02 Mar 2025', maturity: '09 Mar 2025', tenor: '7D', status: 'Active', dir: 'Lend' },
    { id: 'MM008', type: 'Rev Repo', counterparty: 'RBI – LAF', amount: 200000000, rate: 6.25, start: '04 Mar 2025', maturity: '05 Mar 2025', tenor: 'O/N', status: 'Pending', dir: 'Lend' },
    { id: 'MM009', type: 'T-Bill', counterparty: 'RBI Secondary', amount: 250000000, rate: 6.65, start: '15 Jan 2025', maturity: '16 Apr 2025', tenor: '91D', status: 'Active', dir: 'Lend' },
    { id: 'MM010', type: 'CP', counterparty: 'Bajaj Finance', amount: 100000000, rate: 7.40, start: '10 Jan 2025', maturity: '10 Apr 2025', tenor: '90D', status: 'Matured', dir: 'Lend' },
];

const VOLUME_DATA = [
    { d: 'Mon', lend: 850, borrow: 700 }, { d: 'Tue', lend: 720, borrow: 550 },
    { d: 'Wed', lend: 1050, borrow: 925 }, { d: 'Thu', lend: 680, borrow: 600 },
    { d: 'Fri', lend: 1200, borrow: 975 }, { d: 'Sat', lend: 250, borrow: 175 }, { d: 'Sun', lend: 100, borrow: 75 },
];

const TYPE_PIE = [
    { name: 'T-Bill', value: 35, color: '#0ea5e9' }, { name: 'Repo/Rev', value: 28, color: '#6366f1' },
    { name: 'Call/Notice', value: 17, color: '#10b981' }, { name: 'CP', value: 12, color: '#f59e0b' },
    { name: 'CD', value: 5, color: '#8b5cf6' }, { name: 'CBLo', value: 3, color: '#94a3b8' },
];

const STATUS_CFG: Record<OpStatus, { badge: string; icon: React.ReactNode }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <Activity size={10} /> },
    Matured: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-700 dark:text-slate-300', icon: <CheckCircle2 size={10} /> },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <Clock size={10} /> },
    Cancelled: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', icon: <XCircle size={10} /> },
};

const TYPE_COLOR: Record<OpType, string> = { 'Call Money': '#0ea5e9', 'Notice Money': '#22d3ee', CBLo: '#94a3b8', 'T-Bill': '#6366f1', CP: '#f59e0b', CD: '#8b5cf6', Repo: '#10b981', 'Rev Repo': '#2563eb' };
const fmtCr = (n: number) => `₹${(n / 10000000).toFixed(1)}Cr`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const Tip = ({ active, payload, label }: any) => active && payload?.length ? <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs"><p className="font-bold text-slate-600 mb-1">{label}</p>{payload.map((p: any) => <div key={p.name} className="flex gap-1.5"><span className="text-slate-400">{p.name}:</span><span className="font-bold">₹{p.value}Cr</span></div>)}</div> : null;
const PAGE_SIZE = 5;

export default function MoneyMarketOperations({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [dirFilter, setDirFilter] = useState<'All' | 'Lend' | 'Borrow'>('All');
    const [page, setPage] = useState(1);
    const [selectedOp, setSelectedOp] = useState<MMOp | null>(null);

    const filtered = useMemo(() => OPS.filter(o =>
        (typeFilter === 'All' || o.type === typeFilter) &&
        (dirFilter === 'All' || o.dir === dirFilter) &&
        (!search || o.counterparty.toLowerCase().includes(search.toLowerCase()) || o.type.toLowerCase().includes(search.toLowerCase()))
    ), [typeFilter, dirFilter, search]);

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalLend = OPS.filter(o => o.dir === 'Lend').reduce((s, o) => s + o.amount, 0);
    const totalBorrow = OPS.filter(o => o.dir === 'Borrow').reduce((s, o) => s + o.amount, 0);

    if (selectedOp) return <MMOpDetailView op={selectedOp} allOps={filtered} onBack={() => setSelectedOp(null)} onSelect={setSelectedOp} />;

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
                        <button onClick={() => onNavigate?.('Cash & Liquidity Management')} className="hover:text-violet-600 transition-colors">Treasury</button>
                        <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Money Market Operations</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' }}><Layers size={15} /></div>
                        Money Market Operations
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{OPS.length} instruments · <span className="text-emerald-600 font-bold">{fmtCr(totalLend)} lent</span> · <span className="text-amber-600 font-bold">{fmtCr(totalBorrow)} borrowed</span></p>
                </div>
                <div className="flex gap-2">
                    <motion.button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' }}><RefreshCw size={13} /> Refresh</motion.button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50"><Download size={13} /> Export</button>
                </div>
            </div>

            {/* KPI */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { l: 'Total Deployed', v: fmtCr(totalLend), sub: 'Lending portfolio', from: 'from-violet-500', to: 'to-purple-700', delta: '+5.2%', up: true },
                    { l: 'Total Borrowed', v: fmtCr(totalBorrow), sub: 'Short-term funding', from: 'from-amber-400', to: 'to-orange-500', delta: '-2.1%', up: false },
                    { l: 'Net Position', v: fmtCr(totalLend - totalBorrow), sub: 'Net lend surplus', from: 'from-emerald-500', to: 'to-teal-600', delta: 'Surplus', up: true },
                    { l: 'Avg Rate (Lend)', v: '6.74%', sub: 'Weighted avg p.a.', from: 'from-sky-500', to: 'to-blue-600', delta: '+3bps', up: true },
                ].map((k, i) => (
                    <div key={k.l} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}><Zap size={12} /></div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>{k.up ? '▲' : '▼'} {k.delta}</span>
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
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">7-Day Lend vs. Borrow Volume (₹Cr)</p>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={VOLUME_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={4}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="lend" name="Lend" fill="#10b981" radius={[4, 4, 0, 0]} barSize={16} />
                                <Bar isAnimationActive={false} dataKey="borrow" name="Borrow" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={16} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">Instrument Mix</p>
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

            {/* Operations Register */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                    <p className="text-sm font-semibold text-slate-800 dark:text-white flex-1">Operations Register</p>
                    <div className="relative"><Search size={11} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Counterparty / type..." className="pl-7 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50 w-44" /></div>
                    <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                        {['All', 'Call Money', 'Notice Money', 'CBLo', 'T-Bill', 'CP', 'CD', 'Repo', 'Rev Repo'].map(t => <option key={t}>{t}</option>)}
                    </select>
                    {(['All', 'Lend', 'Borrow'] as const).map(d => (
                        <button key={d} onClick={() => setDirFilter(d)} className={cn('text-[10px] font-semibold px-2.5 py-1.5 rounded-xl border transition-all', dirFilter === d ? 'bg-violet-600 text-white border-violet-600' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{d}</button>
                    ))}
                </div>
                <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-neutral-800">
                    <table className="w-full text-left min-w-[800px]">
                        <thead><tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                            {['ID', 'Type', 'Direction', 'Counterparty', 'Amount', 'Rate', 'Tenor', 'Start', 'Maturity', 'Status'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap">{h}</th>)}
                        </tr></thead>
                        <tbody>
                            {paginated.map((op, i) => {
                                const sc = STATUS_CFG[op.status];
                                return (
                                    <tr key={op.id}
                                        onClick={() => setSelectedOp(op)}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-violet-50/20 dark:hover:bg-violet-900/5 transition-colors cursor-pointer">
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] font-mono text-slate-500">{op.id}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: TYPE_COLOR[op.type] }}>{op.type}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className={cn('text-[10px] font-bold', op.dir === 'Lend' ? 'text-emerald-600' : 'text-amber-600')}>{op.dir}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{op.counterparty}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-black text-slate-800 dark:text-white">{fmtCr(op.amount)}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-semibold text-violet-600">{op.rate}%</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-neutral-700 text-slate-600 dark:text-slate-300">{op.tenor}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] text-slate-400">{op.start}</span></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] text-slate-500 font-medium">{op.maturity}</span></td>
                                        <td className="py-3.5 pl-4 pr-4"><span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>{sc.icon}{op.status}</span></td>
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
