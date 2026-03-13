import React from 'react';
import { motion } from 'motion/react';
import { Users, Crown, Star, Shield, Plus, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const groups = [
    { id: 1, name: 'VIP Customers', icon: Crown, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10', count: 124, spent: '$45,200', discount: '15%', description: 'Top spenders with lifetime value > $1,000' },
    { id: 2, name: 'Wholesale', icon: Shield, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10', count: 45, spent: '$120,500', discount: '25%', description: 'B2B and bulk purchasing accounts' },
    { id: 3, name: 'Loyal', icon: Star, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-500/10', count: 856, spent: '$25,400', discount: '5%', description: 'More than 5 orders in the last 6 months' },
    { id: 4, name: 'Registered', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10', count: 12450, spent: '$145,100', discount: '0%', description: 'Standard registered user accounts' },
];

const groupChartData = [
    { name: 'VIP', members: 124, spent: 45200 },
    { name: 'Wholesale', members: 45, spent: 120500 },
    { name: 'Loyal', members: 856, spent: 25400 },
    { name: 'Registered', members: 12450, spent: 145100 },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
};

export function CustomerGroups() {
    return (
        <motion.div className="space-y-6 pb-10" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Customer Groups</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage segments and special discounts.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        <Plus size={16} className="mr-2" /> Create Group
                    </Button>
                </div>
            </motion.div>

            {/* Grid of Groups */}
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" variants={containerVariants}>
                {groups.map((group) => (
                    <motion.div
                        key={group.id}
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <group.icon size={80} className={group.color} />
                        </div>
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className={cn("p-3 rounded-2xl transition-transform duration-300 group-hover:scale-110 shadow-sm", group.bg, group.color)}>
                                <group.icon size={24} />
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-slate-50 dark:hover:bg-neutral-900"><MoreHorizontal size={18} /></Button>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{group.name}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 h-8 mb-4">{group.description}</p>
                        <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-neutral-800">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Members</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{group.count.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Total Spent</span>
                                <span className="font-semibold text-emerald-600 dark:text-emerald-400">{group.spent}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Base Discount</span>
                                <span className="font-semibold text-blue-600 dark:text-blue-400">{group.discount}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Chart Section */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300 mt-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue by Customer Group</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Total spending across different segments</p>
                    </div>
                </div>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={groupChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barSize={32}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" dark:stroke="#333" />
                            <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                itemStyle={{ fontWeight: 500 }}
                            />
                            <Bar dataKey="spent" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>
        </motion.div>
    );
}
