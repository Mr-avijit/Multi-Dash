import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    ArrowDownToLine, ArrowUpToLine, ShieldAlert,
    Settings, PauseCircle, PlayCircle, AlertTriangle,
    Activity, Crosshair, TrendingUp, Zap, Cpu, Network, Scale, BrainCircuit
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

// --- Types & Generators ---

type OrderMode = 'BUY' | 'SELL';

interface OrderBookRow {
    price: number;
    amount: number;
    total: number;
    totalAmount: number;
    isNew?: boolean;
}

interface TradeLog {
    id: string;
    price: number;
    amount: number;
    time: string;
    type: OrderMode;
    isWhale?: boolean;
}

const generateOrderBook = (basePrice: number, mode: OrderMode, count: number): OrderBookRow[] => {
    let currentTotalAmount = 0;
    return Array.from({ length: count }).map((_, i) => {
        const priceOscillation = Math.random() * 2 + 0.5;
        const priceOffset = (i * 2.5 + priceOscillation);
        const price = mode === 'BUY' ? basePrice - priceOffset : basePrice + priceOffset;

        let amount = Math.random() * 1.5 + 0.1;
        if (i > 5 && Math.random() > 0.8) amount += Math.random() * 15;
        amount = parseFloat(amount.toFixed(4));

        const total = parseFloat((price * amount).toFixed(2));
        currentTotalAmount += amount;

        return {
            price: parseFloat(price.toFixed(2)),
            amount,
            total,
            totalAmount: parseFloat(currentTotalAmount.toFixed(4)),
            isNew: false
        };
    });
};

const PAIRS = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT'];
const BASE_PRICE = 64230.50;

// --- Premium Component utilizing UI Components ---

export function OrderBookMonitor() {
    const [selectedPair, setSelectedPair] = useState('BTC/USDT');
    const [currentPrice, setCurrentPrice] = useState(BASE_PRICE);
    const [priceTrend, setPriceTrend] = useState<'up' | 'down'>('up');

    const [asks, setAsks] = useState<OrderBookRow[]>([]);
    const [bids, setBids] = useState<OrderBookRow[]>([]);
    const [trades, setTrades] = useState<TradeLog[]>([]);
    const [isEnginePaused, setIsEnginePaused] = useState(false);
    const [depthZoom, setDepthZoom] = useState('0.1');

    // NEW FEATURES STATE
    const [latency, setLatency] = useState(1.2);
    const [aiProb, setAiProb] = useState(65);

    // Initialize books
    useEffect(() => {
        const initialAsks = generateOrderBook(currentPrice + 1.5, 'SELL', 16).reverse();
        setAsks(initialAsks);
        const initialBids = generateOrderBook(currentPrice - 1.5, 'BUY', 16);
        setBids(initialBids);

        const initialTrades: TradeLog[] = Array.from({ length: 15 }).map((_, i) => ({
            id: `t-${i}`,
            price: currentPrice + (Math.random() * 4 - 2),
            amount: parseFloat((Math.random() * 0.8 + 0.01).toFixed(4)),
            time: new Date(Date.now() - i * 2000).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            type: Math.random() > 0.5 ? 'BUY' : 'SELL',
            isWhale: Math.random() > 0.9
        }));
        setTrades(initialTrades);
    }, [selectedPair]);

    // Simulation step
    useEffect(() => {
        if (isEnginePaused) return;

        const interval = setInterval(() => {
            const isBuy = Math.random() > 0.5;
            const amount = parseFloat((Math.random() * 0.5 + 0.01).toFixed(4));
            const priceShift = (Math.random() * 2 - 1);
            const newPrice = currentPrice + priceShift;
            const isWhale = amount > 0.4;

            setPriceTrend(priceShift > 0 ? 'up' : 'down');
            setCurrentPrice(parseFloat(newPrice.toFixed(2)));

            const newTrade: TradeLog = {
                id: `t-${Date.now()}`,
                price: parseFloat(newPrice.toFixed(2)),
                amount,
                type: isBuy ? 'BUY' : 'SELL',
                time: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                isWhale
            };

            setTrades(prev => [newTrade, ...prev].slice(0, 40));

            // Update Engine Latency
            setLatency(parseFloat((Math.random() * 2 + 0.5).toFixed(2)));
            // Update AI prediction probability based on current trend
            setAiProb(Math.floor(Math.random() * 30) + 55);

            if (Math.random() > 0.6) {
                if (isBuy) {
                    setAsks(prev => {
                        const next = [...prev];
                        const bottom = next.length - 1;
                        if (next[bottom]) {
                            next[bottom] = { ...next[bottom], amount: Math.max(0.001, next[bottom].amount - amount / 2), isNew: true };
                        }
                        return next;
                    });
                } else {
                    setBids(prev => {
                        const next = [...prev];
                        if (next[0]) {
                            next[0] = { ...next[0], amount: Math.max(0.001, next[0].amount - amount / 2), isNew: true };
                        }
                        return next;
                    });
                }
            }

            setTimeout(() => {
                setAsks(prev => prev.map(a => a.isNew ? { ...a, isNew: false } : a));
                setBids(prev => prev.map(b => b.isNew ? { ...b, isNew: false } : b));
            }, 200);

        }, 800);

        return () => clearInterval(interval);
    }, [currentPrice, isEnginePaused]);

    const maxAskTotal = useMemo(() => Math.max(...asks.map(a => a.totalAmount), 1), [asks]);
    const maxBidTotal = useMemo(() => Math.max(...bids.map(b => b.totalAmount), 1), [bids]);

    // NEW FEATURE CALCULATIONS
    const { bidImbalance, askImbalance } = useMemo(() => {
        const bidVol = bids.reduce((acc, b) => acc + b.amount, 0);
        const askVol = asks.reduce((acc, a) => acc + a.amount, 0);
        const total = bidVol + askVol || 1;
        return { bidImbalance: (bidVol / total) * 100, askImbalance: (askVol / total) * 100 };
    }, [bids, asks]);

    const blockConcentration = useMemo(() => {
        const block = trades.filter(t => t.isWhale).reduce((acc, t) => acc + t.amount, 0);
        const total = trades.reduce((acc, t) => acc + t.amount, 0) || 1;
        return (block / total) * 100;
    }, [trades]);

    const depthData = useMemo(() => {
        const bidsIncreasing = [...bids].reverse();
        const asksIncreasing = [...asks].reverse();

        const bidPoints = bidsIncreasing.map(b => ({
            price: b.price,
            bidTotal: b.totalAmount,
        }));
        const askPoints = asksIncreasing.map(a => ({
            price: a.price,
            askTotal: a.totalAmount,
        }));

        return [...bidPoints, ...askPoints];
    }, [bids, asks]);


    const getRowClasses = (type: 'ask' | 'bid') => cn(
        "relative grid grid-cols-3 px-4 py-0.5 text-xs font-mono tabular-nums group h-[24px] items-center cursor-crosshair transition-colors duration-200",
        "hover:bg-slate-100 dark:hover:bg-neutral-800"
    );

    return (
        <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6 flex flex-col h-full min-h-[90vh]">

            {/* Header utilizing Typography & Buttons */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-2">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
                        Order Book Monitor
                        <Badge variant="outline" className="border-emerald-200 text-emerald-600 dark:border-emerald-500/20 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10">
                            <Activity size={12} className="mr-1 animate-pulse" /> LIVE
                        </Badge>
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">High-performance matching engine terminal and deep liquidity analysis.</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                    <div className="flex bg-slate-100 dark:bg-neutral-900 p-1 rounded-lg">
                        {PAIRS.map(pair => (
                            <button
                                key={pair}
                                onClick={() => setSelectedPair(pair)}
                                className={cn(
                                    "px-4 py-1.5 rounded-md text-sm font-medium transition-all",
                                    selectedPair === pair
                                        ? "bg-white dark:bg-neutral-800 text-slate-900 dark:text-white shadow-sm"
                                        : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                                )}
                            >
                                {pair}
                            </button>
                        ))}
                    </div>

                    <Button
                        variant={isEnginePaused ? "destructive" : "default"}
                        className={cn(
                            "w-full sm:w-auto font-semibold",
                            !isEnginePaused && "bg-white text-slate-900 hover:bg-slate-50 border border-slate-200 dark:bg-neutral-900 dark:text-white dark:border-neutral-800 dark:hover:bg-neutral-800"
                        )}
                        onClick={() => setIsEnginePaused(!isEnginePaused)}
                    >
                        {isEnginePaused ? <PlayCircle className="mr-2 h-4 w-4" /> : <PauseCircle className="mr-2 h-4 w-4" />}
                        {isEnginePaused ? 'Engine Halted' : 'Halt Engine'}
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">

                {/* LEFT: Premium Order Book Card */}
                <Card className="lg:col-span-4 flex flex-col overflow-hidden border-slate-200 dark:border-neutral-800 shadow-sm relative">
                    <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 flex flex-row items-center justify-between space-y-0">
                        <CardTitle className="text-sm font-bold flex items-center gap-2">
                            <Crosshair size={16} className="text-slate-400" />
                            L2 ORDER BOOK
                        </CardTitle>
                        <div className="flex items-center gap-2">
                            <div className="border border-slate-200 dark:border-neutral-800 rounded px-2 py-0.5 text-xs flex items-center gap-1 bg-white dark:bg-black">
                                <span className="text-slate-400">Agg:</span>
                                <select
                                    value={depthZoom}
                                    onChange={(e) => setDepthZoom(e.target.value)}
                                    className="bg-transparent font-mono font-medium outline-none cursor-pointer text-slate-700 dark:text-slate-300"
                                >
                                    <option value="0.01">0.01</option>
                                    <option value="0.1">0.1</option>
                                    <option value="1">1</option>
                                </select>
                            </div>
                            <Button variant="ghost" size="icon" className="h-7 w-7"><Settings size={14} /></Button>
                        </div>
                    </CardHeader>

                    {/* Headers */}
                    <div className="grid grid-cols-3 px-4 py-2 text-[10px] uppercase font-bold text-slate-500 border-b border-slate-100 dark:border-neutral-800 bg-white dark:bg-[#0A0A0A]">
                        <div className="text-left">Price (USDT)</div>
                        <div className="text-right">Size (BTC)</div>
                        <div className="text-right">Total</div>
                    </div>

                    {/* Asks */}
                    <div className="flex-1 overflow-hidden flex flex-col justify-end py-1">
                        {asks.map((ask, i) => {
                            const width = `${(ask.totalAmount / maxAskTotal) * 100}%`;
                            return (
                                <div key={`ask-${i}`} className={getRowClasses('ask')}>
                                    <div className={cn(
                                        "absolute right-0 top-0 bottom-0 bg-rose-50 dark:bg-rose-500/10 transition-all duration-300 pointer-events-none",
                                        ask.isNew && "bg-rose-100 dark:bg-rose-500/20"
                                    )} style={{ width }} />

                                    <div className={cn("z-10 text-left font-medium", ask.isNew ? "text-rose-600 dark:text-rose-400" : "text-rose-500")}>
                                        {ask.price.toFixed(2)}
                                    </div>
                                    <div className="z-10 text-right text-slate-700 dark:text-slate-300">{ask.amount.toFixed(4)}</div>
                                    <div className="z-10 text-right text-slate-400 dark:text-slate-500">{ask.totalAmount.toFixed(4)}</div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Ticker Row */}
                    <div className="py-3 px-6 my-1 border-y border-slate-100 dark:border-neutral-800 flex items-center justify-between bg-slate-50 dark:bg-neutral-900 overflow-hidden relative shadow-inner">
                        <div className="relative z-10">
                            <div className={cn(
                                "text-2xl font-black font-mono tracking-tight flex items-center gap-2",
                                priceTrend === 'up' ? "text-emerald-500" : "text-rose-500"
                            )}>
                                {currentPrice.toFixed(2)}
                                {priceTrend === 'up' ? <ArrowUpToLine size={20} className="animate-pulse" /> : <ArrowDownToLine size={20} className="animate-pulse" />}
                            </div>
                            <div className="text-[11px] font-semibold text-slate-500 mt-0.5 flex items-center gap-2">
                                <span>$64,230.50</span>
                            </div>
                        </div>
                        <div className="relative z-10 text-right">
                            <div className="text-[10px] font-bold uppercase text-slate-400 mb-1">Spread</div>
                            <Badge variant="outline" className="font-mono font-bold bg-white dark:bg-black rounded-md">0.02</Badge>
                        </div>
                    </div>

                    {/* Bids */}
                    <div className="flex-1 overflow-hidden flex flex-col justify-start py-1">
                        {bids.map((bid, i) => {
                            const width = `${(bid.totalAmount / maxBidTotal) * 100}%`;
                            return (
                                <div key={`bid-${i}`} className={getRowClasses('bid')}>
                                    <div className={cn(
                                        "absolute right-0 top-0 bottom-0 bg-emerald-50 dark:bg-emerald-500/10 transition-all duration-300 pointer-events-none",
                                        bid.isNew && "bg-emerald-100 dark:bg-emerald-500/20"
                                    )} style={{ width }} />

                                    <div className={cn("z-10 text-left font-medium", bid.isNew ? "text-emerald-600 dark:text-emerald-400" : "text-emerald-500")}>
                                        {bid.price.toFixed(2)}
                                    </div>
                                    <div className="z-10 text-right text-slate-700 dark:text-slate-300">{bid.amount.toFixed(4)}</div>
                                    <div className="z-10 text-right text-slate-400 dark:text-slate-500">{bid.totalAmount.toFixed(4)}</div>
                                </div>
                            );
                        })}
                    </div>
                </Card>

                {/* RIGHT: Charts & Tape */}
                <div className="lg:col-span-8 flex flex-col gap-6">

                    {/* NEW FEATURES: AI & Engine Diagnostics Ribbon */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <Card className="flex flex-col justify-center p-3.5 border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A]">
                            <div className="text-[10px] font-bold uppercase text-slate-400 mb-1 flex items-center gap-1.5"><Cpu size={12} className="text-blue-500" /> Match Latency</div>
                            <div className="text-xl font-black font-mono text-slate-900 dark:text-white">{latency.toFixed(2)} <span className="text-xs text-slate-400 font-medium tracking-tight">ms</span></div>
                            <div className="text-[10px] text-emerald-500 font-bold mt-1 flex items-center gap-1">Optimal <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /></div>
                        </Card>

                        <Card className="flex flex-col justify-center p-3.5 border-slate-200 dark:border-neutral-800 shadow-sm relative overflow-hidden bg-white dark:bg-[#0A0A0A]">
                            <div className="text-[10px] font-bold uppercase text-slate-400 mb-1 flex items-center gap-1.5 z-10"><BrainCircuit size={12} className="text-purple-500" /> AI Flow Predict</div>
                            <div className={cn("text-xl font-black font-mono z-10", priceTrend === 'up' ? "text-emerald-500" : "text-rose-500")}>
                                {priceTrend === 'up' ? 'LONG' : 'SHORT'} <span className="text-xs text-slate-400 font-medium tracking-tight">{aiProb}% Prob</span>
                            </div>
                            <div className="w-full h-1 bg-slate-100 dark:bg-neutral-800 mt-2 rounded-full overflow-hidden flex z-10">
                                <div className={cn("h-full", priceTrend === 'up' ? "bg-emerald-500" : "bg-rose-500")} style={{ width: `${aiProb}%` }} />
                            </div>
                            <div className="absolute right-[-10px] bottom-[-10px] opacity-[0.03] pointer-events-none">
                                <BrainCircuit size={80} />
                            </div>
                        </Card>

                        <Card className="flex flex-col justify-center p-3.5 border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A]">
                            <div className="text-[10px] font-bold uppercase text-slate-400 mb-1 flex items-center gap-1.5"><Scale size={12} className="text-amber-500" /> Book Imbalance</div>
                            <div className="flex justify-between text-xs font-mono font-bold mb-1">
                                <span className="text-emerald-500">{bidImbalance.toFixed(0)}% Bids</span>
                                <span className="text-rose-500">{askImbalance.toFixed(0)}% Asks</span>
                            </div>
                            <div className="w-full h-1.5 bg-rose-500 dark:bg-rose-500/80 rounded-full overflow-hidden flex">
                                <div className="h-full bg-emerald-500 dark:bg-emerald-500/80 transition-all duration-500" style={{ width: `${bidImbalance}%` }} />
                            </div>
                        </Card>

                        <Card className="flex flex-col justify-center p-3.5 border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A]">
                            <div className="text-[10px] font-bold uppercase text-slate-400 mb-1 flex items-center gap-1.5"><Network size={12} className="text-indigo-500" /> Whale Net Vol</div>
                            <div className="text-xl font-black font-mono text-slate-900 dark:text-white">{blockConcentration.toFixed(1)}<span className="text-xs text-slate-400 font-medium tracking-tight">%</span></div>
                            <div className="text-[10px] text-amber-500 font-bold mt-1 flex items-center gap-1">
                                {blockConcentration > 30 ? <AlertTriangle size={10} /> : null} {blockConcentration > 30 ? 'Institution Presence' : 'Retail Driven'}
                            </div>
                        </Card>
                    </div>

                    {/* Depth Chart Card */}
                    <Card className="flex flex-col h-[380px] border-slate-200 dark:border-neutral-800 shadow-sm relative overflow-hidden">

                        <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 flex flex-row justify-between items-center z-10 bg-slate-50/50 dark:bg-neutral-900/50 space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                <Activity size={16} className="text-blue-500" />
                                MARKET DEPTH
                            </CardTitle>
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20">+14.2 BTC</Badge>
                                <span className="text-[10px] text-slate-400 font-bold">VS</span>
                                <Badge variant="secondary" className="font-mono text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/20">-9.8 BTC</Badge>
                            </div>
                        </CardHeader>

                        <CardContent className="flex-1 p-2 relative m-0 mt-3">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={depthData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorBidsPremium" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                                            <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorAsksPremium" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.4} />
                                            <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150,150,150,0.1)" />
                                    <XAxis dataKey="price" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => val.toFixed(1)} dy={10} />
                                    <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => val.toFixed(1)} />
                                    <Tooltip
                                        cursor={{ stroke: 'rgba(150,150,150,0.2)', strokeWidth: 1, strokeDasharray: '3 3' }}
                                        contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--foreground))', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                                        itemStyle={{ fontSize: '12px', fontFamily: 'monospace', fontWeight: 'bold' }}
                                        labelStyle={{ color: 'hsl(var(--muted-foreground))', fontSize: '11px', textTransform: 'uppercase', marginBottom: '4px' }}
                                    />
                                    <Area type="step" dataKey="bidTotal" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorBidsPremium)" activeDot={{ r: 4, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }} />
                                    <Area type="step" dataKey="askTotal" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorAsksPremium)" activeDot={{ r: 4, fill: '#f43f5e', stroke: '#fff', strokeWidth: 2 }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    {/* Trade History & Alerts Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-h-[380px]">

                        {/* Market Trades Card */}
                        <Card className="flex flex-col border-slate-200 dark:border-neutral-800 shadow-sm overflow-hidden">
                            <CardHeader className="p-3 border-b border-slate-100 dark:border-neutral-800 flex flex-row justify-between items-center bg-transparent space-y-0">
                                <CardTitle className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                                    <TrendingUp size={16} className="text-slate-400" />
                                    Recent Trades
                                </CardTitle>
                            </CardHeader>

                            <div className="grid grid-cols-3 px-4 py-2 text-[10px] uppercase font-bold text-slate-500 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 tracking-wider">
                                <div className="text-left">Price</div>
                                <div className="text-right">Amount</div>
                                <div className="text-right pr-2">Time</div>
                            </div>

                            <CardContent className="flex-1 overflow-y-auto p-2 space-y-0.5 m-0 hide-scrollbar relative">
                                <AnimatePresence initial={false}>
                                    {trades.map((trade, i) => (
                                        <motion.div
                                            key={trade.id}
                                            initial={{ opacity: 0, x: -10, backgroundColor: trade.type === 'BUY' ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)' }}
                                            animate={{ opacity: 1, x: 0, backgroundColor: 'transparent' }}
                                            transition={{ duration: 0.4 }}
                                            className="grid grid-cols-3 px-3 py-1.5 text-xs font-mono tabular-nums rounded-md hover:bg-slate-50 dark:hover:bg-neutral-900 cursor-pointer border border-transparent"
                                        >
                                            <div className={cn("font-medium", trade.type === 'BUY' ? "text-emerald-500" : "text-rose-500")}>
                                                {trade.price.toFixed(2)}
                                            </div>
                                            <div className={cn("text-right font-medium flex items-center justify-end gap-1.5", trade.isWhale ? "text-slate-900 dark:text-white font-bold" : "text-slate-600 dark:text-slate-300")}>
                                                {trade.amount.toFixed(4)}
                                                {trade.isWhale && (
                                                    <Badge variant="secondary" className="px-1 py-0 h-4 text-[9px] bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 border-amber-200 dark:border-amber-800 rounded-sm">W</Badge>
                                                )}
                                            </div>
                                            <div className="text-right text-slate-400 pr-1">{trade.time}</div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </CardContent>
                        </Card>

                        {/* Engine Ops Card */}
                        <Card className="flex flex-col border-slate-200 dark:border-neutral-800 shadow-sm overflow-hidden">
                            <CardHeader className="p-3 border-b border-slate-100 dark:border-neutral-800 bg-transparent space-y-0">
                                <CardTitle className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                                    <ShieldAlert size={16} className="text-slate-400" />
                                    Risk & Surveillance
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="p-4 space-y-4 flex-1 overflow-y-auto hide-scrollbar m-0 bg-slate-50/50 dark:bg-neutral-900/50">
                                <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 p-3 rounded-lg flex gap-3 shadow-sm">
                                    <div className="mt-0.5 text-rose-500 animate-pulse"><Crosshair size={16} /></div>
                                    <div>
                                        <h4 className="text-xs font-bold text-rose-900 dark:text-rose-400 uppercase tracking-wide">Spoofing Attempt Blocked</h4>
                                        <p className="text-[11px] text-rose-800/80 dark:text-rose-500/80 mt-1 leading-relaxed">Detected & canceled fake 15.4 BTC buy wall at $64,210. Warning issued to API Key.</p>
                                    </div>
                                </div>

                                <div className="bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 p-3 rounded-lg flex gap-3 shadow-sm">
                                    <div className="mt-0.5 text-indigo-500"><Zap size={16} /></div>
                                    <div>
                                        <h4 className="text-xs font-bold text-indigo-900 dark:text-indigo-400 uppercase tracking-wide">High TPS Environment</h4>
                                        <p className="text-[11px] text-indigo-800/80 dark:text-indigo-500/80 mt-1 leading-relaxed">Throughput exceeded 12k cmds/sec. Dynamic matching shard activated.</p>
                                    </div>
                                </div>

                                <div className="pt-2 mt-2">
                                    <h4 className="text-[10px] uppercase font-bold text-slate-400 mb-2">Machine Learning Rulesets</h4>
                                    <div className="space-y-2">
                                        {[
                                            { name: 'Predictive Wash Trade Filter', active: true },
                                            { name: 'Flash-Crash Auto-Breaker', active: true },
                                            { name: 'Dynamic Spread Widening', active: false },
                                        ].map(setting => (
                                            <div key={setting.name} className="flex items-center justify-between p-2 lg:p-2.5 bg-white dark:bg-[#0A0A0A] rounded-lg border border-slate-100 dark:border-neutral-800 shadow-sm">
                                                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{setting.name}</span>
                                                <button className={cn(
                                                    "w-7 h-3.5 rounded-full relative transition-all shadow-inner",
                                                    setting.active ? "bg-emerald-500 dark:bg-emerald-600" : "bg-slate-200 dark:bg-slate-800"
                                                )}>
                                                    <span className={cn(
                                                        "absolute top-[2px] left-[2px] w-[10px] h-[10px] bg-white rounded-full transition-transform shadow-sm",
                                                        setting.active ? "translate-x-3.5" : "translate-x-0"
                                                    )} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                    </div>

                </div>
            </div>
        </div>
    );
}
