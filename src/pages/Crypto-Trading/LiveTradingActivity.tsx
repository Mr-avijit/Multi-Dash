import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Activity, ArrowUpRight, ArrowDownRight, Search,
    Filter, Zap, ShieldAlert, BarChart3, Clock,
    ArrowRightLeft, Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import CountUp from '@/components/ui/count-up';

// Generate mock order book data
const generateOrderBook = (type: 'buy' | 'sell', count: number, startPrice: number) => {
    return Array.from({ length: count }).map((_, i) => ({
        id: `ob-${type}-${i}`,
        price: type === 'sell' ? startPrice + (i * 12.5) : startPrice - (i * 12.5),
        amount: +(Math.random() * 5 + 0.1).toFixed(4),
        total: +(Math.random() * 50000 + 1000).toFixed(2),
        type
    }));
};

const initialSells = generateOrderBook('sell', 15, 64245.50).reverse();
const initialBuys = generateOrderBook('buy', 15, 64230.00);

// Generate mock recent trades
const generateTrades = (count: number) => {
    return Array.from({ length: count }).map((_, i) => {
        const isBuy = Math.random() > 0.5;
        const price = 64230 + (Math.random() * 20 - 10);
        return {
            id: `tr-${Date.now()}-${i}`,
            price: price.toFixed(2),
            amount: +(Math.random() * 2 + 0.01).toFixed(4),
            time: new Date(Date.now() - i * 5000).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            type: isBuy ? 'buy' : 'sell'
        };
    });
};

const topPairs = [
    { pair: 'BTC/USDT', price: '64,230.50', change: '+2.4%', volume: '1.2B', isUp: true },
    { pair: 'ETH/USDT', price: '3,420.20', change: '+1.8%', volume: '845M', isUp: true },
    { pair: 'SOL/USDT', price: '145.80', change: '+12.4%', volume: '420M', isUp: true },
    { pair: 'AVAX/USDT', price: '35.20', change: '-5.4%', volume: '156M', isUp: false },
    { pair: 'DOGE/USDT', price: '0.154', change: '+8.2%', volume: '89M', isUp: true },
];

// Mock volume history for the chart
const volumeData = Array.from({ length: 24 }).map((_, i) => ({
    time: `${i}:00`,
    vol: Math.floor(Math.random() * 5000) + 2000
}));

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function LiveTradingActivity() {
    const [sells, setSells] = useState(initialSells);
    const [buys, setBuys] = useState(initialBuys);
    const [trades, setTrades] = useState(generateTrades(20));
    const [currentPair] = useState('BTC/USDT');
    const [currentPrice, setCurrentPrice] = useState(64230.50);
    const [priceFlash, setPriceFlash] = useState<'up' | 'down' | null>(null);

    // Simulate live data feed
    useEffect(() => {
        const interval = setInterval(() => {
            // Randomly update price
            const change = (Math.random() * 10) - 5;
            setCurrentPrice(prev => {
                const next = prev + change;
                setPriceFlash(next > prev ? 'up' : 'down');
                setTimeout(() => setPriceFlash(null), 500);
                return next;
            });

            // Add new trade
            const isBuy = Math.random() > 0.5;
            const newTrade = {
                id: `tr-${Date.now()}`,
                price: (currentPrice + change).toFixed(2),
                amount: +(Math.random() * 2 + 0.01).toFixed(4),
                time: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                type: isBuy ? 'buy' : 'sell'
            };

            setTrades(prev => [newTrade, ...prev].slice(0, 20));

            // Randomly update order book
            if (Math.random() > 0.5) {
                setBuys(prev => {
                    const arr = [...prev];
                    arr[Math.floor(Math.random() * 5)].amount = +(Math.random() * 5 + 0.1).toFixed(4);
                    return arr;
                });
            } else {
                setSells(prev => {
                    const arr = [...prev];
                    arr[Math.floor(Math.random() * 5 + 10)].amount = +(Math.random() * 5 + 0.1).toFixed(4);
                    return arr;
                });
            }

        }, 2000);

        return () => clearInterval(interval);
    }, [currentPrice]);

    return (
        <motion.div
            className="space-y-6 pb-10 pt-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                        Live Trading Activity
                        <span className="flex h-3 w-3 relative ml-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                        </span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Real-time order book, trades, and global terminal tracking.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-none">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search pair..."
                            className="w-full bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 rounded-xl pl-9 pr-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                        />
                    </div>
                    <button className="flex items-center justify-center gap-2 bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 px-4 py-2 rounded-xl font-bold shadow-sm transition-all text-sm">
                        <Filter size={16} /> Filters
                    </button>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: "24h Volume Tracking", value: 12450890, prefix: "$", suffix: "", icon: BarChart3, color: "text-blue-500" },
                    { title: "Current TPS", value: 450, prefix: "", suffix: " trades/s", icon: Zap, color: "text-amber-500" },
                    { title: "Active Bots Blocked", value: 124, prefix: "", suffix: "", icon: ShieldAlert, color: "text-red-500" },
                    { title: "Avg. Fill Time", value: 12, prefix: "", suffix: "ms", icon: Clock, color: "text-emerald-500" },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        className="bg-white dark:bg-[#0a0a0a] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
                    >
                        <div className="flex justify-between items-start mb-2 relative z-10">
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold tracking-widest uppercase">{stat.title}</p>
                            <stat.icon size={18} className={stat.color} />
                        </div>
                        <h3 className="text-3xl font-black text-slate-900 dark:text-white flex items-baseline tracking-tight relative z-10">
                            <span className="text-slate-400 dark:text-slate-500 text-xl font-semibold mr-1">{stat.prefix}</span>
                            <CountUp to={stat.value} decimals={0} />
                            <span className="text-slate-400 dark:text-slate-500 text-sm font-semibold ml-1">{stat.suffix}</span>
                        </h3>
                    </motion.div>
                ))}
            </div>

            {/* Main Terminal Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 h-[800px]">

                {/* Left Column: Top Pairs & Volume Chart */}
                <div className="xl:col-span-1 space-y-6 flex flex-col h-full">
                    <motion.div variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] flex-1 overflow-hidden flex flex-col">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-widest flex items-center gap-2">
                            <Activity size={16} className="text-blue-500" /> Hot Markets
                        </h3>
                        <div className="flex-1 overflow-y-auto pr-2 no-scrollbar space-y-3">
                            {topPairs.map((pair, i) => (
                                <div key={i} className={cn(
                                    "flex justify-between items-center p-3 rounded-xl cursor-pointer hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-neutral-800/50",
                                    pair.pair === currentPair && "bg-slate-50 dark:bg-neutral-900 border-slate-200 dark:border-neutral-800"
                                )}>
                                    <div>
                                        <span className="font-bold text-slate-900 dark:text-white text-sm block">{pair.pair}</span>
                                        <span className="text-xs font-bold text-slate-400 dark:text-slate-500">Vol {pair.volume}</span>
                                    </div>
                                    <div className="text-right">
                                        <span className="font-black text-slate-900 dark:text-white text-sm block">{pair.price}</span>
                                        <span className={cn(
                                            "text-xs font-bold",
                                            pair.isUp ? "text-green-500" : "text-red-500"
                                        )}>{pair.change}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] h-[300px] flex flex-col">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-widest flex items-center gap-2">
                            Hourly Volume
                        </h3>
                        <div className="flex-1 w-full relative">
                            {/* Ambient Glow */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={volumeData}>
                                    <defs>
                                        <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#171717', border: 'none', borderRadius: '12px', color: '#fff' }}
                                        itemStyle={{ fontWeight: 'bold' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="vol"
                                        stroke="#3b82f6"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#volGrad)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>

                {/* Center Column: Order Book (Admin View) */}
                <motion.div variants={itemVariants} className="xl:col-span-2 bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] flex flex-col h-full relative overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <ArrowRightLeft className="text-blue-500" size={20} /> Order Book
                            <span className="text-slate-400 text-sm font-semibold ml-2 bg-slate-100 dark:bg-neutral-900 px-2 py-0.5 rounded-lg">{currentPair}</span>
                        </h3>
                        <div className="flex gap-2">
                            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-50 dark:bg-neutral-900 p-2 rounded-xl transition-colors">
                                <Settings size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 text-xs font-bold text-slate-400 dark:text-slate-500 mb-2 px-2 uppercase tracking-widest border-b border-slate-100 dark:border-neutral-800/50 pb-2">
                        <div>Price (USDT)</div>
                        <div className="text-right">Amount (BTC)</div>
                        <div className="text-right">Total (USDT)</div>
                    </div>

                    <div className="flex flex-col flex-1 overflow-hidden font-mono text-[13px]">
                        {/* Sells */}
                        <div className="flex-1 overflow-hidden flex flex-col justify-end">
                            {sells.map((order, i) => {
                                const depth = Math.min((order.total / 10000) * 100, 100);
                                return (
                                    <div key={order.id} className="grid grid-cols-3 py-1 px-2 relative group hover:bg-slate-50 dark:hover:bg-neutral-900/60 transition-colors cursor-pointer">
                                        {/* Depth Bar */}
                                        <div className="absolute right-0 top-0 bottom-0 bg-red-500/5 dark:bg-red-500/10 pointer-events-none transition-all" style={{ width: `${depth}%` }}></div>
                                        <div className="text-red-500 font-bold z-10">{order.price.toFixed(2)}</div>
                                        <div className="text-right text-slate-700 dark:text-slate-300 z-10">{order.amount.toFixed(4)}</div>
                                        <div className="text-right text-slate-500 dark:text-slate-400 z-10">{order.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Current Price Divider */}
                        <div className={cn(
                            "py-4 my-2 flex items-center justify-between border-y border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/30 px-4 transition-colors duration-300",
                            priceFlash === 'up' ? "bg-green-50 dark:bg-green-500/10" : priceFlash === 'down' ? "bg-red-50 dark:bg-red-500/10" : ""
                        )}>
                            <div className={cn(
                                "text-2xl font-black flex items-center gap-2 transition-colors",
                                priceFlash === 'up' ? "text-green-500" : priceFlash === 'down' ? "text-red-500" : "text-slate-900 dark:text-white"
                            )}>
                                {currentPrice.toFixed(2)}
                                {priceFlash === 'up' ? <ArrowUpRight size={20} /> : priceFlash === 'down' ? <ArrowDownRight size={20} /> : null}
                            </div>
                            <div className="text-sm font-bold text-slate-500 underline decoration-slate-300 dark:decoration-neutral-700 underline-offset-4 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300">
                                Spread: 15.50
                            </div>
                        </div>

                        {/* Buys */}
                        <div className="flex-1 overflow-hidden pointer-events-auto">
                            {buys.map((order, i) => {
                                const depth = Math.min((order.total / 10000) * 100, 100);
                                return (
                                    <div key={order.id} className="grid grid-cols-3 py-1 px-2 relative group hover:bg-slate-50 dark:hover:bg-neutral-900/60 transition-colors cursor-pointer">
                                        {/* Depth Bar */}
                                        <div className="absolute right-0 top-0 bottom-0 bg-green-500/5 dark:bg-green-500/10 pointer-events-none transition-all" style={{ width: `${depth}%` }}></div>
                                        <div className="text-green-500 font-bold z-10">{order.price.toFixed(2)}</div>
                                        <div className="text-right text-slate-700 dark:text-slate-300 z-10">{order.amount.toFixed(4)}</div>
                                        <div className="text-right text-slate-500 dark:text-slate-400 z-10">{order.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>

                {/* Right Column: Recent Trades Stream */}
                <motion.div variants={itemVariants} className="xl:col-span-1 bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] flex flex-col h-full relative overflow-hidden">
                    {/* Ambient Glow */}
                    <div className="absolute -top-20 -right-20 w-48 h-48 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-widest flex items-center gap-2">
                        Market Trades
                    </h3>

                    <div className="grid grid-cols-3 text-[11px] font-bold text-slate-400 dark:text-slate-500 mb-2 uppercase tracking-widest">
                        <div>Price</div>
                        <div className="text-right">Amount</div>
                        <div className="text-right">Time</div>
                    </div>

                    <div className="flex-1 overflow-hidden font-mono text-[13px] relative">
                        <AnimatePresence initial={false}>
                            {trades.map((trade, i) => (
                                <motion.div
                                    key={trade.id}
                                    initial={{ opacity: 0, x: 20, backgroundColor: trade.type === 'buy' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)' }}
                                    animate={{ opacity: 1, x: 0, backgroundColor: 'rgba(0,0,0,0)' }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="grid grid-cols-3 py-1.5 hover:bg-slate-50 dark:hover:bg-neutral-900/60 transition-colors cursor-pointer rounded-lg px-1 -mx-1"
                                >
                                    <div className={cn("font-bold", trade.type === 'buy' ? "text-green-500" : "text-red-500")}>
                                        {trade.price}
                                    </div>
                                    <div className="text-right text-slate-700 dark:text-slate-300">
                                        {trade.amount}
                                    </div>
                                    <div className="text-right text-slate-400 dark:text-slate-600">
                                        {trade.time}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {/* Fade out bottom to hide hard cutoff */}
                        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white dark:from-[#0c0c0c] to-transparent pointer-events-none"></div>
                    </div>
                </motion.div>

            </div>
        </motion.div>
    );
}
