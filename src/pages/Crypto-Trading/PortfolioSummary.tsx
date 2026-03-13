import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
    TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight,
    PieChart as PieChartIcon, Activity, Plus, ArrowRightLeft, Download,
    MoreHorizontal, History
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import CountUp from '@/components/ui/count-up';

const portfolioPerformance = [
    { date: 'Jan 1', value: 120000 },
    { date: 'Jan 5', value: 125000 },
    { date: 'Jan 10', value: 122000 },
    { date: 'Jan 15', value: 130000 },
    { date: 'Jan 20', value: 128000 },
    { date: 'Jan 25', value: 135000 },
    { date: 'Jan 30', value: 140000 },
    { date: 'Feb 5', value: 138000 },
    { date: 'Feb 10', value: 145000 },
    { date: 'Feb 15', value: 142000 },
    { date: 'Feb 20', value: 148000 },
    { date: 'Feb 25', value: 143114 },
];

const assetAllocation = [
    { name: 'Bitcoin', symbol: 'BTC', value: 65450, color: '#F7931A' },
    { name: 'Ethereum', symbol: 'ETH', value: 42300, color: '#627EEA' },
    { name: 'Solana', symbol: 'SOL', value: 18500, color: '#14F195' },
    { name: 'USDT', symbol: 'USDT', value: 10000, color: '#26A17B' },
    { name: 'Others', symbol: 'ALT', value: 6864, color: '#8884d8' },
];

const yourAssets = [
    { id: '1', name: 'Bitcoin', symbol: 'BTC', balance: '1.025', price: '$64,230.50', value: 65836.26, return: '+45.2%', isUp: true, allocation: 46, image: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=029' },
    { id: '2', name: 'Ethereum', symbol: 'ETH', balance: '12.45', price: '$3,420.20', value: 42581.49, return: '+12.5%', isUp: true, allocation: 30, image: 'https://cryptologos.cc/logos/ethereum-eth-logo.png?v=029' },
    { id: '3', name: 'Solana', symbol: 'SOL', balance: '128.5', price: '$145.80', value: 18735.30, return: '+125.4%', isUp: true, allocation: 13, image: 'https://cryptologos.cc/logos/solana-sol-logo.png?v=029' },
    { id: '4', name: 'Tether', symbol: 'USDT', balance: '10,000', price: '$1.00', value: 10000.00, return: '0.0%', isUp: true, allocation: 7, image: 'https://cryptologos.cc/logos/tether-usdt-logo.png?v=029' },
    { id: '5', name: 'Chainlink', symbol: 'LINK', balance: '150.0', price: '$18.50', value: 2775.00, return: '-5.2%', isUp: false, allocation: 2, image: 'https://cryptologos.cc/logos/chainlink-link-logo.png?v=029' },
    { id: '6', name: 'Polkadot', symbol: 'DOT', balance: '450.0', price: '$7.80', value: 3510.00, return: '-12.4%', isUp: false, allocation: 2, image: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.png?v=029' },
];

const recentTransactions = [
    { id: 'tx1', type: 'Buy', asset: 'BTC', amount: '+0.15 BTC', value: '$9,634.50', status: 'Completed', date: 'Today, 14:30', icon: Plus, color: 'text-green-500 bg-green-50 dark:bg-green-500/10' },
    { id: 'tx2', type: 'Swap', asset: 'ETH → SOL', amount: '2 ETH', value: '$6,840.40', status: 'Completed', date: 'Yesterday, 09:15', icon: ArrowRightLeft, color: 'text-blue-500 bg-blue-50 dark:bg-blue-500/10' },
    { id: 'tx3', type: 'Withdraw', asset: 'USDT', amount: '-5,000 USDT', value: '$5,000.00', status: 'Pending', date: 'Feb 24, 18:45', icon: ArrowUpRight, color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10' },
    { id: 'tx4', type: 'Deposit', asset: 'USD', amount: '+$10,000', value: '$10,000.00', status: 'Completed', date: 'Feb 22, 11:20', icon: Download, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' },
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
            <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 p-4 rounded-2xl shadow-xl">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">{label}</p>
                <p className="text-slate-900 dark:text-white font-black text-lg">
                    ${payload[0].value.toLocaleString()}
                </p>
            </div>
        );
    }
    return null;
};

export function PortfolioSummary() {
    const [timeRange, setTimeRange] = useState('1M');
    const totalBalance = 143114.70;
    const totalProfit = 24530.20;

    return (
        <motion.div
            className="space-y-6 pb-10 pt-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Portfolio Summary</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Detailed breakdown of your crypto assets and performance.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 px-5 py-2.5 rounded-xl font-bold shadow-sm transition-all text-sm">
                        <Download size={16} />
                        Statement
                    </button>
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-md shadow-blue-500/20 transition-all text-sm">
                        <Plus size={16} />
                        Buy / Add
                    </button>
                </div>
            </div>

            {/* Top Value Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main Balance Card */}
                <motion.div
                    variants={itemVariants}
                    className="lg:col-span-2 relative overflow-hidden p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 group"
                >
                    {/* Ambient Glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none group-hover:bg-blue-500/10 dark:group-hover:bg-blue-500/20 transition-colors duration-500"></div>

                    <div className="flex flex-col h-full justify-between relative z-10">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 font-bold text-sm tracking-wide uppercase mb-2">Current Portfolio Value</p>
                                <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight flex items-baseline">
                                    <span className="text-slate-400 dark:text-slate-500 mr-1">$</span>
                                    <CountUp to={totalBalance} decimals={2} />
                                </h2>
                            </div>
                            <div className="p-4 bg-slate-50 dark:bg-neutral-900 rounded-2xl">
                                <Wallet className="text-blue-500" size={28} />
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-6">
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">Total Profit / Loss</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-xl font-bold text-green-500 dark:text-green-400">+$24,530.20</span>
                                    <span className="flex items-center text-xs font-bold px-2 py-0.5 rounded-md bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400">
                                        <TrendingUp size={12} className="mr-0.5" />
                                        +20.4%
                                    </span>
                                </div>
                            </div>
                            <div className="w-px h-10 bg-slate-200 dark:bg-neutral-800 hidden md:block"></div>
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">24h Change</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-lg font-bold text-slate-900 dark:text-white">+$5,840.50</span>
                                    <span className="flex items-center text-xs font-bold px-2 py-0.5 rounded-md bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400">
                                        <TrendingUp size={12} className="mr-0.5" />
                                        +4.2%
                                    </span>
                                </div>
                            </div>
                            <div className="w-px h-10 bg-slate-200 dark:bg-neutral-800 hidden md:block"></div>
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">Best Performer</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-lg font-bold text-slate-900 dark:text-white">SOL</span>
                                    <span className="text-green-500 dark:text-green-400 text-sm font-bold">+125.4%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Allocation Donut */}
                <motion.div
                    variants={itemVariants}
                    className="relative overflow-hidden p-6 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 flex flex-col items-center"
                >
                    <div className="w-full flex justify-between items-center mb-2">
                        <h3 className="font-bold text-slate-900 dark:text-white">Allocation</h3>
                        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                            <MoreHorizontal size={20} />
                        </button>
                    </div>
                    <div className="w-full h-44 relative mb-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={assetAllocation}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {assetAllocation.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value: number) => `$${value.toLocaleString()}`}
                                    itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                                    contentStyle={{ backgroundColor: '#171717', border: 'none', borderRadius: '12px', padding: '10px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Assets</span>
                            <span className="text-xl font-black text-slate-900 dark:text-white">5</span>
                        </div>
                    </div>
                    <div className="w-full flex flex-col gap-2">
                        {assetAllocation.slice(0, 3).map((asset, i) => (
                            <div key={i} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: asset.color }}></div>
                                    <span className="font-semibold text-slate-700 dark:text-slate-300">{asset.symbol}</span>
                                </div>
                                <span className="font-bold text-slate-900 dark:text-white">{((asset.value / totalBalance) * 100).toFixed(1)}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Left Column: Performance Chart & Assets List */}
                <div className="xl:col-span-2 space-y-6">

                    {/* Performance Chart */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden">
                        {/* Background blur */}
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 relative z-10">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Performance History</h3>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total value over time</p>
                            </div>
                            <div className="flex bg-slate-100 dark:bg-neutral-900 p-1 rounded-xl w-full sm:w-auto overflow-x-auto no-scrollbar">
                                {['1W', '1M', '3M', '1Y', 'ALL'].map((time) => (
                                    <button
                                        key={time}
                                        onClick={() => setTimeRange(time)}
                                        className={cn(
                                            "px-4 py-1.5 text-xs font-bold rounded-lg transition-all flex-1 sm:flex-none",
                                            timeRange === time
                                                ? "bg-white dark:bg-[#1e1e1e] text-slate-900 dark:text-white shadow-sm"
                                                : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                                        )}
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={portfolioPerformance} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="stroke-slate-200 dark:stroke-neutral-800/50" />
                                    <XAxis
                                        dataKey="date"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                                        tickFormatter={(value) => `$${value / 1000}k`}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Area
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#3b82f6"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorValue)"
                                        activeDot={{ r: 6, strokeWidth: 0, fill: '#3b82f6' }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Your Assets Table - Refined */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-100 dark:border-neutral-800/80 flex justify-between items-center bg-slate-50/50 dark:bg-[#0c0c0c]">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <PieChartIcon size={20} className="text-blue-500" />
                                Your Assets ({yourAssets.length})
                            </h3>
                            <button className="text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">View All</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50/80 dark:bg-neutral-900/40">
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap">Asset</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap text-right">Balance</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap text-right">Value (USD)</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap text-right hidden sm:table-cell">Return</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap hidden lg:table-cell">Allocation</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-neutral-800/60">
                                    {yourAssets.map((asset) => (
                                        <tr key={asset.id} className="hover:bg-slate-50 dark:hover:bg-neutral-900/40 transition-colors group cursor-pointer">
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <img src={asset.image} alt={asset.name} className="w-8 h-8 rounded-full shadow-sm" />
                                                    <div>
                                                        <span className="font-bold text-slate-900 dark:text-white block">{asset.name}</span>
                                                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{asset.price}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <span className="font-bold text-slate-900 dark:text-white block">{asset.balance}</span>
                                                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{asset.symbol}</span>
                                            </td>
                                            <td className="px-6 py-5 text-right font-black text-slate-900 dark:text-white whitespace-nowrap">
                                                ${asset.value.toLocaleString()}
                                            </td>
                                            <td className="px-6 py-5 text-right hidden sm:table-cell">
                                                <span className={cn(
                                                    "font-bold text-sm flex items-center justify-end px-2 py-1 rounded-lg inline-flex",
                                                    asset.isUp ? "text-green-600 bg-green-50 dark:bg-green-500/10 dark:text-green-400" :
                                                        asset.return === '0.0%' ? "text-slate-600 bg-slate-50 dark:bg-slate-800 dark:text-slate-400" :
                                                            "text-red-600 bg-red-50 dark:bg-red-500/10 dark:text-red-400"
                                                )}>
                                                    {asset.isUp && asset.return !== '0.0%' ? <ArrowUpRight size={14} className="mr-0.5" /> :
                                                        !asset.isUp && asset.return !== '0.0%' ? <ArrowDownRight size={14} className="mr-0.5" /> : null}
                                                    {asset.return}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 hidden lg:table-cell">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300 w-8">{asset.allocation}%</span>
                                                    <div className="w-24 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <motion.div
                                                            className="h-full bg-blue-500"
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${asset.allocation}%` }}
                                                            transition={{ duration: 1, ease: "easeOut" }}
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: Recent Transactions */}
                <motion.div variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden flex flex-col h-full">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <History size={20} className="text-blue-500" />
                            Transactions
                        </h3>
                        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1">
                            <MoreHorizontal size={20} />
                        </button>
                    </div>

                    <div className="space-y-5 flex-1">
                        {recentTransactions.map((tx) => (
                            <div key={tx.id} className="flex items-center justify-between group cursor-pointer p-2 -mx-2 rounded-xl hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={cn("p-3 rounded-2xl transition-transform group-hover:scale-110", tx.color)}>
                                        <tx.icon size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white text-sm">{tx.type} {tx.asset}</h4>
                                        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{tx.date}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={cn(
                                        "block font-bold text-sm",
                                        tx.amount.startsWith('+') ? "text-green-500" : tx.amount.startsWith('-') ? "text-slate-900 dark:text-white" : "text-slate-900 dark:text-white"
                                    )}>{tx.amount}</span>
                                    <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{tx.value}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-6 py-3.5 rounded-xl border-2 border-slate-100 dark:border-neutral-800 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 transition-colors">
                        View All History
                    </button>
                </motion.div>

            </div>
        </motion.div>
    );
}
