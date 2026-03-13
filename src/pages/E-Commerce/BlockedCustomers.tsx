import React from 'react';
import { motion } from 'motion/react';
import { ShieldBan, Search, UserX, Unlock, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const blockedUsers = [
    { id: 1, name: 'John Doe', email: 'spammer21@gmail.com', reason: 'Multiple fraudulent payment attempts', date: 'Oct 20, 2023' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@fraud.com', reason: 'Abusive language in support tickets', date: 'Oct 15, 2023' },
    { id: 3, name: 'Mark Wilson', email: 'mark.wilson12@yahoo.com', reason: 'Suspicious IP address patterns', date: 'Sep 28, 2023' },
];

const blockedChartData = [
    { name: 'Jan', count: 2 },
    { name: 'Feb', count: 4 },
    { name: 'Mar', count: 1 },
    { name: 'Apr', count: 8 },
    { name: 'May', count: 5 },
    { name: 'Jun', count: 3 },
    { name: 'Jul', count: 7 },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function BlockedCustomers() {
    return (
        <motion.div className="space-y-6 pb-10" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                        <ShieldBan className="text-rose-500" /> Blocked Customers
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Review and manage restricted accounts.</p>
                </div>
            </motion.div>

            {/* Alert Banner */}
            <motion.div variants={itemVariants} className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 p-4 rounded-xl flex items-start gap-4">
                <AlertTriangle className="text-rose-500 shrink-0 mt-0.5" size={20} />
                <div>
                    <h4 className="font-semibold text-rose-800 dark:text-rose-400 mb-1">Security Notice</h4>
                    <p className="text-sm text-rose-600 dark:text-rose-300">You currently have <strong><CountUp to={14} /></strong> blocked customers. Review these accounts periodically and unblock them if their status changes.</p>
                </div>
            </motion.div>

            {/* Chart */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Block History</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Number of blocked customers over time</p>
                    </div>
                </div>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={blockedChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barSize={24}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" dark:stroke="#333" />
                            <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                itemStyle={{ fontWeight: 500 }}
                            />
                            <Bar dataKey="count" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            {/* Table */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-black rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
                <div className="p-4 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/20">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input type="text" placeholder="Search blocked users..." className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase">
                            <tr>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Reason for Block</th>
                                <th className="px-6 py-4">Blocked Date</th>
                                <th className="px-6 py-4 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                            {blockedUsers.map(user => (
                                <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-neutral-900/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-900/20 text-rose-500 flex items-center justify-center shrink-0">
                                                <UserX size={18} />
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900 dark:text-white">{user.name}</p>
                                                <p className="text-xs text-slate-500">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">{user.reason}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-500">
                                        {user.date}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <Button variant="outline" size="sm" className="border-emerald-200 hover:bg-emerald-50 text-emerald-600 dark:border-emerald-900/30 dark:hover:bg-emerald-900/20 dark:text-emerald-400">
                                            <Unlock size={14} className="mr-1.5" /> Unblock
                                        </Button>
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
