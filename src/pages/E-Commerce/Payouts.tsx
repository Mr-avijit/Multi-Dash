import React from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, Clock, Calendar, Download, Building, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import CountUp from '@/components/ui/count-up';

const payoutsList = [
    { id: 'po_1NkqL2', amount: 45200.50, status: 'Completed', date: 'Expected Oct 25, 2023', method: 'Bank Account ****4321' },
    { id: 'po_1NjqL5', amount: 32100.00, status: 'In Transit', date: 'Expected Oct 26, 2023', method: 'Bank Account ****4321' },
    { id: 'po_1NhqM8', amount: 15450.75, status: 'Completed', date: 'Oct 23, 2023', method: 'Bank Account ****4321' },
    { id: 'po_1NgqP1', amount: 42100.25, status: 'Completed', date: 'Oct 20, 2023', method: 'Bank Account ****9876' },
];

const payoutChartData = [
    { name: '10/20', amount: 42100 },
    { name: '10/21', amount: 15450 },
    { name: '10/22', amount: 32100 },
    { name: '10/23', amount: 45200 },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function Payouts() {
    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Payouts</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage external transfers to your connected bank accounts.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="hidden sm:flex border-slate-200 dark:border-neutral-800">
                        <Download size={16} className="mr-2" /> Export
                    </Button>
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        <Calendar size={16} className="mr-2" /> Payout Settings
                    </Button>
                </div>
            </motion.div>

            {/* Balances */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div variants={itemVariants} className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-[1.5rem] shadow-xl shadow-emerald-500/20 text-white transition-all duration-300 flex flex-col justify-between relative overflow-hidden h-full">
                    <div className="absolute top-0 right-0 p-6 opacity-10"><Building size={120} /></div>
                    <div className="relative z-10 space-y-2 mb-4">
                        <div className="flex items-center gap-2 mb-4 text-emerald-100 font-medium">
                            <Clock size={16} /> Next Payout
                        </div>
                        <p className="text-emerald-100 text-sm font-medium uppercase tracking-widest text-[10px] mb-1">Available to deposit</p>
                        <h2 className="text-4xl font-bold">$<CountUp to={45200} />.50</h2>
                        <p className="text-sm font-medium text-emerald-100 bg-emerald-700/30 px-3 py-1.5 rounded-lg border border-emerald-400/30 inline-block mt-2">Expected Oct 25, 2023</p>
                    </div>
                    <div className="relative z-10 pt-4 border-t border-emerald-400/30">
                        <p className="text-xs text-emerald-100 font-medium">Bank Account: Chase ****4321</p>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Destinations</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Transferred over the last 7 days</p>
                        </div>
                    </div>
                    <div className="h-[180px] w-full mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={payoutChartData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorPayout" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" dark:stroke="#333" />
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                                <Area type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorPayout)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* List */}
            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none transition-all duration-300 overflow-hidden flex flex-col">
                <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/20">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Transfer History</h3>
                    <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 shadow-sm text-xs font-semibold h-8 h-[28px]">View All</Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left whitespace-nowrap">
                        <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                            <tr>
                                <th className="px-6 py-4">Transfer ID</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Status & ETA</th>
                                <th className="px-6 py-4">Destination</th>
                                <th className="px-6 py-4 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                            {payoutsList.map((po) => (
                                <motion.tr key={po.id} whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }} className="group">
                                    <td className="px-6 py-4 text-sm font-bold text-blue-600 dark:text-blue-400 cursor-pointer">{po.id}</td>
                                    <td className="px-6 py-4 text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                                        <ArrowUpRight size={14} className="opacity-50" /> ${po.amount.toFixed(2)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1 items-start">
                                            <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border ${po.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' :
                                                    'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20'
                                                }`}>{po.status}</span>
                                            <span className="text-xs text-slate-500 dark:text-slate-400">{po.date}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-400"><Building size={14} /></div>
                                            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{po.method}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-900 dark:hover:text-white uppercase text-xs font-bold tracking-wider rounded-lg h-7">Details</Button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </motion.div>
    );
}
