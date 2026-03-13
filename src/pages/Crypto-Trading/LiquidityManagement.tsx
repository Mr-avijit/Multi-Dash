import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Network, Activity, Settings, TrendingUp, AlertTriangle, PlayCircle, PauseCircle, ChevronRight, Droplets, Zap, Users, BarChart, Plus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart as RechartsBarChart, Bar, ComposedChart, Line, ReferenceLine } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip } from '@/components/ui/line-charts-9';

// --- Mock Data ---
const LIQUIDITY_POOLS = [
    { id: '1', pair: 'BTC/USDT', type: 'AMM + Orderbook', tvl: '$124.5M', volume24h: '$342.1M', fees24h: '$124.5K', status: 'Optimal', apy: '4.2%' },
    { id: '2', pair: 'ETH/USDT', type: 'AMM + Orderbook', tvl: '$84.2M', volume24h: '$210.4M', fees24h: '$84.1K', status: 'Optimal', apy: '5.1%' },
    { id: '3', pair: 'SOL/USDT', type: 'Concentrated', tvl: '$32.1M', volume24h: '$156.2M', fees24h: '$62.4K', status: 'Warning', apy: '12.4%' },
    { id: '4', pair: 'XRP/USDT', type: 'Standard', tvl: '$18.4M', volume24h: '$45.2M', fees24h: '$15.2K', status: 'Optimal', apy: '3.8%' },
];

const TVL_DATA = [
    { time: '00:00', tvl: 240, volume: 120 },
    { time: '04:00', tvl: 245, volume: 150 },
    { time: '08:00', tvl: 242, volume: 180 },
    { time: '12:00', tvl: 250, volume: 210 },
    { time: '16:00', tvl: 255, volume: 240 },
    { time: '20:00', tvl: 258, volume: 190 },
    { time: '24:00', tvl: 259, volume: 160 },
];

const chartConfig = {
    tvl: {
        label: 'Protocol TVL',
        color: 'var(--color-indigo-500)',
    },
} as any;

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-popover border border-border rounded-lg p-3 shadow-lg dark:bg-black/90 dark:border-neutral-800">
                <div className="text-sm text-muted-foreground mb-1">{data.time}</div>
                <div className="flex items-center gap-2">
                    <div className="text-base font-bold text-slate-900 dark:text-white">${data.tvl.toFixed(1)}M</div>
                    <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold tracking-tight">Active</div>
                </div>
            </div>
        );
    }
    return null;
};

export function LiquidityManagement() {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
                        Liquidity Management
                        <Badge variant="outline" className="border-indigo-200 text-indigo-600 dark:border-indigo-500/20 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10">
                            <Droplets size={12} className="mr-1" /> V3 Engine Active
                        </Badge>
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">Monitor Total Value Locked (TVL), manage AMM pools, and adjust spread curves.</p>
                </div>

                <div className="flex gap-3">
                    <Button variant="outline" className="bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-800">
                        <Settings className="mr-2 h-4 w-4" /> Global Settings
                    </Button>
                    <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                        <Plus className="mr-2 h-4 w-4" /> Create Pool
                    </Button>
                </div>
            </div>

            {/* Top Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { title: "Total Value Locked", value: "$259.2M", trend: "+2.4%", icon: Droplets, color: "text-blue-500" },
                    { title: "24h Volume", value: "$753.9M", trend: "+14.2%", icon: Activity, color: "text-emerald-500" },
                    { title: "Protocol Fees (24h)", value: "$286.2K", trend: "+8.1%", icon: TrendingUp, color: "text-amber-500" },
                    { title: "Active Providers", value: "12,482", trend: "+1.2%", icon: Users, color: "text-indigo-500" }
                ].map((metric, i) => (
                    <Card key={i} className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A] overflow-hidden relative">
                        <div className="absolute -right-4 -top-4 opacity-[0.03] pointer-events-none">
                            <metric.icon size={100} />
                        </div>
                        <CardContent className="p-5">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                        <metric.icon size={12} className={metric.color} /> {metric.title}
                                    </p>
                                    <h3 className="text-2xl font-black font-mono text-slate-900 dark:text-white">{metric.value}</h3>
                                </div>
                                <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20">
                                    {metric.trend}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Col: TVL Chart & System Health */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="border-slate-200 dark:border-neutral-800 shadow-sm overflow-hidden">
                        <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50 flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-slate-700 dark:text-slate-300">
                                <BarChart size={16} className="text-indigo-500" />
                                Protocol Liquidity Trend
                            </CardTitle>
                            <div className="flex bg-white dark:bg-neutral-800 rounded-md p-0.5 border border-slate-200 dark:border-neutral-700">
                                {['1D', '1W', '1M', 'ALL'].map(t => (
                                    <button key={t} className="px-3 py-1 text-xs font-semibold rounded-sm hover:bg-slate-100 dark:hover:bg-neutral-700 text-slate-600 dark:text-slate-300 transition-colors">
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </CardHeader>
                        <CardContent className="p-4 h-[300px]">
                            <ChartContainer
                                config={chartConfig}
                                className="h-full w-full [&_.recharts-curve.recharts-tooltip-cursor]:stroke-initial"
                            >
                                <ComposedChart
                                    data={TVL_DATA}
                                    margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
                                >
                                    <defs>
                                        <pattern id="dotGrid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                                            <circle cx="10" cy="10" r="1.5" fill="#e2e8f0" className="dark:fill-neutral-800" fillOpacity="1" />
                                        </pattern>
                                        <filter id="dotShadow" x="-50%" y="-50%" width="200%" height="200%">
                                            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="rgba(0,0,0,0.3)" />
                                        </filter>
                                        <filter id="lineShadow" x="-100%" y="-100%" width="300%" height="300%">
                                            <feDropShadow dx="0" dy="10" stdDeviation="15" floodColor="rgba(79, 70, 229, 0.4)" />
                                        </filter>
                                    </defs>

                                    <rect x="0" y="0" width="100%" height="100%" fill="url(#dotGrid)" style={{ pointerEvents: 'none' }} />

                                    <CartesianGrid strokeDasharray="4 8" stroke="var(--border)" strokeOpacity={0.4} horizontal={true} vertical={false} />

                                    {/* Active Highlight Line */}
                                    <ReferenceLine x="20:00" stroke="#4f46e5" strokeDasharray="3 3" strokeWidth={1} strokeOpacity={0.6} />

                                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} tickMargin={12} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(value) => `$${value}M`} tickMargin={12} />

                                    <ChartTooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: '#94a3b8', strokeOpacity: 0.3 }} />

                                    <Line
                                        type="monotone"
                                        dataKey="tvl"
                                        stroke="#4f46e5"
                                        strokeWidth={3.5}
                                        filter="url(#lineShadow)"
                                        dot={(props: any) => {
                                            const { cx, cy, payload } = props;
                                            if (payload.time === '20:00' || payload.time === '00:00') {
                                                return (
                                                    <circle
                                                        key={`dot-${payload.time}`}
                                                        cx={cx}
                                                        cy={cy}
                                                        r={6}
                                                        fill="#4f46e5"
                                                        stroke="white"
                                                        strokeWidth={2.5}
                                                        filter="url(#dotShadow)"
                                                    />
                                                );
                                            }
                                            return <g key={`dot-${payload.time}`} />;
                                        }}
                                        activeDot={{ r: 7, fill: "#4f46e5", stroke: "white", strokeWidth: 3, filter: 'url(#dotShadow)' }}
                                    />
                                </ComposedChart>
                            </ChartContainer>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-neutral-800 shadow-sm overflow-hidden">
                        <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50">
                            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-slate-700 dark:text-slate-300">
                                <Network size={16} className="text-amber-500" />
                                Active Liquidity Pools
                            </CardTitle>
                        </CardHeader>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-[10px] uppercase font-bold text-slate-500 bg-slate-50 dark:bg-neutral-900/80 border-b border-slate-100 dark:border-neutral-800 tracking-wider">
                                    <tr>
                                        <th className="px-4 py-3">Pool / Type</th>
                                        <th className="px-4 py-3 text-right">TVL</th>
                                        <th className="px-4 py-3 text-right">24h Vol</th>
                                        <th className="px-4 py-3 text-right">APR</th>
                                        <th className="px-4 py-3 text-center">Status</th>
                                        <th className="px-4 py-3 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {LIQUIDITY_POOLS.map((pool, idx) => (
                                        <tr key={pool.id} className="border-b border-slate-100 dark:border-neutral-800/50 hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors">
                                            <td className="px-4 py-3">
                                                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                                    {pool.pair}
                                                    {pool.status === 'Warning' && <AlertTriangle size={12} className="text-amber-500" />}
                                                </div>
                                                <div className="text-[11px] text-slate-500">{pool.type}</div>
                                            </td>
                                            <td className="px-4 py-3 text-right font-mono font-medium">{pool.tvl}</td>
                                            <td className="px-4 py-3 text-right font-mono text-slate-600 dark:text-slate-400">{pool.volume24h}</td>
                                            <td className="px-4 py-3 text-right font-mono font-bold text-emerald-500">{pool.apy}</td>
                                            <td className="px-4 py-3 text-center">
                                                <Badge variant="outline" className={cn(
                                                    "text-[10px] uppercase font-bold tracking-wider rounded-sm px-2 py-0 border-transparent",
                                                    pool.status === 'Optimal' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400" :
                                                        "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400"
                                                )}>
                                                    {pool.status}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <Button variant="ghost" size="sm" className="h-8 px-2 text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10">
                                                    Manage <ChevronRight size={14} className="ml-1" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>

                {/* Right Col: Operations & Controls */}
                <div className="space-y-6">
                    <Card className="border-slate-200 dark:border-neutral-800 shadow-sm relative overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-700 text-white border-0">
                        <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
                            <Zap size={150} />
                        </div>
                        <CardContent className="p-6 relative z-10">
                            <Badge className="bg-white/20 hover:bg-white/30 text-white border-none mb-3">Automated Market Maker</Badge>
                            <h3 className="text-xl font-bold mb-2">Smart Routing Engine</h3>
                            <p className="text-indigo-100 text-sm mb-4 leading-relaxed">
                                AI-driven order routing is currently optimizing trades across both internal AMM pools and external LPs to minimize slippage.
                            </p>
                            <div className="bg-black/20 rounded-lg p-3 backdrop-blur-sm mt-4 border border-white/10">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-xs font-medium text-indigo-100 uppercase tracking-widest">Routing Efficiency</span>
                                    <span className="text-xs font-bold text-emerald-300">99.4%</span>
                                </div>
                                <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-emerald-400 h-full w-[99.4%]" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-neutral-800 shadow-sm overflow-hidden">
                        <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50">
                            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-slate-700 dark:text-slate-300">
                                <Settings size={16} className="text-slate-400" />
                                Quick Operations
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-slate-100 dark:divide-neutral-800">
                                {[
                                    { title: 'Rebalance Pools', desc: 'Auto-adjust weights for stablecoin pairs', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
                                    { title: 'Pause Deposits', desc: 'Halt all incoming LP provisions globally', icon: PauseCircle, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-500/10' },
                                    { title: 'Emergency Withdraw', desc: 'Trigger contract circuit breakers', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10' },
                                ].map((item, i) => (
                                    <div key={i} className="p-4 hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors cursor-pointer flex items-start gap-4 group">
                                        <div className={cn("p-2 rounded-lg mt-0.5", item.bg)}>
                                            <item.icon size={16} className={item.color} />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{item.title}</h4>
                                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                                        </div>
                                        <ChevronRight size={16} className="text-slate-400 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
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
