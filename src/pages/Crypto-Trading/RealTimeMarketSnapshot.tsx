import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    TrendingUp, TrendingDown, Search, Filter, ArrowUpDown,
    Star, ChevronLeft, ChevronRight, Activity, BarChart2, PieChart,
    Globe, ArrowUpRight, ArrowDownRight, MoreVertical
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

// Mock Data for Global Market
const marketStats = [
    { title: "Global Market Cap", value: 2450123000000, change: "+3.2%", trend: "up", prefix: "$", suffix: "", icon: Globe, color: "from-blue-500/10 to-transparent text-blue-500" },
    { title: "24h Volume", value: 85432000000, change: "-1.5%", trend: "down", prefix: "$", suffix: "", icon: BarChart2, color: "from-indigo-500/10 to-transparent text-indigo-500" },
    { title: "BTC Dominance", value: 52.4, change: "+0.2%", trend: "up", prefix: "", suffix: "%", icon: PieChart, color: "from-amber-500/10 to-transparent text-amber-500" },
    { title: "Active Cryptocurrencies", value: 12450, change: "+150", trend: "up", prefix: "", suffix: "", icon: Activity, color: "from-purple-500/10 to-transparent text-purple-500" },
];

const trendingAssets = [
    { name: 'Solana', symbol: 'SOL', price: '$145.80', change: '+12.4%', type: 'Top Gainer', icon: 'https://cryptologos.cc/logos/solana-sol-logo.png?v=029', data: [30, 40, 35, 50, 49, 60, 70] },
    { name: 'Dogecoin', symbol: 'DOGE', price: '$0.15', change: '+8.2%', type: 'Trending', icon: 'https://cryptologos.cc/logos/dogecoin-doge-logo.png?v=029', data: [10, 15, 12, 18, 20, 25, 28] },
    { name: 'Avalanche', symbol: 'AVAX', price: '$35.20', change: '-5.4%', type: 'Top Loser', icon: 'https://cryptologos.cc/logos/avalanche-avax-logo.png?v=029', data: [70, 65, 68, 60, 58, 55, 50] },
];

// Generate fake sparkline data
const generateData = (start: number, end: number, points: number = 10) => {
    const data = [];
    for (let i = 0; i < points; i++) {
        data.push({ value: start + Math.random() * (end - start) });
    }
    return data;
};

const cryptoMarketList = [
    { id: '1', rank: 1, name: 'Bitcoin', symbol: 'BTC', price: '$64,230.50', h1: '+0.2%', h24: '+2.4%', d7: '+5.1%', marketCap: '$1.2T', volume: '$32.5B', circulating: '19.6M BTC', isUp7d: true, image: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=029', chartData: generateData(50, 65) },
    { id: '2', rank: 2, name: 'Ethereum', symbol: 'ETH', price: '$3,420.20', h1: '-0.1%', h24: '+1.8%', d7: '+3.2%', marketCap: '$410.5B', volume: '$15.2B', circulating: '120.1M ETH', isUp7d: true, image: 'https://cryptologos.cc/logos/ethereum-eth-logo.png?v=029', chartData: generateData(30, 40) },
    { id: '3', rank: 3, name: 'Tether', symbol: 'USDT', price: '$1.00', h1: '0.0%', h24: '0.0%', d7: '+0.1%', marketCap: '$105.2B', volume: '$45.1B', circulating: '105.2B USDT', isUp7d: true, image: 'https://cryptologos.cc/logos/tether-usdt-logo.png?v=029', chartData: generateData(10, 11) },
    { id: '4', rank: 4, name: 'BNB', symbol: 'BNB', price: '$580.40', h1: '+0.5%', h24: '+0.8%', d7: '-1.5%', marketCap: '$89.4B', volume: '$1.2B', circulating: '153.8M BNB', isUp7d: false, image: 'https://cryptologos.cc/logos/bnb-bnb-logo.png?v=029', chartData: generateData(60, 50) },
    { id: '5', rank: 5, name: 'Solana', symbol: 'SOL', price: '$145.80', h1: '+1.2%', h24: '+12.4%', d7: '+25.6%', marketCap: '$65.2B', volume: '$6.5B', circulating: '445.1M SOL', isUp7d: true, image: 'https://cryptologos.cc/logos/solana-sol-logo.png?v=029', chartData: generateData(20, 60) },
    { id: '6', rank: 6, name: 'XRP', symbol: 'XRP', price: '$0.52', h1: '-0.2%', h24: '-1.2%', d7: '-3.4%', marketCap: '$28.5B', volume: '$1.1B', circulating: '54.8B XRP', isUp7d: false, image: 'https://cryptologos.cc/logos/xrp-xrp-logo.png?v=029', chartData: generateData(40, 30) },
    { id: '7', rank: 7, name: 'USDC', symbol: 'USDC', price: '$1.00', h1: '0.0%', h24: '0.0%', d7: '0.0%', marketCap: '$28.1B', volume: '$3.5B', circulating: '28.1B USDC', isUp7d: true, image: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png?v=029', chartData: generateData(10, 11) },
    { id: '8', rank: 8, name: 'Cardano', symbol: 'ADA', price: '$0.45', h1: '+0.1%', h24: '+3.1%', d7: '-1.2%', marketCap: '$15.9B', volume: '$450M', circulating: '35.5B ADA', isUp7d: false, image: 'https://cryptologos.cc/logos/cardano-ada-logo.png?v=029', chartData: generateData(50, 48) },
    { id: '9', rank: 9, name: 'Avalanche', symbol: 'AVAX', price: '$35.20', h1: '-0.5%', h24: '-5.4%', d7: '-12.5%', marketCap: '$13.2B', volume: '$850M', circulating: '377.3M AVAX', isUp7d: false, image: 'https://cryptologos.cc/logos/avalanche-avax-logo.png?v=029', chartData: generateData(80, 50) },
    { id: '10', rank: 10, name: 'Dogecoin', symbol: 'DOGE', price: '$0.15', h1: '+2.1%', h24: '+8.2%', d7: '+15.4%', marketCap: '$21.5B', volume: '$2.1B', circulating: '143.5B DOGE', isUp7d: true, image: 'https://cryptologos.cc/logos/dogecoin-doge-logo.png?v=029', chartData: generateData(10, 30) },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

const MiniChart = ({ data, isUp }: { data: any[], isUp: boolean }) => (
    <div className="h-10 w-24">
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
                <defs>
                    <linearGradient id={`color-${isUp ? 'up' : 'down'}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={isUp ? "#10b981" : "#ef4444"} stopOpacity={0.4} />
                        <stop offset="95%" stopColor={isUp ? "#10b981" : "#ef4444"} stopOpacity={0} />
                    </linearGradient>
                </defs>
                <Area
                    type="monotone"
                    dataKey="value"
                    stroke={isUp ? "#10b981" : "#ef4444"}
                    strokeWidth={2}
                    fillOpacity={1}
                    fill={`url(#color-${isUp ? 'up' : 'down'})`}
                    isAnimationActive={true}
                />
            </AreaChart>
        </ResponsiveContainer>
    </div>
);

const TrendBadge = ({ value }: { value: string }) => {
    const isUp = value.startsWith('+');
    const isNeutral = value === '0.0%';
    return (
        <span className={cn(
            "font-medium tabular-nums text-sm py-1 px-2 rounded-lg inline-flex items-center",
            isUp ? "text-green-600 bg-green-50 dark:bg-green-500/10 dark:text-green-400" :
                isNeutral ? "text-slate-600 bg-slate-100 dark:bg-slate-800 dark:text-slate-300" :
                    "text-red-600 bg-red-50 dark:bg-red-500/10 dark:text-red-400"
        )}>
            {isUp ? <ArrowUpRight size={14} className="mr-0.5" /> :
                !isNeutral ? <ArrowDownRight size={14} className="mr-0.5" /> : null}
            {value}
        </span>
    );
};

export function RealTimeMarketSnapshot() {
    const [activeTab, setActiveTab] = useState('All Cryptocurrencies');
    const [watchlist, setWatchlist] = useState<string[]>(['1', '5']);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' }>({ key: 'rank', direction: 'asc' });

    const toggleWatchlist = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setWatchlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const processedList = useMemo(() => {
        // 1. Filter by Tab
        let result = activeTab === 'Watchlist'
            ? cryptoMarketList.filter(item => watchlist.includes(item.id))
            : activeTab === 'Gainers'
                ? cryptoMarketList.filter(item => item.h24.startsWith('+'))
                : activeTab === 'Losers'
                    ? cryptoMarketList.filter(item => item.h24.startsWith('-'))
                    : [...cryptoMarketList];

        // 2. Filter by Search Query
        if (searchQuery.trim()) {
            const lowerQuery = searchQuery.toLowerCase();
            result = result.filter(item =>
                item.name.toLowerCase().includes(lowerQuery) ||
                item.symbol.toLowerCase().includes(lowerQuery)
            );
        }

        // 3. Sort
        if (sortConfig) {
            result.sort((a, b) => {
                let aVal: any = a[sortConfig.key as keyof typeof a];
                let bVal: any = b[sortConfig.key as keyof typeof b];

                // Parse numbers for sorting
                if (typeof aVal === 'string' && typeof bVal === 'string') {
                    if (aVal.startsWith('$') || aVal.startsWith('+') || aVal.startsWith('-') || aVal.endsWith('%')) {
                        const numA = parseFloat(aVal.replace(/[^0-9.-]+/g, ""));
                        const numB = parseFloat(bVal.replace(/[^0-9.-]+/g, ""));
                        if (!isNaN(numA) && !isNaN(numB)) {
                            aVal = numA;
                            bVal = numB;
                        }
                    }
                }

                if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
                if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
                return 0;
            });
        }

        return result;
    }, [activeTab, watchlist, searchQuery, sortConfig]);

    const SortIcon = ({ columnKey }: { columnKey: string }) => {
        if (sortConfig?.key !== columnKey) return <ArrowUpDown size={12} className="opacity-40" />;
        return sortConfig.direction === 'asc' ? <TrendingUp size={12} className="text-blue-500" /> : <TrendingDown size={12} className="text-blue-500" />;
    };

    return (
        <motion.div
            className="space-y-6 pb-10 pt-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Real-Time Market Snapshot</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Global cryptocurrency market updates and actionable metrics.</p>
                </div>
            </div>

            {/* Global Market Stats */}
            <motion.div
                variants={containerVariants}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                {marketStats.map((stat, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        whileHover={{ y: -4 }}
                        className="bg-white dark:bg-[#0a0a0a] border border-slate-100 dark:border-neutral-800 p-6 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden group cursor-pointer transition-all duration-300"
                    >
                        {/* Premium Glow effect behind absolute icon */}
                        <div className={cn("absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-20 bg-gradient-to-br", stat.color)}></div>

                        <div className={cn("absolute top-4 right-4 p-3 rounded-2xl bg-gradient-to-br transition-transform duration-500 group-hover:scale-110", stat.color)}>
                            <stat.icon size={24} className="opacity-90" />
                        </div>

                        <div className="flex justify-between items-start mb-4 pr-14">
                            <span className="text-slate-500 dark:text-slate-400 font-semibold text-sm tracking-wide">{stat.title}</span>
                        </div>

                        <div className="flex items-end gap-3">
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                <span className="text-slate-400 dark:text-slate-500 font-medium text-2xl mr-1">{stat.prefix}</span>
                                {typeof stat.value === 'number' && stat.value > 1000000
                                    ? (stat.value / 1000000000).toFixed(2) + 'B'
                                    : stat.value.toLocaleString()}
                                {stat.suffix}
                            </h3>
                            <span className={cn(
                                "flex items-center text-xs font-bold px-2 py-1 rounded-lg mb-1",
                                stat.trend === 'up' ? "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400" : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
                            )}>
                                {stat.trend === 'up' ? <ArrowUpRight size={14} className="mr-0.5" /> : <ArrowDownRight size={14} className="mr-0.5" />}
                                {stat.change}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Trending Assets Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {trendingAssets.map((asset, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        whileHover={{ y: -4 }}
                        className="bg-white dark:bg-[#0a0a0a] border border-slate-100 dark:border-neutral-800 p-6 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] flex flex-col justify-between group cursor-pointer relative overflow-hidden transition-all duration-300"
                    >
                        {/* Decorative background for card */}
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors pointer-events-none"></div>

                        <div className="flex justify-between flex-row items-center w-full mb-4">
                            <p className="text-[10px] font-bold text-blue-500 bg-blue-50 dark:bg-blue-500/10 dark:text-blue-400 px-2.5 py-1 rounded-lg uppercase tracking-wider">{asset.type}</p>
                            <span className={cn(
                                "font-bold text-sm flex items-center bg-slate-50 dark:bg-neutral-900 px-2 py-1 rounded-lg",
                                asset.change.startsWith('+') ? "text-green-500" : "text-red-500"
                            )}>{asset.change}</span>
                        </div>

                        <div className="flex items-center justify-between z-10">
                            <div className="flex items-center gap-3">
                                <img src={asset.icon} alt={asset.name} className="w-10 h-10 rounded-full shadow-sm" />
                                <div>
                                    <h4 className="font-bold text-lg text-slate-900 dark:text-white leading-tight">{asset.name}</h4>
                                    <span className="text-xs font-semibold text-slate-500">{asset.symbol}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="font-black text-xl text-slate-900 dark:text-white">{asset.price}</span>
                            </div>
                        </div>

                        <div className="h-16 mt-4 w-full opacity-60 group-hover:opacity-100 transition-opacity z-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={asset.data.map(v => ({ value: v }))}>
                                    <defs>
                                        <linearGradient id={`trend-${i}`} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={asset.change.startsWith('+') ? "#10b981" : "#ef4444"} stopOpacity={0.2} />
                                            <stop offset="95%" stopColor={asset.change.startsWith('+') ? "#10b981" : "#ef4444"} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Area type="monotone" dataKey="value" stroke={asset.change.startsWith('+') ? "#10b981" : "#ef4444"} strokeWidth={2.5} fillOpacity={1} fill={`url(#trend-${i})`} isAnimationActive={true} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Main Market Table */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden flex flex-col">

                {/* Table Toolbar */}
                <div className="p-6 border-b border-slate-100 dark:border-neutral-800/80 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-slate-50/30 dark:bg-[#0c0c0c]">
                    <div className="flex bg-slate-100 dark:bg-neutral-900 p-1.5 rounded-2xl w-full xl:w-auto overflow-x-auto no-scrollbar">
                        {['All Cryptocurrencies', 'Watchlist', 'Gainers', 'Losers', 'New'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-5 py-2.5 text-sm font-bold rounded-xl whitespace-nowrap transition-all duration-300",
                                    activeTab === tab
                                        ? "bg-white dark:bg-[#1e1e1e] text-blue-600 dark:text-blue-400 shadow-[0_2px_10px_rgb(0,0,0,0.05)] dark:shadow-black/20"
                                        : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-white/50 dark:hover:bg-neutral-800/50"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-3 w-full xl:w-auto">
                        <div className="relative flex-1 sm:w-72">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by name or symbol..."
                                className="w-full bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800 rounded-2xl pl-11 pr-4 py-3 border-transparent focus:border-blue-500/30 dark:focus:border-blue-500/30 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                            />
                        </div>
                        <button className="flex items-center justify-center p-3 sm:px-4 bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-all font-semibold text-sm gap-2">
                            <Filter size={18} />
                            <span className="hidden sm:inline">Filters</span>
                        </button>
                    </div>
                </div>

                {/* Table Content */}
                <div className="overflow-x-auto min-h-[400px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-900/40 border-b border-slate-100 dark:border-neutral-800/80">
                                <th className="px-6 py-5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest w-12 sticky left-0 z-20 bg-slate-50/80 dark:bg-neutral-900/90 backdrop-blur-md"></th>
                                <th onClick={() => handleSort('rank')} className="px-6 py-5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 transition-colors whitespace-nowrap select-none">
                                    <div className="flex items-center gap-2"># <SortIcon columnKey="rank" /></div>
                                </th>
                                <th onClick={() => handleSort('name')} className="px-6 py-5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 transition-colors whitespace-nowrap select-none">
                                    <div className="flex items-center gap-2">Asset <SortIcon columnKey="name" /></div>
                                </th>
                                <th onClick={() => handleSort('price')} className="px-6 py-5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap text-right cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 select-none">
                                    <div className="flex items-center justify-end gap-2"><SortIcon columnKey="price" /> Price</div>
                                </th>
                                <th onClick={() => handleSort('h24')} className="px-6 py-5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap text-right cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 select-none">
                                    <div className="flex items-center justify-end gap-2"><SortIcon columnKey="h24" /> 24h %</div>
                                </th>
                                <th onClick={() => handleSort('marketCap')} className="px-6 py-5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap text-right cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 select-none">
                                    <div className="flex items-center justify-end gap-2"><SortIcon columnKey="marketCap" /> Market Cap</div>
                                </th>
                                <th onClick={() => handleSort('volume')} className="px-6 py-5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap text-right cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 select-none hidden lg:table-cell">
                                    <div className="flex items-center justify-end gap-2"><SortIcon columnKey="volume" /> Volume (24h)</div>
                                </th>
                                <th className="px-6 py-5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap text-right hidden xl:table-cell">Last 7 Days</th>
                                <th className="px-6 py-5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800/60 transition-all duration-300">
                            <AnimatePresence>
                                {processedList.map((coin, index) => (
                                    <motion.tr
                                        layout
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        key={coin.id}
                                        className="hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors group cursor-pointer"
                                    >
                                        <td className="px-6 py-5 text-center sticky left-0 z-10 bg-white group-hover:bg-slate-50 dark:bg-[#0c0c0c] dark:group-hover:bg-[#111] transition-colors">
                                            <button
                                                onClick={(e) => toggleWatchlist(coin.id, e)}
                                                className={cn(
                                                    "transition-all duration-300 hover:scale-110",
                                                    watchlist.includes(coin.id) ? "text-amber-400 hover:text-amber-500 drop-shadow-sm" : "text-slate-300 dark:text-neutral-700 hover:text-amber-300 dark:hover:text-amber-700"
                                                )}
                                            >
                                                <Star size={18} fill={watchlist.includes(coin.id) ? "currentColor" : "none"} />
                                            </button>
                                        </td>
                                        <td className="px-6 py-5 text-sm font-bold text-slate-400 dark:text-slate-500">
                                            {coin.rank}
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-4">
                                                <img src={coin.image} alt={coin.name} className="w-10 h-10 rounded-full shadow-sm" />
                                                <div>
                                                    <span className="font-bold text-slate-900 dark:text-white block text-base">{coin.name}</span>
                                                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{coin.symbol}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-right font-black text-slate-900 dark:text-white whitespace-nowrap tabular-nums text-base">
                                            {coin.price}
                                        </td>
                                        <td className="px-6 py-5 text-right whitespace-nowrap">
                                            <TrendBadge value={coin.h24} />
                                        </td>
                                        <td className="px-6 py-5 text-right font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap tabular-nums">
                                            {coin.marketCap}
                                        </td>
                                        <td className="px-6 py-5 text-right hidden lg:table-cell">
                                            <span className="font-bold text-slate-600 dark:text-slate-400 block whitespace-nowrap tabular-nums">{coin.volume}</span>
                                        </td>
                                        <td className="px-6 py-5 pl-8 hidden xl:table-cell">
                                            <div className="opacity-60 xl:w-32 group-hover:opacity-100 transition-all duration-300 flex justify-end group-hover:scale-105">
                                                <MiniChart data={coin.chartData} isUp={coin.isUp7d} />
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-center">
                                            <button className="opacity-0 group-hover:opacity-100 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 px-4 rounded-xl shadow-md transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                                                Trade
                                            </button>
                                            <button className="opacity-100 group-hover:opacity-0 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-slate-400 transition-opacity">
                                                <MoreVertical size={20} />
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>

                    {processedList.length === 0 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-16 text-center">
                            <div className="w-16 h-16 bg-slate-100 dark:bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                                <Search size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No results found</h3>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">We couldn't find any cryptocurrencies matching "{searchQuery}".</p>
                        </motion.div>
                    )}
                </div>

                {/* Pagination Details */}
                <div className="p-6 border-t border-slate-100 dark:border-neutral-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50 dark:bg-[#0c0c0c]">
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                        Showing <span className="font-bold text-slate-900 dark:text-white">{processedList.length > 0 ? 1 : 0}</span> to <span className="font-bold text-slate-900 dark:text-white">{processedList.length}</span> of <span className="font-bold text-slate-900 dark:text-white">{processedList.length}</span> entries
                    </p>
                    <div className="flex bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-neutral-800 rounded-xl overflow-hidden shadow-sm">
                        <button className="px-4 py-2 border-r border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-50 transition-colors" disabled>
                            <ChevronLeft size={18} />
                        </button>
                        <button className="px-4 py-2 text-sm font-bold bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">1</button>
                        <button className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-neutral-900 transition-colors">2</button>
                        <button className="px-4 py-2 border-l border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
