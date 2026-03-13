import React from 'react';
import { motion } from 'motion/react';
import {
    Ticket, Percent, Zap, Mail, MessageSquare, BellRing,
    Share2, Search, ArrowUpRight, TrendingUp, Users, Target, Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { HighlightCard } from '@/components/ui/card-5';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function MarketingOverview() {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6"
        >
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                        <Target className="text-blue-500" /> Marketing Control Center
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Omnichannel campaigns, discounts, and SEO telemetry.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-800 shadow-sm">
                        Generate Report
                    </Button>
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        New Campaign <ArrowUpRight size={16} className="ml-1" />
                    </Button>
                </div>
            </motion.div>

            {/* Top KPI Widgets */}
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" variants={containerVariants} initial="hidden" animate="visible">
                <HighlightCard
                    title="Active Campaigns"
                    description="Total currently running campaigns."
                    metricValue={<CountUp to={24} />}
                    metricLabel="+12% from last month"
                    buttonText="View All"
                    onButtonClick={() => { }}
                    icon={<Activity className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Total Reach"
                    description="Unique users reached this week."
                    metricValue={<><CountUp to={1.2} decimals={1} />M</>}
                    metricLabel="+5.4% from last week"
                    buttonText="See Sources"
                    onButtonClick={() => { }}
                    icon={<Users className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Conversion Rate"
                    description="Average site-wide conversion."
                    metricValue={<><CountUp to={4.8} decimals={1} />%</>}
                    metricLabel="+1.2% overall trend"
                    buttonText="Analytics"
                    onButtonClick={() => { }}
                    icon={<TrendingUp className="h-6 w-6" />}
                    color="amber"
                    className="max-w-none shadow-amber-500/20"
                />
                <HighlightCard
                    title="Avg. ROAS"
                    description="Return on ad spend across all channels."
                    metricValue={<><CountUp to={3.2} decimals={1} />x</>}
                    metricLabel="+0.4x from last campaign"
                    buttonText="Details"
                    onButtonClick={() => { }}
                    icon={<Target className="h-6 w-6" />}
                    color="violet"
                    className="max-w-none shadow-purple-500/20"
                />
            </motion.div>

            {/* Main Command Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Promo & Discounts */}
                <motion.div variants={itemVariants} className="lg:col-span-1 space-y-6">
                    <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden h-full flex flex-col">
                        <div className="p-5 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/20">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Ticket size={18} className="text-rose-500" /> Offers & Promotions
                            </h3>
                        </div>
                        <div className="p-5 flex-1 flex flex-col gap-4">
                            <HighlightCard
                                title="Coupons"
                                description="Manage promo codes and cart rules."
                                metricValue="12 Active"
                                metricLabel=""
                                buttonText="Manage"
                                onButtonClick={() => { }}
                                icon={<Ticket className="h-6 w-6" />}
                                color="rose"
                                className="max-w-none shadow-rose-500/20"
                            />
                            <HighlightCard
                                title="Discount Campaigns"
                                description="Automated catalog pricing and BOGO."
                                metricValue="3 Running"
                                metricLabel=""
                                buttonText="View"
                                onButtonClick={() => { }}
                                icon={<Percent className="h-6 w-6" />}
                                color="amber"
                                className="max-w-none shadow-amber-500/20"
                            />
                            <HighlightCard
                                title="Flash Sales"
                                description="Time-sensitive inventory clearouts."
                                metricValue="Idle"
                                metricLabel=""
                                buttonText="Schedule Drop"
                                onButtonClick={() => { }}
                                icon={<Zap className="h-6 w-6" />}
                                color="orange"
                                className="max-w-none shadow-orange-500/20"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Communication / Outreach */}
                <motion.div variants={itemVariants} className="lg:col-span-1 space-y-6">
                    <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden h-full flex flex-col">
                        <div className="p-5 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/20 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Mail size={18} className="text-blue-500" /> Direct Outreach
                            </h3>
                            <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            </div>
                        </div>
                        <div className="p-5 flex-1 flex flex-col gap-4">
                            <HighlightCard
                                title="Email Campaigns"
                                description="Newsletters and welcoming."
                                metricValue="22.4%"
                                metricLabel="Open Rate"
                                buttonText="Draft Email"
                                onButtonClick={() => { }}
                                icon={<Mail className="h-6 w-6" />}
                                color="blue"
                                className="max-w-none shadow-blue-500/20"
                            />
                            <HighlightCard
                                title="SMS Campaigns"
                                description="High priority mobile alerts."
                                metricValue="98%"
                                metricLabel="Delivery Rate"
                                buttonText="Text Users"
                                onButtonClick={() => { }}
                                icon={<MessageSquare className="h-6 w-6" />}
                                color="indigo"
                                className="max-w-none shadow-indigo-500/20"
                            />
                            <HighlightCard
                                title="Push Notifications"
                                description="Web/App native re-engagement."
                                metricValue="Idle"
                                metricLabel="Setup Required"
                                buttonText="Configure"
                                onButtonClick={() => { }}
                                icon={<BellRing className="h-6 w-6" />}
                                color="violet"
                                className="max-w-none shadow-purple-500/20"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Growth & SEO */}
                <motion.div variants={itemVariants} className="lg:col-span-1 space-y-6">
                    <div className="bg-slate-900 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-800 dark:border-neutral-800 rounded-[1.5rem] shadow-xl shadow-slate-900/40 dark:shadow-none overflow-hidden h-full flex flex-col text-white">
                        <div className="p-5 border-b border-slate-800 dark:border-neutral-800 bg-slate-950/50 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <TrendingUp size={18} className="text-emerald-400" /> Organic & Growth
                            </h3>
                        </div>
                        <div className="p-5 flex-1 flex flex-col gap-4">
                            <HighlightCard
                                title="Affiliate Program"
                                description="Manage referral networks and links."
                                metricValue="142"
                                metricLabel="Active Partners"
                                buttonText="View Payouts"
                                onButtonClick={() => { }}
                                icon={<Share2 className="h-6 w-6" />}
                                color="emerald"
                                className="max-w-none shadow-emerald-500/20"
                            />
                            <HighlightCard
                                title="SEO Tools"
                                description="Audit site and fix meta tags."
                                metricValue="92"
                                metricLabel="Technical Score"
                                buttonText="Run Audit"
                                onButtonClick={() => { }}
                                icon={<Search className="h-6 w-6" />}
                                color="blue"
                                className="max-w-none shadow-blue-500/20"
                            />
                        </div>
                    </div>
                </motion.div>

            </div>

        </motion.div>
    );
}
