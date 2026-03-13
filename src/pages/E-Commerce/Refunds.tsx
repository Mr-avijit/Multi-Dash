import React from 'react';
import { motion } from 'motion/react';
import { RefreshCw, Search, Filter, AlertTriangle, ArrowDownRight, User } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import CountUp from '@/components/ui/count-up';

const refundData = [
    { id: 'REF-010', order: 'ORD-9883', customer: 'Diana Prince', amount: 154.50, status: 'Processing', reason: 'Defective item', date: '2 hrs ago' },
    { id: 'REF-009', order: 'ORD-9821', customer: 'Bruce Wayne', amount: 2899.99, status: 'Approved', reason: 'Customer requested cancellation', date: '5 hrs ago' },
    { id: 'REF-008', order: 'ORD-9750', customer: 'Clark Kent', amount: 89.00, status: 'Completed', reason: 'Item not as described', date: '1 day ago' },
    { id: 'REF-007', order: 'ORD-9711', customer: 'Barry Allen', amount: 45.00, status: 'Denied', reason: 'Outside return window', date: '2 days ago' },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function Refunds() {
    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Refunds</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage return requests, chargebacks, and financial reversals.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-800">
                        <RefreshCw size={16} className="mr-2" /> Sync Data
                    </Button>
                </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={containerVariants}>
                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex items-center gap-4 group">
                    <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/10 text-amber-500 transition-transform duration-300 group-hover:scale-110 shadow-sm"><RefreshCw size={28} /></div>
                    <div><p className="text-sm font-medium text-slate-500 uppercase tracking-widest text-[10px]">Pending Approval</p><h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1"><CountUp to={24} /></h3></div>
                </motion.div>
                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex items-center gap-4 group">
                    <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-500/10 text-rose-500 transition-transform duration-300 group-hover:scale-110 shadow-sm"><AlertTriangle size={28} /></div>
                    <div><p className="text-sm font-medium text-slate-500 uppercase tracking-widest text-[10px]">Disputes/Chargebacks</p><h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1"><CountUp to={5} /></h3></div>
                </motion.div>
                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-gradient-to-br from-rose-500 to-pink-600 p-6 rounded-[1.5rem] shadow-xl shadow-rose-500/20 text-white transition-all duration-300 flex items-center gap-4 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-6 opacity-10"><ArrowDownRight size={80} /></div>
                    <div className="relative z-10">
                        <p className="text-sm font-medium text-rose-100 uppercase tracking-widest text-[10px] mb-1">Total Refunded (30d)</p>
                        <h3 className="text-3xl font-bold mt-1">$<CountUp to={12450} />.00</h3>
                    </div>
                </motion.div>
            </motion.div>

            {/* List */}
            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none transition-all duration-300 overflow-hidden flex flex-col">
                <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20">
                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input type="text" placeholder="Search Refund ID..." className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm" />
                    </div>
                    <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-700"><Filter size={16} className="mr-2" /> Filter</Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left whitespace-nowrap">
                        <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                            <tr>
                                <th className="px-6 py-4">Refund ID</th>
                                <th className="px-6 py-4">Customer Info</th>
                                <th className="px-6 py-4">Reason</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Status & Time</th>
                                <th className="px-6 py-4 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                            {refundData.map((ref) => (
                                <motion.tr key={ref.id} whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }} className="group">
                                    <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white cursor-pointer group-hover:text-blue-600 transition-colors">{ref.id}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-slate-100 dark:bg-neutral-800 rounded-full text-slate-400"><User size={16} /></div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{ref.customer}</span>
                                                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Order: <span className="text-blue-500 cursor-pointer">{ref.order}</span></span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4"><span className="text-sm text-slate-600 dark:text-slate-300 font-medium truncate max-w-[200px] block">{ref.reason}</span></td>
                                    <td className="px-6 py-4 text-sm font-bold text-rose-600 dark:text-rose-400">-${ref.amount.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1 items-start">
                                            <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border ${ref.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' :
                                                    ref.status === 'Processing' ? 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20' :
                                                        ref.status === 'Approved' ? 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20' :
                                                            'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20'
                                                }`}>{ref.status}</span>
                                            <span className="text-xs text-slate-400">{ref.date}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 uppercase text-xs font-bold tracking-wider rounded-lg h-7">Review</Button>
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
