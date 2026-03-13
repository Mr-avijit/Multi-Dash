import React from 'react';
import { motion } from 'motion/react';
import { Package, ShoppingBag, AlertTriangle, RefreshCw, BarChart2, Download } from 'lucide-react';
import { HighlightCard } from '@/components/ui/card-5';
import CountUp from '@/components/ui/count-up';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { SalesCategoryChart } from '@/components/ui/sales-category-chart';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function ProductReports() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Package className="text-amber-500" /> Product Reports
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Catalog performance, stock depletion, and category trends.</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <DateRangePicker onApply={() => { }} />
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-4 rounded-lg">
                        <Download size={16} /> Data Export
                    </Button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HighlightCard
                    title="Active SKUs"
                    description="Total sellable products."
                    metricValue={<CountUp to={4205} />}
                    metricLabel="Across 12 categories"
                    buttonText="Manage"
                    onButtonClick={() => { }}
                    icon={<ShoppingBag className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Low Stock"
                    description="Items below reorder limit."
                    metricValue={<CountUp to={42} />}
                    metricLabel="Critical action needed"
                    buttonText="Review"
                    onButtonClick={() => { }}
                    icon={<AlertTriangle className="h-6 w-6" />}
                    color="rose"
                    className="max-w-none shadow-rose-500/20"
                />
                <HighlightCard
                    title="Avg Return Rate"
                    description="Catalog-wide RMA logic."
                    metricValue={<><CountUp to={3.4} decimals={1} />%</>}
                    metricLabel="-1.2% year over year"
                    buttonText="Return Logs"
                    onButtonClick={() => { }}
                    icon={<RefreshCw className="h-6 w-6" />}
                    color="amber"
                    className="max-w-none shadow-amber-500/20"
                />
                <HighlightCard
                    title="Top Category"
                    description="Highest grossing line."
                    metricValue="Electronics"
                    metricLabel="$145.2K in 30 days"
                    buttonText="Sales Matrix"
                    onButtonClick={() => { }}
                    icon={<BarChart2 className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                <motion.div variants={itemVariants} className="lg:col-span-1 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Gross by Category</h3>
                    <div className="h-[300px]">
                        <SalesCategoryChart />
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Top Performing Assets</h3>
                        <Button variant="ghost" size="sm" className="text-amber-600 dark:text-amber-400">View Catalog</Button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left whitespace-nowrap">
                            <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                                <tr>
                                    <th className="px-4 py-3">Product Name</th>
                                    <th className="px-4 py-3">Units Sold</th>
                                    <th className="px-4 py-3">Revenue</th>
                                    <th className="px-4 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 text-sm">
                                {[
                                    { name: 'Sony WH-1000XM5 Noise Canceling', sold: '1,245', rev: '$345,210', status: 'In Stock' },
                                    { name: 'Apple iPhone 15 Pro Max', sold: '840', rev: '$924,000', status: 'Low Stock' },
                                    { name: 'Samsung Odyssey G9 Monitor', sold: '421', rev: '$485,000', status: 'In Stock' },
                                    { name: 'Logitech MX Master 3S', sold: '2,145', rev: '$210,000', status: 'In Stock' },
                                    { name: 'Keychron Q1 Pro Keyboard', sold: '842', rev: '$168,000', status: 'Out of Stock' },
                                ].map((item, i) => (
                                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-neutral-900/40">
                                        <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">{item.name}</td>
                                        <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-400">{item.sold}</td>
                                        <td className="px-4 py-3 font-black text-emerald-600 dark:text-emerald-400">{item.rev}</td>
                                        <td className="px-4 py-3">
                                            <span className={cn(
                                                "px-2 py-1 text-xs font-bold rounded border",
                                                item.status === 'In Stock' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400" :
                                                    item.status === 'Low Stock' ? "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400" :
                                                        "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400"
                                            )}>{item.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
