import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
    TrendingUp, TrendingDown, DollarSign, Download,
    MoreHorizontal, ChevronDown, BarChart3, PieChart
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    BarChart, Bar, AreaChart, Area,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    Cell
} from 'recharts';
import CountUp from '@/components/ui/count-up';

const revenueData = [
    { month: 'Jan', revenue: 45000, expenses: 28000, profit: 17000 },
    { month: 'Feb', revenue: 52000, expenses: 31000, profit: 21000 },
    { month: 'Mar', revenue: 48000, expenses: 29000, profit: 19000 },
    { month: 'Apr', revenue: 61000, expenses: 34000, profit: 27000 },
    { month: 'May', revenue: 59000, expenses: 32000, profit: 27000 },
    { month: 'Jun', revenue: 75000, expenses: 38000, profit: 37000 },
    { month: 'Jul', revenue: 82000, expenses: 41000, profit: 41000 },
    { month: 'Aug', revenue: 78000, expenses: 39000, profit: 39000 },
    { month: 'Sep', revenue: 89000, expenses: 44000, profit: 45000 },
    { month: 'Oct', revenue: 95000, expenses: 46000, profit: 49000 },
    { month: 'Nov', revenue: 105000, expenses: 51000, profit: 54000 },
    { month: 'Dec', revenue: 124000, expenses: 58000, profit: 66000 },
];

const revenueSources = [
    { name: 'Trading Fees', value: 65, color: '#3b82f6' },
    { name: 'Withdrawal Fees', value: 20, color: '#8b5cf6' },
    { name: 'Premium Subs', value: 10, color: '#10b981' },
    { name: 'API Access', value: 5, color: '#f59e0b' },
];

const metrics = [
    {
        title: 'Total Revenue',
        value: 913000,
        change: '+24.5%',
        isUp: true,
        prefix: '$',
        chartData: revenueData.map(d => ({ value: d.revenue }))
    },
    {
        title: 'Net Profit',
        value: 442000,
        change: '+32.8%',
        isUp: true,
        prefix: '$',
        chartData: revenueData.map(d => ({ value: d.profit }))
    },
    {
        title: 'Avg. Revenue Per User',
        value: 124.50,
        change: '+5.2%',
        isUp: true,
        prefix: '$',
        chartData: revenueData.slice(-6).map(d => ({ value: d.revenue / 1000 }))
    },
    {
        title: 'Customer Churn',
        value: 2.4,
        change: '-0.8%',
        isUp: true, // Down churn is good
        prefix: '',
        suffix: '%',
        chartData: revenueData.slice(-6).map(d => ({ value: Math.random() * 5 }))
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white/90 dark:bg-[#111]/90 backdrop-blur-xl border border-slate-200/50 dark:border-neutral-800/50 p-4 rounded-2xl shadow-2xl">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider">{label}</p>
                <div className="space-y-1">
                    {payload.map((entry: any, index: number) => (
                        <div key={index} className="flex flex-col gap-1">
                            <span className="text-xs font-medium" style={{ color: entry.color }}>
                                {entry.name}
                            </span>
                            <span className="font-black text-slate-900 dark:text-white text-lg">
                                ${entry.value.toLocaleString()}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    return null;
};

export function RevenueSummary() {
    const [timeRange, setTimeRange] = useState('1Y');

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
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Revenue Summary</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Platform financials, profit margins, and revenue streams.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 px-5 py-2.5 rounded-xl font-bold shadow-sm transition-all text-sm group">
                        <span className="text-slate-700 dark:text-slate-300">2026</span>
                        <ChevronDown size={16} className="text-slate-400 group-hover:text-slate-600 transition-colors" />
                    </button>
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-md shadow-blue-500/20 transition-all text-sm">
                        <Download size={16} />
                        Export Report
                    </button>
                </div>
            </div>

            {/* Top Value Cards Component array */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {metrics.map((metric, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        className="bg-white dark:bg-[#0a0a0a] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
                    >
                        {/* Glow effect based on metric type */}
                        <div className={cn(
                            "absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-20 transition-opacity duration-300 group-hover:opacity-40",
                            i === 0 ? "bg-blue-500" : i === 1 ? "bg-emerald-500" : i === 2 ? "bg-purple-500" : "bg-amber-500"
                        )}></div>

                        <div className="flex justify-between items-start mb-6 z-10 relative">
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold tracking-wide mb-1">{metric.title}</p>
                                <h3 className="text-3xl font-black text-slate-900 dark:text-white flex items-baseline tracking-tight">
                                    {metric.prefix && <span className="text-slate-400 dark:text-slate-500 text-xl font-semibold mr-1">{metric.prefix}</span>}
                                    <CountUp to={metric.value} decimals={metric.value % 1 !== 0 ? 1 : 0} />
                                    {metric.suffix && <span className="text-slate-400 dark:text-slate-500 text-xl font-semibold">{metric.suffix}</span>}
                                </h3>
                            </div>
                            <span className={cn(
                                "flex items-center text-xs font-bold px-2 py-1.5 rounded-xl",
                                metric.isUp ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
                            )}>
                                {metric.isUp ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
                                {metric.change}
                            </span>
                        </div>
                        <div className="h-12 w-full mt-2 relative z-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={metric.chartData}>
                                    <defs>
                                        <linearGradient id={`grad${i}`} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={metric.isUp ? "#10b981" : "#ef4444"} stopOpacity={0.3} />
                                            <stop offset="95%" stopColor={metric.isUp ? "#10b981" : "#ef4444"} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Area
                                        type="monotone"
                                        dataKey="value"
                                        stroke={metric.isUp ? "#10b981" : "#ef4444"}
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill={`url(#grad${i})`}
                                        isAnimationActive={true}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Main Income Chart and Sources Array */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Main Bar Chart */}
                <motion.div variants={itemVariants} className="xl:col-span-2 bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden group">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <BarChart3 className="text-blue-500" size={24} /> Financial Overview
                            </h3>
                        </div>
                        <div className="flex bg-slate-50 border border-slate-200 dark:border-neutral-800 dark:bg-neutral-900/50 p-1 rounded-xl w-full sm:w-auto overflow-x-auto no-scrollbar shadow-inner">
                            {['1M', '3M', '6M', '1Y', 'ALL'].map((time) => (
                                <button
                                    key={time}
                                    onClick={() => setTimeRange(time)}
                                    className={cn(
                                        "px-5 py-2 text-xs font-bold rounded-lg transition-all flex-1 sm:flex-none",
                                        timeRange === time
                                            ? "bg-white dark:bg-[#1e1e1e] text-slate-900 dark:text-white shadow-md border-b-[3px] border-blue-500 dark:border-blue-500"
                                            : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                                    )}
                                >
                                    {time}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="h-[340px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={revenueData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }} barGap={6}>
                                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="currentColor" className="stroke-slate-200 dark:stroke-neutral-800/80" />
                                <XAxis
                                    dataKey="month"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                                    tickFormatter={(value) => `$${value / 1000}k`}
                                />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(148, 163, 184, 0.05)' }} />
                                <Bar dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[4, 4, 4, 4]} barSize={12} />
                                <Bar dataKey="profit" name="Net Profit" fill="#10b981" radius={[4, 4, 4, 4]} barSize={12} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Right Column: Breakdown */}
                <motion.div variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden flex flex-col h-full">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-6">
                        <PieChart className="text-blue-500" size={20} /> Revenue Streams
                    </h3>

                    {/* The Bars approach for breakdown instead of typical pie */}
                    <div className="flex-1 space-y-6 flex flex-col justify-center relative z-10 w-full">
                        {revenueSources.map((source, i) => (
                            <div key={i} className="group">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-bold text-slate-700 dark:text-slate-300 text-sm">{source.name}</span>
                                    <span className="font-black text-slate-900 dark:text-white">{source.value}%</span>
                                </div>
                                <div className="w-full h-3 bg-slate-100 dark:bg-neutral-900 rounded-full overflow-hidden shadow-inner flex relative">
                                    <motion.div
                                        className="absolute left-0 top-0 bottom-0 rounded-full"
                                        style={{ backgroundColor: source.color }}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${source.value}%` }}
                                        transition={{ duration: 1, ease: "easeOut", delay: i * 0.1 }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1 uppercase tracking-wider">Top Stream Value</p>
                        <div className="flex items-center gap-2">
                            <span className="text-3xl font-black text-slate-900 dark:text-white">$593,450</span>
                            <span className="text-sm font-bold text-blue-500">Trading Fees</span>
                        </div>
                    </div>
                </motion.div>

            </div>
        </motion.div>
    );
}
