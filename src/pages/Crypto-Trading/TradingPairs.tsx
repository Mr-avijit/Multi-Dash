import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Search, Filter, Plus, MoreHorizontal, Settings,
    Power, Ban, Edit3, ArrowRight, ShieldCheck,
    AlertTriangle, Database, Info, X, Save, Percent
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

// Mock Data for Admin Trading Pairs
const initialPairs = [
    { id: '1', pair: 'BTC/USDT', base: 'BTC', quote: 'USDT', status: 'Active', makerFee: '0.08%', takerFee: '0.10%', minQty: '0.00001', tickSize: '0.1', volume24h: '$4.2B', launchDate: '2020-03-12', isMargin: true },
    { id: '2', pair: 'ETH/USDT', base: 'ETH', quote: 'USDT', status: 'Active', makerFee: '0.08%', takerFee: '0.10%', minQty: '0.0001', tickSize: '0.01', volume24h: '$1.8B', launchDate: '2020-03-12', isMargin: true },
    { id: '3', pair: 'SOL/USDT', base: 'SOL', quote: 'USDT', status: 'Active', makerFee: '0.10%', takerFee: '0.12%', minQty: '0.01', tickSize: '0.01', volume24h: '$850M', launchDate: '2021-04-15', isMargin: true },
    { id: '4', pair: 'BNB/USDT', base: 'BNB', quote: 'USDT', status: 'Active', makerFee: '0.05%', takerFee: '0.08%', minQty: '0.01', tickSize: '0.1', volume24h: '$320M', launchDate: '2020-11-20', isMargin: false },
    { id: '5', pair: 'XRP/USDT', base: 'XRP', quote: 'USDT', status: 'Maintenance', makerFee: '0.10%', takerFee: '0.15%', minQty: '1.0', tickSize: '0.0001', volume24h: '$450M', launchDate: '2020-05-18', isMargin: false },
    { id: '6', pair: 'ADA/USDT', base: 'ADA', quote: 'USDT', status: 'Active', makerFee: '0.10%', takerFee: '0.15%', minQty: '1.0', tickSize: '0.0001', volume24h: '$180M', launchDate: '2020-06-22', isMargin: true },
    { id: '7', pair: 'LUNA/USDT', base: 'LUNA', quote: 'USDT', status: 'Suspended', makerFee: '0.00%', takerFee: '0.00%', minQty: '10.0', tickSize: '0.00001', volume24h: '$0', launchDate: '2021-08-10', isMargin: false },
    { id: '8', pair: 'DOGE/USDT', base: 'DOGE', quote: 'USDT', status: 'Active', makerFee: '0.10%', takerFee: '0.15%', minQty: '10.0', tickSize: '0.00001', volume24h: '$1.1B', launchDate: '2021-01-28', isMargin: true },
    { id: '9', pair: 'PEPE/USDT', base: 'PEPE', quote: 'USDT', status: 'Warning', makerFee: '0.15%', takerFee: '0.20%', minQty: '10000', tickSize: '0.0000001', volume24h: '$540M', launchDate: '2023-05-05', isMargin: false },
    { id: '10', pair: 'DOT/USDT', base: 'DOT', quote: 'USDT', status: 'Active', makerFee: '0.10%', takerFee: '0.12%', minQty: '0.1', tickSize: '0.01', volume24h: '$120M', launchDate: '2020-08-18', isMargin: true },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

// Form Field Component
const ConfigField = ({ label, value, unit }: { label: string, value: string, unit?: string }) => (
    <div className="flex flex-col gap-1.5">
        <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{label}</label>
        <div className="relative">
            <input
                type="text"
                defaultValue={value}
                className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
            {unit && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">{unit}</span>}
        </div>
    </div>
);

export function TradingPairs() {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [pairs, setPairs] = useState(initialPairs);
    const [editingPair, setEditingPair] = useState<typeof initialPairs[0] | null>(null);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Active': return "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20";
            case 'Suspended': return "text-red-600 bg-red-50 dark:bg-red-500/10 dark:text-red-400 border-red-200 dark:border-red-500/20";
            case 'Maintenance': return "text-indigo-600 bg-indigo-50 dark:bg-indigo-500/10 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/20";
            case 'Warning': return "text-amber-600 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-400 border-amber-200 dark:border-amber-500/20";
            default: return "text-slate-600 bg-slate-50 dark:bg-slate-500/10 dark:text-slate-400";
        }
    };

    const filteredPairs = pairs.filter(p => {
        const matchesSearch = p.pair.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filterStatus === 'All' ? true : p.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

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
                        Trading Pairs Management
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Configure margin rules, fee structures, and routing logic for market pairs.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-md shadow-blue-500/20 transition-all text-sm">
                        <Plus size={16} /> Deploy New Pair
                    </button>
                </div>
            </div>

            {/* Admin Quick Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {[
                    { label: "Active Pairs", value: "318", icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-500/10" },
                    { label: "In Maintenance", value: "1", icon: Settings, color: "text-indigo-500", bg: "bg-indigo-500/10" },
                    { label: "Avg Maker Fee", value: "0.08%", icon: Database, color: "text-blue-500", bg: "bg-blue-500/10" },
                    { label: "Suspended", value: "4", icon: Ban, color: "text-red-500", bg: "bg-red-500/10" }
                ].map((stat, i) => (
                    <motion.div key={i} variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-sm overflow-hidden flex items-center justify-between group">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white">{stat.value}</h3>
                        </div>
                        <div className={cn("p-4 rounded-2xl", stat.bg)}>
                            <stat.icon size={24} className={stat.color} />
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-6 h-[800px] lg:h-[700px]">

                {/* Main List Column */}
                <motion.div variants={itemVariants} className={cn(
                    "bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] flex flex-col transition-all duration-300 relative overflow-hidden",
                    editingPair ? "lg:w-7/12 hidden lg:flex" : "w-full"
                )}>
                    {/* Ambient Glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                    {/* Toolbar */}
                    <div className="p-6 border-b border-slate-100 dark:border-neutral-800/80 bg-slate-50/50 dark:bg-[#0c0c0c] z-10">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div className="relative flex-1 w-full sm:max-w-xs">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input
                                    type="text"
                                    placeholder="Search symbol or pair..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl pl-9 pr-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                />
                            </div>
                            <div className="flex bg-slate-100 dark:bg-neutral-900 p-1 rounded-xl w-full sm:w-auto overflow-x-auto no-scrollbar">
                                {['All', 'Active', 'Maintenance', 'Suspended'].map(f => (
                                    <button
                                        key={f}
                                        onClick={() => setFilterStatus(f)}
                                        className={cn(
                                            "px-4 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap",
                                            filterStatus === f
                                                ? "bg-white dark:bg-[#1e1e1e] text-slate-900 dark:text-white shadow-sm"
                                                : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                                        )}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Pairs List */}
                    <div className="flex-1 overflow-y-auto w-full no-scrollbar relative z-10">
                        <table className="w-full text-left">
                            <thead className="sticky top-0 bg-slate-50/90 dark:bg-neutral-900/90 backdrop-blur-md z-20 shadow-sm">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Market Pair</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center">Status</th>
                                    {!editingPair && <th className="px-6 py-4 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">Maker / Taker</th>}
                                    {!editingPair && <th className="px-6 py-4 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right hidden sm:table-cell">Vol (24h)</th>}
                                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800/60">
                                {filteredPairs.map(p => (
                                    <tr
                                        key={p.id}
                                        onClick={() => setEditingPair(p)}
                                        className={cn(
                                            "transition-colors cursor-pointer group hover:bg-slate-50 dark:hover:bg-neutral-900/40",
                                            editingPair?.id === p.id && "bg-blue-50/50 dark:bg-blue-500/10 border-l-2 border-l-blue-500"
                                        )}
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex -space-x-1">
                                                    <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-neutral-800 border border-white dark:border-[#0c0c0c] flex items-center justify-center font-bold text-[8px] text-slate-600 dark:text-slate-300">
                                                        {p.base.charAt(0)}
                                                    </div>
                                                    <div className="w-6 h-6 rounded-full bg-emerald-500 border border-white dark:border-[#0c0c0c] flex items-center justify-center font-bold text-[8px] text-white z-10">
                                                        $
                                                    </div>
                                                </div>
                                                <div>
                                                    <span className="font-bold text-sm text-slate-900 dark:text-white uppercase">{p.pair}</span>
                                                    <div className="flex items-center gap-1 mt-0.5">
                                                        {p.isMargin && <span className="text-[8px] font-extrabold px-1 mb-0.5 bg-amber-100 dark:bg-amber-500/20 text-amber-600 rounded">M</span>}
                                                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">{p.base}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={cn("inline-flex px-2 py-0.5 rounded border text-[10px] font-black uppercase tracking-wider", getStatusColor(p.status))}>
                                                {p.status}
                                            </span>
                                        </td>
                                        {!editingPair && (
                                            <td className="px-6 py-4 text-right">
                                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{p.makerFee} / {p.takerFee}</span>
                                            </td>
                                        )}
                                        {!editingPair && (
                                            <td className="px-6 py-4 text-right hidden sm:table-cell">
                                                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{p.volume24h}</span>
                                            </td>
                                        )}
                                        <td className="px-6 py-4 text-right">
                                            <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors">
                                                <Edit3 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* Edit Panel (Slides in or appears next to list) */}
                <AnimatePresence>
                    {editingPair && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="flex-1 bg-white dark:bg-[#0c0c0c] border border-blue-100 dark:border-neutral-800/80 rounded-[2rem] shadow-[0_8px_40px_rgb(59,130,246,0.08)] overflow-hidden flex flex-col z-20 lg:w-5/12 absolute inset-0 lg:static"
                        >
                            {/* Edit Panel Header */}
                            <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/20">
                                <div className="flex items-center gap-3">
                                    <button onClick={() => setEditingPair(null)} className="lg:hidden p-2 -ml-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-xl text-slate-500">
                                        <ArrowRight size={20} className="rotate-180" />
                                    </button>
                                    <div>
                                        <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                                            Configure {editingPair.pair}
                                        </h2>
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-0.5">Edit System Parameters</p>
                                    </div>
                                </div>
                                <button onClick={() => setEditingPair(null)} className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-full transition-colors hidden lg:block">
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Edit Form */}
                            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 no-scrollbar">

                                {/* Section: Controls */}
                                <div className="space-y-4">
                                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 dark:border-neutral-800 pb-2">
                                        <Power size={16} className="text-blue-500" /> Trade Controls
                                    </h3>

                                    <div className="flex bg-slate-100 dark:bg-neutral-900 p-1.5 rounded-xl">
                                        {['Active', 'Maintenance', 'Suspended'].map(s => (
                                            <button
                                                key={s}
                                                onClick={() => setEditingPair({ ...editingPair, status: s })}
                                                className={cn(
                                                    "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
                                                    editingPair.status === s
                                                        ? s === 'Active' ? "bg-emerald-500 text-white shadow-md" : s === 'Suspended' ? "bg-red-500 text-white shadow-md" : "bg-amber-500 text-white shadow-md"
                                                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                                )}
                                            >
                                                {s}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#111]">
                                        <div>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">Margin Trading</p>
                                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Allow users to trade this pair using borrowed leverage.</p>
                                        </div>
                                        {/* Toggle Switch */}
                                        <button
                                            onClick={() => setEditingPair({ ...editingPair, isMargin: !editingPair.isMargin })}
                                            className={cn("w-12 h-6 rounded-full relative transition-colors", editingPair.isMargin ? "bg-emerald-500" : "bg-slate-300 dark:bg-neutral-700")}
                                        >
                                            <div className={cn("w-4 h-4 rounded-full bg-white absolute top-1 transition-transform", editingPair.isMargin ? "translate-x-7" : "translate-x-1")}></div>
                                        </button>
                                    </div>
                                </div>

                                {/* Section: Fees */}
                                <div className="space-y-4">
                                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 dark:border-neutral-800 pb-2">
                                        <Percent size={16} className="text-purple-500" /> Fee Structure
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <ConfigField label="Maker Fee" value={editingPair.makerFee} />
                                        <ConfigField label="Taker Fee" value={editingPair.takerFee} />
                                    </div>
                                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                                        <Info size={12} /> Overrides global exchange defaults.
                                    </p>
                                </div>

                                {/* Section: Matching Engine Rules */}
                                <div className="space-y-4">
                                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 dark:border-neutral-800 pb-2">
                                        <Database size={16} className="text-amber-500" /> Order Constraints
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <ConfigField label="Base Min Qty" value={editingPair.minQty} unit={editingPair.base} />
                                        <ConfigField label="Tick Size (Price)" value={editingPair.tickSize} unit={editingPair.quote} />
                                        <ConfigField label="Max Order Amt" value="1000000" unit={editingPair.base} />
                                        <ConfigField label="Price Band" value="5.0" unit="%" />
                                    </div>
                                </div>

                            </div>

                            {/* Save Footer */}
                            <div className="p-6 border-t border-slate-100 dark:border-neutral-800 bg-white dark:bg-[#0c0c0c] flex gap-3">
                                <button
                                    onClick={() => setEditingPair(null)}
                                    className="flex-1 py-3 text-sm font-bold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-neutral-900 hover:bg-slate-200 dark:hover:bg-neutral-800 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        // Mock save action
                                        setPairs(pairs.map(p => p.id === editingPair.id ? editingPair : p));
                                        setEditingPair(null);
                                    }}
                                    className="flex-1 py-3 flex justify-center items-center gap-2 text-sm font-black text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20 rounded-xl transition-transform hover:-translate-y-0.5"
                                >
                                    <Save size={16} /> Save Config
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </motion.div>
    );
}
