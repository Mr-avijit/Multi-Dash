import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, CreditCard, TrendingDown, LayoutList, Target, AlertCircle, Download } from 'lucide-react';
import { HighlightCard } from '@/components/ui/card-5';
import CountUp from '@/components/ui/count-up';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { AnalyticsBarChart } from '@/components/ui/analytics-bar-chart';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function ProfitAndLoss() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Briefcase className="text-emerald-600" /> Profit & Loss
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Gross revenue minus COGS, OPEX, and fees to determine net margins.</p>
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
                    title="Gross Revenue"
                    description="Total top-line sales."
                    metricValue={<>$<CountUp to={324500} /></>}
                    metricLabel="+15.2% vs baseline"
                    buttonText="Sales Ledger"
                    onButtonClick={() => { }}
                    icon={<Target className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Cost of Goods"
                    description="Product acquisition costs."
                    metricValue={<>$<CountUp to={112400} /></>}
                    metricLabel="34% of revenue"
                    buttonText="COGS Logic"
                    onButtonClick={() => { }}
                    icon={<LayoutList className="h-6 w-6" />}
                    color="amber"
                    className="max-w-none shadow-amber-500/20"
                />
                <HighlightCard
                    title="Operating Expenses"
                    description="Software, Ads, Payroll."
                    metricValue={<>$<CountUp to={84200} /></>}
                    metricLabel="25% of revenue"
                    buttonText="Budget"
                    onButtonClick={() => { }}
                    icon={<TrendingDown className="h-6 w-6" />}
                    color="rose"
                    className="max-w-none shadow-rose-500/20"
                />
                <HighlightCard
                    title="Net Profit"
                    description="Final bottom-line earnings."
                    metricValue={<>$<CountUp to={127900} /></>}
                    metricLabel="39% Net Margin"
                    buttonText="Statements"
                    onButtonClick={() => { }}
                    icon={<CreditCard className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20 border-2 border-emerald-500/30"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                <motion.div variants={itemVariants} className="lg:col-span-1 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Profit Margin Trajectory</h3>
                    <div className="h-[300px]">
                        <AnalyticsBarChart />
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">P&L Detailed Breakdown</h3>
                        <Button variant="ghost" size="sm" className="text-emerald-600 dark:text-emerald-400">Download PDF</Button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left whitespace-nowrap">
                            <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                                <tr>
                                    <th className="px-4 py-3">Line Item</th>
                                    <th className="px-4 py-3 text-right">Amount</th>
                                    <th className="px-4 py-3 text-right">% of Rev</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 text-sm">
                                <tr className="hover:bg-slate-50 dark:hover:bg-neutral-900/40">
                                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white pl-4">Gross Revenue</td>
                                    <td className="px-4 py-3 font-black text-blue-600 dark:text-blue-400 text-right">$324,500.00</td>
                                    <td className="px-4 py-3 text-slate-500 text-right font-mono text-xs">100.0%</td>
                                </tr>
                                <tr className="hover:bg-slate-50 dark:hover:bg-neutral-900/40 bg-slate-50/30 dark:bg-neutral-900/20">
                                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300 pl-8">- Cost of Goods Sold (COGS)</td>
                                    <td className="px-4 py-3 font-medium text-amber-600 dark:text-amber-400 text-right">($112,400.00)</td>
                                    <td className="px-4 py-3 text-slate-500 text-right font-mono text-xs">34.6%</td>
                                </tr>
                                <tr className="hover:bg-slate-50 dark:hover:bg-neutral-900/40">
                                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white pl-4">Gross Profit</td>
                                    <td className="px-4 py-3 font-black text-slate-900 dark:text-white text-right">$212,100.00</td>
                                    <td className="px-4 py-3 text-slate-500 text-right font-mono text-xs">65.4%</td>
                                </tr>
                                <tr className="hover:bg-slate-50 dark:hover:bg-neutral-900/40 bg-slate-50/30 dark:bg-neutral-900/20">
                                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300 pl-8">- Operating Expenses (OPEX)</td>
                                    <td className="px-4 py-3 font-medium text-rose-600 dark:text-rose-400 text-right">($84,200.00)</td>
                                    <td className="px-4 py-3 text-slate-500 text-right font-mono text-xs">25.9%</td>
                                </tr>
                                <tr className="hover:bg-slate-50 dark:hover:bg-neutral-900/40 rounded-b-xl border-t-2 border-slate-200 dark:border-neutral-700">
                                    <td className="px-4 py-4 font-black text-slate-900 dark:text-white text-lg pl-4">Net Income</td>
                                    <td className="px-4 py-4 font-black text-emerald-600 dark:text-emerald-400 text-xl text-right">$127,900.00</td>
                                    <td className="px-4 py-4 font-black text-emerald-600 dark:text-emerald-400 text-lg text-right">39.4%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
