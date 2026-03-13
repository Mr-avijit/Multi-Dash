import React from 'react';
import { motion } from 'motion/react';
import { Percent, TrendingUp, Settings2, Power, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { HighlightCard } from '@/components/ui/card-5';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function DiscountCampaigns() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Percent className="text-amber-500" /> Automated Discount Campaigns
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Rule-based catalog pricing and BOGO offers.</p>
                </div>
                <Button variant="primary" className="bg-amber-600 hover:bg-amber-700 text-white rounded-xl shadow-lg shadow-amber-500/20">
                    New Campaign Rule
                </Button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <HighlightCard
                    title="Active Scripts"
                    description="Total dynamic pricing rules."
                    metricValue={<CountUp to={3} />}
                    metricLabel="Running system-wide"
                    buttonText="View All"
                    onButtonClick={() => { }}
                    icon={<Power className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Avg Discount"
                    description="Global median reduction."
                    metricValue={<><CountUp to={18} />%</>}
                    metricLabel="Healthy margin"
                    buttonText="Analytics"
                    onButtonClick={() => { }}
                    icon={<TrendingUp className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Managed Items"
                    description="Products currently discounted."
                    metricValue={<CountUp to={1240} />}
                    metricLabel="Across all categories"
                    buttonText="Catalog"
                    onButtonClick={() => { }}
                    icon={<Layers className="h-6 w-6" />}
                    color="amber"
                    className="max-w-none shadow-amber-500/20"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {[
                    { title: "Winter Clearance 24", rules: "Condition: Category = 'Winter Wear'", disc: "30% Catalog Mark-down", stat: true },
                    { title: "Buy 1 Get 1 Free", rules: "Condition: Cart contains 2x 'Accessories'", disc: "Cheapest Item Free", stat: true },
                    { title: "VIP Tier Pricing", rules: "Condition: Customer Group = 'Platinum'", disc: "10% Global Off", stat: true },
                    { title: "Abandoned Cart", rules: "Condition: Cart Age > 24h", disc: "15% Cart Discount", stat: false }
                ].map((camp, i) => (
                    <HighlightCard
                        key={i}
                        title={camp.title}
                        description={camp.rules}
                        metricValue={camp.disc}
                        metricLabel={camp.stat ? "Active Rule" : "Paused Rule"}
                        buttonText="Settings"
                        onButtonClick={() => { }}
                        icon={<Percent className="h-6 w-6" />}
                        color={camp.stat ? 'emerald' : 'rose'}
                        className="max-w-none shadow-xl"
                    />
                ))}
            </div>
        </motion.div>
    );
}
