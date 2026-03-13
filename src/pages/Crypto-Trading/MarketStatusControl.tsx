import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    AlertTriangle, CheckCircle2, PauseCircle, PlayCircle,
    Settings, Search, Filter, Activity, ShieldAlert,
    Lock, Zap, RefreshCcw, MoreHorizontal, X, ArrowUpRight, ArrowDownRight,
    TrendingUp, Server, SearchX, Globe, AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

// --- Types & Dummy Data ---
type MarketStatus = 'ACTIVE' | 'PAUSED' | 'MAINTENANCE' | 'HALTED';

interface MarketPair {
    id: string;
    pair: string;
    baseAsset: string;
    quoteAsset: string;
    type: 'SPOT' | 'MARGIN' | 'FUTURES';
    status: MarketStatus;
    vol24h: string;
    spread: string;
    liquidity: string;
    trend: 'up' | 'down';
    trendValue: string;
}

const INITIAL_MARKETS: MarketPair[] = [
    { id: '1', pair: 'BTC/USDT', baseAsset: 'BTC', quoteAsset: 'USDT', type: 'SPOT', status: 'ACTIVE', vol24h: '$1.2B', spread: '0.01%', liquidity: 'High', trend: 'up', trendValue: '+2.4%' },
    { id: '2', pair: 'ETH/USDT', baseAsset: 'ETH', quoteAsset: 'USDT', type: 'SPOT', status: 'ACTIVE', vol24h: '$840M', spread: '0.015%', liquidity: 'High', trend: 'down', trendValue: '-1.2%' },
    { id: '3', pair: 'SOL/USDT', baseAsset: 'SOL', quoteAsset: 'USDT', type: 'MARGIN', status: 'PAUSED', vol24h: '$420M', spread: '0.08%', liquidity: 'Medium', trend: 'up', trendValue: '+5.7%' },
    { id: '4', pair: 'XRP/USDT', baseAsset: 'XRP', quoteAsset: 'USDT', type: 'SPOT', status: 'ACTIVE', vol24h: '$150M', spread: '0.1%', liquidity: 'High', trend: 'down', trendValue: '-0.5%' },
    { id: '5', pair: 'BTC-PERP', baseAsset: 'BTC', quoteAsset: 'USD', type: 'FUTURES', status: 'ACTIVE', vol24h: '$3.5B', spread: '0.02%', liquidity: 'Very High', trend: 'up', trendValue: '+1.8%' },
    { id: '6', pair: 'DOGE/USDT', baseAsset: 'DOGE', quoteAsset: 'USDT', type: 'SPOT', status: 'MAINTENANCE', vol24h: '$95M', spread: '0.2%', liquidity: 'Medium', trend: 'up', trendValue: '+10.4%' },
    { id: '7', pair: 'AVAX/USDT', baseAsset: 'AVAX', quoteAsset: 'USDT', type: 'FUTURES', status: 'HALTED', vol24h: '$32M', spread: '0.5%', liquidity: 'Low', trend: 'down', trendValue: '-8.2%' },
    { id: '8', pair: 'LINK/BTC', baseAsset: 'LINK', quoteAsset: 'BTC', type: 'SPOT', status: 'ACTIVE', vol24h: '$45M', spread: '0.12%', liquidity: 'Medium', trend: 'up', trendValue: '+3.1%' },
];

const STATUS_CONFIG = {
    ACTIVE: { color: 'text-emerald-500', bg: 'bg-emerald-500/10 dark:bg-emerald-500/20', border: 'border-emerald-500/20', icon: CheckCircle2, label: 'Active' },
    PAUSED: { color: 'text-amber-500', bg: 'bg-amber-500/10 dark:bg-amber-500/20', border: 'border-amber-500/20', icon: PauseCircle, label: 'Paused' },
    MAINTENANCE: { color: 'text-blue-500', bg: 'bg-blue-500/10 dark:bg-blue-500/20', border: 'border-blue-500/20', icon: Settings, label: 'Maintenance' },
    HALTED: { color: 'text-rose-500', bg: 'bg-rose-500/10 dark:bg-rose-500/20', border: 'border-rose-500/20', icon: AlertTriangle, label: 'Halted (LRP)' },
};

const TAB_OPTIONS = ['All Markets', 'Spot', 'Margin', 'Futures'];

export function MarketStatusControl() {
    const [markets, setMarkets] = useState<MarketPair[]>(INITIAL_MARKETS);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('All Markets');
    const [globalEngineStatus, setGlobalEngineStatus] = useState<'OPERATIONAL' | 'DEGRADED' | 'HALTED'>('OPERATIONAL');
    const [selectedMarketForConfig, setSelectedMarketForConfig] = useState<MarketPair | null>(null);

    const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);

    // Filtered Markets
    const filteredMarkets = markets.filter(m => {
        const matchesSearch = m.pair.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTab = activeTab === 'All Markets' || m.type.toLowerCase() === activeTab.toLowerCase();
        return matchesSearch && matchesTab;
    });

    const toggleMarketStatus = (id: string) => {
        setMarkets(prev => prev.map(m => {
            if (m.id === id) {
                if (m.status === 'ACTIVE') return { ...m, status: 'PAUSED' };
                if (m.status === 'PAUSED') return { ...m, status: 'ACTIVE' };
                if (m.status === 'MAINTENANCE') return { ...m, status: 'ACTIVE' };
                if (m.status === 'HALTED') return { ...m, status: 'PAUSED' };
            }
            return m;
        }));
    };

    const handleGlobalHalt = () => {
        setGlobalEngineStatus('HALTED');
        setIsEmergencyModalOpen(false);
        setMarkets(prev => prev.map(m => ({ ...m, status: 'HALTED' })));
    };

    return (
        <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 lg:space-y-8">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Market Status Control</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage global trading engines, liquidity pools, and individual market pair statuses.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1A1A1A] border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 transition-colors shadow-sm">
                        <RefreshCcw size={16} />
                        Sync OMS
                    </button>
                    <button
                        onClick={() => setIsEmergencyModalOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-sm font-bold transition-colors shadow-[0_0_15px_rgba(244,63,94,0.3)] shadow-rose-500/20"
                    >
                        <AlertTriangle size={16} className="animate-pulse" />
                        Emergency Halt
                    </button>
                </div>
            </div>

            {/* Global Status Banner */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                    "rounded-2xl p-6 border relative overflow-hidden",
                    globalEngineStatus === 'OPERATIONAL'
                        ? "bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border-emerald-500/20 dark:from-emerald-950/40 dark:to-emerald-900/10 dark:border-emerald-500/20"
                        : globalEngineStatus === 'HALTED'
                            ? "bg-gradient-to-br from-rose-500/10 to-rose-600/5 border-rose-500/30 dark:from-rose-950/40 dark:to-rose-900/10"
                            : "bg-gradient-to-br from-amber-500/10 to-amber-600/5 border-amber-500/30 dark:from-amber-950/40 dark:to-amber-900/10"
                )}
            >
                {/* Background glow effects */}
                <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 rounded-full bg-white/5 blur-3xl" />

                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <div className={cn(
                            "p-3 rounded-xl shadow-inner",
                            globalEngineStatus === 'OPERATIONAL' ? "bg-emerald-500 text-white shadow-emerald-600/50" :
                                globalEngineStatus === 'HALTED' ? "bg-rose-500 text-white shadow-rose-600/50" :
                                    "bg-amber-500 text-white shadow-amber-600/50"
                        )}>
                            {globalEngineStatus === 'OPERATIONAL' ? <Server size={24} /> :
                                globalEngineStatus === 'HALTED' ? <Lock size={24} /> :
                                    <Activity size={24} />}
                        </div>
                        <div>
                            <h2 className={cn(
                                "text-xl font-bold tracking-tight",
                                globalEngineStatus === 'OPERATIONAL' ? "text-emerald-700 dark:text-emerald-400" :
                                    globalEngineStatus === 'HALTED' ? "text-rose-700 dark:text-rose-400" :
                                        "text-amber-700 dark:text-amber-400"
                            )}>
                                Global Matching Engine is {globalEngineStatus}
                            </h2>
                            <p className={cn(
                                "text-sm mt-1 max-w-xl",
                                globalEngineStatus === 'OPERATIONAL' ? "text-emerald-600/80 dark:text-emerald-400/70" :
                                    globalEngineStatus === 'HALTED' ? "text-rose-600/80 dark:text-rose-400/70" :
                                        "text-amber-600/80 dark:text-amber-400/70"
                            )}>
                                {globalEngineStatus === 'OPERATIONAL' ? "All systems are routing orders and aggregating liquidity normally. API latency is stable at ~12ms." :
                                    globalEngineStatus === 'HALTED' ? "TRADING IS GLOBALLY HALTED. All order routing matching is paused. Users can only cancel open orders." :
                                        "SYSTEM DEGRADED. Some matching partitions are experiencing high latency. Automatic throttling engaged."}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 w-full md:w-auto">
                        <div className="bg-white/50 dark:bg-black/20 backdrop-blur-sm border border-black/5 dark:border-white/5 rounded-xl p-3 flex-1 md:w-40">
                            <div className="text-xs uppercase font-bold tracking-wider opacity-60 dark:text-white">Active Pairs</div>
                            <div className="text-2xl font-black mt-1 dark:text-white">
                                {markets.filter(m => m.status === 'ACTIVE').length} <span className="text-sm font-medium opacity-50">/ {markets.length}</span>
                            </div>
                        </div>
                        <div className="bg-white/50 dark:bg-black/20 backdrop-blur-sm border border-black/5 dark:border-white/5 rounded-xl p-3 flex-1 md:w-40">
                            <div className="text-xs uppercase font-bold tracking-wider opacity-60 dark:text-white">System TPS</div>
                            <div className="text-2xl font-black mt-1 dark:text-white flex items-center gap-2">
                                {globalEngineStatus === 'HALTED' ? '0' : '24,592'}
                                {globalEngineStatus === 'OPERATIONAL' && <TrendingUp size={16} className="text-emerald-500" />}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Main Content Area */}
            <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-neutral-800 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                {/* Toolbar */}
                <div className="p-4 border-b border-slate-100 dark:border-neutral-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

                    <div className="flex bg-slate-100 dark:bg-neutral-900 p-1 rounded-xl w-full md:w-auto overflow-x-auto hide-scrollbar">
                        {TAB_OPTIONS.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
                                    activeTab === tab
                                        ? "bg-white dark:bg-neutral-800 text-slate-900 dark:text-white shadow-sm"
                                        : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-neutral-800/50"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative group w-full md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search pairs (e.g. BTC/USDT)"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all dark:text-white"
                            />
                            {searchQuery && (
                                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                    <X size={14} />
                                </button>
                            )}
                        </div>
                        <button className="p-2 border border-slate-200 dark:border-neutral-800 rounded-xl bg-slate-50 dark:bg-neutral-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors">
                            <Filter size={18} />
                        </button>
                    </div>
                </div>

                {/* Data Grid */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-slate-50/50 dark:bg-neutral-900/50 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-100 dark:border-neutral-800">
                                <th className="px-6 py-4">Market Pair</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">24h Vol</th>
                                <th className="px-6 py-4 text-right">Spread / Liq</th>
                                <th className="px-6 py-4 text-center">Engine Control</th>
                                <th className="px-6 py-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                            <AnimatePresence>
                                {filteredMarkets.length > 0 ? (
                                    filteredMarkets.map((market) => {
                                        const statusUI = STATUS_CONFIG[market.status];
                                        const StatusIcon = statusUI.icon;
                                        return (
                                            <motion.tr
                                                key={market.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="group hover:bg-slate-50/50 dark:hover:bg-neutral-900/30 transition-colors"
                                            >
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex -space-x-2">
                                                            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-neutral-800 flex items-center justify-center border-2 border-white dark:border-[#0A0A0A] z-10 font-bold text-xs text-slate-700 dark:text-slate-300 shadow-sm">
                                                                {market.baseAsset.charAt(0)}
                                                            </div>
                                                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-neutral-900 flex items-center justify-center border-2 border-white dark:border-[#0A0A0A] font-medium text-[10px] text-slate-500 shadow-sm">
                                                                {market.quoteAsset.charAt(0)}
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                                                {market.pair}
                                                                {market.trend === 'up' ? (
                                                                    <span className="flex items-center text-[10px] text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-sm">
                                                                        <ArrowUpRight size={10} className="mr-0.5" /> {market.trendValue}
                                                                    </span>
                                                                ) : (
                                                                    <span className="flex items-center text-[10px] text-rose-500 bg-rose-500/10 px-1.5 py-0.5 rounded-sm">
                                                                        <ArrowDownRight size={10} className="mr-0.5" /> {market.trendValue}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <div className="text-xs text-slate-500 font-medium mt-0.5">Tier 1 Market</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={cn(
                                                        "px-2.5 py-1 text-xs font-bold rounded-md",
                                                        market.type === 'SPOT' ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" :
                                                            market.type === 'FUTURES' ? "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400" :
                                                                "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400"
                                                    )}>
                                                        {market.type}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className={cn(
                                                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border",
                                                        statusUI.bg, statusUI.color, statusUI.border
                                                    )}>
                                                        <StatusIcon size={12} className={market.status === 'MAINTENANCE' ? "animate-spin-slow" : ""} />
                                                        {statusUI.label}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right font-medium text-slate-700 dark:text-slate-300">
                                                    {market.vol24h}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="text-sm font-medium text-slate-900 dark:text-white">{market.spread}</div>
                                                    <div className={cn(
                                                        "text-xs font-medium mt-0.5",
                                                        market.liquidity === 'High' || market.liquidity === 'Very High' ? "text-emerald-500" :
                                                            market.liquidity === 'Medium' ? "text-amber-500" : "text-rose-500"
                                                    )}>
                                                        {market.liquidity} Liq
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex justify-center">
                                                        <button
                                                            onClick={() => toggleMarketStatus(market.id)}
                                                            className={cn(
                                                                "relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black focus:ring-blue-500",
                                                                market.status === 'ACTIVE'
                                                                    ? "bg-emerald-500 hover:bg-emerald-600"
                                                                    : market.status === 'HALTED'
                                                                        ? "bg-rose-500 hover:bg-rose-600"
                                                                        : "bg-slate-300 dark:bg-neutral-700 hover:bg-slate-400 dark:hover:bg-neutral-600"
                                                            )}
                                                        >
                                                            <span
                                                                className={cn(
                                                                    "absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform duration-300 flex items-center justify-center shadow-sm",
                                                                    market.status === 'ACTIVE' ? "translate-x-6" : "translate-x-0"
                                                                )}
                                                            >
                                                                {market.status === 'ACTIVE' && <CheckCircle2 size={10} className="text-emerald-500" />}
                                                                {market.status === 'HALTED' && <Lock size={10} className="text-rose-500" />}
                                                            </span>
                                                        </button>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <button
                                                            onClick={() => setSelectedMarketForConfig(market)}
                                                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-colors"
                                                            title="Market Settings"
                                                        >
                                                            <Settings size={18} />
                                                        </button>
                                                        <button className="p-1.5 text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg transition-colors">
                                                            <MoreHorizontal size={18} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        );
                                    })
                                ) : (
                                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                        <td colSpan={7} className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center justify-center text-slate-400">
                                                <SearchX size={48} className="mb-4 opacity-50" />
                                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">No markets found</h3>
                                                <p className="text-sm">Try adjusting your search or filters.</p>
                                            </div>
                                        </td>
                                    </motion.tr>
                                )}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Analytics / Mini Logs Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-neutral-800 p-5 rounded-2xl shadow-sm">
                    <h3 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-4 flex items-center gap-2">
                        <Activity size={14} /> Total System Volume (24h)
                    </h3>
                    <div className="h-48 w-full flex items-end gap-2 text-slate-400 text-xs">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={[
                                { time: '00:00', value: 120 }, { time: '04:00', value: 300 },
                                { time: '08:00', value: 250 }, { time: '12:00', value: 450 },
                                { time: '16:00', value: 380 }, { time: '20:00', value: 580 },
                                { time: '24:00', value: 520 },
                            ]}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-neutral-800 p-5 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                    <h3 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-4 flex items-center gap-2">
                        <ShieldAlert size={14} /> Admin Audit Log
                    </h3>
                    <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                        {[
                            { time: '10:42 AM', user: 'Admin 0x7a..', action: 'Resumed trading for SOL/USDT', type: 'info' },
                            { time: '09:15 AM', user: 'System Auto', action: 'Halted AVAX/USDT (LRP tripped)', type: 'danger' },
                            { time: '08:00 AM', user: 'Admin 0x2b..', action: 'Updated maker fees on BTC-PERP', type: 'warning' },
                            { time: 'Yesterday', user: 'Admin 0x7a..', action: 'Enabled Margin for DOGE/USDT', type: 'info' },
                        ].map((log, i) => (
                            <div key={i} className="flex gap-3 text-sm">
                                <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-slate-300 dark:bg-neutral-700"
                                    style={{ backgroundColor: log.type === 'danger' ? '#f43f5e' : log.type === 'warning' ? '#f59e0b' : '#3b82f6' }}
                                />
                                <div>
                                    <p className="text-slate-800 dark:text-slate-200 leading-tight">{log.action}</p>
                                    <p className="text-xs text-slate-400 mt-0.5">{log.time} • {log.user}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Emergency Halt Modal */}
            <AnimatePresence>
                {isEmergencyModalOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                            onClick={() => setIsEmergencyModalOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-[#0A0A0A] border border-rose-200 dark:border-rose-900/50 rounded-2xl shadow-2xl p-6 w-[90%] max-w-md z-50"
                        >
                            <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-600 flex items-center justify-center mx-auto mb-4 border-4 border-white dark:border-[#0A0A0A] shadow-md">
                                <AlertTriangle size={32} />
                            </div>
                            <h2 className="text-xl font-bold text-center text-slate-900 dark:text-white mb-2">Global Trading Halt</h2>
                            <p className="text-sm text-center text-slate-500 dark:text-slate-400 mb-6">
                                Are you sure you want to HALT ALL matches? This immediately stops all trading engines. Open orders remain but cannot be matched. This action will alert all clearing house members.
                            </p>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setIsEmergencyModalOpen(false)}
                                    className="flex-1 py-3 px-4 rounded-xl border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-neutral-900 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleGlobalHalt}
                                    className="flex-1 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold shadow-lg shadow-rose-600/20 transition-colors"
                                >
                                    Confirm Halt
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {selectedMarketForConfig && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                            onClick={() => setSelectedMarketForConfig(null)}
                        />
                        <motion.div
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 100 }}
                            className="fixed top-0 right-0 bottom-0 bg-white dark:bg-[#0A0A0A] border-l border-slate-200 dark:border-neutral-800 shadow-2xl w-[90%] max-w-md z-50 flex flex-col"
                        >
                            <div className="p-4 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/50">
                                <div>
                                    <h3 className="font-bold text-lg dark:text-white flex items-center gap-2">
                                        {selectedMarketForConfig.pair} Configuration
                                        <span className={cn(
                                            "px-2 py-0.5 text-[10px] rounded uppercase",
                                            selectedMarketForConfig.type === 'SPOT' ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                                                selectedMarketForConfig.type === 'FUTURES' ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" : "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                                        )}>{selectedMarketForConfig.type}</span>
                                    </h3>
                                </div>
                                <button onClick={() => setSelectedMarketForConfig(null)} className="p-2 bg-slate-100 dark:bg-neutral-800 rounded-lg hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-500 dark:text-slate-400 transition-colors">
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                <div className="space-y-4">
                                    <label className="text-sm font-bold text-slate-900 dark:text-white">Price Limits</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <span className="text-xs text-slate-500 uppercase tracking-wider">Ceiling Price</span>
                                            <input type="text" defaultValue="No Limit" className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-lg px-3 py-2 text-sm dark:text-white" />
                                        </div>
                                        <div className="space-y-1">
                                            <span className="text-xs text-slate-500 uppercase tracking-wider">Floor Price</span>
                                            <input type="text" defaultValue="No Limit" className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-lg px-3 py-2 text-sm dark:text-white" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-neutral-800">
                                    <label className="text-sm font-bold text-slate-900 dark:text-white">Risk Parameters</label>
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-neutral-900 rounded-xl border border-slate-100 dark:border-neutral-800">
                                            <div>
                                                <p className="text-sm font-bold dark:text-white">Auto-Deleveraging (ADL)</p>
                                                <p className="text-xs text-slate-500">Enable forced liquidations on high impact.</p>
                                            </div>
                                            <button className="w-10 h-6 bg-emerald-500 rounded-full relative">
                                                <span className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full translate-x-4"></span>
                                            </button>
                                        </div>
                                        <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-neutral-900 rounded-xl border border-slate-100 dark:border-neutral-800">
                                            <div>
                                                <p className="text-sm font-bold dark:text-white">Limit Order Only</p>
                                                <p className="text-xs text-slate-500">Prevent market orders.</p>
                                            </div>
                                            <button className="w-10 h-6 bg-slate-300 dark:bg-neutral-700 rounded-full relative">
                                                <span className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"></span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 border-t border-slate-100 dark:border-neutral-800 grid grid-cols-2 gap-3 bg-slate-50 dark:bg-[#0A0A0A]">
                                <button className="py-2.5 bg-slate-100 dark:bg-neutral-900 text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:bg-slate-200 dark:hover:bg-neutral-800 transition-colors">Discard</button>
                                <button className="py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">Save Changes</button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
