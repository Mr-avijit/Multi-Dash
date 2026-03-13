import React from 'react';
import { motion } from 'motion/react';
import { Gift, Award, TrendingUp, Settings, Plus, Users, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import CountUp from '@/components/ui/count-up';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const tiers = [
    { id: 1, name: 'Bronze', points: '0 - 500', users: 5430, perk: 'Basic Access', color: 'text-amber-700', bg: 'bg-amber-100 dark:bg-amber-900/30' },
    { id: 2, name: 'Silver', points: '501 - 2000', users: 2100, perk: 'Free Shipping', color: 'text-slate-400', bg: 'bg-slate-100 dark:bg-slate-800' },
    { id: 3, name: 'Gold', points: '2001 - 5000', users: 840, perk: 'Early Access', color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-500/10' },
    { id: 4, name: 'Platinum', points: '5001+', users: 150, perk: 'Dedicated Support', color: 'text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' },
];

const pointsData = [
    { name: 'Jan', issued: 400000, redeemed: 240000 },
    { name: 'Feb', issued: 300000, redeemed: 139800 },
    { name: 'Mar', issued: 200000, redeemed: 380000 },
    { name: 'Apr', issued: 278000, redeemed: 390800 },
    { name: 'May', issued: 189000, redeemed: 480000 },
    { name: 'Jun', issued: 239000, redeemed: 380000 },
    { name: 'Jul', issued: 349000, redeemed: 430000 },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
};

export function LoyaltyProgram() {
    return (
        <motion.div className="space-y-6 pb-10" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Loyalty Program</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage rewards, points, and membership tiers.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-800">
                        <Settings size={16} className="mr-2" /> Settings
                    </Button>
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        <Plus size={16} className="mr-2" /> Add Reward
                    </Button>
                </div>
            </motion.div>

            {/* KPI Stats */}
            <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={containerVariants}>
                <motion.div
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex items-center gap-4 group"
                >
                    <div className="p-4 rounded-2xl bg-violet-50 dark:bg-violet-500/10 text-violet-500 transition-transform duration-300 group-hover:scale-110 shadow-sm"><Gift size={28} /></div>
                    <div><p className="text-sm font-medium text-slate-500">Points Issued</p><h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1"><CountUp to={2450000} /></h3></div>
                </motion.div>
                <motion.div
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex items-center gap-4 group"
                >
                    <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500 transition-transform duration-300 group-hover:scale-110 shadow-sm"><Award size={28} /></div>
                    <div><p className="text-sm font-medium text-slate-500">Points Redeemed</p><h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1"><CountUp to={1850000} /></h3></div>
                </motion.div>
                <motion.div
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex items-center gap-4 group"
                >
                    <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-blue-500 transition-transform duration-300 group-hover:scale-110 shadow-sm"><Users size={28} /></div>
                    <div><p className="text-sm font-medium text-slate-500">Active Members</p><h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1"><CountUp to={8520} /></h3></div>
                </motion.div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chart Section */}
                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Points Engagement</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Issued vs. Redeemed over time</p>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={pointsData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorIssued" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorRedeemed" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" dark:stroke="#333" />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    itemStyle={{ fontWeight: 500 }}
                                />
                                <Area type="monotone" dataKey="issued" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorIssued)" />
                                <Area type="monotone" dataKey="redeemed" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRedeemed)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Tiers list */}
                <motion.div variants={itemVariants} className="bg-white dark:bg-black rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-100 dark:border-neutral-800">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Membership Tiers</h3>
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-neutral-800">
                        {tiers.map((tier) => (
                            <div key={tier.id} className="p-5 flex flex-col gap-4 hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={cn("p-2.5 rounded-full shrink-0", tier.bg, tier.color)}><Crown size={18} /></div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white text-sm">{tier.name} Tier</h4>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">Req Points: {tier.points}</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-500 shrink-0">Edit</Button>
                                </div>
                                <div className="flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/30 p-3 rounded-xl border border-slate-100 dark:border-neutral-800/60">
                                    <div className="flex flex-col">
                                        <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider mb-0.5">Users in Tier</span>
                                        <span className="font-semibold text-sm text-slate-900 dark:text-white">{tier.users.toLocaleString()}</span>
                                    </div>
                                    <div className="flex flex-col text-right">
                                        <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider mb-0.5">Top Perk</span>
                                        <span className="font-semibold text-xs text-blue-600 dark:text-blue-400">{tier.perk}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
