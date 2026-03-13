import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight,
    RefreshCw, AlertTriangle, Zap, Activity, BarChart3,
    ChevronDown, ChevronUp, Wallet, Shield, Target,
    XCircle, CheckCircle2, Clock, Eye, Trash2, Download,
    ArrowRightLeft, DollarSign, Percent, SlidersHorizontal
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis, YAxis, CartesianGrid, ReferenceLine } from 'recharts';

// ─── Types ─────────────────────────────────────────────────────────────────────
type Side = 'LONG' | 'SHORT';
type FuturesStatus = 'OPEN' | 'FILLED' | 'CANCELLED' | 'PARTIAL';

interface Position {
    id: string; pair: string; side: Side; leverage: number;
    entryPrice: number; markPrice: number; liquidationPrice: number;
    size: number; margin: number; pnl: number; pnlPct: number;
    fundingPnl: number; roe: number;
}

interface FuturesOrder {
    id: string; pair: string; side: Side; type: string;
    status: FuturesStatus; price: number; amount: number;
    filled: number; leverage: number; time: string; timestamp: number; isNew?: boolean;
}

// ─── Data Helpers ──────────────────────────────────────────────────────────────
const PERP_PAIRS = ['BTC-PERP', 'ETH-PERP', 'SOL-PERP', 'XRP-PERP', 'AVAX-PERP'];
const BASE_P: Record<string, number> = {
    'BTC-PERP': 64230, 'ETH-PERP': 3421, 'SOL-PERP': 146, 'XRP-PERP': 0.612, 'AVAX-PERP': 35.2
};
const rnd = (a: number, b: number) => Math.random() * (b - a) + a;
let pid = 1, oid2 = 200;

function genPosition(pair: string): Position {
    const base = BASE_P[pair] ?? 64230;
    const side: Side = Math.random() > 0.5 ? 'LONG' : 'SHORT';
    const lev = [5, 10, 20, 50][Math.floor(Math.random() * 4)];
    const entry = parseFloat((base * (1 + rnd(-0.01, 0.01))).toFixed(2));
    const mark = parseFloat((base * (1 + rnd(-0.005, 0.005))).toFixed(2));
    const liq = side === 'LONG'
        ? parseFloat((entry * (1 - 0.9 / lev)).toFixed(2))
        : parseFloat((entry * (1 + 0.9 / lev)).toFixed(2));
    const size = parseFloat(rnd(0.1, 3).toFixed(4));
    const margin = parseFloat(((entry * size) / lev).toFixed(2));
    const diff = (mark - entry) * (side === 'LONG' ? 1 : -1);
    const pnl = parseFloat((diff * size).toFixed(2));
    const pnlPct = parseFloat(((pnl / margin) * 100).toFixed(2));
    const fundingPnl = parseFloat(rnd(-8, 12).toFixed(2));
    const roe = parseFloat((pnlPct * lev / lev).toFixed(2));
    return { id: `POS-${pid++}`, pair, side, leverage: lev, entryPrice: entry, markPrice: mark, liquidationPrice: liq, size, margin, pnl, pnlPct, fundingPnl, roe };
}

function genOrder(): FuturesOrder {
    const pair = PERP_PAIRS[Math.floor(Math.random() * PERP_PAIRS.length)];
    const base = BASE_P[pair];
    const side: Side = Math.random() > 0.5 ? 'LONG' : 'SHORT';
    const types = ['MARKET', 'LIMIT', 'STOP', 'TAKE PROFIT'];
    const statuses: FuturesStatus[] = ['OPEN', 'FILLED', 'CANCELLED', 'PARTIAL'];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const price = parseFloat((base * (1 + rnd(-0.008, 0.008))).toFixed(2));
    const amount = parseFloat(rnd(0.01, 2).toFixed(4));
    const fillRate = status === 'FILLED' ? 1 : status === 'PARTIAL' ? rnd(0.1, 0.9) : 0;
    const ts = Date.now() - Math.floor(rnd(0, 86400000));
    return {
        id: `FO-${(++oid2).toString().padStart(5, '0')}`, pair, side, type: types[Math.floor(Math.random() * types.length)],
        status, price, amount, filled: parseFloat((amount * fillRate).toFixed(4)),
        leverage: [5, 10, 20][Math.floor(Math.random() * 3)],
        time: new Date(ts).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        timestamp: ts, isNew: false,
    };
}

const INIT_POSITIONS = PERP_PAIRS.slice(0, 3).map(genPosition);
const INIT_ORDERS: FuturesOrder[] = Array.from({ length: 22 }, genOrder);

const genFundingData = () => Array.from({ length: 48 }, (_, i) => ({
    h: i, rate: parseFloat(rnd(-0.05, 0.08).toFixed(4))
}));

// ─── Position Card ─────────────────────────────────────────────────────────────
function PositionCard({ pos, onClose }: { pos: Position; onClose: (id: string) => void }) {
    const isProfit = pos.pnl >= 0;
    const liqDistance = Math.abs(((pos.markPrice - pos.liquidationPrice) / pos.markPrice) * 100);

    return (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] dark:shadow-none hover:-translate-y-0.5 transition-all duration-200 group">
            {/* Header bar */}
            <div className={cn("h-1 w-full", pos.side === 'LONG' ? 'bg-gradient-to-r from-emerald-400 to-emerald-600' : 'bg-gradient-to-r from-rose-400 to-rose-600')} />
            <div className="p-4">
                {/* Top row */}
                <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <span className={cn("text-[11px] font-black px-2 py-0.5 rounded-md",
                            pos.side === 'LONG' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400'
                                : 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'
                        )}>{pos.side}</span>
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md">{pos.leverage}x</span>
                        <span className="text-sm font-black text-slate-800 dark:text-white">{pos.pair}</span>
                    </div>
                    <button onClick={() => onClose(pos.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-300 hover:text-rose-500 transition-all">
                        <XCircle size={14} />
                    </button>
                </div>

                {/* PnL display */}
                <div className="flex items-end justify-between mb-3">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">Unrealized PnL</p>
                        <p className={cn("text-xl font-black font-mono", isProfit ? 'text-emerald-500' : 'text-rose-500')}>
                            {isProfit ? '+' : ''}${pos.pnl.toFixed(2)}
                        </p>
                        <p className={cn("text-xs font-bold flex items-center gap-0.5", isProfit ? 'text-emerald-400' : 'text-rose-400')}>
                            {isProfit ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                            {isProfit ? '+' : ''}{pos.pnlPct.toFixed(2)}% ROE
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">Mark Price</p>
                        <p className="text-sm font-black font-mono text-slate-800 dark:text-white">${pos.markPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
                        <p className="text-[10px] font-semibold text-slate-400">Entry: ${pos.entryPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
                    </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-3 gap-2 mb-3">
                    {[
                        { label: 'Size', val: `${pos.size.toFixed(4)}` },
                        { label: 'Margin', val: `$${pos.margin.toFixed(0)}` },
                        { label: 'Funding', val: `${pos.fundingPnl >= 0 ? '+' : ''}$${pos.fundingPnl.toFixed(2)}`, color: pos.fundingPnl >= 0 ? 'text-emerald-500' : 'text-rose-500' },
                    ].map(s => (
                        <div key={s.label} className="bg-slate-50 dark:bg-neutral-800/60 rounded-lg p-2 text-center border border-slate-100 dark:border-neutral-700/50">
                            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">{s.label}</p>
                            <p className={cn("text-xs font-black font-mono", s.color ?? 'text-slate-700 dark:text-slate-200')}>{s.val}</p>
                        </div>
                    ))}
                </div>

                {/* Liquidation risk bar */}
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1"><AlertTriangle size={9} /> Liq. Risk</span>
                        <span className="text-[10px] font-bold text-slate-500">${pos.liquidationPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div className={cn("h-full rounded-full transition-all",
                            liqDistance < 5 ? 'bg-rose-500' : liqDistance < 15 ? 'bg-amber-400' : 'bg-emerald-400'
                        )} style={{ width: `${Math.min(liqDistance, 100)}%` }} />
                    </div>
                    <p className="text-[9px] text-slate-400 mt-0.5">{liqDistance.toFixed(1)}% from liquidation</p>
                </div>
            </div>
        </motion.div>
    );
}

// ─── Place Order Panel ──────────────────────────────────────────────────────────
function PlaceFuturesOrder({ pair, price }: { pair: string; price: number }) {
    const [side, setSide] = useState<Side>('LONG');
    const [type, setType] = useState('LIMIT');
    const [leverage, setLeverage] = useState(10);
    const [limitPrice, setLimitPrice] = useState(price.toFixed(2));
    const [amount, setAmount] = useState('');
    const [pct, setPct] = useState(0);
    const [placing, setPlacing] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => { if (type === 'MARKET') setLimitPrice(price.toFixed(2)); }, [price, type]);

    const margin = (parseFloat(limitPrice || '0') * parseFloat(amount || '0')) / leverage;
    const liqEst = side === 'LONG'
        ? parseFloat(limitPrice || '0') * (1 - 0.9 / leverage)
        : parseFloat(limitPrice || '0') * (1 + 0.9 / leverage);

    const handlePct = (p: number) => { setPct(p); setAmount(((5000 * p / 100) / parseFloat(limitPrice || '1') * leverage).toFixed(4)); };

    const place = () => {
        if (!amount) return;
        setPlacing(true);
        setTimeout(() => { setPlacing(false); setSuccess(true); setAmount(''); setPct(0); setTimeout(() => setSuccess(false), 2500); }, 1000);
    };

    const LEV_PRESETS = [3, 5, 10, 20, 50, 100];

    return (
        <div className="space-y-3.5">
            {/* Long / Short */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-xl">
                {(['LONG', 'SHORT'] as Side[]).map(s => (
                    <button key={s} onClick={() => setSide(s)}
                        className={cn("py-2.5 rounded-lg text-sm font-bold transition-all",
                            side === s
                                ? s === 'LONG' ? 'bg-emerald-500 text-white shadow-[0_2px_8px_rgba(16,185,129,0.4)]'
                                    : 'bg-rose-500 text-white shadow-[0_2px_8px_rgba(244,63,94,0.4)]'
                                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                        )}>{s}</button>
                ))}
            </div>

            {/* Order type + leverage row */}
            <div className="flex gap-2">
                {['MARKET', 'LIMIT', 'STOP'].map(t => (
                    <button key={t} onClick={() => setType(t)}
                        className={cn("flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all",
                            type === t ? 'bg-white dark:bg-neutral-700 text-slate-800 dark:text-white shadow-sm border border-slate-200 dark:border-neutral-600'
                                : 'text-slate-400 hover:text-slate-600 bg-slate-100 dark:bg-neutral-800'
                        )}>{t}</button>
                ))}
            </div>

            {/* Leverage selector */}
            <div>
                <div className="flex justify-between items-center mb-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Leverage</label>
                    <span className={cn("text-sm font-black px-2 py-0.5 rounded-lg",
                        leverage >= 50 ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'
                            : leverage >= 20 ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400'
                                : 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'
                    )}>{leverage}×</span>
                </div>
                <div className="flex gap-1.5 flex-wrap">
                    {LEV_PRESETS.map(l => (
                        <button key={l} onClick={() => setLeverage(l)}
                            className={cn("flex-1 min-w-[30px] py-1.5 text-[11px] font-bold rounded-lg transition-all border",
                                leverage === l
                                    ? 'bg-slate-800 dark:bg-white text-white dark:text-neutral-900 border-slate-800 dark:border-white'
                                    : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-500 dark:text-slate-400 hover:border-slate-400 dark:hover:border-neutral-500'
                            )}>{l}x</button>
                    ))}
                </div>
                <input type="range" min={1} max={100} value={leverage} onChange={e => setLeverage(+e.target.value)}
                    className="w-full mt-2 h-1 rounded-full accent-slate-800 dark:accent-white" />
            </div>

            {/* Price */}
            <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Price (USDT)</label>
                <input type="number" value={limitPrice} onChange={e => setLimitPrice(e.target.value)} disabled={type === 'MARKET'}
                    className="w-full bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:opacity-50 transition" />
            </div>

            {/* Amount */}
            <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Size ({pair.split('-')[0]})</label>
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.0000"
                    className="w-full bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 placeholder:text-slate-300 dark:placeholder:text-neutral-600 transition" />
                <div className="grid grid-cols-4 gap-1 mt-2">
                    {[25, 50, 75, 100].map(p => (
                        <button key={p} onClick={() => handlePct(p)}
                            className={cn("py-1 text-[10px] font-bold rounded-lg transition-all",
                                pct === p ? (side === 'LONG' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white')
                                    : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-neutral-700'
                            )}>{p}%</button>
                    ))}
                </div>
            </div>

            {/* Summary */}
            <div className="bg-slate-50 dark:bg-neutral-800/60 rounded-xl p-3 space-y-1.5 text-xs border border-slate-100 dark:border-neutral-700/60">
                {[
                    { label: 'Margin Required', val: `$${margin.toFixed(2)}`, highlight: true },
                    { label: 'Est. Liq. Price', val: `$${liqEst.toFixed(2)}`, color: 'text-rose-500' },
                    { label: 'Taker Fee', val: `${(parseFloat(limitPrice) * parseFloat(amount || '0') * 0.0004).toFixed(4)} USDT` },
                ].map(r => (
                    <div key={r.label} className="flex justify-between items-center">
                        <span className="text-slate-400 font-semibold">{r.label}</span>
                        <span className={cn("font-bold font-mono", r.color ?? (r.highlight ? 'text-slate-800 dark:text-white' : 'text-slate-500'))}>{r.val}</span>
                    </div>
                ))}
            </div>

            {/* Submit */}
            <AnimatePresence mode="wait">
                {success ? (
                    <motion.div key="ok" initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        className={cn("flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold border",
                            side === 'LONG' ? 'bg-emerald-50 border-emerald-200 text-emerald-600 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400'
                                : 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-500/10 dark:border-rose-500/20 dark:text-rose-400'
                        )}><CheckCircle2 size={15} /> Position Opened!</motion.div>
                ) : (
                    <motion.button key="btn" whileTap={{ scale: 0.97 }} onClick={place} disabled={placing || !amount}
                        className={cn("w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50",
                            side === 'LONG'
                                ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_4px_14px_rgba(16,185,129,0.35)]'
                                : 'bg-rose-500 hover:bg-rose-600 text-white shadow-[0_4px_14px_rgba(244,63,94,0.35)]'
                        )}>
                        {placing ? <><RefreshCw size={14} className="animate-spin" /> Opening…</> : <>{side === 'LONG' ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {side} {leverage}x — {pair}</>}
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Main Component ─────────────────────────────────────────────────────────────
type TabType = 'ALL' | 'OPEN' | 'FILLED' | 'CANCELLED';

export function FuturesOrders() {
    const [positions, setPositions] = useState<Position[]>(INIT_POSITIONS);
    const [orders, setOrders] = useState<FuturesOrder[]>(INIT_ORDERS);
    const [pair, setPair] = useState('BTC-PERP');
    const [markPrice, setMarkPrice] = useState(BASE_P['BTC-PERP']);
    const [priceFlash, setPriceFlash] = useState<'up' | 'down' | null>(null);
    const [live, setLive] = useState(true);
    const [tab, setTab] = useState<TabType>('ALL');
    const [fundingData] = useState(genFundingData);
    const [sortKey, setSortKey] = useState<'timestamp' | 'price'>('timestamp');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

    // Live price
    useEffect(() => {
        if (!live) return;
        const iv = setInterval(() => {
            setMarkPrice(prev => {
                const next = prev + rnd(-90, 100);
                setPriceFlash(next > prev ? 'up' : 'down');
                setTimeout(() => setPriceFlash(null), 380);
                return parseFloat(next.toFixed(2));
            });
            // Update position PnL
            setPositions(prev => prev.map(p => {
                const newMark = p.markPrice + rnd(-50, 60);
                const diff = (newMark - p.entryPrice) * (p.side === 'LONG' ? 1 : -1);
                const pnl = parseFloat((diff * p.size).toFixed(2));
                const pnlPct = parseFloat(((pnl / p.margin) * 100).toFixed(2));
                return { ...p, markPrice: parseFloat(newMark.toFixed(2)), pnl, pnlPct };
            }));
        }, 2000);
        return () => clearInterval(iv);
    }, [live]);

    // New order stream
    useEffect(() => {
        if (!live) return;
        const iv = setInterval(() => {
            const o: FuturesOrder = { ...genOrder(), pair, status: 'OPEN', isNew: true };
            setOrders(p => [o, ...p].slice(0, 50));
            setTimeout(() => setOrders(p => p.map(x => x.id === o.id ? { ...x, isNew: false } : x)), 600);
        }, 5000);
        return () => clearInterval(iv);
    }, [live, pair]);

    // Auto-fill orders
    useEffect(() => {
        if (!live) return;
        const iv = setInterval(() => {
            setOrders(p => p.map(o => {
                if (o.status !== 'OPEN' || Math.random() > 0.12) return o;
                const ns: FuturesStatus = Math.random() > 0.35 ? 'FILLED' : 'CANCELLED';
                return { ...o, status: ns, filled: ns === 'FILLED' ? o.amount : 0 };
            }));
        }, 3200);
        return () => clearInterval(iv);
    }, [live]);

    const closePosition = (id: string) => setPositions(p => p.filter(x => x.id !== id));
    const cancelOrder = (id: string) => setOrders(p => p.map(o => o.id === id ? { ...o, status: 'CANCELLED' } : o));

    const filtered = useMemo(() =>
        orders
            .filter(o => tab === 'ALL' || o.status === tab)
            .sort((a, b) => sortDir === 'asc' ? (a[sortKey] as number) - (b[sortKey] as number) : (b[sortKey] as number) - (a[sortKey] as number))
        , [orders, tab, sortKey, sortDir]);

    const totalPnl = positions.reduce((a, p) => a + p.pnl, 0);
    const totalMargin = positions.reduce((a, p) => a + p.margin, 0);
    const pnlUp = totalPnl >= 0;
    const fundingRate = 0.0102;

    const STATUS_CLS: Record<FuturesStatus, string> = {
        OPEN: 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20',
        FILLED: 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
        CANCELLED: 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-neutral-800 dark:text-slate-400 dark:border-neutral-700',
        PARTIAL: 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
    };

    const counts = { ALL: orders.length, OPEN: orders.filter(o => o.status === 'OPEN').length, FILLED: orders.filter(o => o.status === 'FILLED').length, CANCELLED: orders.filter(o => o.status === 'CANCELLED').length };

    const TABS: { key: TabType; label: string; active: string }[] = [
        { key: 'ALL', label: 'All Orders', active: 'text-slate-700 dark:text-white' },
        { key: 'OPEN', label: 'Open', active: 'text-blue-600 dark:text-blue-400' },
        { key: 'FILLED', label: 'Filled', active: 'text-emerald-600 dark:text-emerald-400' },
        { key: 'CANCELLED', label: 'Cancelled', active: 'text-slate-500' },
    ];

    return (
        <div className="space-y-5 pb-10 pt-2">

            {/* ── Header ── */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                        Futures Orders
                        <span className={cn("inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border",
                            live ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20'
                                : 'bg-slate-100 text-slate-400 border-slate-200 dark:bg-neutral-800 dark:border-neutral-700'
                        )}>
                            <span className={cn("w-1.5 h-1.5 rounded-full", live ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400')} />
                            {live ? 'Live' : 'Paused'}
                        </span>
                        {/* Funding rate badge */}
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20">
                            <Percent size={10} /> Funding: +{fundingRate.toFixed(4)}%
                        </span>
                    </h1>
                    <p className="text-slate-400 dark:text-slate-500 text-sm mt-0.5">Perpetual futures positions, leverage control, and order execution.</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setLive(v => !v)}
                        className={cn("flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all",
                            live ? 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-300'
                                : 'bg-emerald-500 border-emerald-500 text-white'
                        )}><Activity size={13} />{live ? 'Pause' : 'Resume'}</button>
                    <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-700 text-slate-500 transition-all hover:border-slate-300">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* ── Stat Strip ── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Open Positions', val: positions.length.toString(), sub: `${positions.filter(p => p.side === 'LONG').length}L / ${positions.filter(p => p.side === 'SHORT').length}S`, Icon: Target, accent: 'bg-blue-500 text-blue-500' },
                    { label: 'Total PnL', val: `${pnlUp ? '+' : ''}$${Math.abs(totalPnl).toFixed(2)}`, sub: pnlUp ? 'Profitable session' : 'Loss session', Icon: pnlUp ? TrendingUp : TrendingDown, accent: pnlUp ? 'bg-emerald-500 text-emerald-500' : 'bg-rose-500 text-rose-500', trend: pnlUp ? 'up' : 'down' as const },
                    { label: 'Margin Used', val: `$${totalMargin.toFixed(0)}`, sub: 'Balance: $24,500', Icon: Wallet, accent: 'bg-amber-500 text-amber-500' },
                    { label: 'Open Orders', val: counts.OPEN.toString(), sub: `${counts.FILLED} filled today`, Icon: Zap, accent: 'bg-indigo-500 text-indigo-500' },
                ].map(s => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                        className="relative bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden hover:-translate-y-0.5 transition-all duration-200">
                        <div className={cn("absolute -top-5 -right-5 w-16 h-16 rounded-full opacity-[0.08] blur-xl pointer-events-none", s.accent.split(' ')[0])} />
                        <div className="flex justify-between items-start mb-3">
                            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">{s.label}</p>
                            <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center opacity-15", s.accent.split(' ')[0])}>
                                <s.Icon size={15} className={s.accent.split(' ')[1]} style={{ opacity: 1 }} />
                            </div>
                        </div>
                        <p className="text-2xl font-black tracking-tight text-slate-900 dark:text-white mb-1">{s.val}</p>
                        {s.trend ? (
                            <span className={cn("flex items-center gap-0.5 text-xs font-bold", s.trend === 'up' ? 'text-emerald-500' : 'text-rose-500')}>
                                {s.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{s.sub}
                            </span>
                        ) : <span className="text-xs text-slate-400 font-semibold">{s.sub}</span>}
                    </motion.div>
                ))}
            </div>

            {/* ── Main Layout ── */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">

                {/* ─ Left: Positions + Orders ─ */}
                <div className="xl:col-span-3 space-y-4">

                    {/* Pair selector + price */}
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl p-1 gap-0.5 shadow-sm flex-wrap">
                            {PERP_PAIRS.map(p => (
                                <button key={p} onClick={() => setPair(p)}
                                    className={cn("px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
                                        pair === p ? 'bg-slate-900 dark:bg-white text-white dark:text-neutral-900 shadow-sm'
                                            : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800'
                                    )}>{p}</button>
                            ))}
                        </div>
                        <div className={cn("flex items-center gap-2.5 bg-white dark:bg-neutral-900 border rounded-xl px-4 py-2 shadow-sm transition-all duration-200",
                            priceFlash === 'up' ? 'border-emerald-300 dark:border-emerald-600/50 bg-emerald-50/40 dark:bg-emerald-500/5'
                                : priceFlash === 'down' ? 'border-rose-300 dark:border-rose-600/50 bg-rose-50/40 dark:bg-rose-500/5'
                                    : 'border-slate-200 dark:border-neutral-800'
                        )}>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 leading-none mb-0.5">Mark Price</p>
                                <p className={cn("text-sm font-black font-mono", priceFlash === 'up' ? 'text-emerald-500' : priceFlash === 'down' ? 'text-rose-500' : 'text-slate-800 dark:text-white')}>
                                    ${markPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </p>
                            </div>
                            {priceFlash === 'up' && <ArrowUpRight size={16} className="text-emerald-500" />}
                            {priceFlash === 'down' && <ArrowDownRight size={16} className="text-rose-500" />}
                        </div>
                    </div>

                    {/* Active Positions */}
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-sm font-black text-slate-700 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
                                <Shield size={14} className="text-blue-400" /> Active Positions
                                <span className="text-xs font-bold text-blue-500 bg-blue-50 dark:bg-blue-500/10 px-2 py-0.5 rounded-lg">{positions.length}</span>
                            </h2>
                            <button onClick={() => setPositions(p => p.map(pos => ({ ...pos, pnl: 0, pnlPct: 0 })))}
                                className="text-xs font-bold text-slate-400 hover:text-rose-500 flex items-center gap-1 transition-colors">
                                <XCircle size={12} /> Close All
                            </button>
                        </div>
                        {positions.length === 0 ? (
                            <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl py-12 text-center">
                                <Target size={28} className="mx-auto text-slate-300 dark:text-neutral-600 mb-2" />
                                <p className="text-sm font-semibold text-slate-400 dark:text-slate-500">No active positions</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <AnimatePresence>
                                    {positions.map(pos => <PositionCard key={pos.id} pos={pos} onClose={closePosition} />)}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>

                    {/* Orders Table */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="p-0 space-y-0">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 pt-4 pb-3 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-900/60">
                                <div className="flex gap-0.5 flex-wrap">
                                    {TABS.map(t => (
                                        <button key={t.key} onClick={() => setTab(t.key)}
                                            className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
                                                tab === t.key ? `bg-white dark:bg-neutral-800 shadow-sm ${t.active}` : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                                            )}>
                                            {t.label}
                                            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-md font-black", tab === t.key ? t.active : 'text-slate-300 dark:text-neutral-600 bg-slate-100 dark:bg-neutral-800')}>
                                                {counts[t.key as keyof typeof counts] ?? orders.length}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}
                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-lg text-xs font-bold text-slate-500 hover:border-slate-300 transition-all">
                                        <SlidersHorizontal size={12} /> Sort
                                    </button>
                                </div>
                            </div>
                        </CardHeader>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[780px]">
                                <thead className="bg-slate-50/80 dark:bg-neutral-900/80 border-b border-slate-100 dark:border-neutral-800">
                                    <tr>
                                        {['Order ID', 'Pair', 'Side', 'Type', 'Leverage', 'Price', 'Amount', 'Filled', 'Status', 'Time', ''].map((h, i) => (
                                            <th key={i} className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 whitespace-nowrap">
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence initial={false}>
                                        {filtered.length === 0 ? (
                                            <tr><td colSpan={11}><div className="flex flex-col items-center gap-2 py-12 text-slate-400"><Target size={28} className="opacity-30" /><span className="text-sm font-semibold">No orders found</span></div></td></tr>
                                        ) : filtered.slice(0, 25).map(o => {
                                            const fillPct = o.amount > 0 ? (o.filled / o.amount) * 100 : 0;
                                            return (
                                                <motion.tr key={o.id}
                                                    initial={o.isNew ? { opacity: 0, backgroundColor: o.side === 'LONG' ? 'rgba(16,185,129,0.07)' : 'rgba(244,63,94,0.07)' } : { opacity: 1 }}
                                                    animate={{ opacity: 1, backgroundColor: 'rgba(0,0,0,0)' }}
                                                    exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                                                    className="group border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/80 dark:hover:bg-neutral-900/40 transition-colors">
                                                    <td className="px-4 py-3 text-[11px] font-mono text-slate-400">{o.id}</td>
                                                    <td className="px-4 py-3 text-xs font-bold text-slate-800 dark:text-slate-200 whitespace-nowrap">{o.pair}</td>
                                                    <td className="px-4 py-3">
                                                        <span className={cn("text-[11px] font-bold px-2 py-0.5 rounded-md",
                                                            o.side === 'LONG' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400'
                                                                : 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'
                                                        )}>{o.side}</span>
                                                    </td>
                                                    <td className="px-4 py-3 text-[11px] font-semibold text-slate-400">{o.type}</td>
                                                    <td className="px-4 py-3">
                                                        <span className="text-[11px] font-black text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md">{o.leverage}x</span>
                                                    </td>
                                                    <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">{o.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                    <td className="px-4 py-3 font-mono text-xs text-slate-500">{o.amount.toFixed(4)}</td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-1.5 min-w-[60px]">
                                                            <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                                <div className={cn("h-full rounded-full", o.status === 'FILLED' ? 'bg-emerald-500' : o.status === 'PARTIAL' ? 'bg-amber-400' : 'bg-slate-200 dark:bg-neutral-700')} style={{ width: `${fillPct}%` }} />
                                                            </div>
                                                            <span className="text-[10px] font-bold text-slate-400 w-6">{Math.round(fillPct)}%</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span className={cn("inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md border", STATUS_CLS[o.status])}>
                                                            {o.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-[11px] font-mono text-slate-400 whitespace-nowrap flex items-center gap-1"><Clock size={10} /> {o.time}</td>
                                                    <td className="px-3 py-3">
                                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-slate-600 transition-colors"><Eye size={12} /></button>
                                                            {o.status === 'OPEN' && <button onClick={() => cancelOrder(o.id)} className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors"><Trash2 size={12} /></button>}
                                                        </div>
                                                    </td>
                                                </motion.tr>
                                            );
                                        })}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>

                        <div className="px-4 py-3 border-t border-slate-100 dark:border-neutral-800 flex justify-between bg-slate-50/50 dark:bg-neutral-900/50">
                            <span className="text-xs text-slate-400 font-semibold">Showing <span className="text-slate-700 dark:text-slate-300 font-bold">{Math.min(filtered.length, 25)}</span> of <span className="text-slate-700 dark:text-slate-300 font-bold">{filtered.length}</span></span>
                            {live && <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-500"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Auto-refreshing</span>}
                        </div>
                    </Card>

                    {/* Funding Rate Chart */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2"><BarChart3 size={15} className="text-amber-500" />Funding Rate History — 48h</CardTitle>
                            <span className={cn("text-sm font-black font-mono", fundingRate > 0 ? 'text-emerald-500' : 'text-rose-500')}>+{fundingRate.toFixed(4)}%</span>
                        </CardHeader>
                        <CardContent className="p-0 h-28">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={fundingData} margin={{ top: 10, right: 0, left: -22, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="fndG" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.2} />
                                            <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150,150,150,0.07)" />
                                    <XAxis dataKey="h" hide />
                                    <YAxis stroke="#888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={v => `${v}%`} />
                                    <ReferenceLine y={0} stroke="rgba(150,150,150,0.25)" strokeDasharray="4 4" />
                                    <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }} formatter={(v: number) => [`${v.toFixed(4)}%`, 'Rate']} labelFormatter={() => ''} />
                                    <Area type="monotone" dataKey="rate" stroke="#f59e0b" strokeWidth={2} fill="url(#fndG)" dot={false} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* ─ Right Column ─ */}
                <div className="xl:col-span-1 space-y-4">
                    {/* Place Order */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                <ArrowRightLeft size={14} className="text-slate-400" /> Open Position
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                            <PlaceFuturesOrder pair={pair} price={markPrice} />
                        </CardContent>
                    </Card>

                    {/* Risk Summary */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                <Shield size={14} className="text-slate-400" /> Account Risk
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-3">
                            {/* Margin ratio bar */}
                            <div>
                                <div className="flex justify-between text-xs mb-1.5">
                                    <span className="font-bold text-slate-400">Margin Ratio</span>
                                    <span className="font-black text-emerald-500">4.32%</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full w-[4.32%] bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full" />
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1">Safe — Maintenance margin: 0.40%</p>
                            </div>

                            <div className="grid grid-cols-2 gap-2 mt-2">
                                {[
                                    { label: 'Account Bal', val: '$24,500.00' },
                                    { label: 'Avail. Margin', val: `$${(24500 - totalMargin).toFixed(2)}` },
                                    { label: 'Margin Used', val: `$${totalMargin.toFixed(2)}` },
                                    { label: 'Unrealized', val: `${pnlUp ? '+' : ''}$${totalPnl.toFixed(2)}`, color: pnlUp ? 'text-emerald-500' : 'text-rose-500' },
                                ].map(r => (
                                    <div key={r.label} className="bg-slate-50 dark:bg-neutral-800/60 rounded-xl p-2.5 border border-slate-100 dark:border-neutral-700/60">
                                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">{r.label}</p>
                                        <p className={cn("text-xs font-black font-mono", r.color ?? 'text-slate-700 dark:text-slate-200')}>{r.val}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-1 space-y-2">
                                {[{ label: 'Max Leverage', val: '100×' }, { label: 'Maker / Taker', val: '0.02% / 0.04%' }].map(r => (
                                    <div key={r.label} className="flex justify-between text-xs">
                                        <span className="text-slate-400 font-semibold">{r.label}</span>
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
