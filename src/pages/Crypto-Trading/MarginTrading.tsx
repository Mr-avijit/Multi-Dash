import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, RefreshCw,
    AlertTriangle, Zap, Activity, BarChart3, Wallet, Shield, Target,
    XCircle, CheckCircle2, Clock, Eye, Trash2, Download, ArrowRightLeft,
    DollarSign, Percent, CreditCard, ArrowDownToLine, ArrowUpFromLine
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis, YAxis, CartesianGrid, ReferenceLine, BarChart, Bar } from 'recharts';

// ─── Types ─────────────────────────────────────────────────────────────────────
type MarginSide = 'BUY' | 'SELL';
type MarginMode = 'CROSS' | 'ISOLATED';
type MarginStatus = 'OPEN' | 'FILLED' | 'CANCELLED' | 'LIQUIDATED';

interface Loan {
    id: string; asset: string; borrowed: number; interest: number; interestRate: number;
    collateral: string; collateralAmt: number; ltv: number; dueDate: string;
}
interface MarginPosition {
    id: string; pair: string; side: MarginSide; mode: MarginMode;
    leverage: number; entryPrice: number; markPrice: number; size: number;
    margin: number; pnl: number; pnlPct: number; borrowedAmt: number;
    liquidationPrice: number; interestAccrued: number;
}
interface MarginOrder {
    id: string; pair: string; side: MarginSide; type: string; status: MarginStatus;
    price: number; amount: number; filled: number; mode: MarginMode;
    time: string; timestamp: number; isNew?: boolean;
}

// ─── Helpers ───────────────────────────────────────────────────────────────────
const PAIRS = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT', 'AVAX/USDT'];
const BPRICES: Record<string, number> = { 'BTC/USDT': 64230, 'ETH/USDT': 3421, 'SOL/USDT': 146, 'XRP/USDT': 0.612, 'AVAX/USDT': 35.2 };
const ASSETS = ['BTC', 'ETH', 'USDT', 'SOL', 'USDC'];
const rnd = (a: number, b: number) => Math.random() * (b - a) + a;
let lid = 1, mid2 = 1, oid3 = 300;

function genLoan(): Loan {
    const asset = ASSETS[Math.floor(Math.random() * ASSETS.length)];
    const borrowed = parseFloat(rnd(100, 5000).toFixed(2));
    const ir = parseFloat(rnd(0.01, 0.08).toFixed(4));
    const collateral = ASSETS.filter(a => a !== asset)[Math.floor(Math.random() * 4)];
    const collateralAmt = parseFloat((borrowed * 1.5 * (1 + rnd(0, 0.5))).toFixed(4));
    const ltv = parseFloat(rnd(30, 75).toFixed(1));
    const due = new Date(Date.now() + Math.floor(rnd(1, 30)) * 86400000).toLocaleDateString();
    return { id: `LN-${lid++}`, asset, borrowed, interest: parseFloat((borrowed * ir * 0.0001).toFixed(6)), interestRate: ir, collateral, collateralAmt, ltv, dueDate: due };
}
function genPosition(): MarginPosition {
    const pair = PAIRS[Math.floor(Math.random() * PAIRS.length)];
    const base = BPRICES[pair];
    const side: MarginSide = Math.random() > 0.5 ? 'BUY' : 'SELL';
    const lev = [2, 3, 5][Math.floor(Math.random() * 3)];
    const entry = parseFloat((base * (1 + rnd(-0.01, 0.01))).toFixed(2));
    const mark = parseFloat((base * (1 + rnd(-0.005, 0.005))).toFixed(2));
    const size = parseFloat(rnd(0.05, 1.5).toFixed(4));
    const margin = parseFloat(((entry * size) / lev).toFixed(2));
    const borrowed = parseFloat((margin * (lev - 1)).toFixed(2));
    const diff = (mark - entry) * (side === 'BUY' ? 1 : -1);
    const pnl = parseFloat((diff * size).toFixed(2));
    const pnlPct = parseFloat(((pnl / margin) * 100).toFixed(2));
    const liq = side === 'BUY' ? parseFloat((entry * (1 - 0.85 / lev)).toFixed(2)) : parseFloat((entry * (1 + 0.85 / lev)).toFixed(2));
    return { id: `MP-${mid2++}`, pair, side, mode: Math.random() > 0.5 ? 'CROSS' : 'ISOLATED', leverage: lev, entryPrice: entry, markPrice: mark, size, margin, pnl, pnlPct, borrowedAmt: borrowed, liquidationPrice: liq, interestAccrued: parseFloat(rnd(0.01, 5).toFixed(4)) };
}
function genOrder(): MarginOrder {
    const pair = PAIRS[Math.floor(Math.random() * PAIRS.length)];
    const base = BPRICES[pair];
    const side: MarginSide = Math.random() > 0.5 ? 'BUY' : 'SELL';
    const statuses: MarginStatus[] = ['OPEN', 'FILLED', 'CANCELLED', 'LIQUIDATED'];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const price = parseFloat((base * (1 + rnd(-0.008, 0.008))).toFixed(2));
    const amount = parseFloat(rnd(0.01, 2).toFixed(4));
    const fillRate = status === 'FILLED' ? 1 : status === 'OPEN' ? 0 : rnd(0, 1);
    const ts = Date.now() - Math.floor(rnd(0, 86400000));
    return { id: `MO-${(++oid3).toString().padStart(5, '0')}`, pair, side, type: ['MARKET', 'LIMIT'][Math.floor(Math.random() * 2)], status, price, amount, filled: parseFloat((amount * fillRate).toFixed(4)), mode: Math.random() > 0.5 ? 'CROSS' : 'ISOLATED', time: new Date(ts).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }), timestamp: ts, isNew: false };
}

const INIT_LOANS = Array.from({ length: 3 }, genLoan);
const INIT_POSITIONS = PAIRS.slice(0, 3).map(genPosition);
const INIT_ORDERS: MarginOrder[] = Array.from({ length: 20 }, genOrder);

const genInterestHistory = () => Array.from({ length: 24 }, (_, i) => ({ h: i, rate: parseFloat(rnd(0.01, 0.09).toFixed(4)), accrued: parseFloat(rnd(0.5, 8).toFixed(2)) }));

// ─── Loan Card ─────────────────────────────────────────────────────────────────
function LoanCard({ loan, onRepay }: { loan: Loan; onRepay: (id: string) => void }) {
    const risk = loan.ltv > 70 ? 'high' : loan.ltv > 50 ? 'med' : 'low';
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] dark:shadow-none group hover:-translate-y-0.5 transition-all duration-200">
            <div className={cn("h-1 w-full rounded-t-xl -mt-4 -mx-4 mb-4 w-[calc(100%+32px)]", risk === 'high' ? 'bg-gradient-to-r from-rose-400 to-rose-600' : risk === 'med' ? 'bg-gradient-to-r from-amber-400 to-amber-500' : 'bg-gradient-to-r from-emerald-400 to-emerald-500')} />
            <div className="flex justify-between items-start mb-3">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">Borrowed Asset</p>
                    <p className="text-lg font-black text-slate-800 dark:text-white">{loan.borrowed.toLocaleString()} <span className="text-sm font-bold text-slate-400">{loan.asset}</span></p>
                </div>
                <div className="text-right">
                    <span className={cn("text-[11px] font-black px-2 py-0.5 rounded-lg border",
                        risk === 'high' ? 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20'
                            : risk === 'med' ? 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20'
                                : 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20'
                    )}>LTV {loan.ltv}%</span>
                </div>
            </div>
            <div className="mb-3">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
                    <span>LTV Ratio</span><span className={risk === 'high' ? 'text-rose-500' : risk === 'med' ? 'text-amber-500' : 'text-emerald-500'}>{loan.ltv}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full transition-all", risk === 'high' ? 'bg-rose-500' : risk === 'med' ? 'bg-amber-400' : 'bg-emerald-400')} style={{ width: `${loan.ltv}%` }} />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
                {[
                    { l: 'Collateral', v: `${loan.collateralAmt.toFixed(4)} ${loan.collateral}` },
                    { l: 'Interest/hr', v: `${loan.interest.toFixed(6)} ${loan.asset}` },
                    { l: 'Rate (APR)', v: `${loan.interestRate}%` },
                    { l: 'Due Date', v: loan.dueDate },
                ].map(r => (
                    <div key={r.l} className="bg-slate-50 dark:bg-neutral-800/60 rounded-lg p-2 border border-slate-100 dark:border-neutral-700/50">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">{r.l}</p>
                        <p className="text-[11px] font-black font-mono text-slate-700 dark:text-slate-200 truncate">{r.v}</p>
                    </div>
                ))}
            </div>
            <button onClick={() => onRepay(loan.id)}
                className="w-full py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-bold hover:bg-slate-700 dark:hover:bg-slate-100 transition-all shadow-sm">
                Repay Loan
            </button>
        </div>
    );
}

// ─── Position Row ───────────────────────────────────────────────────────────────
function PositionRow({ pos, onClose }: { pos: MarginPosition; onClose: (id: string) => void }) {
    const isUp = pos.pnl >= 0;
    const liqDist = Math.abs(((pos.markPrice - pos.liquidationPrice) / pos.markPrice) * 100);
    return (
        <tr className="group border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/80 dark:hover:bg-neutral-900/40 transition-colors">
            <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                    <span className={cn("text-[11px] font-black px-2 py-0.5 rounded-md", pos.side === 'BUY' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400')}>{pos.side}</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{pos.pair}</span>
                </div>
            </td>
            <td className="px-4 py-3"><span className="text-[11px] font-bold bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md">{pos.mode}</span></td>
            <td className="px-4 py-3 text-xs font-bold text-slate-500">{pos.leverage}×</td>
            <td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-400">${pos.entryPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
            <td className="px-4 py-3 font-mono text-xs text-slate-700 dark:text-slate-300">${pos.markPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
            <td className="px-4 py-3 font-mono text-xs text-slate-500">{pos.size.toFixed(4)}</td>
            <td className="px-4 py-3 font-mono text-xs font-bold">
                <span className={isUp ? 'text-emerald-500' : 'text-rose-500'}>{isUp ? '+' : ''}${pos.pnl.toFixed(2)}</span>
                <span className={cn("block text-[10px]", isUp ? 'text-emerald-400' : 'text-rose-400')}>{isUp ? '+' : ''}{pos.pnlPct.toFixed(1)}%</span>
            </td>
            <td className="px-4 py-3">
                <div className="flex items-center gap-1.5 min-w-[70px]">
                    <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div className={cn("h-full rounded-full", liqDist < 5 ? 'bg-rose-500' : liqDist < 15 ? 'bg-amber-400' : 'bg-emerald-400')} style={{ width: `${Math.min(liqDist, 100)}%` }} />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">{liqDist.toFixed(1)}%</span>
                </div>
            </td>
            <td className="px-4 py-3 font-mono text-[11px] text-slate-400">{pos.interestAccrued.toFixed(4)}</td>
            <td className="px-3 py-3">
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-slate-600 transition-colors"><Eye size={12} /></button>
                    <button onClick={() => onClose(pos.id)} className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors"><XCircle size={12} /></button>
                </div>
            </td>
        </tr>
    );
}

// ─── Borrow / Repay Panel ───────────────────────────────────────────────────────
function BorrowPanel({ onBorrow }: { onBorrow: () => void }) {
    const [mode, setMode] = useState<'borrow' | 'repay'>('borrow');
    const [asset, setAsset] = useState('USDT');
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);
    const RATES: Record<string, number> = { BTC: 0.0120, ETH: 0.0180, USDT: 0.0480, SOL: 0.0240, USDC: 0.0400 };

    const exec = () => {
        if (!amount) return;
        setLoading(true);
        setTimeout(() => { setLoading(false); setDone(true); setAmount(''); onBorrow(); setTimeout(() => setDone(false), 2500); }, 1100);
    };

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-xl">
                {(['borrow', 'repay'] as const).map(m => (
                    <button key={m} onClick={() => setMode(m)}
                        className={cn("py-2.5 rounded-lg text-sm font-bold capitalize transition-all",
                            mode === m ? m === 'borrow' ? 'bg-blue-500 text-white shadow-[0_2px_8px_rgba(59,130,246,0.4)]'
                                : 'bg-slate-800 dark:bg-white text-white dark:text-neutral-900 shadow-sm'
                                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                        )}>{m === 'borrow' ? 'Borrow' : 'Repay'}</button>
                ))}
            </div>

            <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Asset</label>
                <div className="flex gap-1.5 flex-wrap">
                    {ASSETS.map(a => (
                        <button key={a} onClick={() => setAsset(a)}
                            className={cn("px-3 py-1.5 rounded-lg text-xs font-bold border transition-all",
                                asset === a ? 'bg-slate-900 dark:bg-white border-slate-900 dark:border-white text-white dark:text-neutral-900'
                                    : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-500 hover:border-slate-400'
                            )}>{a}</button>
                    ))}
                </div>
            </div>

            <div className="bg-slate-50 dark:bg-neutral-800/60 rounded-xl p-3 border border-slate-100 dark:border-neutral-700/60 space-y-1.5 text-xs">
                {[
                    { l: 'Available', v: mode === 'borrow' ? `$8,420.00` : `$2,340.00 ${asset}` },
                    { l: 'Borrow Rate', v: `${RATES[asset] ?? 0}% / Day`, color: 'text-amber-500' },
                    { l: 'Daily Interest', v: `${((parseFloat(amount || '0') * (RATES[asset] ?? 0)) / 100).toFixed(6)} ${asset}` },
                ].map(r => (
                    <div key={r.l} className="flex justify-between">
                        <span className="text-slate-400 font-semibold">{r.l}</span>
                        <span className={cn("font-bold font-mono", r.color ?? 'text-slate-700 dark:text-slate-300')}>{r.v}</span>
                    </div>
                ))}
            </div>

            <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Amount ({asset})</label>
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00"
                    className="w-full bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 placeholder:text-slate-300 dark:placeholder:text-neutral-600 transition" />
            </div>

            <AnimatePresence mode="wait">
                {done ? (
                    <motion.div key="ok" initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-emerald-50 border border-emerald-200 text-emerald-600 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400">
                        <CheckCircle2 size={15} /> {mode === 'borrow' ? 'Borrowed' : 'Repaid'} Successfully!
                    </motion.div>
                ) : (
                    <motion.button key="btn" whileTap={{ scale: 0.97 }} onClick={exec} disabled={loading || !amount}
                        className={cn("w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50",
                            mode === 'borrow' ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-[0_4px_14px_rgba(59,130,246,0.3)]'
                                : 'bg-slate-900 dark:bg-white hover:bg-slate-700 dark:hover:bg-slate-100 text-white dark:text-neutral-900 shadow-sm'
                        )}>
                        {loading ? <><RefreshCw size={14} className="animate-spin" /> Processing…</> : mode === 'borrow' ? <><ArrowDownToLine size={14} /> Borrow {asset}</> : <><ArrowUpFromLine size={14} /> Repay {asset}</>}
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Main Component ─────────────────────────────────────────────────────────────
type OTab = 'ALL' | 'OPEN' | 'FILLED' | 'LIQUIDATED';

export function MarginTrading() {
    const [positions, setPositions] = useState<MarginPosition[]>(INIT_POSITIONS);
    const [orders, setOrders] = useState<MarginOrder[]>(INIT_ORDERS);
    const [loans, setLoans] = useState<Loan[]>(INIT_LOANS);
    const [pair, setPair] = useState('BTC/USDT');
    const [price, setPrice] = useState(BPRICES['BTC/USDT']);
    const [flash, setFlash] = useState<'up' | 'down' | null>(null);
    const [live, setLive] = useState(true);
    const [tab, setTab] = useState<OTab>('ALL');
    const [marginMode, setMarginMode] = useState<MarginMode>('CROSS');
    const [interestData] = useState(genInterestHistory);

    useEffect(() => {
        if (!live) return;
        const iv = setInterval(() => {
            setPrice(prev => { const next = prev + rnd(-80, 90); setFlash(next > prev ? 'up' : 'down'); setTimeout(() => setFlash(null), 380); return parseFloat(next.toFixed(2)); });
            setPositions(prev => prev.map(p => {
                const nm = p.markPrice + rnd(-50, 60);
                const diff = (nm - p.entryPrice) * (p.side === 'BUY' ? 1 : -1);
                const pnl = parseFloat((diff * p.size).toFixed(2));
                return { ...p, markPrice: parseFloat(nm.toFixed(2)), pnl, pnlPct: parseFloat(((pnl / p.margin) * 100).toFixed(2)) };
            }));
        }, 2200);
        return () => clearInterval(iv);
    }, [live]);

    useEffect(() => {
        if (!live) return;
        const iv = setInterval(() => {
            const o: MarginOrder = { ...genOrder(), pair, status: 'OPEN', isNew: true };
            setOrders(p => [o, ...p].slice(0, 50));
            setTimeout(() => setOrders(p => p.map(x => x.id === o.id ? { ...x, isNew: false } : x)), 600);
        }, 5500);
        return () => clearInterval(iv);
    }, [live, pair]);

    useEffect(() => {
        if (!live) return;
        const iv = setInterval(() => {
            setOrders(p => p.map(o => {
                if (o.status !== 'OPEN' || Math.random() > 0.12) return o;
                const ns: MarginStatus = Math.random() > 0.35 ? 'FILLED' : 'CANCELLED';
                return { ...o, status: ns, filled: ns === 'FILLED' ? o.amount : 0 };
            }));
        }, 3500);
        return () => clearInterval(iv);
    }, [live]);

    const closePosition = (id: string) => setPositions(p => p.filter(x => x.id !== id));
    const repayLoan = (id: string) => setLoans(p => p.filter(x => x.id !== id));

    const filtered = useMemo(() =>
        orders.filter(o => tab === 'ALL' || o.status === tab)
            .sort((a, b) => b.timestamp - a.timestamp)
        , [orders, tab]);

    const totalPnl = positions.reduce((a, p) => a + p.pnl, 0);
    const totalBorrowed = loans.reduce((a, l) => a + l.borrowed, 0);
    const totalInterest = loans.reduce((a, l) => a + l.interest, 0);
    const pnlUp = totalPnl >= 0;
    const openCount = orders.filter(o => o.status === 'OPEN').length;

    const STATUS_CLS: Record<MarginStatus, string> = {
        OPEN: 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20',
        FILLED: 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
        CANCELLED: 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-neutral-800 dark:text-slate-400 dark:border-neutral-700',
        LIQUIDATED: 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20',
    };
    const TABS: { key: OTab; label: string; active: string }[] = [
        { key: 'ALL', label: 'All', active: 'text-slate-700 dark:text-white' },
        { key: 'OPEN', label: 'Open', active: 'text-blue-600 dark:text-blue-400' },
        { key: 'FILLED', label: 'Filled', active: 'text-emerald-600 dark:text-emerald-400' },
        { key: 'LIQUIDATED', label: 'Liquidated', active: 'text-rose-600 dark:text-rose-400' },
    ];
    const counts = { ALL: orders.length, OPEN: openCount, FILLED: orders.filter(o => o.status === 'FILLED').length, LIQUIDATED: orders.filter(o => o.status === 'LIQUIDATED').length };

    return (
        <div className="space-y-5 pb-10 pt-2">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                        Margin Trading
                        <span className={cn("inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border",
                            live ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : 'bg-slate-100 text-slate-400 border-slate-200 dark:bg-neutral-800 dark:border-neutral-700'
                        )}><span className={cn("w-1.5 h-1.5 rounded-full", live ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400')} />{live ? 'Live' : 'Paused'}</span>
                        {/* Mode toggle */}
                        <div className="flex bg-slate-100 dark:bg-neutral-800 p-0.5 rounded-lg gap-0.5">
                            {(['CROSS', 'ISOLATED'] as MarginMode[]).map(m => (
                                <button key={m} onClick={() => setMarginMode(m)}
                                    className={cn("px-2.5 py-1 rounded-md text-[11px] font-bold transition-all",
                                        marginMode === m ? 'bg-white dark:bg-neutral-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-400 hover:text-slate-600'
                                    )}>{m}</button>
                            ))}
                        </div>
                    </h1>
                    <p className="text-slate-400 dark:text-slate-500 text-sm mt-0.5">Leveraged margin positions, borrowing management and risk control.</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setLive(v => !v)}
                        className={cn("flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all",
                            live ? 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-700 text-slate-600' : 'bg-emerald-500 border-emerald-500 text-white'
                        )}><Activity size={13} />{live ? 'Pause' : 'Resume'}</button>
                    <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-700 text-slate-500 transition-all"><Download size={13} /> Export</button>
                </div>
            </div>

            {/* Stat Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Active Positions', val: positions.length.toString(), sub: `${positions.filter(p => p.side === 'BUY').length} Long / ${positions.filter(p => p.side === 'SELL').length} Short`, Icon: Target, color: 'text-blue-500', bg: 'bg-blue-500' },
                    { label: 'Unrealized P&L', val: `${pnlUp ? '+' : ''}$${Math.abs(totalPnl).toFixed(2)}`, sub: pnlUp ? 'Profitable' : 'In loss', Icon: pnlUp ? TrendingUp : TrendingDown, color: pnlUp ? 'text-emerald-500' : 'text-rose-500', bg: pnlUp ? 'bg-emerald-500' : 'bg-rose-500', trend: pnlUp ? 'up' : 'down' as const },
                    { label: 'Total Borrowed', val: `$${totalBorrowed.toLocaleString(undefined, { maximumFractionDigits: 0 })}`, sub: `${loans.length} active loans`, Icon: CreditCard, color: 'text-amber-500', bg: 'bg-amber-500' },
                    { label: 'Open Orders', val: openCount.toString(), sub: `${counts.FILLED} filled today`, Icon: Zap, color: 'text-indigo-500', bg: 'bg-indigo-500' },
                ].map(s => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                        className="relative bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden hover:-translate-y-0.5 transition-all duration-200">
                        <div className={cn("absolute -top-5 -right-5 w-16 h-16 rounded-full opacity-[0.08] blur-xl pointer-events-none", s.bg)} />
                        <div className="flex justify-between items-start mb-3">
                            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">{s.label}</p>
                            <s.Icon size={15} className={s.color} />
                        </div>
                        <p className="text-2xl font-black tracking-tight text-slate-900 dark:text-white mb-1">{s.val}</p>
                        {(s as any).trend ? (
                            <span className={cn("flex items-center gap-0.5 text-xs font-bold", (s as any).trend === 'up' ? 'text-emerald-500' : 'text-rose-500')}>
                                {(s as any).trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{s.sub}
                            </span>
                        ) : <span className="text-xs text-slate-400 font-semibold">{s.sub}</span>}
                    </motion.div>
                ))}
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">

                {/* Left: Positions + Orders + Chart */}
                <div className="xl:col-span-3 space-y-4">

                    {/* Pair + price */}
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl p-1 gap-0.5 shadow-sm flex-wrap">
                            {PAIRS.map(p => (
                                <button key={p} onClick={() => setPair(p)}
                                    className={cn("px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
                                        pair === p ? 'bg-slate-900 dark:bg-white text-white dark:text-neutral-900 shadow-sm' : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800'
                                    )}>{p}</button>
                            ))}
                        </div>
                        <div className={cn("flex items-center gap-2.5 bg-white dark:bg-neutral-900 border rounded-xl px-4 py-2 shadow-sm transition-all duration-200",
                            flash === 'up' ? 'border-emerald-300 dark:border-emerald-600/50 bg-emerald-50/40' : flash === 'down' ? 'border-rose-300 dark:border-rose-600/50 bg-rose-50/40' : 'border-slate-200 dark:border-neutral-800'
                        )}>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 leading-none mb-0.5">Price</p>
                                <p className={cn("text-sm font-black font-mono", flash === 'up' ? 'text-emerald-500' : flash === 'down' ? 'text-rose-500' : 'text-slate-800 dark:text-white')}>
                                    ${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </p>
                            </div>
                            {flash === 'up' && <ArrowUpRight size={16} className="text-emerald-500" />}
                            {flash === 'down' && <ArrowDownRight size={16} className="text-rose-500" />}
                        </div>
                        <span className="text-xs font-bold text-slate-400 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 px-3 py-2 rounded-xl shadow-sm">
                            Mode: <span className="text-slate-700 dark:text-slate-200">{marginMode}</span>
                        </span>
                    </div>

                    {/* Active Positions Table */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="px-4 py-3 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-900/60 space-y-0 flex flex-row items-center justify-between">
                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                <Shield size={14} className="text-blue-400" /> Active Margin Positions
                                <span className="text-xs font-bold text-blue-500 bg-blue-50 dark:bg-blue-500/10 px-2 py-0.5 rounded-lg">{positions.length}</span>
                            </CardTitle>
                            <button onClick={() => setPositions([])} className="text-xs font-bold text-slate-400 hover:text-rose-500 flex items-center gap-1 transition-colors">
                                <XCircle size={12} /> Close All
                            </button>
                        </CardHeader>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[900px]">
                                <thead className="bg-slate-50/80 dark:bg-neutral-900/80 border-b border-slate-100 dark:border-neutral-800">
                                    <tr>
                                        {['Pair / Side', 'Mode', 'Lev', 'Entry', 'Mark', 'Size', 'PnL', 'Liq. Risk', 'Interest', ''].map(h => (
                                            <th key={h} className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 whitespace-nowrap">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {positions.length === 0 ? (
                                        <tr><td colSpan={10}><div className="flex flex-col items-center gap-2 py-10 text-slate-400"><Target size={28} className="opacity-30" /><span className="text-sm font-semibold">No active positions</span></div></td></tr>
                                    ) : positions.map(pos => <PositionRow key={pos.id} pos={pos} onClose={closePosition} />)}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    {/* Orders Table */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="p-0 space-y-0">
                            <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 pb-3 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-900/60">
                                <div className="flex gap-0.5 flex-wrap">
                                    {TABS.map(t => (
                                        <button key={t.key} onClick={() => setTab(t.key)}
                                            className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
                                                tab === t.key ? `bg-white dark:bg-neutral-800 shadow-sm ${t.active}` : 'text-slate-400 hover:text-slate-600'
                                            )}>
                                            {t.label}
                                            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-md font-black", tab === t.key ? t.active : 'text-slate-300 dark:text-neutral-600 bg-slate-100 dark:bg-neutral-800')}>
                                                {counts[t.key as keyof typeof counts]}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                                {live && <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-500"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Auto-updating</span>}
                            </div>
                        </CardHeader>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[780px]">
                                <thead className="bg-slate-50/80 dark:bg-neutral-900/80 border-b border-slate-100 dark:border-neutral-800">
                                    <tr>
                                        {['Order ID', 'Pair', 'Side', 'Mode', 'Type', 'Price', 'Amount', 'Filled', 'Status', 'Time', ''].map(h => (
                                            <th key={h} className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 whitespace-nowrap">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence initial={false}>
                                        {filtered.length === 0 ? (
                                            <tr><td colSpan={11}><div className="flex flex-col items-center gap-2 py-10 text-slate-400"><Target size={26} className="opacity-30" /><span className="text-sm font-semibold">No orders</span></div></td></tr>
                                        ) : filtered.slice(0, 22).map(o => {
                                            const fp = o.amount > 0 ? (o.filled / o.amount) * 100 : 0;
                                            return (
                                                <motion.tr key={o.id}
                                                    initial={o.isNew ? { opacity: 0, backgroundColor: o.side === 'BUY' ? 'rgba(16,185,129,0.07)' : 'rgba(244,63,94,0.07)' } : { opacity: 1 }}
                                                    animate={{ opacity: 1, backgroundColor: 'rgba(0,0,0,0)' }}
                                                    exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                                                    className="group border-b border-slate-50 dark:border-neutral-800/60 hover:bg-slate-50/80 dark:hover:bg-neutral-900/40 transition-colors">
                                                    <td className="px-4 py-3 text-[11px] font-mono text-slate-400">{o.id}</td>
                                                    <td className="px-4 py-3 text-xs font-bold text-slate-800 dark:text-slate-200">{o.pair}</td>
                                                    <td className="px-4 py-3">
                                                        <span className={cn("text-[11px] font-bold px-2 py-0.5 rounded-md", o.side === 'BUY' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400')}>{o.side}</span>
                                                    </td>
                                                    <td className="px-4 py-3"><span className="text-[11px] font-bold bg-slate-100 dark:bg-neutral-800 text-slate-500 px-2 py-0.5 rounded-md">{o.mode}</span></td>
                                                    <td className="px-4 py-3 text-[11px] font-semibold text-slate-400">{o.type}</td>
                                                    <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">{o.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                                                    <td className="px-4 py-3 font-mono text-xs text-slate-500">{o.amount.toFixed(4)}</td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-1.5 min-w-[60px]">
                                                            <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                                <div className={cn("h-full rounded-full", o.status === 'FILLED' ? 'bg-emerald-500' : o.status === 'LIQUIDATED' ? 'bg-rose-500' : 'bg-slate-200 dark:bg-neutral-700')} style={{ width: `${fp}%` }} />
                                                            </div>
                                                            <span className="text-[10px] font-bold text-slate-400">{Math.round(fp)}%</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3"><span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-md border", STATUS_CLS[o.status])}>{o.status}</span></td>
                                                    <td className="px-4 py-3 text-[11px] font-mono text-slate-400 whitespace-nowrap flex items-center gap-1"><Clock size={10} /> {o.time}</td>
                                                    <td className="px-3 py-3">
                                                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-slate-600 transition-colors"><Eye size={12} /></button>
                                                            {o.status === 'OPEN' && <button className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors"><Trash2 size={12} /></button>}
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
                            <span className="text-xs text-slate-400 font-semibold">Showing <span className="font-bold text-slate-700 dark:text-slate-300">{Math.min(filtered.length, 22)}</span> of <span className="font-bold text-slate-700 dark:text-slate-300">{filtered.length}</span></span>
                        </div>
                    </Card>

                    {/* Interest Rate Chart */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2"><Percent size={15} className="text-blue-500" />Borrowing Interest — 24h</CardTitle>
                            <span className="text-xs font-bold text-amber-500 font-mono">+${totalInterest.toFixed(6)}/hr</span>
                        </CardHeader>
                        <CardContent className="p-0 h-28">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={interestData} margin={{ top: 8, right: 0, left: -22, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150,150,150,0.07)" />
                                    <XAxis dataKey="h" hide />
                                    <YAxis stroke="#888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={v => `${v}%`} />
                                    <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }} formatter={(v: number) => [`${v.toFixed(4)}%`, 'Rate']} labelFormatter={() => ''} />
                                    <Bar dataKey="rate" fill="#3b82f6" radius={[3, 3, 0, 0]} fillOpacity={0.7} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column */}
                <div className="xl:col-span-1 space-y-4">

                    {/* Borrow / Repay */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                <ArrowRightLeft size={14} className="text-slate-400" /> Borrow / Repay
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                            <BorrowPanel onBorrow={() => setLoans(p => [genLoan(), ...p].slice(0, 5))} />
                        </CardContent>
                    </Card>

                    {/* Active Loans */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        <CardHeader className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 space-y-0 flex flex-row items-center justify-between">
                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                <CreditCard size={14} className="text-slate-400" /> Active Loans
                            </CardTitle>
                            <span className="text-xs font-bold text-amber-500">{loans.length}</span>
                        </CardHeader>
                        <CardContent className="p-3 space-y-3">
                            <AnimatePresence>
                                {loans.length === 0 ? (
                                    <div className="py-6 text-center text-xs text-slate-400 font-semibold">No active loans</div>
                                ) : loans.map(loan => <LoanCard key={loan.id} loan={loan} onRepay={repayLoan} />)}
                            </AnimatePresence>
                        </CardContent>
                    </Card>

                    {/* Margin Health */}
                    <Card className="border-slate-100 dark:border-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] dark:shadow-none">
                        <CardHeader className="px-5 py-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2"><Shield size={14} className="text-slate-400" /> Margin Health</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-3">
                            <div>
                                <div className="flex justify-between text-xs mb-1.5">
                                    <span className="font-bold text-slate-400">Account Margin Ratio</span>
                                    <span className="font-black text-emerald-500">12.4%</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full w-[12.4%] bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full" />
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1">Safe — Maint. margin: 2%</p>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { l: 'Net Asset', v: '$18,240.00' },
                                    { l: 'Total Debt', v: `$${totalBorrowed.toFixed(0)}` },
                                    { l: 'Avail. Borrow', v: '$6,340.00' },
                                    { l: 'Interest/24h', v: `$${(totalInterest * 24).toFixed(4)}`, c: 'text-rose-500' },
                                ].map(r => (
                                    <div key={r.l} className="bg-slate-50 dark:bg-neutral-800/60 rounded-xl p-2.5 border border-slate-100 dark:border-neutral-700/60">
                                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">{r.l}</p>
                                        <p className={cn("text-xs font-black font-mono", r.c ?? 'text-slate-700 dark:text-slate-200')}>{r.v}</p>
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
