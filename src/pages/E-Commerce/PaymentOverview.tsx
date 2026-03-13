import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
    CreditCard, DollarSign, TrendingUp, RefreshCw, Send, AlertCircle,
    Download, Filter, ChevronRight, ArrowUpRight, ArrowDownRight, Wallet
} from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const revenueData = [
    { name: 'Mon', revenue: 15400, refunds: 1200 },
    { name: 'Tue', revenue: 18200, refunds: 900 },
    { name: 'Wed', revenue: 21500, refunds: 1500 },
    { name: 'Thu', revenue: 16800, refunds: 800 },
    { name: 'Fri', revenue: 25400, refunds: 2100 },
    { name: 'Sat', revenue: 32000, refunds: 1100 },
    { name: 'Sun', revenue: 28500, refunds: 600 },
];

const paymentMethodData = [
    { name: 'Stripe', value: 45000, color: '#6366f1' },
    { name: 'PayPal', value: 25000, color: '#3b82f6' },
    { name: 'Crypto', value: 15000, color: '#10b981' },
    { name: 'Bank Card', value: 35000, color: '#f59e0b' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
};

export function PaymentOverview({ onNavigate }: { onNavigate?: (view: string) => void }) {

    const ActionCard = ({ title, icon: Icon, color, bg, onClick, value, trend }: any) => (
        <motion.div
            variants={itemVariants}
            whileHover={{ y: -5 }}
            onClick={onClick}
            className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
        >
            <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 shadow-sm", bg, color)}>
                    <Icon size={24} />
                </div>
                <div className={cn("flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full", trend > 0 ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400" : "text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-400")}>
                    {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {Math.abs(trend)}%
                </div>
            </div>
            <div>
                <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{title}</h3>
                <div className="text-3xl font-black text-slate-900 dark:text-white">${value.toLocaleString()}</div>
            </div>
        </motion.div>
    );

    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Payment Overview</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Monitor revenue, transactions, and cash flow across channels.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="hidden sm:flex border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900">
                        <Filter size={16} className="mr-2" />
                        <span>Filter</span>
                    </Button>
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-blue-500/30">
                        <Download size={16} className="mr-2" />
                        <span>Export Report</span>
                    </Button>
                </div>
            </motion.div>

            {/* KPI Cards */}
            <motion.div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6" variants={containerVariants}>
                <ActionCard title="Gross Volume" icon={DollarSign} color="text-amber-500" bg="bg-amber-50 dark:bg-amber-500/10" value={157800} trend={12.5} onClick={() => onNavigate?.('Transactions')} />
                <ActionCard title="Total Refunds" icon={RefreshCw} color="text-rose-500" bg="bg-rose-50 dark:bg-rose-500/10" value={8200} trend={-2.4} onClick={() => onNavigate?.('Refunds')} />
                <ActionCard title="Successful Payouts" icon={Send} color="text-emerald-500" bg="bg-emerald-50 dark:bg-emerald-500/10" value={124500} trend={8.1} onClick={() => onNavigate?.('Payouts')} />
                <ActionCard title="Pending Clearing" icon={AlertCircle} color="text-purple-500" bg="bg-purple-50 dark:bg-purple-500/10" value={25100} trend={1.2} onClick={() => onNavigate?.('Payment Logs')} />
            </motion.div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue vs Refunds</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">7-day financial flow</p>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorRefunds" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" dark:stroke="#333" />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    itemStyle={{ fontWeight: 500 }}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                                <Area type="monotone" dataKey="refunds" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorRefunds)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Top Methods</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Volume by payment channel</p>
                        </div>
                    </div>
                    <div className="h-[200px] w-full mb-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={paymentMethodData} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                                    {paymentMethodData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-3">
                        {paymentMethodData.map((item, i) => (
                            <div key={i} className="flex justify-between flex-row items-center border-t border-slate-100 dark:border-neutral-800 pt-3">
                                <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                    {item.name}
                                </div>
                                <div className="text-sm font-bold text-slate-900 dark:text-white">
                                    ${item.value.toLocaleString()}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
