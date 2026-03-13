import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, DollarSign, Calendar, BarChart2, MousePointerClick, RefreshCcw, Download } from 'lucide-react';
import { HighlightCard } from '@/components/ui/card-5';
import CountUp from '@/components/ui/count-up';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { AnalyticsBarChart } from '@/components/ui/analytics-bar-chart';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function SalesReports() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <TrendingUp className="text-emerald-500" /> Sales Reports
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Deep dive into gross volume, AOV, and sales milestones.</p>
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
                    title="Total Sales"
                    description="Gross booked revenue."
                    metricValue={<>$<CountUp to={284500} /></>}
                    metricLabel="+14% this quarter"
                    buttonText="Details"
                    onButtonClick={() => { }}
                    icon={<DollarSign className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Avg Order Value"
                    description="Average transaction size."
                    metricValue={<>$<CountUp to={184} /></>}
                    metricLabel="+12% from upsells"
                    buttonText="Trends"
                    onButtonClick={() => { }}
                    icon={<BarChart2 className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Repeat Rate"
                    description="Users buying > 1 time."
                    metricValue={<><CountUp to={42} decimals={1} />%</>}
                    metricLabel="+2.4% baseline"
                    buttonText="Cohorts"
                    onButtonClick={() => { }}
                    icon={<RefreshCcw className="h-6 w-6" />}
                    color="indigo"
                    className="max-w-none shadow-indigo-500/20"
                />
                <HighlightCard
                    title="Conversion"
                    description="Visit to cart to checkout."
                    metricValue={<><CountUp to={4.2} decimals={1} />%</>}
                    metricLabel="-0.1% vs last week"
                    buttonText="Funnels"
                    onButtonClick={() => { }}
                    icon={<MousePointerClick className="h-6 w-6" />}
                    color="rose"
                    className="max-w-none shadow-rose-500/20"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Sales Trajectory</h3>
                        <Button variant="ghost" size="sm" className="text-blue-600 dark:text-blue-400">Download CSV</Button>
                    </div>
                    <div className="h-[400px]">
                        <AnalyticsBarChart />
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Top Channels</h3>
                    <div className="space-y-4">
                        {[
                            { name: 'Organic Search', rev: '$124,500', perc: 44, color: 'bg-emerald-500' },
                            { name: 'Direct Traffic', rev: '$84,200', perc: 30, color: 'bg-blue-500' },
                            { name: 'Paid Social (Meta)', rev: '$45,000', perc: 16, color: 'bg-indigo-500' },
                            { name: 'Email Marketing', rev: '$20,800', perc: 7, color: 'bg-amber-500' },
                            { name: 'Referral/Affiliate', rev: '$10,000', perc: 3, color: 'bg-rose-500' },
                        ].map((ch, i) => (
                            <div key={i} className="mb-4">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-bold text-slate-800 dark:text-slate-200">{ch.name}</span>
                                    <span className="font-bold text-slate-500">{ch.rev}</span>
                                </div>
                                <div className="w-full bg-slate-100 dark:bg-neutral-800 rounded-full h-2">
                                    <div className={`h-2 rounded-full ${ch.color}`} style={{ width: `${ch.perc}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
