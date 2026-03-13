import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, RotateCcw, Box, CheckCircle2, ChevronDown, User, FileText, ArrowDownRight } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { ProcessReturn } from './ProcessReturn';

const returnRequests = [
    { id: 'RTN-994', order: 'ORD-1025', customer: 'Diana Prince', item: 'Nike Air Max Pro', reason: 'Size too small', status: 'Pending Inspection', date: 'Oct 25', rma: 'RMA-45129' },
    { id: 'RTN-993', order: 'ORD-0914', customer: 'Bruce Wayne', item: 'Apple iPad Air', reason: 'Defective screen', status: 'Approved', date: 'Oct 23', rma: 'RMA-45118' },
    { id: 'RTN-992', order: 'ORD-0877', customer: 'Clark Kent', item: 'Men\'s Winter Jacket', reason: 'Changed mind', status: 'Restocked', date: 'Oct 20', rma: 'RMA-45009' },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function ReturnManagement() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedReturn, setSelectedReturn] = useState<any>(null);

    if (selectedReturn) {
        return <ProcessReturn returnRequest={selectedReturn} onBack={() => setSelectedReturn(null)} />;
    }

    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Return Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Reverse logistics, RMA processing, and restock tracking.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-800">
                        RMA Settings
                    </Button>
                </div>
            </motion.div>

            {/* Cards */}
            <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={containerVariants}>
                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 p-6 rounded-[1.5rem] shadow-sm transition-all flex flex-col justify-center">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4"><Box size={24} /></div>
                    <p className="text-sm font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest mb-1">Awaiting Inspection</p>
                    <h3 className="text-4xl font-black text-amber-700 dark:text-amber-300"><CountUp to={45} /></h3>
                </motion.div>

                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 p-6 rounded-[1.5rem] shadow-sm transition-all flex flex-col justify-center">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4"><CheckCircle2 size={24} /></div>
                    <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-1">Items Restocked</p>
                    <h3 className="text-4xl font-black text-emerald-700 dark:text-emerald-300"><CountUp to={128} /></h3>
                </motion.div>

                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 p-6 rounded-[1.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all">
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center"><RotateCcw size={24} /></div>
                        <span className="flex items-center gap-1 text-rose-600 text-xs font-bold px-2 py-1 rounded bg-rose-50 dark:bg-rose-500/10"><ArrowDownRight size={14} /> 2.1% rate</span>
                    </div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Return Value</p>
                    <h3 className="text-3xl font-black text-slate-900 dark:text-white">$<CountUp to={14250} />.00</h3>
                </motion.div>
            </motion.div>

            {/* List */}
            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none transition-all overflow-hidden flex flex-col">
                <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Active Requests</h3>
                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input type="text" placeholder="Search RMA, Order ID..." className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left whitespace-nowrap">
                        <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                            <tr>
                                <th className="px-6 py-4">Return ID / Order</th>
                                <th className="px-6 py-4">Customer & Item</th>
                                <th className="px-6 py-4">Reason</th>
                                <th className="px-6 py-4">RMA Status</th>
                                <th className="px-6 py-4 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                            {returnRequests.map((req) => (
                                <tr key={req.id} className="hover:bg-slate-50/50 dark:hover:bg-neutral-900/30 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors cursor-pointer">{req.id}</span>
                                            <span className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-1"><FileText size={12} /> {req.order}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5"><User size={14} className="text-slate-400" /> {req.customer}</span>
                                            <span className="text-sm text-slate-500 mt-0.5">{req.item}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300 font-medium">{req.reason}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1 items-start">
                                            <span className={cn("px-2.5 py-1 text-[10px] uppercase font-bold tracking-widest rounded-lg border",
                                                req.status === 'Restocked' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" :
                                                    req.status === 'Approved' ? "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20" :
                                                        "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20"
                                            )}>{req.status}</span>
                                            <span className="text-xs font-mono text-slate-400">{req.rma}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setSelectedReturn(req)}
                                            className="text-slate-500 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 dark:bg-neutral-900 dark:hover:bg-blue-900/20 shadow-sm font-bold tracking-wider text-xs h-8"
                                        >
                                            Process Return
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
