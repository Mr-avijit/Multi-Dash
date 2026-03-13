import React from 'react';
import { motion } from 'motion/react';
import { Ticket, Search, Plus, Copy, CheckCircle2, TrendingUp, AlertCircle, Tag, Users } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { HighlightCard } from '@/components/ui/card-5';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function Coupons() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Ticket className="text-rose-500" /> Coupon Management
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Create, distribute, and track promotional codes.</p>
                </div>
                <Button variant="primary" className="bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-lg shadow-rose-500/20">
                    <Plus size={16} className="mr-2" /> Create Coupon
                </Button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HighlightCard
                    title="Active Coupons"
                    description="Total promo codes running."
                    metricValue={<CountUp to={14} />}
                    metricLabel="+2 this week"
                    buttonText="Manage"
                    onButtonClick={() => { }}
                    icon={<Tag className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Redemptions (30d)"
                    description="Total successful uses."
                    metricValue={<CountUp to={1425} />}
                    metricLabel="+150 from last month"
                    buttonText="View Log"
                    onButtonClick={() => { }}
                    icon={<CheckCircle2 className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Discount Value"
                    description="Total savings passed to users."
                    metricValue={<>$<CountUp to={42500} /></>}
                    metricLabel="-$4,200 this week"
                    buttonText="Reports"
                    onButtonClick={() => { }}
                    icon={<AlertCircle className="h-6 w-6" />}
                    color="rose"
                    className="max-w-none shadow-rose-500/20"
                />
                <HighlightCard
                    title="New Customers"
                    description="Acquired via coupon campaigns."
                    metricValue={<CountUp to={840} />}
                    metricLabel="+12% conversion"
                    buttonText="Analytics"
                    onButtonClick={() => { }}
                    icon={<Users className="h-6 w-6" />}
                    color="amber"
                    className="max-w-none shadow-amber-500/20"
                />
            </div>

            <motion.div variants={itemVariants}>
                <div className="flex justify-between items-center mb-4 mt-8">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Active Promotional Codes</h3>
                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input type="text" placeholder="Search codes..." className="w-full bg-white dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { code: 'WELCOME20', disc: '20% OFF', limit: 'Once per user', count: '1,245', stat: 'Active' },
                        { code: 'FREESHIP', disc: 'Free Shipping', limit: 'Min $50', count: '892', stat: 'Active' },
                        { code: 'VIP50', disc: '$50 OFF', limit: 'VIP Only', count: '45', stat: 'Scheduled' },
                        { code: 'FLASHX', disc: '15% OFF', limit: '24h Expiry', count: '14,021', stat: 'Expired' }
                    ].map((row, i) => (
                        <HighlightCard
                            key={i}
                            title={row.code}
                            description={row.limit}
                            metricValue={row.disc}
                            metricLabel={`${row.count} redeemed`}
                            buttonText={row.stat === "Active" ? "Manage" : "View"}
                            onButtonClick={() => { }}
                            icon={<Ticket className="h-6 w-6" />}
                            color={row.stat === 'Active' ? 'emerald' : row.stat === 'Scheduled' ? 'blue' : 'rose'}
                            className="max-w-none shadow-xl"
                        />
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}
