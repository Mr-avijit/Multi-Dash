import React from 'react';
import { motion } from 'motion/react';
import { Zap, Timer, Package, TrendingUp, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { HighlightCard } from '@/components/ui/card-5';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function FlashSales() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Zap className="text-orange-500 flex-shrink-0" /> Flash Event Drops
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">High-concurrency time-sensitive inventory releases.</p>
                </div>
                <Button variant="primary" className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl shadow-lg shadow-orange-500/20">
                    Schedule New Drop
                </Button>
            </motion.div>

            {/* Active Drop Banner */}
            <motion.div variants={itemVariants} className="w-full">
                <HighlightCard
                    title="Sneaker Vault Unlock"
                    description="Limited edition drops currently available. Queue system is active with 4,200 users waiting."
                    metricValue={<>02 <span className="text-xl opacity-70">HRS</span> : 45 <span className="text-xl opacity-70">MIN</span> : 12 <span className="text-xl opacity-70">SEC</span></>}
                    metricLabel="Live Countdown - Time Remaining"
                    buttonText="Manage Drop"
                    onButtonClick={() => {}}
                    icon={<Timer className="h-8 w-8" />}
                    color="orange"
                    className="max-w-none shadow-orange-500/30 border border-orange-400/30 w-full"
                />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <HighlightCard
                    title="Live Revenue"
                    description="Gross Volume during this drop."
                    metricValue={<>$<CountUp to={128450} /></>}
                    metricLabel="+45% vs last hour"
                    buttonText="View Live"
                    onButtonClick={() => { }}
                    icon={<TrendingUp className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Stock Claimed"
                    description="Percent of drop inventory purchased."
                    metricValue={<><CountUp to={84} />%</>}
                    metricLabel="Selling out fast"
                    buttonText="Manage"
                    onButtonClick={() => { }}
                    icon={<Package className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Abandoned Carts"
                    description="Carts past the 10 minute limit."
                    metricValue={<CountUp to={342} />}
                    metricLabel="-12% vs last drop"
                    buttonText="Recover"
                    onButtonClick={() => { }}
                    icon={<AlertTriangle className="h-6 w-6" />}
                    color="rose"
                    className="max-w-none shadow-rose-500/20"
                />
            </div>
        </motion.div>
    );
}
