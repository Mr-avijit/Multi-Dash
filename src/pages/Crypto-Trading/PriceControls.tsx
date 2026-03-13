import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Shield, Target, AlertTriangle, Activity, Database, CheckCircle, ChevronRight, Zap, RefreshCw, SlidersHorizontal, Lock, Search } from 'lucide-react';
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, ComposedChart, Line, Area, ReferenceLine } from 'recharts';

// --- Mock Data ---
const DEVIATION_DATA = [
    { time: '10:00', internal: 64200, oracle: 64215 },
    { time: '10:05', internal: 64250, oracle: 64245 },
    { time: '10:10', internal: 64300, oracle: 64290 },
    { time: '10:15', internal: 64150, oracle: 64180 },
    { time: '10:20', internal: 64350, oracle: 64320 },
    { time: '10:25', internal: 64500, oracle: 64380 }, // Deviation Spike
    { time: '10:30', internal: 64480, oracle: 64470 },
];

const MARKETS_CONFIG = [
    { id: '1', pair: 'BTC/USDT', spread: '0.01%', circuitBreaker: '±5.0%', oracle: 'Chainlink + Pyth', status: 'Healthy', dev: '0.02%' },
    { id: '2', pair: 'ETH/USDT', spread: '0.02%', circuitBreaker: '±7.0%', oracle: 'Chainlink + Pyth', status: 'Healthy', dev: '0.05%' },
    { id: '3', pair: 'SOL/USDT', spread: '0.05%', circuitBreaker: '±10.0%', oracle: 'Pyth', status: 'Warning', dev: '2.10%' },
    { id: '4', pair: 'WIF/USDT', spread: '0.15%', circuitBreaker: '±15.0%', oracle: 'Internal TWAP', status: 'Critical', dev: '8.40%' },
    { id: '5', pair: 'XRP/USDT', spread: '0.02%', circuitBreaker: '±5.0%', oracle: 'Chainlink', status: 'Healthy', dev: '0.01%' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        const internal = payload.find((p: any) => p.dataKey === 'internal')?.value;
        const oracle = payload.find((p: any) => p.dataKey === 'oracle')?.value;
        const diff = internal && oracle ? Math.abs(internal - oracle) : 0;
        const diffPercent = oracle ? (diff / oracle) * 100 : 0;

        return (
            <div className="bg-popover border border-border rounded-lg p-3 shadow-lg dark:bg-[#0A0A0A]/90 dark:border-neutral-800 backdrop-blur-md">
                <div className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-2">{label}</div>
                <div className="space-y-1">
                    <div className="flex justify-between gap-4">
                        <span className="text-xs text-indigo-500 font-semibold">Engine Price:</span>
                        <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">${internal?.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                        <span className="text-xs text-slate-500 font-semibold">Oracle Index:</span>
                        <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">${oracle?.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between gap-4 pt-1 mt-1 border-t border-slate-100 dark:border-neutral-800">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Deviation:</span>
                        <span className={cn(
                            "text-[10px] font-mono font-black",
                            diffPercent > 1 ? "text-rose-500" : "text-emerald-500"
                        )}>
                            {diffPercent.toFixed(3)}%
                        </span>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

export function PriceControls() {
    const [selectedPair, setSelectedPair] = useState('BTC/USDT');

    return (
        <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
                        Price Controls & Oracles
                        <Badge variant="outline" className="border-emerald-200 text-emerald-600 dark:border-emerald-500/20 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10">
                            <Shield size={12} className="mr-1" /> Bound Active
                        </Badge>
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">Manage mark prices, oracle aggregate weights, and circuit breaker thresholds.</p>
                </div>

                <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                    <Button variant="outline" className="bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-800">
                        <Database className="mr-2 h-4 w-4 text-indigo-500" /> Oracle Nodes
                    </Button>
                    <Button className="bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-black dark:hover:bg-slate-200">
                        <AlertTriangle className="mr-2 h-4 w-4" /> Global Breaker
                    </Button>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A]">
                    <CardContent className="p-5 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                            <Database size={24} />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Active Oracles</p>
                            <h3 className="text-2xl font-black font-mono text-slate-900 dark:text-white">12<span className="text-sm text-slate-500 ml-1">nodes</span></h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A]">
                    <CardContent className="p-5 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                            <Activity size={24} />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Global Spread</p>
                            <h3 className="text-2xl font-black font-mono text-slate-900 dark:text-white">Dynamic</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A]">
                    <CardContent className="p-5 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400">
                            <Target size={24} />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Max Deviation</p>
                            <h3 className="text-2xl font-black font-mono text-slate-900 dark:text-white">8.40<span className="text-sm text-slate-500 ml-1">%</span></h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-slate-200 dark:border-neutral-800 shadow-sm bg-white dark:bg-[#0A0A0A]">
                    <CardContent className="p-5 flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center text-rose-600 dark:text-rose-400">
                            <Shield size={24} />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Tripped Breakers</p>
                            <h3 className="text-2xl font-black font-mono text-slate-900 dark:text-white">0<span className="text-sm text-slate-500 ml-1">24h</span></h3>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Col: Chart & Tools */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Deviation Chart */}
                    <Card className="border-slate-200 dark:border-neutral-800 shadow-sm overflow-hidden bg-white dark:bg-[#0A0A0A]">
                        <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-slate-700 dark:text-slate-300">
                                <Activity size={16} className="text-indigo-500" />
                                Index vs Engine Price ({selectedPair})
                            </CardTitle>
                            <div className="flex gap-2">
                                <Badge variant="outline" className="font-mono bg-indigo-50 text-indigo-600 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20">
                                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-2" /> Engine
                                </Badge>
                                <Badge variant="outline" className="font-mono bg-slate-50 text-slate-600 border-slate-200 dark:bg-neutral-800 dark:text-slate-400 dark:border-neutral-700">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-2" /> Oracle
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="p-4 h-[350px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart data={DEVIATION_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorDiff" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15} />
                                            <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                        </linearGradient>
                                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                                            <feGaussianBlur stdDeviation="4" result="blur" />
                                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                                        </filter>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.4} />
                                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} tickMargin={12} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b', fontFamily: 'monospace' }} domain={['auto', 'auto']} tickFormatter={val => `$${val}`} />
                                    <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: '#94a3b8', strokeOpacity: 0.3 }} />

                                    {/* Oracle Line */}
                                    <Line
                                        type="monotone"
                                        dataKey="oracle"
                                        stroke="#94a3b8"
                                        strokeWidth={2}
                                        strokeDasharray="5 5"
                                        dot={false}
                                        activeDot={{ r: 4, fill: '#94a3b8', stroke: 'transparent' }}
                                    />

                                    {/* Internal Engine Line */}
                                    <Line
                                        type="monotone"
                                        dataKey="internal"
                                        stroke="#6366f1"
                                        strokeWidth={3}
                                        filter="url(#glow)"
                                        dot={(props: any) => {
                                            const { cx, cy, payload } = props;
                                            const diff = Math.abs(payload.internal - payload.oracle);
                                            // Highlight high deviation
                                            if (diff > 40) {
                                                return <circle key={`dot-${payload.time}`} cx={cx} cy={cy} r={6} fill="#f43f5e" stroke="white" strokeWidth={2} className="dark:stroke-[#0A0A0A]" />;
                                            }
                                            return <g key={`dot-${payload.time}`} />;
                                        }}
                                        activeDot={{ r: 6, fill: '#6366f1', stroke: 'white', strokeWidth: 2 }}
                                    />
                                    <ReferenceLine y={DEVIATION_DATA[0].oracle} stroke="#f43f5e" strokeDasharray="2 2" strokeOpacity={0.2} />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    {/* Bandwidth Configuration */}
                    <Card className="border-slate-200 dark:border-neutral-800 shadow-sm overflow-hidden bg-white dark:bg-[#0A0A0A]">
                        <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50">
                            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-slate-700 dark:text-slate-300">
                                <SlidersHorizontal size={16} className="text-amber-500" />
                                Bandwidth & Bound Adjustments
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-5 flex flex-col md:flex-row gap-8">
                            <div className="flex-1 space-y-5">
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Flash-Crash Breaker Threshold</label>
                                        <span className="font-mono text-sm font-bold text-primary">±5.0%</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary w-[25%]" />
                                    </div>
                                    <p className="text-[10px] text-slate-500 mt-2">Trigger halts trading if internal matched price deviates from oracle index beyond this threshold within a 1-minute window.</p>
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Dynamic Spread Multiplier</label>
                                        <span className="font-mono text-sm font-bold text-amber-500">2.5x</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-amber-500 w-[50%]" />
                                    </div>
                                    <p className="text-[10px] text-slate-500 mt-2">Scales base spread during high volatility. Current base: 0.01% → Effective: 0.025%.</p>
                                </div>
                            </div>

                            <div className="w-full md:w-64 space-y-3">
                                <Button variant="outline" className="w-full justify-start text-xs font-semibold h-9">
                                    <RefreshCw className="mr-2 h-3.5 w-3.5" /> Force Sync Oracle
                                </Button>
                                <Button variant="outline" className="w-full justify-start text-xs font-semibold h-9">
                                    <Lock className="mr-2 h-3.5 w-3.5" /> Lock Spread
                                </Button>
                                <Button variant="destructive" className="w-full justify-start text-xs font-bold h-9 bg-rose-500 hover:bg-rose-600">
                                    <AlertTriangle className="mr-2 h-3.5 w-3.5" /> Trigger Manual Halt
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                </div>

                {/* Right Col: Markets Config List */}
                <div className="space-y-6">
                    <Card className="border-slate-200 dark:border-neutral-800 shadow-sm overflow-hidden flex flex-col h-full bg-white dark:bg-[#0A0A0A]">
                        <CardHeader className="p-4 border-b border-slate-100 dark:border-neutral-800 flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300">
                                Global Config List
                            </CardTitle>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500"><Search size={16} /></Button>
                        </CardHeader>

                        <div className="flex-1 overflow-y-auto">
                            <div className="divide-y divide-slate-100 dark:divide-neutral-800/50">
                                {MARKETS_CONFIG.map((market) => (
                                    <div
                                        key={market.id}
                                        className={cn(
                                            "p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors border-l-2",
                                            selectedPair === market.pair ? "border-indigo-500 bg-slate-50 dark:bg-neutral-900/30" : "border-transparent",
                                            market.status === 'Critical' && "border-rose-500 bg-rose-50/50 dark:bg-rose-500/5",
                                            market.status === 'Warning' && "border-amber-500"
                                        )}
                                        onClick={() => setSelectedPair(market.pair)}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="font-bold text-slate-900 dark:text-white">{market.pair}</div>
                                            <Badge variant="outline" className={cn(
                                                "border-transparent px-2 py-0 h-5 text-[9px] uppercase font-bold tracking-widest",
                                                market.status === 'Healthy' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400" :
                                                    market.status === 'Warning' ? "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400" :
                                                        "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400 animate-pulse"
                                            )}>
                                                {market.status}
                                            </Badge>
                                        </div>

                                        <div className="grid grid-cols-2 gap-y-2 text-xs">
                                            <div>
                                                <div className="text-slate-500">Deviation</div>
                                                <div className={cn("font-mono font-bold", parseFloat(market.dev) > 5 ? "text-rose-500" : "text-slate-700 dark:text-slate-300")}>{market.dev}</div>
                                            </div>
                                            <div>
                                                <div className="text-slate-500">Breaker</div>
                                                <div className="font-mono text-slate-700 dark:text-slate-300">{market.circuitBreaker}</div>
                                            </div>
                                            <div className="col-span-2 mt-1">
                                                <div className="text-[10px] text-slate-400 font-medium uppercase tracking-widest flex items-center gap-1.5">
                                                    <Database size={10} /> {market.oracle}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                </div>

            </div>
        </div>
    );
}
