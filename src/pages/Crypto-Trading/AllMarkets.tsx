import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Search, Filter, TrendingUp, TrendingDown,
    MoreHorizontal, Star, Activity, ArrowRightLeft,
    Ban, Percent, LineChart, ChevronDown, Download,
    ArrowLeft, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AreaChart, Area, ResponsiveContainer, BarChart, Bar } from 'recharts';

// Mock data generation for sparklines
const generateSparkline = (isPositive: boolean) => {
    let base = 50;
    return Array.from({ length: 20 }).map((_, i) => {
        base += (Math.random() * 10 - (isPositive ? 4 : 6));
        return { value: base };
    });
};

const marketData = [
    { id: 'BTC-USDT', name: 'Bitcoin', symbol: 'BTC', pair: 'BTC/USDT', price: 64230.50, change: 2.45, vol24h: '4.2B', marketCap: '1.2T', depth: 'Excellent', type: 'Spot', sparkline: generateSparkline(true), isPair: true },
    { id: 'ETH-USDT', name: 'Ethereum', symbol: 'ETH', pair: 'ETH/USDT', price: 3420.20, change: 1.82, vol24h: '1.8B', marketCap: '410B', depth: 'Excellent', type: 'Spot', sparkline: generateSparkline(true), isPair: true },
    { id: 'SOL-USDT', name: 'Solana', symbol: 'SOL', pair: 'SOL/USDT', price: 145.80, change: -5.40, vol24h: '850M', marketCap: '65B', depth: 'Good', type: 'Spot', sparkline: generateSparkline(false), isPair: true },
    { id: 'BNB-USDT', name: 'BNB', symbol: 'BNB', pair: 'BNB/USDT', price: 580.40, change: 0.50, vol24h: '320M', marketCap: '88B', depth: 'Good', type: 'Spot', sparkline: generateSparkline(true), isPair: true },
    { id: 'XRP-USDT', name: 'Ripple', symbol: 'XRP', pair: 'XRP/USDT', price: 0.62, change: -1.20, vol24h: '450M', marketCap: '34B', depth: 'Good', type: 'Spot', sparkline: generateSparkline(false), isPair: true },
    { id: 'ADA-USDT', name: 'Cardano', symbol: 'ADA', pair: 'ADA/USDT', price: 0.45, change: -2.10, vol24h: '180M', marketCap: '16B', depth: 'Average', type: 'Spot', sparkline: generateSparkline(false), isPair: true },
    { id: 'AVAX-USDT', name: 'Avalanche', symbol: 'AVAX', pair: 'AVAX/USDT', price: 35.20, change: 8.40, vol24h: '290M', marketCap: '13.5B', depth: 'Good', type: 'Spot', sparkline: generateSparkline(true), isPair: true },
    { id: 'DOGE-USDT', name: 'Dogecoin', symbol: 'DOGE', pair: 'DOGE/USDT', price: 0.15, change: 12.50, vol24h: '1.1B', marketCap: '22B', depth: 'Good', type: 'Spot', sparkline: generateSparkline(true), isPair: true },
    { id: 'LINK-USDT', name: 'Chainlink', symbol: 'LINK', pair: 'LINK/USDT', price: 18.50, change: 3.20, vol24h: '210M', marketCap: '10.8B', depth: 'Average', type: 'Spot', sparkline: generateSparkline(true), isPair: true },
    { id: 'BTC-PERP', name: 'Bitcoin Perpetual', symbol: 'BTC', pair: 'BTC-PERP', price: 64235.00, change: 2.48, vol24h: '12.5B', marketCap: '-', depth: 'Excellent', type: 'Futures', sparkline: generateSparkline(true), isPair: false },
    { id: 'ETH-PERP', name: 'Ethereum Perpetual', symbol: 'ETH', pair: 'ETH-PERP', price: 3422.50, change: 1.85, vol24h: '8.2B', marketCap: '-', depth: 'Excellent', type: 'Futures', sparkline: generateSparkline(true), isPair: false },
];

const parseNum = (val: any) => {
    if (typeof val === 'number') return val;
    if (typeof val === 'string') {
        let v = val.replace(/,/g, '').replace('$', '');
        if (v.includes('B')) return parseFloat(v) * 1e9;
        if (v.includes('M')) return parseFloat(v) * 1e6;
        if (v.includes('T')) return parseFloat(v) * 1e12;
        if (v === '-') return -1;
        return parseFloat(v) || 0;
    }
    return val;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function AllMarkets() {
    const [activeTab, setActiveTab] = useState('Spot');
    const [searchQuery, setSearchQuery] = useState('');
    const [favorites, setFavorites] = useState<Set<string>>(new Set(['BTC-USDT', 'ETH-USDT', 'SOL-USDT']));

    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [selectedMarket, setSelectedMarket] = useState<typeof marketData[0] | null>(null);

    // Column Dropdown States
    const [columnFilters, setColumnFilters] = useState({
        pair: 'All Types', // Options: 'All Types', 'Single Pair', 'Double Pair'
        price: 'Sort: None', // Options: 'Sort High to Low', 'Sort Low to High', 'Above $1,000', 'Below $1,000'
        change: '24h Change', // Options: '24h Change', '12h Change', '6h Change', '1h Change', '15m Change', '5m Change', '1m Change'
        volume: '24h Volume', // Options: '24h Volume', '12h Volume', '6h Volume', '1h Volume', '15m Volume', '5m Volume', '1m Volume'
        marketCap: 'All Caps', // Options: 'All Caps', 'Large Cap', 'Medium Cap', 'Small Cap'
        chart: '7D Chart' // Options: 'All', '5 Years', '3 Years', '1 Year', '6 Months', '3 Months', '1 Month', '1 Week', '1 Day'
    });

    const toggleFavorite = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const newFavs = new Set(favorites);
        if (newFavs.has(id)) newFavs.delete(id);
        else newFavs.add(id);
        setFavorites(newFavs);
    };

    const tabs = ['Favorites', 'Spot', 'Futures', 'Margin', 'Fiat', 'DeFi', 'AI'];

    // Apply filters including the new dropdown-based ones
    const filteredData = marketData.filter(market => {
        // 1. Tab & Search logic
        const matchesSearch = market.pair.toLowerCase().includes(searchQuery.toLowerCase()) || market.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTab = activeTab === 'Favorites' ? favorites.has(market.id) : (activeTab === 'Spot' || activeTab === 'Futures' ? market.type === activeTab : market.type === 'Spot');

        // 2. Dropdown specific logic
        let matchesPairType = true;
        if (columnFilters.pair === 'Single Asset') matchesPairType = !market.isPair;
        if (columnFilters.pair === 'Double Pair') matchesPairType = market.isPair;

        let matchesCap = true;
        const mCapVal = parseNum(market.marketCap);
        if (columnFilters.marketCap === 'Large Cap') matchesCap = mCapVal >= 10e9; // > 10B
        if (columnFilters.marketCap === 'Medium Cap') matchesCap = mCapVal >= 1e9 && mCapVal < 10e9; // 1B - 10B
        if (columnFilters.marketCap === 'Small Cap') matchesCap = mCapVal > 0 && mCapVal < 1e9; // < 1B

        let matchesPrice = true;
        if (columnFilters.price === 'Above $1,000') matchesPrice = market.price >= 1000;
        if (columnFilters.price === 'Below $1,000') matchesPrice = market.price < 1000;

        return matchesSearch && matchesTab && matchesPairType && matchesCap && matchesPrice;
    });

    // Apply Sorting based on price dropdown
    const sortedData = [...filteredData].sort((a, b) => {
        if (columnFilters.price === 'Sort High to Low') return b.price - a.price;
        if (columnFilters.price === 'Sort Low to High') return a.price - b.price;
        return 0;
    });

    const handleDropdownSelect = (col: keyof typeof columnFilters, option: string) => {
        setColumnFilters(prev => ({ ...prev, [col]: option }));
        setActiveDropdown(null);
    };

    const renderDropdownMenu = (colKey: keyof typeof columnFilters, align: 'left' | 'right' | 'center', options: string[]) => (
        <AnimatePresence>
            {activeDropdown === colKey && (
                <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className={cn(
                        "absolute top-full mt-1 w-48 bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 rounded-xl shadow-2xl z-50 py-2 normal-case tracking-normal text-left max-h-64 overflow-y-auto no-scrollbar",
                        align === 'right' ? 'right-6' : align === 'center' ? 'left-1/2 -translate-x-1/2' : 'left-6'
                    )}
                >
                    {options.map(opt => (
                        <div
                            key={opt}
                            className={cn(
                                "w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-slate-50 dark:hover:bg-neutral-800 cursor-pointer flex items-center gap-2 transition-colors",
                                columnFilters[colKey] === opt ? "text-blue-500 bg-blue-50/50 dark:bg-blue-500/10" : "text-slate-700 dark:text-slate-300"
                            )}
                            onClick={(e) => { e.stopPropagation(); handleDropdownSelect(colKey, opt); }}
                        >
                            {opt}
                        </div>
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
    );

    return (
        <motion.div
            className="space-y-6 pb-10 pt-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onClick={() => { if (activeDropdown) setActiveDropdown(null) }}
        >
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                        All Markets
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Global administrative view of all listed trading pairs and liquidity depth.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 px-5 py-2.5 rounded-xl font-bold shadow-sm transition-all text-sm">
                        <Download size={16} /> Export CSV
                    </button>
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-md shadow-blue-500/20 transition-all text-sm">
                        <Activity size={16} /> Add New Pair
                    </button>
                </div>
            </div>

            {/* Main Container replacing the slider logic entirely */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] overflow-hidden flex flex-col min-h-[600px] relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                <AnimatePresence mode="wait">
                    {!selectedMarket ? (
                        <motion.div
                            key="table-view"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="flex flex-col h-full"
                        >
                            {/* Toolbar */}
                            <div className="p-6 border-b border-slate-100 dark:border-neutral-800/80 bg-slate-50/50 dark:bg-[#0c0c0c] z-20">
                                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                                    {/* Tabs */}
                                    <div className="flex bg-slate-100 dark:bg-neutral-900 p-1 rounded-xl w-full sm:w-auto overflow-x-auto no-scrollbar">
                                        {tabs.map((tab) => (
                                            <button
                                                key={tab}
                                                onClick={() => setActiveTab(tab)}
                                                className={cn(
                                                    "px-4 py-1.5 text-sm font-bold rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5",
                                                    activeTab === tab
                                                        ? "bg-white dark:bg-[#1e1e1e] text-slate-900 dark:text-white shadow-sm"
                                                        : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                                                )}
                                            >
                                                {tab === 'Favorites' && <Star size={14} className={activeTab === tab ? "fill-amber-400 text-amber-400" : ""} />}
                                                {tab}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Search & Filter */}
                                    <div className="flex gap-3 w-full lg:w-auto">
                                        <div className="relative flex-1 lg:w-64">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                            <input
                                                type="text"
                                                placeholder="Search pair or coin..."
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl pl-9 pr-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                            />
                                        </div>
                                        <button className="flex items-center justify-center bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-slate-600 dark:text-slate-300 w-10 h-10 rounded-xl transition-colors">
                                            <Filter size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Table */}
                            <div className="overflow-x-auto pb-32">
                                <table className="w-full text-left relative">
                                    <thead>
                                        <tr className="bg-slate-50/80 dark:bg-neutral-900/40 border-b border-slate-100 dark:border-neutral-800/80">
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest w-10"></th>

                                            {/* Trading Pair Dropdown */}
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest relative">
                                                <div className="flex items-center gap-1 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 dropdown-trigger" onClick={(e) => { e.stopPropagation(); setActiveDropdown(activeDropdown === 'pair' ? null : 'pair'); }}>
                                                    {columnFilters.pair === 'All Types' ? 'Trading Pair' : columnFilters.pair}
                                                    <ChevronDown size={12} className={cn("transition-transform", activeDropdown === 'pair' && "rotate-180")} />
                                                </div>
                                                {renderDropdownMenu('pair', 'left', ['All Types', 'Single Asset', 'Double Pair'])}
                                            </th>

                                            {/* Last Price Dropdown */}
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest relative text-right">
                                                <div className="flex items-center justify-end gap-1 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 dropdown-trigger" onClick={(e) => { e.stopPropagation(); setActiveDropdown(activeDropdown === 'price' ? null : 'price'); }}>
                                                    Last Price
                                                    <ChevronDown size={12} className={cn("transition-transform", activeDropdown === 'price' && "rotate-180")} />
                                                </div>
                                                {renderDropdownMenu('price', 'right', ['Sort: None', 'Sort High to Low', 'Sort Low to High', 'Above $1,000', 'Below $1,000'])}
                                            </th>

                                            {/* 24h Change Dropdown */}
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest relative text-right">
                                                <div className="flex items-center justify-end gap-1 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 dropdown-trigger" onClick={(e) => { e.stopPropagation(); setActiveDropdown(activeDropdown === 'change' ? null : 'change'); }}>
                                                    {columnFilters.change.includes('Change') ? columnFilters.change : `${columnFilters.change} Change`}
                                                    <ChevronDown size={12} className={cn("transition-transform", activeDropdown === 'change' && "rotate-180")} />
                                                </div>
                                                {renderDropdownMenu('change', 'right', ['24h Change', '12h Change', '6h Change', '1h Change', '15m Change', '5m Change', '1m Change'])}
                                            </th>

                                            {/* 24h Volume Dropdown */}
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest relative text-right hidden sm:table-cell">
                                                <div className="flex items-center justify-end gap-1 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 dropdown-trigger" onClick={(e) => { e.stopPropagation(); setActiveDropdown(activeDropdown === 'volume' ? null : 'volume'); }}>
                                                    {columnFilters.volume.includes('Volume') ? columnFilters.volume : `${columnFilters.volume} Volume`}
                                                    <ChevronDown size={12} className={cn("transition-transform", activeDropdown === 'volume' && "rotate-180")} />
                                                </div>
                                                {renderDropdownMenu('volume', 'right', ['24h Volume', '12h Volume', '6h Volume', '1h Volume', '15m Volume', '5m Volume', '1m Volume'])}
                                            </th>

                                            {/* Market Cap Dropdown */}
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest relative text-right hidden lg:table-cell">
                                                <div className="flex items-center justify-end gap-1 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 dropdown-trigger" onClick={(e) => { e.stopPropagation(); setActiveDropdown(activeDropdown === 'marketCap' ? null : 'marketCap'); }}>
                                                    Market Cap
                                                    <ChevronDown size={12} className={cn("transition-transform", activeDropdown === 'marketCap' && "rotate-180")} />
                                                </div>
                                                {renderDropdownMenu('marketCap', 'right', ['All Caps', 'Large Cap', 'Medium Cap', 'Small Cap'])}
                                            </th>

                                            {/* Chart Timeframe Dropdown */}
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest relative text-center hidden xl:table-cell w-36">
                                                <div className="flex items-center justify-center gap-1 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 dropdown-trigger" onClick={(e) => { e.stopPropagation(); setActiveDropdown(activeDropdown === 'chart' ? null : 'chart'); }}>
                                                    {columnFilters.chart === '7D Chart' ? '7D Chart' : `${columnFilters.chart} Chart`}
                                                    <ChevronDown size={12} className={cn("transition-transform", activeDropdown === 'chart' && "rotate-180")} />
                                                </div>
                                                {renderDropdownMenu('chart', 'center', ['ALL', '5 Years', '3 Years', '1 Year', '6 Months', '3 Months', '1 Month', '1 Week', '1 Day'])}
                                            </th>

                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center w-24">Admin Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-neutral-800/60 relative">
                                        {sortedData.length > 0 ? sortedData.map((market) => (
                                            <tr
                                                key={market.id}
                                                onClick={() => setSelectedMarket(market)}
                                                className="hover:bg-slate-50 dark:hover:bg-neutral-900/40 transition-colors group cursor-pointer"
                                                title="Click to view detailed metrics and trading page"
                                            >
                                                <td className="px-6 py-4">
                                                    <button onClick={(e) => toggleFavorite(market.id, e)} className="p-1 -ml-1 text-slate-300 hover:text-amber-400 dark:text-neutral-700 dark:hover:text-amber-400 transition-colors relative z-10">
                                                        <Star size={18} className={favorites.has(market.id) ? "fill-amber-400 text-amber-400" : ""} />
                                                    </button>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex -space-x-2">
                                                            <div className="w-8 h-8 rounded-full border-2 border-white dark:border-[#0c0c0c] flex items-center justify-center font-bold text-[10px] text-white"
                                                                style={{ backgroundColor: market.symbol === 'BTC' ? '#f7931a' : market.symbol === 'ETH' ? '#627eea' : market.symbol === 'SOL' ? '#14f195' : market.symbol === 'BNB' ? '#f3ba2f' : '#64748b' }}>
                                                                {market.symbol.charAt(0)}
                                                            </div>
                                                            {market.type === 'Spot' && market.isPair && (
                                                                <div className="w-8 h-8 rounded-full border-2 border-white dark:border-[#0c0c0c] flex items-center justify-center font-bold text-[8px] text-white bg-emerald-500 z-10">
                                                                    USDT
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <span className="font-bold text-slate-900 dark:text-white block group-hover:text-blue-500 transition-colors flex items-center gap-2">
                                                                {market.pair}
                                                                <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <ArrowUpRight size={14} />
                                                                </span>
                                                            </span>
                                                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{market.name} • {market.type}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <span className="font-bold text-slate-900 dark:text-white">${market.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <span className={cn(
                                                        "font-bold text-sm inline-flex items-center justify-end px-2 py-0.5 rounded-md",
                                                        market.change >= 0 ? "text-green-600 bg-green-50 dark:bg-green-500/10 dark:text-green-400" : "text-red-600 bg-red-50 dark:bg-red-500/10 dark:text-red-400"
                                                    )}>
                                                        {market.change >= 0 ? "+" : ""}{market.change.toFixed(2)}%
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right hidden sm:table-cell">
                                                    <span className="font-bold text-slate-700 dark:text-slate-300">${market.vol24h}</span>
                                                </td>
                                                <td className="px-6 py-4 text-right hidden lg:table-cell">
                                                    <span className="font-semibold text-slate-600 dark:text-slate-400">{market.marketCap !== '-' ? `$${market.marketCap}` : '-'}</span>
                                                </td>
                                                <td className="px-6 py-2 hidden xl:table-cell w-36 h-16 pointer-events-none">
                                                    <div className="w-full h-full opacity-70 group-hover:opacity-100 transition-opacity">
                                                        <ResponsiveContainer width="100%" height="100%">
                                                            <AreaChart data={market.sparkline}>
                                                                <defs>
                                                                    <linearGradient id={`grad-${market.id}`} x1="0" y1="0" x2="0" y2="1">
                                                                        <stop offset="5%" stopColor={market.change >= 0 ? "#10b981" : "#ef4444"} stopOpacity={0.3} />
                                                                        <stop offset="95%" stopColor={market.change >= 0 ? "#10b981" : "#ef4444"} stopOpacity={0} />
                                                                    </linearGradient>
                                                                </defs>
                                                                <Area
                                                                    type="monotone"
                                                                    dataKey="value"
                                                                    stroke={market.change >= 0 ? "#10b981" : "#ef4444"}
                                                                    strokeWidth={2}
                                                                    fillOpacity={1}
                                                                    fill={`url(#grad-${market.id})`}
                                                                    isAnimationActive={false}
                                                                />
                                                            </AreaChart>
                                                        </ResponsiveContainer>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <button onClick={(e) => { e.stopPropagation(); }} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-neutral-800 rounded-xl transition-colors relative z-10">
                                                        <MoreHorizontal size={20} />
                                                    </button>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan={8} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400 font-medium">
                                                    No markets found matching your criteria.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    ) : (

                        // INLINE DETAILS PAGE VIEW (Replaces Table)
                        <motion.div
                            key="details-view"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col h-full bg-white dark:bg-[#0c0c0c] z-30"
                        >
                            {/* Details Page Header */}
                            <div className="p-6 border-b border-slate-100 dark:border-neutral-800/80 bg-slate-50/50 dark:bg-[#0c0c0c] flex justify-between items-center sticky top-0 z-40">
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => setSelectedMarket(null)}
                                        className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 p-2.5 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors shadow-sm"
                                    >
                                        <ArrowLeft size={20} />
                                    </button>
                                    <div className="flex items-center gap-3 pl-2 border-l border-slate-200 dark:border-neutral-800">
                                        <div className="w-10 h-10 rounded-full border-2 border-slate-100 dark:border-[#1e1e1e] flex items-center justify-center font-bold text-sm text-white shadow-md relative"
                                            style={{ backgroundColor: selectedMarket.symbol === 'BTC' ? '#f7931a' : selectedMarket.symbol === 'ETH' ? '#627eea' : selectedMarket.symbol === 'SOL' ? '#14f195' : selectedMarket.symbol === 'BNB' ? '#f3ba2f' : '#64748b' }}>
                                            {selectedMarket.symbol.charAt(0)}
                                            {selectedMarket.isPair && (
                                                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white dark:border-[#0c0c0c] flex items-center justify-center font-black text-[6px] text-white bg-emerald-500">
                                                    $
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{selectedMarket.pair}</h2>
                                            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{selectedMarket.name} • {selectedMarket.type}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="text-right mr-4 hidden sm:block">
                                        <div className="text-2xl font-black text-slate-900 dark:text-white">
                                            ${selectedMarket.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                        </div>
                                        <div className={cn(
                                            "text-sm font-bold flex items-center justify-end gap-1",
                                            selectedMarket.change >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                                        )}>
                                            {selectedMarket.change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                                            {Math.abs(selectedMarket.change).toFixed(2)}%
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Details Page Body */}
                            <div className="p-6 md:p-8 flex-1 overflow-y-auto no-scrollbar">

                                {/* Charts Grid */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">

                                    {/* Area Chart - Price Action */}
                                    <div className="bg-white dark:bg-[#111] border border-slate-100 dark:border-neutral-800/80 rounded-3xl p-6 shadow-sm">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                                                <LineChart size={18} className="text-blue-500" /> Price Action
                                            </h3>
                                            {/* Small timeframe pill mirroring the dropdown */}
                                            <span className="bg-slate-100 dark:bg-neutral-900 text-slate-600 dark:text-slate-300 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                                                {columnFilters.chart} View
                                            </span>
                                        </div>
                                        <div className="h-64 w-full">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <AreaChart data={selectedMarket.sparkline}>
                                                    <defs>
                                                        <linearGradient id={`grad-main-${selectedMarket.id}`} x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor={selectedMarket.change >= 0 ? "#10b981" : "#ef4444"} stopOpacity={0.4} />
                                                            <stop offset="95%" stopColor={selectedMarket.change >= 0 ? "#10b981" : "#ef4444"} stopOpacity={0} />
                                                        </linearGradient>
                                                    </defs>
                                                    <Area
                                                        type="monotone"
                                                        dataKey="value"
                                                        stroke={selectedMarket.change >= 0 ? "#10b981" : "#ef4444"}
                                                        strokeWidth={3}
                                                        fillOpacity={1}
                                                        fill={`url(#grad-main-${selectedMarket.id})`}
                                                    />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    {/* Bar Chart - Volume History */}
                                    <div className="bg-white dark:bg-[#111] border border-slate-100 dark:border-neutral-800/80 rounded-3xl p-6 shadow-sm">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                                                <Activity size={18} className="text-purple-500" /> Volume History
                                            </h3>
                                            <span className="bg-slate-100 dark:bg-neutral-900 text-slate-600 dark:text-slate-300 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                                                {columnFilters.volume.split(' ')[0]} Aggregation
                                            </span>
                                        </div>
                                        <div className="h-64 w-full">
                                            <ResponsiveContainer width="100%" height="100%">
                                                {/* Using inverted sparkline data to simulate volume bars */}
                                                <BarChart data={selectedMarket.sparkline.map(d => ({ value: Math.abs(d.value * 1.5) }))} margin={{ bottom: 0, top: 0, left: 0, right: 0 }}>
                                                    <Bar
                                                        dataKey="value"
                                                        fill="#8b5cf6"
                                                        radius={[4, 4, 0, 0]}
                                                        isAnimationActive={true}
                                                    />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>

                                {/* Detailed Stats Cards */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                    <div className="bg-slate-50 border border-slate-100 dark:bg-[#111] dark:border-neutral-800/80 p-5 rounded-2xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/10 rounded-full blur-xl -mr-4 -mt-4 transition-transform group-hover:scale-150"></div>
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 relative z-10">24h Volume</p>
                                        <p className="text-2xl font-black text-slate-900 dark:text-white relative z-10">${selectedMarket.vol24h}</p>
                                    </div>
                                    <div className="bg-slate-50 border border-slate-100 dark:bg-[#111] dark:border-neutral-800/80 p-5 rounded-2xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl -mr-4 -mt-4 transition-transform group-hover:scale-150"></div>
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 relative z-10">Market Cap</p>
                                        <p className="text-2xl font-black text-slate-900 dark:text-white relative z-10">{selectedMarket.marketCap !== '-' ? `$${selectedMarket.marketCap}` : '-'}</p>
                                    </div>
                                    <div className="bg-slate-50 border border-slate-100 dark:bg-[#111] dark:border-neutral-800/80 p-5 rounded-2xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/10 rounded-full blur-xl -mr-4 -mt-4 transition-transform group-hover:scale-150"></div>
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 relative z-10">Liquidity Depth</p>
                                        <p className="text-2xl font-black text-purple-600 dark:text-purple-400 relative z-10">{selectedMarket.depth}</p>
                                    </div>
                                    <div className="bg-slate-50 border border-slate-100 dark:bg-[#111] dark:border-neutral-800/80 p-5 rounded-2xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl -mr-4 -mt-4 transition-transform group-hover:scale-150"></div>
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 relative z-10">Admin Status</p>
                                        <p className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2 relative z-10">
                                            <span className="w-3 h-3 rounded-full bg-emerald-500 relative"><span className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-50"></span></span>
                                            Active
                                        </p>
                                    </div>
                                </div>

                                {/* Massive Execution Buttons (Admin Dashboard Style) */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/50 dark:bg-[#111]/50 border border-slate-200/50 dark:border-neutral-800/50 p-6 sm:p-8 rounded-[2rem]">
                                    <div className="space-y-4">
                                        <div>
                                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">Sell Orders</h3>
                                            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Initiate institutional scale liquidation or user-facing sell limits.</p>
                                        </div>
                                        <button className="w-full py-5 bg-white hover:bg-red-50 dark:bg-[#0c0c0c] dark:hover:bg-red-500/10 text-red-600 border border-red-200 dark:border-red-500/20 rounded-2xl font-black text-lg transition-all shadow-sm flex justify-center items-center gap-2 group/btn">
                                            Sell {selectedMarket.symbol} <ArrowDownRight className="transition-transform group-hover/btn:translate-y-1" />
                                        </button>
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">Buy Orders</h3>
                                            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Execute rapid asset acquisition directly via dark pools or spot market.</p>
                                        </div>
                                        <button className="w-full py-5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-emerald-500/20 transition-all hover:-translate-y-1 flex justify-center items-center gap-2 group/btn">
                                            Buy {selectedMarket.symbol} <ArrowUpRight className="transition-transform group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1" />
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </motion.div>
    );
}
