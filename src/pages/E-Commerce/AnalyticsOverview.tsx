import React from 'react';
import { motion } from 'motion/react';
import { BarChart2, TrendingUp, Users, ShoppingBag, DollarSign, Calendar, Target, Activity, Download } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { HighlightCard } from '@/components/ui/card-5';
import CountUp from '@/components/ui/count-up';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { AnalyticsBarChart } from '@/components/ui/analytics-bar-chart';
import { SalesCategoryChart } from '@/components/ui/sales-category-chart';
import { TrafficSourceChart } from '@/components/ui/traffic-source-chart';
import { CustomerDemographicsChart } from '@/components/ui/customer-demographics-chart';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function AnalyticsOverview() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <BarChart2 className="text-blue-500" /> Analytics Overview
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Holistic view of all system telemetry, revenue, and audience data.</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <DateRangePicker onApply={() => { }} />
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-4 rounded-lg">
                        <Download size={16} /> Data Export
                    </Button>
                </div>
            </motion.div>

            {/* Top KPI Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HighlightCard
                    title="Total Revenue"
                    description="Gross system revenue."
                    metricValue={<>$<CountUp to={284500} /></>}
                    metricLabel="+12.5% from last month"
                    buttonText="Sales Report"
                    onButtonClick={() => { }}
                    icon={<DollarSign className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Total Orders"
                    description="Completed cart transactions."
                    metricValue={<CountUp to={12450} />}
                    metricLabel="+4.2% overall trend"
                    buttonText="View Orders"
                    onButtonClick={() => { }}
                    icon={<ShoppingBag className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Active Customers"
                    description="Unique buyers this period."
                    metricValue={<CountUp to={8421} />}
                    metricLabel="+8% retention"
                    buttonText="Audiences"
                    onButtonClick={() => { }}
                    icon={<Users className="h-6 w-6" />}
                    color="orange"
                    className="max-w-none shadow-orange-500/20"
                />
                <HighlightCard
                    title="Conversion Rate"
                    description="Traffic to purchase ratio."
                    metricValue={<><CountUp to={4.2} decimals={1} />%</>}
                    metricLabel="+0.4% baseline"
                    buttonText="Traffic"
                    onButtonClick={() => { }}
                    icon={<Target className="h-6 w-6" />}
                    color="violet"
                    className="max-w-none shadow-purple-500/20"
                />
            </div>

            {/* Main Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue Timeline</h3>
                        <Activity className="text-slate-400" size={20} />
                    </div>
                    <div className="h-[300px]">
                        <AnalyticsBarChart />
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Product Category Breakdown</h3>
                        <TrendingUp className="text-slate-400" size={20} />
                    </div>
                    <div className="h-[300px]">
                        <SalesCategoryChart />
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Acquisition Sources</h3>
                        <Target className="text-slate-400" size={20} />
                    </div>
                    <div className="h-[300px]">
                        <TrafficSourceChart />
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Customer Demographics</h3>
                        <Users className="text-slate-400" size={20} />
                    </div>
                    <div className="h-[300px] flex items-center justify-center">
                        <CustomerDemographicsChart />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
