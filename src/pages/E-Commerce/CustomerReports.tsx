import React from 'react';
import { motion } from 'motion/react';
import { Users, UserPlus, Heart, UserMinus, FileText, Download } from 'lucide-react';
import { HighlightCard } from '@/components/ui/card-5';
import CountUp from '@/components/ui/count-up';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { CustomerDemographicsChart } from '@/components/ui/customer-demographics-chart';
import { Button } from '@/components/ui/button-1';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function CustomerReports() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Users className="text-violet-500" /> Customer Insights
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Cohorts, lifetime value, and demographic reporting.</p>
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
                    title="Total Audience"
                    description="Registered user accounts."
                    metricValue={<CountUp to={128450} />}
                    metricLabel="+4.2k this month"
                    buttonText="Directory"
                    onButtonClick={() => { }}
                    icon={<Users className="h-6 w-6" />}
                    color="violet"
                    className="max-w-none shadow-purple-500/20"
                />
                <HighlightCard
                    title="Acquisition"
                    description="New signups vs last period."
                    metricValue={<CountUp to={842} />}
                    metricLabel="+12% growth"
                    buttonText="Sources"
                    onButtonClick={() => { }}
                    icon={<UserPlus className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Avg Lifetime Value"
                    description="Gross LTV per account."
                    metricValue={<>$<CountUp to={425} /></>}
                    metricLabel="+2.4% vs last cohort"
                    buttonText="Cohorts"
                    onButtonClick={() => { }}
                    icon={<Heart className="h-6 w-6" />}
                    color="rose"
                    className="max-w-none shadow-rose-500/20"
                />
                <HighlightCard
                    title="Churn Rate"
                    description="Accounts deleted / dormant."
                    metricValue={<><CountUp to={1.2} decimals={1} />%</>}
                    metricLabel="Healthy benchmark"
                    buttonText="Retention"
                    onButtonClick={() => { }}
                    icon={<UserMinus className="h-6 w-6" />}
                    color="amber"
                    className="max-w-none shadow-amber-500/20"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                <motion.div variants={itemVariants} className="lg:col-span-1 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Demographic Profile</h3>
                    <div className="h-[300px] flex items-center justify-center">
                        <CustomerDemographicsChart />
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Top 5 Spending Accounts</h3>
                        <Button variant="ghost" size="sm" className="text-violet-600 dark:text-violet-400">View All</Button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left whitespace-nowrap">
                            <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                                <tr>
                                    <th className="px-4 py-3">Customer ID</th>
                                    <th className="px-4 py-3">Total Orders</th>
                                    <th className="px-4 py-3">Lifetime Spend</th>
                                    <th className="px-4 py-3">Last Active</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 text-sm">
                                {[
                                    { id: 'CUST-8274', orders: '124', spend: '$14,245.00', last: '2 hours ago' },
                                    { id: 'CUST-3921', orders: '84', spend: '$9,842.50', last: '1 day ago' },
                                    { id: 'CUST-1928', orders: '62', spend: '$8,102.00', last: '3 hours ago' },
                                    { id: 'CUST-0482', orders: '15', spend: '$5,400.00', last: '5 days ago' },
                                    { id: 'CUST-7731', orders: '9', spend: '$4,285.00', last: '2 weeks ago' },
                                ].map((item, i) => (
                                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-neutral-900/40">
                                        <td className="px-4 py-3 font-mono text-slate-900 dark:text-white font-bold">{item.id}</td>
                                        <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{item.orders}</td>
                                        <td className="px-4 py-3 font-black text-emerald-600 dark:text-emerald-400">{item.spend}</td>
                                        <td className="px-4 py-3 text-slate-500 text-xs">{item.last}</td>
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
