import React from 'react';
import { motion } from 'motion/react';
import { Wallet, ArrowDownRight, ArrowUpRight, Plus, Download, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import CountUp from '@/components/ui/count-up';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const transactions = [
    { id: '#TRX-001', user: 'Alice Johnson', type: 'Credit', amount: '+$150.00', date: 'Oct 24, 2023 14:00', status: 'Completed' },
    { id: '#TRX-002', user: 'Bob Smith', type: 'Debit', amount: '-$42.50', date: 'Oct 23, 2023 10:30', status: 'Completed' },
    { id: '#TRX-003', user: 'Charlie Brown', type: 'Credit', amount: '+$200.00', date: 'Oct 22, 2023 09:15', status: 'Pending' },
    { id: '#TRX-004', user: 'Diana Prince', type: 'Refund', amount: '+$89.00', date: 'Oct 21, 2023 16:45', status: 'Completed' },
    { id: '#TRX-005', user: 'Evan Wright', type: 'Debit', amount: '-$120.00', date: 'Oct 20, 2023 11:20', status: 'Failed' },
];

const walletActivityData = [
    { name: 'Mon', credit: 400, debit: 240 },
    { name: 'Tue', credit: 300, debit: 139 },
    { name: 'Wed', credit: 200, debit: 380 },
    { name: 'Thu', credit: 278, debit: 390 },
    { name: 'Fri', credit: 189, debit: 480 },
    { name: 'Sat', credit: 239, debit: 380 },
    { name: 'Sun', credit: 349, debit: 430 },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
};

export function CustomerWallet() {
    return (
        <motion.div className="space-y-6 pb-10" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Customer Wallets</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Track store credits and wallet balances.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-800">
                        <Download size={16} className="mr-2" /> Export
                    </Button>
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        <Plus size={16} className="mr-2" /> Add Funds
                    </Button>
                </div>
            </motion.div>

            <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6" variants={containerVariants}>
                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[1.5rem] shadow-xl shadow-blue-500/30 text-white relative overflow-hidden flex flex-col justify-center">
                    <div className="absolute top-0 right-0 p-6 opacity-10"><Wallet size={120} /></div>
                    <div className="relative z-10">
                        <p className="text-blue-100 text-sm font-medium mb-1">Total Wallet Liability</p>
                        <h2 className="text-4xl font-bold mb-6"><CountUp to={45280.5} prefix="$" decimals={2} /></h2>
                        <div className="flex gap-4">
                            <div className="bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                                <p className="text-xs text-blue-200">Active Wallets</p>
                                <p className="font-semibold text-lg">1,245</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none flex flex-col justify-center">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-100 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 transition-colors">
                            <RefreshCcw size={24} className="text-blue-500 mb-2" />
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Issue Refund</span>
                        </button>
                        <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-100 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 transition-colors">
                            <Wallet size={24} className="text-emerald-500 mb-2" />
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Grant Credit</span>
                        </button>
                    </div>
                </motion.div>
            </motion.div>

            {/* Chart */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Wallet Activity</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Credits vs Debits flow</p>
                    </div>
                </div>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={walletActivityData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barSize={12} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" dark:stroke="#333" />
                            <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                itemStyle={{ fontWeight: 500 }}
                            />
                            <Bar dataKey="credit" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="debit" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white dark:bg-black rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/20">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h3>
                    <Button variant="ghost" size="sm" className="text-blue-600">View All</Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 dark:bg-neutral-900/50 text-left text-xs font-semibold text-slate-500 uppercase">
                            <tr>
                                <th className="px-6 py-4">Transaction ID</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                            {transactions.map(tx => (
                                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-neutral-900/30 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{tx.id}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{tx.user}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                                            {tx.type === 'Credit' || tx.type === 'Refund' ? <ArrowDownRight size={14} className="text-emerald-500" /> : <ArrowUpRight size={14} className="text-rose-500" />}
                                            {tx.type}
                                        </span>
                                    </td>
                                    <td className={cn("px-6 py-4 text-sm font-bold", tx.amount.startsWith('+') ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>{tx.amount}</td>
                                    <td className="px-6 py-4 text-sm text-slate-500">{tx.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full",
                                            tx.status === 'Completed' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400" :
                                                tx.status === 'Pending' ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400" :
                                                    "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400"
                                        )}>{tx.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </motion.div>
    );
}
