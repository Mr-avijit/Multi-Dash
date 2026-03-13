import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Download, ArrowUpRight, ArrowDownRight, CreditCard, ChevronLeft, ChevronRight, MoreHorizontal, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const allTransactions = [
    { id: 'TXN-001', customer: 'Alice Johnson', amount: 150.00, status: 'Success', date: 'Oct 24, 2023', method: 'Stripe', type: 'Credit' },
    { id: 'TXN-002', customer: 'Bob Smith', amount: 89.50, status: 'Pending', date: 'Oct 24, 2023', method: 'PayPal', type: 'Credit' },
    { id: 'TXN-003', customer: 'Charlie Brown', amount: 250.00, status: 'Failed', date: 'Oct 23, 2023', method: 'Bank Card', type: 'Credit' },
    { id: 'TXN-004', customer: 'Diana Prince', amount: 45.00, status: 'Success', date: 'Oct 23, 2023', method: 'Crypto', type: 'Credit' },
    { id: 'TXN-005', customer: 'Evan Wright', amount: 1200.00, status: 'Success', date: 'Oct 22, 2023', method: 'Stripe', type: 'Credit' },
    { id: 'TXN-006', customer: 'Fiona G.', amount: -45.00, status: 'Success', date: 'Oct 22, 2023', method: 'PayPal', type: 'Refund' },
    { id: 'TXN-007', customer: 'George M.', amount: 85.00, status: 'Success', date: 'Oct 21, 2023', method: 'Bank Card', type: 'Credit' },
];

const txChartData = [
    { name: '08:00', volume: 1540 },
    { name: '10:00', volume: 2820 },
    { name: '12:00', volume: 3150 },
    { name: '14:00', volume: 1680 },
    { name: '16:00', volume: 4540 },
    { name: '18:00', volume: 3200 },
    { name: '20:00', volume: 1850 },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function Transactions({ onNavigate }: { onNavigate?: (view: string) => void }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const filtered = allTransactions.filter(t =>
        t.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginated = filtered.slice(startIndex, startIndex + itemsPerPage);

    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Transactions</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Review all recent and historical payment transactions.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="hidden sm:flex border-slate-200 dark:border-neutral-800">
                        <Download size={16} className="mr-2" />
                        <span>Export CSV</span>
                    </Button>
                </div>
            </motion.div>

            {/* Quick Chart */}
            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2"><CreditCard size={20} className="text-blue-500" /> Today's Volume</h3>
                    </div>
                    <div className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">$18,780.00</div>
                </div>
                <div className="h-[120px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={txChartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                            <Area type="monotone" dataKey="volume" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorVol)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            {/* Table */}
            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none transition-all duration-300 overflow-hidden flex flex-col">
                <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20">
                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search Txn ID, Customer..."
                            value={searchTerm}
                            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                            className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-700"><Filter size={16} className="mr-2" /> Filter</Button>
                </div>

                <div className="overflow-x-auto min-h-[300px]">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                            <tr>
                                <th className="px-6 py-4">Transaction ID</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Method & Date</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 relative">
                            <AnimatePresence mode="popLayout">
                                {paginated.map((t, i) => (
                                    <motion.tr
                                        key={t.id}
                                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                        className="hover:bg-slate-50 dark:hover:bg-neutral-900/30 transition-colors group"
                                    >
                                        <td className="px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">{t.id}</td>
                                        <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{t.customer}</td>
                                        <td className="px-6 py-4">
                                            <div className={cn("text-sm font-bold flex items-center gap-1", t.amount > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
                                                {t.amount > 0 ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
                                                ${Math.abs(t.amount).toFixed(2)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{t.method}</span>
                                                <span className="text-xs text-slate-500">{t.date}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={cn(
                                                "px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-lg border flex items-center gap-1 w-max",
                                                t.status === 'Success' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400" :
                                                    t.status === 'Pending' ? "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400" :
                                                        "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400"
                                            )}>
                                                {t.status === 'Success' ? <CheckCircle size={12} /> : t.status === 'Pending' ? <Clock size={12} /> : null}
                                                {t.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center text-slate-400 group-hover:text-blue-600 cursor-pointer">
                                            <MoreHorizontal size={18} className="mx-auto" />
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-4 border-t border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                        Showing <span className="font-semibold text-slate-900 dark:text-white">{filtered.length > 0 ? startIndex + 1 : 0}</span> to <span className="font-semibold text-slate-900 dark:text-white">{Math.min(startIndex + itemsPerPage, filtered.length)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="h-8 shadow-sm">
                            <ChevronLeft size={16} className="mr-1" /> Prev
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0} className="h-8 shadow-sm">
                            Next <ChevronRight size={16} className="ml-1" />
                        </Button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
