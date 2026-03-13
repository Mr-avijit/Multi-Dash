import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    DollarSign, TrendingUp, TrendingDown, Users, CreditCard, Landmark,
    ArrowUpRight, ArrowDownRight, Wallet, PiggyBank, BarChart3,
    Activity, Globe, ShieldCheck, AlertTriangle, Clock,
    ChevronRight, MoreHorizontal, ArrowRight, Download
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
    RadialBarChart, RadialBar, ComposedChart
} from 'recharts';

// ── Mock Data ──────────────────────────────────────────────────
const revenueData = [
    { month: 'Jan', revenue: 42000, expenses: 28000, profit: 14000 },
    { month: 'Feb', revenue: 48000, expenses: 31000, profit: 17000 },
    { month: 'Mar', revenue: 45000, expenses: 29000, profit: 16000 },
    { month: 'Apr', revenue: 52000, expenses: 33000, profit: 19000 },
    { month: 'May', revenue: 49000, expenses: 30000, profit: 19000 },
    { month: 'Jun', revenue: 58000, expenses: 34000, profit: 24000 },
    { month: 'Jul', revenue: 55000, expenses: 32000, profit: 23000 },
    { month: 'Aug', revenue: 62000, expenses: 36000, profit: 26000 },
    { month: 'Sep', revenue: 59000, expenses: 35000, profit: 24000 },
    { month: 'Oct', revenue: 67000, expenses: 38000, profit: 29000 },
    { month: 'Nov', revenue: 64000, expenses: 37000, profit: 27000 },
    { month: 'Dec', revenue: 72000, expenses: 40000, profit: 32000 },
];

const transactionVolumeData = [
    { day: 'Mon', deposits: 1200, withdrawals: 800, transfers: 450 },
    { day: 'Tue', deposits: 1350, withdrawals: 950, transfers: 520 },
    { day: 'Wed', deposits: 1100, withdrawals: 700, transfers: 380 },
    { day: 'Thu', deposits: 1500, withdrawals: 1100, transfers: 620 },
    { day: 'Fri', deposits: 1800, withdrawals: 1300, transfers: 750 },
    { day: 'Sat', deposits: 900, withdrawals: 600, transfers: 280 },
    { day: 'Sun', deposits: 700, withdrawals: 400, transfers: 200 },
];

const loanPortfolioData = [
    { name: 'Personal', value: 32, color: '#6366f1' },
    { name: 'Home', value: 28, color: '#8b5cf6' },
    { name: 'Auto', value: 18, color: '#a78bfa' },
    { name: 'Business', value: 14, color: '#c4b5fd' },
    { name: 'Education', value: 8, color: '#ddd6fe' },
];

const accountGrowthData = [
    { month: 'Jan', savings: 1200, current: 800, fd: 300 },
    { month: 'Feb', savings: 1350, current: 850, fd: 320 },
    { month: 'Mar', savings: 1500, current: 900, fd: 350 },
    { month: 'Apr', savings: 1420, current: 920, fd: 380 },
    { month: 'May', savings: 1600, current: 950, fd: 400 },
    { month: 'Jun', savings: 1750, current: 1000, fd: 420 },
    { month: 'Jul', savings: 1680, current: 980, fd: 450 },
    { month: 'Aug', savings: 1900, current: 1050, fd: 470 },
    { month: 'Sep', savings: 1850, current: 1100, fd: 500 },
    { month: 'Oct', savings: 2000, current: 1150, fd: 520 },
    { month: 'Nov', savings: 2100, current: 1200, fd: 550 },
    { month: 'Dec', savings: 2250, current: 1280, fd: 580 },
];

const branchPerformanceData = [
    { branch: 'Main HQ', target: 100, achieved: 92, fill: '#6366f1' },
    { branch: 'Downtown', target: 100, achieved: 87, fill: '#8b5cf6' },
    { branch: 'Airport', target: 100, achieved: 78, fill: '#a78bfa' },
    { branch: 'Mall Rd', target: 100, achieved: 95, fill: '#4f46e5' },
    { branch: 'Tech Park', target: 100, achieved: 83, fill: '#c4b5fd' },
];

const recentTransactions = [
    { id: 'TXN-78921', name: 'Sarah Johnson', type: 'Wire Transfer', amount: -15200, status: 'completed', time: '2 min ago', avatar: 'SJ' },
    { id: 'TXN-78920', name: 'Michael Chen', type: 'Deposit', amount: 45000, status: 'completed', time: '8 min ago', avatar: 'MC' },
    { id: 'TXN-78919', name: 'Global Corp Ltd', type: 'Loan Payment', amount: 12500, status: 'pending', time: '15 min ago', avatar: 'GC' },
    { id: 'TXN-78918', name: 'Emily Rodriguez', type: 'ATM Withdrawal', amount: -500, status: 'completed', time: '22 min ago', avatar: 'ER' },
    { id: 'TXN-78917', name: 'Tech Solutions Inc', type: 'SWIFT Transfer', amount: -87300, status: 'processing', time: '35 min ago', avatar: 'TS' },
    { id: 'TXN-78916', name: 'David Park', type: 'Check Deposit', amount: 8750, status: 'completed', time: '1 hr ago', avatar: 'DP' },
];

const alertsList = [
    { type: 'warning', message: '3 Suspicious transactions flagged by AML system', time: '5 min ago' },
    { type: 'info', message: 'KYC verification pending for 12 new accounts', time: '15 min ago' },
    { type: 'critical', message: 'ATM at Branch #4 is offline', time: '30 min ago' },
    { type: 'success', message: 'Monthly reconciliation completed successfully', time: '1 hr ago' },
];

// ── Helper Components ──────────────────────────────────────────
const fadeUp = (delay: number = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }
});

function Card({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div
            {...fadeUp(delay)}
            className={cn(
                "bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm shadow-slate-200/50 dark:shadow-none backdrop-blur-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/50",
                className
            )}
        >
            {children}
        </div>
    );
}

function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
    return (
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
            <div>
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">{title}</h3>
                {subtitle && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{subtitle}</p>}
            </div>
            {action || (
                <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 transition-colors">
                    <MoreHorizontal size={16} />
                </button>
            )}
        </div>
    );
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-4 py-3 text-xs">
            <p className="font-semibold text-slate-800 dark:text-white mb-1.5">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2 py-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-500 dark:text-slate-400 capitalize">{p.dataKey}:</span>
                    <span className="font-semibold text-slate-800 dark:text-white">${p.value?.toLocaleString()}</span>
                </div>
            ))}
        </div>
    );
};

// ── Main Overview Component ────────────────────────────────────
export default function Overview() {
    const [revenueRange, setRevenueRange] = useState<'1M' | '3M' | '6M' | '1Y'>('1Y');

    const kpiCards = [
        {
            label: 'Total Assets',
            value: '$2.84B',
            change: '+12.5%',
            trend: 'up' as const,
            icon: <DollarSign size={20} />,
            gradient: 'from-indigo-500 to-indigo-600',
            lightBg: 'bg-indigo-50 dark:bg-indigo-900/20',
            textColor: 'text-indigo-600 dark:text-indigo-400',
        },
        {
            label: 'Total Deposits',
            value: '$1.92B',
            change: '+8.3%',
            trend: 'up' as const,
            icon: <PiggyBank size={20} />,
            gradient: 'from-emerald-500 to-emerald-600',
            lightBg: 'bg-emerald-50 dark:bg-emerald-900/20',
            textColor: 'text-emerald-600 dark:text-emerald-400',
        },
        {
            label: 'Active Loans',
            value: '$847M',
            change: '+3.1%',
            trend: 'up' as const,
            icon: <Landmark size={20} />,
            gradient: 'from-amber-500 to-amber-600',
            lightBg: 'bg-amber-50 dark:bg-amber-900/20',
            textColor: 'text-amber-600 dark:text-amber-400',
        },
        {
            label: 'Total Customers',
            value: '1.24M',
            change: '+5.7%',
            trend: 'up' as const,
            icon: <Users size={20} />,
            gradient: 'from-sky-500 to-sky-600',
            lightBg: 'bg-sky-50 dark:bg-sky-900/20',
            textColor: 'text-sky-600 dark:text-sky-400',
        },
        {
            label: 'Cards Issued',
            value: '892K',
            change: '+2.4%',
            trend: 'up' as const,
            icon: <CreditCard size={20} />,
            gradient: 'from-pink-500 to-rose-600',
            lightBg: 'bg-pink-50 dark:bg-pink-900/20',
            textColor: 'text-pink-600 dark:text-pink-400',
        },
        {
            label: 'NPA Rate',
            value: '1.82%',
            change: '-0.3%',
            trend: 'down' as const,
            icon: <AlertTriangle size={20} />,
            gradient: 'from-orange-500 to-orange-600',
            lightBg: 'bg-orange-50 dark:bg-orange-900/20',
            textColor: 'text-orange-600 dark:text-orange-400',
        },
    ];

    return (
        <div className="space-y-6 pb-8">
            {/* Page Header */}
            <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Welcome back, John. Here's your banking summary for today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors shadow-sm">
                        <Download size={16} />
                        <span className="hidden sm:inline">Export</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                        <Activity size={16} />
                        Live Feed
                    </button>
                </div>
            </div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
                {kpiCards.map((card, i) => (
                    <div
                        key={card.label}
                        {...fadeUp(0.05 * i)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 p-4 shadow-sm shadow-slate-200/50 dark:shadow-none hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/50 transition-all duration-300 group"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", card.lightBg)}>
                                <span className={card.textColor}>{card.icon}</span>
                            </div>
                            <span className={cn(
                                "text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-0.5",
                                card.trend === 'up'
                                    ? 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20'
                                    : 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20'
                            )}>
                                {card.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                {card.change}
                            </span>
                        </div>
                        <p className="text-xl font-bold text-slate-900 dark:text-white">{card.value}</p>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{card.label}</p>
                    </div>
                ))}
            </div>

            {/* Row 2: Revenue Chart + Loan Portfolio Pie */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Revenue & Profit Chart — 2/3 */}
                <Card className="xl:col-span-2" delay={0.1}>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 pt-5 pb-2 gap-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Revenue & Profit</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Monthly financial performance overview</p>
                        </div>
                        <div className="flex items-center bg-slate-100 dark:bg-neutral-800 rounded-lg p-0.5">
                            {(['1M', '3M', '6M', '1Y'] as const).map(r => (
                                <button
                                    key={r}
                                    onClick={() => setRevenueRange(r)}
                                    className={cn(
                                        "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                                        revenueRange === r
                                            ? "bg-white dark:bg-neutral-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                                            : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                                    )}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="px-3 pb-4 h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={revenueData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
                                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-slate-100)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revGrad)" />
                                <Area isAnimationActive={false} type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2.5} fill="url(#profGrad)" />
                                <Bar isAnimationActive={false} dataKey="expenses" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={20} opacity={0.6} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Loan Portfolio Pie — 1/3 */}
                <Card delay={0.15}>
                    <CardHeader title="Loan Portfolio" subtitle="Distribution by loan type" />
                    <div className="px-5 pb-5">
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie isAnimationActive={false} data={loanPortfolioData}
                                        cx="50%" cy="50%"
                                        innerRadius={55} outerRadius={85}
                                        paddingAngle={4}
                                        dataKey="value"
                                        strokeWidth={0}
                                    >
                                        {loanPortfolioData.map((entry) => (
                                            <Cell key={entry.name} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value: number) => [`${value}%`, '']}
                                        contentStyle={{
                                            background: 'white',
                                            border: '1px solid #e2e8f0',
                                            borderRadius: '12px',
                                            fontSize: '12px',
                                            boxShadow: '0 10px 25px rgba(0,0,0,0.08)'
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
                            {loanPortfolioData.map(item => (
                                <div key={item.name} className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-xs text-slate-600 dark:text-slate-400">{item.name}</span>
                                    <span className="text-xs font-semibold text-slate-800 dark:text-white">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>

            {/* Row 3: Transaction Volume + Account Growth */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Transaction Volume */}
                <Card delay={0.2}>
                    <CardHeader title="Transaction Volume" subtitle="Daily breakdown this week" />
                    <div className="px-3 pb-4 h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={transactionVolumeData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-slate-100)" vertical={false} />
                                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar isAnimationActive={false} dataKey="deposits" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={16} />
                                <Bar isAnimationActive={false} dataKey="withdrawals" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={16} />
                                <Bar isAnimationActive={false} dataKey="transfers" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={16} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex items-center justify-center gap-6 pb-4">
                        {[
                            { label: 'Deposits', color: '#6366f1' },
                            { label: 'Withdrawals', color: '#f59e0b' },
                            { label: 'Transfers', color: '#8b5cf6' },
                        ].map(l => (
                            <div key={l.label} className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                                <span className="text-xs text-slate-500 dark:text-slate-400">{l.label}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Account Growth Trend */}
                <Card delay={0.25}>
                    <CardHeader title="Account Growth" subtitle="New accounts opened monthly" />
                    <div className="px-3 pb-4 h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={accountGrowthData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="savGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.15} />
                                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="curGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.15} />
                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="fdGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.15} />
                                        <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-slate-100)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="savings" stroke="#6366f1" strokeWidth={2} fill="url(#savGrad)" />
                                <Area isAnimationActive={false} type="monotone" dataKey="current" stroke="#10b981" strokeWidth={2} fill="url(#curGrad)" />
                                <Area isAnimationActive={false} type="monotone" dataKey="fd" stroke="#f59e0b" strokeWidth={2} fill="url(#fdGrad)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex items-center justify-center gap-6 pb-4">
                        {[
                            { label: 'Savings', color: '#6366f1' },
                            { label: 'Current', color: '#10b981' },
                            { label: 'Fixed Deposit', color: '#f59e0b' },
                        ].map(l => (
                            <div key={l.label} className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                                <span className="text-xs text-slate-500 dark:text-slate-400">{l.label}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Row 4: Recent Transactions + Alerts + Quick Stats */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Recent Transactions — 2/3 */}
                <Card className="xl:col-span-2" delay={0.3}>
                    <div className="flex items-center justify-between px-5 pt-5 pb-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Recent Transactions</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Latest banking activities</p>
                        </div>
                        <button className="flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
                            View All <ChevronRight size={14} />
                        </button>
                    </div>
                    <div className="px-5 pb-5">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-slate-100 dark:border-neutral-800">
                                        <th className="text-xs font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4">Transaction</th>
                                        <th className="text-xs font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4 hidden sm:table-cell">Type</th>
                                        <th className="text-xs font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4">Amount</th>
                                        <th className="text-xs font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4 hidden md:table-cell">Status</th>
                                        <th className="text-xs font-medium text-slate-400 dark:text-slate-500 pb-3 hidden lg:table-cell">Time</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentTransactions.map((txn, i) => (
                                        <tr
                                            key={txn.id}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors group"
                                        >
                                            <td className="py-3 pr-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-xs font-bold text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                                                        {txn.avatar}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{txn.name}</p>
                                                        <p className="text-xs text-slate-400 dark:text-slate-500 sm:hidden">{txn.type}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 pr-4 hidden sm:table-cell">
                                                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{txn.type}</span>
                                            </td>
                                            <td className="py-3 pr-4">
                                                <span className={cn(
                                                    "text-sm font-semibold",
                                                    txn.amount > 0
                                                        ? "text-emerald-600 dark:text-emerald-400"
                                                        : "text-red-500 dark:text-red-400"
                                                )}>
                                                    {txn.amount > 0 ? '+' : ''}{txn.amount < 0 ? '-' : ''}${Math.abs(txn.amount).toLocaleString()}
                                                </span>
                                            </td>
                                            <td className="py-3 pr-4 hidden md:table-cell">
                                                <span className={cn(
                                                    "text-xs font-medium px-2.5 py-1 rounded-full capitalize",
                                                    txn.status === 'completed' && "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
                                                    txn.status === 'pending' && "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400",
                                                    txn.status === 'processing' && "bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400",
                                                )}>
                                                    {txn.status}
                                                </span>
                                            </td>
                                            <td className="py-3 hidden lg:table-cell">
                                                <span className="text-xs text-slate-400 dark:text-slate-500">{txn.time}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </Card>

                {/* Alerts & Quick Stats — 1/3 */}
                <div className="flex flex-col gap-6">
                    {/* Alerts */}
                    <Card delay={0.35}>
                        <CardHeader title="System Alerts" subtitle="Requires attention" />
                        <div className="px-5 pb-5 space-y-3">
                            {alertsList.map((alert, i) => (
                                <div
                                    key={i}
                                    className={cn(
                                        "flex items-start gap-3 p-3 rounded-xl border transition-colors cursor-pointer hover:shadow-sm",
                                        alert.type === 'warning' && "bg-amber-50/50 border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/20",
                                        alert.type === 'critical' && "bg-red-50/50 border-red-100 dark:bg-red-900/10 dark:border-red-900/20",
                                        alert.type === 'info' && "bg-sky-50/50 border-sky-100 dark:bg-sky-900/10 dark:border-sky-900/20",
                                        alert.type === 'success' && "bg-emerald-50/50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/20",
                                    )}
                                >
                                    <div className={cn(
                                        "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5",
                                        alert.type === 'warning' && "bg-amber-100 dark:bg-amber-900/30",
                                        alert.type === 'critical' && "bg-red-100 dark:bg-red-900/30",
                                        alert.type === 'info' && "bg-sky-100 dark:bg-sky-900/30",
                                        alert.type === 'success' && "bg-emerald-100 dark:bg-emerald-900/30",
                                    )}>
                                        {alert.type === 'warning' && <AlertTriangle size={14} className="text-amber-600 dark:text-amber-400" />}
                                        {alert.type === 'critical' && <AlertTriangle size={14} className="text-red-600 dark:text-red-400" />}
                                        {alert.type === 'info' && <Clock size={14} className="text-sky-600 dark:text-sky-400" />}
                                        {alert.type === 'success' && <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-relaxed">{alert.message}</p>
                                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{alert.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Quick Stats */}
                    <Card delay={0.4}>
                        <CardHeader title="Quick Stats" subtitle="Today's overview" />
                        <div className="px-5 pb-5 space-y-3">
                            {[
                                { label: 'Today\'s Transactions', value: '12,847', icon: <Activity size={16} />, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                                { label: 'Active Sessions', value: '3,291', icon: <Globe size={16} />, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                                { label: 'Pending KYC', value: '47', icon: <ShieldCheck size={16} />, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                                { label: 'Failed Transactions', value: '23', icon: <AlertTriangle size={16} />, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' },
                            ].map((stat, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50/50 dark:bg-neutral-800/30 border border-slate-100 dark:border-neutral-800 hover:bg-slate-100/50 dark:hover:bg-neutral-800/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", stat.bg)}>
                                            <span className={stat.color}>{stat.icon}</span>
                                        </div>
                                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{stat.label}</span>
                                    </div>
                                    <span className="text-sm font-bold text-slate-800 dark:text-white">{stat.value}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            {/* Row 5: Branch Performance */}
            <Card delay={0.45}>
                <CardHeader title="Branch Performance" subtitle="Target achievement % for Q4 2025" />
                <div className="px-5 pb-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {branchPerformanceData.map((branch, i) => (
                            <div
                                key={branch.branch}
                                className="flex flex-col items-center p-4 rounded-xl bg-slate-50/50 dark:bg-neutral-800/30 border border-slate-100 dark:border-neutral-800"
                            >
                                <div className="relative w-20 h-20 mb-3">
                                    <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                                        <path
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                            className="text-slate-100 dark:text-neutral-700"
                                        />
                                        <path
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            fill="none"
                                            stroke={branch.fill}
                                            strokeWidth="3"
                                            strokeDasharray={`${branch.achieved}, 100`}
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-sm font-bold text-slate-800 dark:text-white">{branch.achieved}%</span>
                                    </div>
                                </div>
                                <span className="text-xs font-semibold text-slate-800 dark:text-white text-center">{branch.branch}</span>
                                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">Target: {branch.target}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
        </div>
    );
}
