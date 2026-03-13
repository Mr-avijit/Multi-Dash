import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown,
    RefreshCw, Download, ChevronDown, ChevronUp,
    CheckCircle2, XCircle, AlertCircle, Zap,
    BarChart3, DollarSign, Activity, Search,
    ArrowRightLeft, Target, ShieldCheck, Layers, SlidersHorizontal,
    CircleDot, Trash2, Eye, ChevronRight, Wallet, Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis, YAxis, CartesianGrid, ReferenceLine } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

// ─── Types ────────────────────────────────────────────────────────────────────
type OrderSide = 'BUY' | 'SELL';
type OrderType = 'MARKET' | 'LIMIT' | 'STOP_LIMIT';
type OrderStatus = 'OPEN' | 'FILLED' | 'CANCELLED' | 'PARTIAL';

interface SpotOrder {
    id: string; pair: string; side: OrderSide; type: OrderType; status: OrderStatus;
    price: number; avgFill: number; amount: number; filled: number;
    total: number; pnl: number | null; time: string; timestamp: number; isNew?: boolean;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const PAIRS = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT', 'AVAX/USDT', 'DOGE/USDT'];
const BASE_PRICES: Record<string, number> = {
    'BTC/USDT': 64230, 'ETH/USDT': 3421, 'SOL/USDT': 146,
    'XRP/USDT': 0.612, 'AVAX/USDT': 35.2, 'DOGE/USDT': 0.154,
};
const ORDER_TYPES: OrderType[] = ['MARKET', 'LIMIT', 'STOP_LIMIT'];
let oid = 100;
const mkId = () => `ORD-${(++oid).toString().padStart(5, '0')}`;
const rnd = (min: number, max: number) => Math.random() * (max - min) + min;

function genOrder(overrides: Partial<SpotOrder> = {}): SpotOrder {
    const pair = PAIRS[Math.floor(Math.random() * PAIRS.length)];
    const base = BASE_PRICES[pair];
    const side: OrderSide = Math.random() > 0.5 ? 'BUY' : 'SELL';
    const type: OrderType = ORDER_TYPES[Math.floor(Math.random() * ORDER_TYPES.length)];
    const statuses: OrderStatus[] = ['OPEN', 'FILLED', 'CANCELLED', 'PARTIAL'];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const price = parseFloat((base * (1 + rnd(-0.005, 0.005))).toFixed(2));
    const amount = parseFloat(rnd(0.01, 2.5).toFixed(4));
    const fillRate = status === 'FILLED' ? 1 : status === 'PARTIAL' ? rnd(0.1, 0.9) : 0;
    const filled = parseFloat((amount * fillRate).toFixed(4));
    const avgFill = parseFloat((price * (1 + rnd(-0.001, 0.001))).toFixed(2));
    const total = parseFloat((price * amount).toFixed(2));
    const pnl = status === 'FILLED' ? parseFloat(((avgFill - price) * amount * (side === 'BUY' ? -1 : 1)).toFixed(2)) : null;
    const ts = Date.now() - Math.floor(rnd(0, 86400000));
    return {
        id: mkId(), pair, side, type, status, price, avgFill, amount, filled, total, pnl,
        time: new Date(ts).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        timestamp: ts, isNew: false, ...overrides,
    };
}

const INITIAL_ORDERS: SpotOrder[] = Array.from({ length: 30 }, () => genOrder());

const genPnlData = () => {
    let v = 0;
    return Array.from({ length: 30 }, (_, i) => {
        v += rnd(-180, 240);
        return { i, v: parseFloat(v.toFixed(2)) };
    });
};

// ─── Status Config ─────────────────────────────────────────────────────────────
const STATUS_CFG: Record<OrderStatus, { label: string; cls: string; dot: string; icon: React.ElementType }> = {
    OPEN: { label: 'Open', dot: 'bg-blue-400', cls: 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20', icon: CircleDot },
    FILLED: { label: 'Filled', dot: 'bg-emerald-400', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20', icon: CheckCircle2 },
    CANCELLED: { label: 'Cancelled', dot: 'bg-slate-300', cls: 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-neutral-800 dark:text-slate-400 dark:border-neutral-700', icon: XCircle },
    PARTIAL: { label: 'Partial', dot: 'bg-amber-400', cls: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20', icon: AlertCircle },
};

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, accent, trend }: {
    icon: React.ElementType; label: string; value: string; sub: string;
    accent: string; trend?: 'up' | 'down';
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            className="relative bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden group hover:-translate-y-0.5 transition-all duration-200"
        >
            {/* Subtle accent glow top-right */}
            <div className={cn("absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-[0.07] blur-2xl pointer-events-none", accent)} />
            <div className="flex items-start justify-between mb-3 relative z-10">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{label}</p>
                <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center", accent, "bg-opacity-10")}>
                    <Icon size={15} className={cn(accent.replace('bg-', 'text-'))} />
                </div>
            </div>
            <p className="text-2xl font-black tracking-tight text-slate-900 dark:text-white mb-1 relative z-10">{value}</p>
            {trend ? (
                <span className={cn("flex items-center gap-0.5 text-xs font-bold", trend === 'up' ? 'text-emerald-500' : 'text-rose-500')}>
                    {trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{sub}
                </span>
            ) : (
                <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{sub}</span>
            )}
        </motion.div>
    );
}

// ─── Order Placement Panel ────────────────────────────────────────────────────
function PlaceOrderPanel({ pair, price }: { pair: string; price: number }) {
    const [side, setSide] = useState<OrderSide>('BUY');
    const [type, setType] = useState<OrderType>('LIMIT');
    const [limitPrice, setLimitPrice] = useState(price.toFixed(2));
    const [amount, setAmount] = useState('');
    const [pct, setPct] = useState(0);
    const [placing, setPlacing] = useState(false);
    const [success, setSuccess] = useState<string | null>(null);

    const bal = side === 'BUY' ? 12450.80 : 0.4821;
    const total = (parseFloat(limitPrice || '0') * parseFloat(amount || '0'));
    const fee = total * 0.001;

    useEffect(() => { if (type === 'MARKET') setLimitPrice(price.toFixed(2)); }, [price, type]);

    const handlePct = (p: number) => {
        setPct(p);
        setAmount(side === 'BUY'
            ? ((bal * (p / 100)) / parseFloat(limitPrice || '1')).toFixed(4)
            : (bal * (p / 100)).toFixed(4)
        );
    };

    const place = () => {
        if (!amount || isNaN(parseFloat(amount))) return;
        setPlacing(true);
        setTimeout(() => { setPlacing(false); setSuccess(side); setAmount(''); setPct(0); setTimeout(() => setSuccess(null), 2800); }, 1100);
    };

    const base = pair.split('/')[0];

    return (
        <div className="flex flex-col gap-4">
            {/* Buy / Sell Toggle */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-xl">
                {(['BUY', 'SELL'] as OrderSide[]).map(s => (
                    <button key={s} onClick={() => setSide(s)}
                        className={cn("py-2.5 rounded-lg text-sm font-bold transition-all",
                            side === s
                                ? s === 'BUY' ? 'bg-emerald-500 text-white shadow-[0_2px_8px_rgba(16,185,129,0.35)]'
                                    : 'bg-rose-500 text-white shadow-[0_2px_8px_rgba(244,63,94,0.35)]'
                                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                        )}>{s}</button>
                ))}
            </div>

            {/* Order Type */}
            <div className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800/80 rounded-lg">
                {ORDER_TYPES.map(t => (
                    <button key={t} onClick={() => setType(t)}
                        className={cn("flex-1 py-1.5 text-[11px] font-bold rounded-md transition-all",
                            type === t ? 'bg-white dark:bg-neutral-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                        )}>{t.replace('_', ' ')}</button>
                ))}
            </div>

            {/* Balance */}
            <div className="flex items-center justify-between px-1">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                    <Wallet size={11} /> Available
                </span>
                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{side === 'BUY' ? `$${bal.toLocaleString()}` : `${bal} ${base}`}</span>
            </div>

            {/* Price */}
            <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Price (USDT)</label>
                <div className="relative">
                    <input type="number" value={limitPrice} onChange={e => setLimitPrice(e.target.value)} disabled={type === 'MARKET'}
                        className="w-full bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:opacity-50 transition" />
                    {type === 'MARKET' && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 bg-slate-200 dark:bg-neutral-700 px-1.5 py-0.5 rounded-md">MKT</span>}
                </div>
            </div>

            {/* Amount */}
            <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Amount ({base})</label>
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.0000"
                    className="w-full bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 placeholder:text-slate-300 dark:placeholder:text-neutral-600 transition" />
                <div className="grid grid-cols-4 gap-1 mt-2">
                    {[25, 50, 75, 100].map(p => (
                        <button key={p} onClick={() => handlePct(p)}
                            className={cn("py-1 text-[10px] font-bold rounded-lg transition-all",
                                pct === p
                                    ? side === 'BUY' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                                    : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-neutral-700'
                            )}>{p}%</button>
                    ))}
                </div>
            </div>

            {/* Summary */}
            <div className="bg-slate-50 dark:bg-neutral-800/60 rounded-xl p-3 space-y-2 text-xs border border-slate-100 dark:border-neutral-700/60">
                {[
                    { label: 'Total', val: `$${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` },
                    { label: 'Fee (0.10%)', val: `${fee.toFixed(4)} USDT` },
                ].map(row => (
                    <div key={row.label} className="flex justify-between">
                        <span className="text-slate-400 dark:text-slate-500 font-semibold">{row.label}</span>
                        <span className="font-bold font-mono text-slate-700 dark:text-slate-300">{row.val}</span>
                    </div>
                ))}
            </div>

            {/* Submit */}
            <AnimatePresence mode="wait">
                {success ? (
                    <motion.div key="ok" initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        className={cn("flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold border",
                            success === 'BUY' ? 'bg-emerald-50 border-emerald-200 text-emerald-600 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400'
                                : 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-500/10 dark:border-rose-500/20 dark:text-rose-400'
                        )}>
                        <CheckCircle2 size={15} /> Order Placed Successfully!
                    </motion.div>
                ) : (
                    <motion.button key="btn" whileTap={{ scale: 0.97 }} onClick={place} disabled={placing || !amount}
                        className={cn("w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50",
                            side === 'BUY'
                                ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_4px_14px_rgba(16,185,129,0.3)] hover:shadow-[0_4px_20px_rgba(16,185,129,0.4)]'
                                : 'bg-rose-500 hover:bg-rose-600 text-white shadow-[0_4px_14px_rgba(244,63,94,0.3)] hover:shadow-[0_4px_20px_rgba(244,63,94,0.4)]'
                        )}>
                        {placing ? <><RefreshCw size={14} className="animate-spin" /> Placing…</> : <>{side === 'BUY' ? <TrendingUp size={14} /> : <TrendingDown size={14} />} Place {side} Order</>}
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
type TabType = 'ALL' | 'OPEN' | 'FILLED' | 'CANCELLED' | 'PARTIAL';
type SortKey = 'timestamp' | 'price' | 'total' | 'pnl';

export function SpotTrading() {
    const [orders, setOrders] = useState<SpotOrder[]>(INITIAL_ORDERS);
    const [tab, setTab] = useState<TabType>('ALL');
    const [pair, setPair] = useState('BTC/USDT');
    const [price, setPrice] = useState(BASE_PRICES['BTC/USDT']);
    const [priceFlash, setPriceFlash] = useState<'up' | 'down' | null>(null);
    const [sortKey, setSortKey] = useState<SortKey>('timestamp');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [search, setSearch] = useState('');
    const [live, setLive] = useState(true);
    const [pnlData] = useState(genPnlData);
    const [filterSide, setFilterSide] = useState<OrderSide | 'ALL'>('ALL');
    const [showFilters, setShowFilters] = useState(false);

    // Live price feed
    useEffect(() => {
        if (!live) return;
        const iv = setInterval(() => {
            setPrice(prev => {
                const next = prev + rnd(-75, 85);
                setPriceFlash(next > prev ? 'up' : 'down');
                setTimeout(() => setPriceFlash(null), 380);
                return parseFloat(next.toFixed(2));
            });
        }, 2100);
        return () => clearInterval(iv);
    }, [live]);

    // New order stream
    useEffect(() => {
        if (!live) return;
        const iv = setInterval(() => {
            const o: SpotOrder = { ...genOrder({ pair, status: 'OPEN', isNew: true }) };
            setOrders(p => [o, ...p].slice(0, 60));
            setTimeout(() => setOrders(p => p.map(x => x.id === o.id ? { ...x, isNew: false } : x)), 700);
        }, 4200);
        return () => clearInterval(iv);
    }, [live, pair]);

    // Auto-fill/cancel open orders
    useEffect(() => {
        if (!live) return;
        const iv = setInterval(() => {
            setOrders(p => p.map(o => {
                if (o.status !== 'OPEN' || Math.random() > 0.14) return o;
                const ns: OrderStatus = Math.random() > 0.3 ? 'FILLED' : 'CANCELLED';
                return { ...o, status: ns, filled: ns === 'FILLED' ? o.amount : 0, pnl: ns === 'FILLED' ? parseFloat(((o.avgFill - o.price) * o.amount * (o.side === 'BUY' ? -1 : 1)).toFixed(2)) : null };
            }));
        }, 3000);
        return () => clearInterval(iv);
    }, [live]);

    const cancel = useCallback((id: string) => {
        setOrders(p => p.map(o => o.id === id ? { ...o, status: 'CANCELLED', filled: 0 } : o));
    }, []);

    const handleSort = (k: SortKey) => {
        if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('desc'); }
    };

    const filtered = useMemo(() =>
        orders
            .filter(o => tab === 'ALL' || o.status === tab)
            .filter(o => filterSide === 'ALL' || o.side === filterSide)
            .filter(o => !search || o.pair.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase()))
            .sort((a, b) => {
                const av = sortKey === 'pnl' ? (a.pnl ?? -Infinity) : (a[sortKey] as number);
                const bv = sortKey === 'pnl' ? (b.pnl ?? -Infinity) : (b[sortKey] as number);
                return sortDir === 'asc' ? av - bv : bv - av;
            }),
        [orders, tab, search, sortKey, sortDir, filterSide]
    );

    const stats = useMemo(() => {
        const filled = orders.filter(o => o.status === 'FILLED');
        const vol = filled.reduce((a, o) => a + o.total, 0);
        const pnl = filled.reduce((a, o) => a + (o.pnl ?? 0), 0);
        return { filled: filled.length, open: orders.filter(o => o.status === 'OPEN').length, vol, pnl, rate: orders.length ? (filled.length / orders.length) * 100 : 0 };
    }, [orders]);

    const counts = useMemo(() => ({
        ALL: orders.length, OPEN: orders.filter(o => o.status === 'OPEN').length,
        FILLED: orders.filter(o => o.status === 'FILLED').length,
        PARTIAL: orders.filter(o => o.status === 'PARTIAL').length,
        CANCELLED: orders.filter(o => o.status === 'CANCELLED').length,
    }), [orders]);

    const pnlUp = stats.pnl >= 0;

    const TABS: { key: TabType; label: string; active: string }[] = [
        { key: 'ALL', label: 'All', active: 'text-slate-700 dark:text-white' },
        { key: 'OPEN', label: 'Open', active: 'text-blue-600 dark:text-blue-400' },
        { key: 'FILLED', label: 'Filled', active: 'text-emerald-600 dark:text-emerald-400' },
        { key: 'PARTIAL', label: 'Partial', active: 'text-amber-600 dark:text-amber-400' },
        { key: 'CANCELLED', label: 'Cancelled', active: 'text-slate-500' },
    ];

    const THSort = ({ label, k }: { label: string; k?: SortKey }) => (
        <th onClick={() => k && handleSort(k)}
            className={cn("px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 whitespace-nowrap select-none", k && "cursor-pointer hover:text-slate-600 dark:hover:text-slate-300")}>
            <span className="flex items-center gap-1">
                {label}
                {k && (sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} className="text-blue-500" /> : <ChevronDown size={11} className="text-blue-500" />) : <ChevronDown size={11} className="opacity-30" />)}
            </span>
        </th>
    );

    return (
        <div className="space-y-5 pb-10 pt-2">

            {/* ── Header ── */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                        Spot Orders
                        <span className={cn("inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border",
                            live ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20'
                                : 'bg-slate-100 text-slate-400 border-slate-200 dark:bg-neutral-800 dark:border-neutral-700'
                        )}>
                            <span className={cn("w-1.5 h-1.5 rounded-full", live ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400')} />
                            {live ? 'Live Feed' : 'Paused'}
                        </span>
                    </h1>
                    <p className="text-slate-400 dark:text-slate-500 text-sm mt-0.5">Real-time spot order management and execution terminal.</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setLive(v => !v)}
                        className={cn("flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all",
                            live ? 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-300'
                                : 'bg-emerald-500 border-emerald-500 text-white shadow-[0_2px_10px_rgba(16,185,129,0.3)]'
                        )}>
                        <Activity size={13} />{live ? 'Pause' : 'Resume'}
                    </button>
                    <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-neutral-600 transition-all">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* ── Stat Cards ── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={Layers} label="Total Orders" value={orders.length.toString()} sub="Last 24h" accent="bg-blue-500" />
                <StatCard icon={DollarSign} label="Total Volume" value={`$${(stats.vol / 1000).toFixed(1)}K`} sub="+8.4% vs yesterday" accent="bg-emerald-500" trend="up" />
                <StatCard icon={Zap} label="Fill Rate" value={`${stats.rate.toFixed(1)}%`} sub={`${stats.filled} filled`} accent="bg-amber-500" />
                <StatCard icon={TrendingUp} label="Realized P&L" value={`${pnlUp ? '+' : ''}$${Math.abs(stats.pnl).toFixed(2)}`} sub={pnlUp ? '+2.1% today' : '-1.3% today'} accent={pnlUp ? "bg-emerald-500" : "bg-rose-500"} trend={pnlUp ? 'up' : 'down'} />
            </div>

            {/* ── Main Grid ── */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">

                {/* ─ Left: Table Column ─ */}
                <div className="xl:col-span-3 space-y-4">

                    {/* Pair Selector + Live Price */}
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl p-1 gap-0.5 flex-wrap shadow-sm">
                            {PAIRS.map(p => (
                                <button key={p} onClick={() => setPair(p)}
                                    className={cn("px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
                                        pair === p ? 'bg-slate-900 dark:bg-white text-white dark:text-neutral-900 shadow-sm'
                                            : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800'
                                    )}>{p}</button>
                            ))}
                        </div>

                        {/* Live Price Ticker */}
                        <div className={cn("flex items-center gap-2.5 bg-white dark:bg-neutral-900 border rounded-xl px-4 py-2 shadow-sm transition-all duration-200",
                            priceFlash === 'up' ? 'border-emerald-300 dark:border-emerald-600/50 bg-emerald-50/50 dark:bg-emerald-500/10'
                                : priceFlash === 'down' ? 'border-rose-300 dark:border-rose-600/50 bg-rose-50/50 dark:bg-rose-500/10'
                                    : 'border-slate-200 dark:border-neutral-800'
                        )}>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 leading-none mb-0.5">BTC/USDT</p>
                                <p className={cn("text-sm font-black font-mono tabular-nums transition-colors duration-200",
                                    priceFlash === 'up' ? 'text-emerald-500' : priceFlash === 'down' ? 'text-rose-500' : 'text-slate-800 dark:text-white'
                                )}>${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                            </div>
                            {priceFlash === 'up' && <ArrowUpRight size={16} className="text-emerald-500 animate-bounce" />}
                            {priceFlash === 'down' && <ArrowDownRight size={16} className="text-rose-500 animate-bounce" />}
                        </div>
                    </div>

                    {/* Orders Table Card */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="p-0 space-y-0">
                            {/* Tabs + Controls */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 px-4 pt-4 pb-3 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-900/60">
                                <div className="flex gap-0.5 flex-wrap">
                                    {TABS.map(t => (
                                        <button key={t.key} onClick={() => setTab(t.key)}
                                            className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
                                                tab === t.key ? `bg-white dark:bg-neutral-800 shadow-sm ${t.active}` : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                                            )}>
                                            {t.label}
                                            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-md font-black", tab === t.key ? t.active : 'text-slate-300 dark:text-neutral-600 bg-slate-100 dark:bg-neutral-800')}>
                                                {counts[t.key]}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                    <div className="relative flex-1 sm:flex-none">
                                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search pair or ID…"
                                            className="w-full sm:w-44 bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-lg pl-8 pr-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-300 placeholder:text-slate-300 dark:placeholder:text-neutral-600 transition" />
                                    </div>
                                    <button onClick={() => setShowFilters(v => !v)}
                                        className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all",
                                            showFilters ? 'bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-400'
                                                : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-500 hover:border-slate-300 dark:hover:border-neutral-600'
                                        )}>
                                        <SlidersHorizontal size={12} /> Filters
                                    </button>
                                </div>
                            </div>

                            {/* Expandable filter strip */}
                            <AnimatePresence>
                                {showFilters && (
                                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                                        <div className="px-4 py-3 flex items-center gap-3 bg-blue-50/40 dark:bg-blue-500/5">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Side:</span>
                                            {(['ALL', 'BUY', 'SELL'] as const).map(s => (
                                                <button key={s} onClick={() => setFilterSide(s)}
                                                    className={cn("px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all",
                                                        filterSide === s
                                                            ? s === 'BUY' ? 'bg-emerald-500 border-emerald-500 text-white'
                                                                : s === 'SELL' ? 'bg-rose-500 border-rose-500 text-white'
                                                                    : 'bg-slate-800 dark:bg-white border-slate-800 dark:border-white text-white dark:text-slate-900'
                                                            : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-500 dark:text-slate-400'
                                                    )}>{s}</button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </CardHeader>

                        {/* Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[860px]">
                                <thead className="bg-slate-50/80 dark:bg-neutral-900/80 border-b border-slate-100 dark:border-neutral-800">
                                    <tr>
                                        <THSort label="Order ID" />
                                        <THSort label="Pair" />
                                        <THSort label="Side" />
                                        <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 hidden md:table-cell">Type</th>
                                        <THSort label="Price" k="price" />
                                        <THSort label="Amount" />
                                        <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 hidden lg:table-cell">Filled</th>
                                        <THSort label="Total" k="total" />
                                        <THSort label="P&L" k="pnl" />
                                        <THSort label="Status" />
                                        <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 hidden sm:table-cell">Time</th>
                                        <th className="w-16" />
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence initial={false}>
                                        {filtered.length === 0 ? (
                                            <tr><td colSpan={12}><div className="flex flex-col items-center gap-3 py-16 text-slate-400 dark:text-slate-500"><Target size={30} className="opacity-30" /><span className="text-sm font-semibold">No orders found</span></div></td></tr>
                                        ) : filtered.slice(0, 30).map((order) => {
                                            const sc = STATUS_CFG[order.status];
                                            const ScIcon = sc.icon;
                                            const fillPct = order.amount > 0 ? (order.filled / order.amount) * 100 : 0;
                                            return (
                                                <motion.tr key={order.id}
                                                    initial={order.isNew ? { opacity: 0, backgroundColor: order.side === 'BUY' ? 'rgba(16,185,129,0.07)' : 'rgba(244,63,94,0.07)' } : { opacity: 1 }}
                                                    animate={{ opacity: 1, backgroundColor: 'rgba(0,0,0,0)' }}
                                                    exit={{ opacity: 0 }} transition={{ duration: 0.45 }}
                                                    className="group border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/80 dark:hover:bg-neutral-900/50 transition-colors">
                                                    <td className="px-4 py-3 text-[11px] font-mono text-slate-400 dark:text-slate-500 whitespace-nowrap">{order.id}</td>
                                                    <td className="px-4 py-3 text-xs font-bold text-slate-800 dark:text-slate-200 whitespace-nowrap">{order.pair}</td>
                                                    <td className="px-4 py-3">
                                                        <span className={cn("text-[11px] font-bold px-2 py-0.5 rounded-md",
                                                            order.side === 'BUY' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400'
                                                                : 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'
                                                        )}>{order.side}</span>
                                                    </td>
                                                    <td className="px-4 py-3 text-[11px] font-semibold text-slate-400 dark:text-slate-500 whitespace-nowrap hidden md:table-cell">{order.type.replace('_', ' ')}</td>
                                                    <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">{order.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                    <td className="px-4 py-3 font-mono text-xs text-slate-500 dark:text-slate-400">{order.amount.toFixed(4)}</td>
                                                    <td className="px-4 py-3 hidden lg:table-cell">
                                                        <div className="flex items-center gap-2 min-w-[72px]">
                                                            <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                                <div className={cn("h-full rounded-full transition-all duration-500", order.status === 'FILLED' ? 'bg-emerald-500' : order.status === 'PARTIAL' ? 'bg-amber-400' : 'bg-slate-200 dark:bg-neutral-700')} style={{ width: `${fillPct}%` }} />
                                                            </div>
                                                            <span className="text-[10px] font-bold text-slate-400 w-7 text-right">{Math.round(fillPct)}%</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">${order.total.toLocaleString()}</td>
                                                    <td className="px-4 py-3 font-mono text-xs font-bold whitespace-nowrap">
                                                        {order.pnl !== null
                                                            ? <span className={order.pnl >= 0 ? 'text-emerald-500' : 'text-rose-500'}>{order.pnl >= 0 ? '+' : ''}{order.pnl.toFixed(2)}</span>
                                                            : <span className="text-slate-200 dark:text-neutral-700">—</span>}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span className={cn("inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md border", sc.cls)}>
                                                            <ScIcon size={10} className={order.status === 'OPEN' ? 'animate-pulse' : ''} /> {sc.label}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-[11px] font-mono text-slate-400 dark:text-slate-500 whitespace-nowrap hidden sm:table-cell">
                                                        <span className="flex items-center gap-1"><Clock size={10} /> {order.time}</span>
                                                    </td>
                                                    <td className="px-3 py-3">
                                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"><Eye size={12} /></button>
                                                            {order.status === 'OPEN' && (
                                                                <button onClick={() => cancel(order.id)} className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors"><Trash2 size={12} /></button>
                                                            )}
                                                        </div>
                                                    </td>
                                                </motion.tr>
                                            );
                                        })}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>

                        {/* Footer */}
                        <div className="px-4 py-3 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between bg-slate-50/50 dark:bg-neutral-900/50">
                            <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold">
                                Showing <span className="text-slate-700 dark:text-slate-300 font-bold">{Math.min(filtered.length, 30)}</span> of <span className="text-slate-700 dark:text-slate-300 font-bold">{filtered.length}</span> orders
                            </span>
                            {live && <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-500"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Auto-refreshing</span>}
                        </div>
                    </Card>

                    {/* P&L Chart */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                <BarChart3 size={15} className="text-blue-500" /> Cumulative P&L — Session
                            </CardTitle>
                            <div className="flex items-center gap-3">
                                <span className="text-xs text-slate-400">30 trades</span>
                                <span className={cn("text-sm font-black font-mono", pnlUp ? 'text-emerald-500' : 'text-rose-500')}>
                                    {pnlUp ? '+' : ''}${stats.pnl.toFixed(2)}
                                </span>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0 h-32">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={pnlData} margin={{ top: 10, right: 0, left: -22, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="pnlG" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor={pnlUp ? '#10b981' : '#f43f5e'} stopOpacity={0.18} />
                                            <stop offset="100%" stopColor={pnlUp ? '#10b981' : '#f43f5e'} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150,150,150,0.07)" />
                                    <XAxis dataKey="i" hide />
                                    <YAxis stroke="#888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
                                    <ReferenceLine y={0} stroke="rgba(150,150,150,0.25)" strokeDasharray="4 4" />
                                    <Tooltip
                                        contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }}
                                        formatter={(v: number) => [`$${v.toFixed(2)}`, 'P&L']} labelFormatter={() => ''} />
                                    <Area type="monotone" dataKey="v" stroke={pnlUp ? '#10b981' : '#f43f5e'} strokeWidth={2} fill="url(#pnlG)" dot={false} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* ─ Right Column ─ */}
                <div className="xl:col-span-1 flex flex-col gap-4">

                    {/* Place Order */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                <ArrowRightLeft size={14} className="text-slate-400" /> Place Order
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                            <PlaceOrderPanel pair={pair} price={price} />
                        </CardContent>
                    </Card>

                    {/* Open Positions */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 space-y-0 flex flex-row items-center justify-between">
                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                <ShieldCheck size={14} className="text-slate-400" /> Open Positions
                            </CardTitle>
                            <span className="text-xs font-bold text-blue-500">{stats.open}</span>
                        </CardHeader>
                        <CardContent className="p-0">
                            {orders.filter(o => o.status === 'OPEN').slice(0, 5).map(o => (
                                <div key={o.id} className="flex items-center justify-between px-4 py-3 border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/60 dark:hover:bg-neutral-900/40 transition-colors group last:border-0">
                                    <div className="flex items-center gap-2.5">
                                        <span className={cn("w-2 h-2 rounded-full flex-shrink-0", o.side === 'BUY' ? 'bg-emerald-400' : 'bg-rose-400')} />
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{o.pair}</p>
                                            <p className="text-[10px] font-mono text-slate-400">{o.amount.toFixed(4)} {o.pair.split('/')[0]}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="text-right">
                                            <p className="text-xs font-bold font-mono text-slate-700 dark:text-slate-200">${o.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
                                            <p className={cn("text-[10px] font-bold", o.side === 'BUY' ? 'text-emerald-500' : 'text-rose-500')}>{o.side}</p>
                                        </div>
                                        <button onClick={() => cancel(o.id)}
                                            className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-300 hover:text-rose-500 transition-all">
                                            <XCircle size={13} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {stats.open === 0 && <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-500 font-semibold">No open positions</div>}
                            {stats.open > 5 && (
                                <button className="w-full flex items-center justify-center gap-1 py-3 text-xs font-bold text-blue-500 hover:text-blue-600 border-t border-slate-100 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors">
                                    View all {stats.open} <ChevronRight size={12} />
                                </button>
                            )}
                        </CardContent>
                    </Card>

                    {/* Market Info */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none">
                        <CardContent className="p-4 space-y-3">
                            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5 mb-1">
                                <Target size={11} /> Market Info · {pair}
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { label: '24h High', val: `$${(price * 1.025).toLocaleString(undefined, { maximumFractionDigits: 2 })}`, up: true },
                                    { label: '24h Low', val: `$${(price * 0.978).toLocaleString(undefined, { maximumFractionDigits: 2 })}`, up: false },
                                    { label: '24h Vol', val: '$1.24B', up: null },
                                    { label: 'Spread', val: '$12.40', up: null },
                                ].map(item => (
                                    <div key={item.label} className="bg-slate-50 dark:bg-neutral-800/60 rounded-xl p-2.5 border border-slate-100 dark:border-neutral-700/60">
                                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-0.5">{item.label}</p>
                                        <p className={cn("text-xs font-black font-mono", item.up === true ? 'text-emerald-500' : item.up === false ? 'text-rose-500' : 'text-slate-700 dark:text-slate-200')}>{item.val}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="pt-1 space-y-2">
                                {[{ label: 'Maker Fee', val: '0.08%' }, { label: 'Taker Fee', val: '0.10%' }].map(r => (
                                    <div key={r.label} className="flex justify-between text-xs">
                                        <span className="text-slate-400 dark:text-slate-500 font-semibold">{r.label}</span>
                                        <span className="font-bold text-slate-700 dark:text-slate-300">{r.val}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
