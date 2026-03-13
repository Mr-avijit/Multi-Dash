import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
    BarChart3, TrendingUp, Activity, PieChart as PieChartIcon,
    ArrowUpRight, ArrowDownRight, Users, Zap,
    Calendar, Download, Anchor
} from 'lucide-react';
import {
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, AreaChart, Area, PieChart as RechartsPieChart,
    Pie, Cell, Legend
} from 'recharts';

// --- Mock Data ---
const VOLUME_DATA = [
    { date: 'Mon', spots: 4.2, futures: 8.5, options: 1.2 },
    { date: 'Tue', spots: 5.8, futures: 9.4, options: 1.8 },
    { date: 'Wed', spots: 4.5, futures: 11.0, options: 2.1 },
    { date: 'Thu', spots: 6.0, futures: 12.5, options: 2.5 },
    { date: 'Fri', spots: 8.5, futures: 18.0, options: 3.4 },
    { date: 'Sat', spots: 5.5, futures: 10.5, options: 1.6 },
    { date: 'Sun', spots: 4.9, futures: 9.0, options: 1.4 },
];

const LIQUIDATION_DATA = [
    { time: '00:00', longs: 2.1, shorts: 0.8 },
    { time: '04:00', longs: 5.4, shorts: 1.2 },
    { time: '08:00', longs: 1.2, shorts: 8.5 },
    { time: '12:00', longs: 0.5, shorts: 12.4 },
    { time: '16:00', longs: 18.2, shorts: 2.1 },
    { time: '20:00', longs: 4.5, shorts: 1.5 },
    { time: '24:00', longs: 2.2, shorts: 3.4 },
];

const ASSET_DISTRIBUTION = [
    { name: 'Bitcoin (BTC)', value: 45, color: '#f59e0b' },     // Amber
    { name: 'Ethereum (ETH)', value: 30, color: '#6366f1' },     // Indigo
    { name: 'Solana (SOL)', value: 15, color: '#10b981' },       // Emerald
    { name: 'Stablecoins', value: 10, color: '#0ea5e9' },        // Sky
];

const TOP_GAINERS = [
    { pair: 'RNDR/USDT', price: '$8.45', change: '+24.5%', vol: '$145M' },
    { pair: 'INJ/USDT', price: '$34.12', change: '+18.2%', vol: '$89M' },
    { pair: 'TIA/USDT', price: '$14.80', change: '+15.4%', vol: '$210M' },
];

const CUSTOM_TOOLTIP_STYLE = { backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--foreground))', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' };

export function MarketAnalytics() {
    const [timeRange, setTimeRange] = useState('7d');

    return (
        <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
                        Market Analytics
                        <Badge variant="outline" className="border-indigo-200 text-indigo-600 dark:border-indigo-500/20 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 hidden sm:inline-flex">
                            <BarChart3 size={12} className="mr-1" /> Core Reporting
                        </Badge>
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">Global exchange volume, liquidation hunting, and aggregate asset distribution.</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="hidden md:flex bg-white dark:bg-neutral-900 p-1 rounded-lg border border-slate-200 dark:border-neutral-800">
                        {['24h', '7d', '30d', '1Y'].map(range => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range)}
                                className={cn(
                                    "px-4 py-1.5 rounded-md text-sm font-medium transition-all text-slate-600 dark:text-slate-400",
                                    timeRange === range && "bg-slate-100 dark:bg-neutral-800 text-slate-900 dark:text-white shadow-sm"
                                )}
                            >
                                {range}
                            </button>
                        ))}
                    </div>

                    <Button variant="outline" className="bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-800 flex-1 md:flex-none">
                        <Download className="mr-2 h-4 w-4" /> Export CSV
                    </Button>
                </div>
            </div>

            {/* Premium Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A] overflow-hidden relative group">
                    <div className="absolute -right-4 -bottom-4 opacity-[0.03] transition-transform group-hover:scale-110 pointer-events-none">
                        <Activity size={100} />
                    </div>
                    <CardContent className="p-5">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <Activity size={12} className="text-indigo-500" /> Total Global Volume
                                </p>
                                <h3 className="text-2xl font-black font-mono text-slate-900 dark:text-white flex items-baseline gap-1">
                                    $46.2<span className="text-sm text-slate-500 font-sans font-medium tracking-tight">Bln</span>
                                </h3>
                            </div>
                            <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20">
                                <TrendingUp size={12} className="mr-1" /> +12.4%
                            </Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A] overflow-hidden relative group">
                    <div className="absolute -right-4 -bottom-4 opacity-[0.03] transition-transform group-hover:scale-110 pointer-events-none">
                        <Anchor size={100} />
                    </div>
                    <CardContent className="p-5">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <Anchor size={12} className="text-rose-500" /> Platform Liquidations
                                </p>
                                <h3 className="text-2xl font-black font-mono text-slate-900 dark:text-white flex items-baseline gap-1">
                                    $428<span className="text-sm text-slate-500 font-sans font-medium tracking-tight">Mln</span>
                                </h3>
                            </div>
                            <Badge variant="secondary" className="bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400 border-rose-200 dark:border-rose-500/20">
                                <ArrowUpRight size={12} className="mr-1" /> +4.2%
                            </Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A] overflow-hidden relative group">
                    <div className="absolute -right-4 -bottom-4 opacity-[0.03] transition-transform group-hover:scale-110 pointer-events-none">
                        <Users size={100} />
                    </div>
                    <CardContent className="p-5">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <Users size={12} className="text-emerald-500" /> Daily Active Traders
                                </p>
                                <h3 className="text-2xl font-black font-mono text-slate-900 dark:text-white flex items-baseline gap-1">
                                    1.24<span className="text-sm text-slate-500 font-sans font-medium tracking-tight">M</span>
                                </h3>
                            </div>
                            <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20">
                                <TrendingUp size={12} className="mr-1" /> +1.1%
                            </Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A] overflow-hidden relative group bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950/20 dark:to-[#0A0A0A]">
                    <div className="absolute -right-4 -bottom-4 opacity-[0.03] transition-transform group-hover:scale-110 pointer-events-none text-indigo-500">
                        <Zap size={100} />
                    </div>
                    <CardContent className="p-5">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <Zap size={12} className="text-amber-500" /> Est. Platform Revenue
                                </p>
                                <h3 className="text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400 flex items-baseline gap-1">
                                    $4.2<span className="text-sm text-indigo-500/70 font-sans font-medium tracking-tight">Mln</span>
                                </h3>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Main Charts Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Volume Breakdown (Stacked Bar) */}
                <Card className="xl:col-span-2 border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A] overflow-hidden">
                    <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50">
                        <CardTitle className="text-sm font-bold flex items-center justify-between uppercase tracking-widest text-slate-700 dark:text-slate-300">
                            <span className="flex items-center gap-2"><BarChart3 size={16} className="text-indigo-500" /> Exchange Volume Breakdown (Billions)</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={VOLUME_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.4} />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} tickMargin={12} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(val) => `$${val}B`} tickMargin={12} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }}
                                    contentStyle={CUSTOM_TOOLTIP_STYLE}
                                    formatter={(value: number) => [`$${value.toFixed(1)}B`, '']}
                                    labelStyle={{ color: 'hsl(var(--muted-foreground))', fontWeight: 'bold', marginBottom: '4px' }}
                                    itemStyle={{ fontSize: '12px', fontFamily: 'monospace' }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }} />
                                <Bar dataKey="futures" name="Perp. Futures" stackId="a" fill="#6366f1" radius={[0, 0, 4, 4]} />
                                <Bar dataKey="spots" name="Spot Market" stackId="a" fill="#10b981" />
                                <Bar dataKey="options" name="Options" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Asset Distribution (Pie Chart) */}
                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A] overflow-hidden flex flex-col">
                    <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50">
                        <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-slate-700 dark:text-slate-300">
                            <PieChartIcon size={16} className="text-amber-500" /> Asset Holding Dist.
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 flex-1 flex flex-col justify-center">
                        <div className="h-[200px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <RechartsPieChart>
                                    <Pie
                                        data={ASSET_DISTRIBUTION}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke="transparent"
                                    >
                                        {ASSET_DISTRIBUTION.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={CUSTOM_TOOLTIP_STYLE}
                                        formatter={(value: number) => [`${value}%`, 'Share']}
                                        itemStyle={{ fontSize: '12px', fontFamily: 'monospace', fontWeight: 'bold' }}
                                    />
                                </RechartsPieChart>
                            </ResponsiveContainer>
                        </div>
                        {/* Custom Legend for Pie */}
                        <div className="mt-4 grid grid-cols-2 gap-3">
                            {ASSET_DISTRIBUTION.map(asset => (
                                <div key={asset.name} className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: asset.color }} />
                                    <span className="text-xs text-slate-600 dark:text-slate-400 font-medium truncate">{asset.name}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Bottom Grid: Liquidations & Performers */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* 24h Liquidations Heatmap / Area Chart */}
                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A] overflow-hidden">
                    <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50">
                        <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-slate-700 dark:text-slate-300">
                            <Anchor size={16} className="text-rose-500" /> Liquidation Flow (Mln)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={LIQUIDATION_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorLongs" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />  {/* Rose for longs getting rekt */}
                                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorShorts" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />  {/* Emerald for shorts getting squeezed */}
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.4} />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} tickMargin={12} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={val => `$${val}M`} tickMargin={12} />
                                <Tooltip
                                    contentStyle={CUSTOM_TOOLTIP_STYLE}
                                    formatter={(value: number) => [`$${value.toFixed(1)}M`, '']}
                                    labelStyle={{ color: 'hsl(var(--muted-foreground))', fontWeight: 'bold' }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }} />
                                <Area type="monotone" dataKey="longs" name="Longs REKT" stroke="#f43f5e" fillOpacity={1} fill="url(#colorLongs)" strokeWidth={2} />
                                <Area type="monotone" dataKey="shorts" name="Shorts Squeezed" stroke="#10b981" fillOpacity={1} fill="url(#colorShorts)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Top Movers/Performers List */}
                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A] overflow-hidden flex flex-col">
                    <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50">
                        <CardTitle className="text-sm font-bold flex items-center justify-between uppercase tracking-widest text-slate-700 dark:text-slate-300">
                            <span className="flex items-center gap-2"><TrendingUp size={16} className="text-emerald-500" /> Top Movers (24h)</span>
                            <div className="flex gap-2">
                                <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 cursor-pointer">Gainers</Badge>
                                <Badge variant="outline" className="text-slate-500 dark:text-slate-400 cursor-pointer hover:bg-slate-100 dark:hover:bg-neutral-800 border-transparent">Losers</Badge>
                            </div>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 flex-1">
                        <div className="divide-y divide-slate-100 dark:divide-neutral-800/50">
                            {TOP_GAINERS.map((token, i) => (
                                <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors group cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 bg-slate-100 dark:bg-neutral-900 rounded-full flex items-center justify-center font-bold text-slate-700 dark:text-slate-300">
                                            {token.pair.split('/')[0].substring(0, 1)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                                {token.pair}
                                                {i === 0 && <span className="text-[10px] bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 px-1.5 py-0.5 rounded uppercase tracking-wider font-bold">Hot</span>}
                                            </h4>
                                            <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                                                Volume: <span className="font-mono text-slate-700 dark:text-slate-300">{token.vol}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-mono font-bold text-slate-900 dark:text-white">{token.price}</div>
                                        <div className="text-emerald-500 text-xs font-bold font-mono flex items-center justify-end gap-1 mt-0.5">
                                            <ArrowUpRight size={12} /> {token.change}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {/* Empty state padding to fill space */}
                            <div className="p-4 flex items-center justify-center text-xs text-slate-500 h-16 border-t border-dashed border-slate-200 dark:border-neutral-800">
                                View Full Rankings
                            </div>
                        </div>
                    </CardContent>
                </Card>

            </div>
        </div>
    );
}
