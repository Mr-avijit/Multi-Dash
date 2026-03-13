import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
    Users, UserCheck, UserPlus, Star, ArrowUpRight, ArrowDownRight,
    Search, Filter, Download, UserCircle, MapPin, Mail, ShoppingBag
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import CountUp from '@/components/ui/count-up';
import { CustomerDemographicsChart } from '@/components/ui/customer-demographics-chart';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const customerGrowthData = [
    { name: 'Jan', total: 4000, new: 2400 },
    { name: 'Feb', total: 4500, new: 1398 },
    { name: 'Mar', total: 5200, new: 2800 },
    { name: 'Apr', total: 5900, new: 3908 },
    { name: 'May', total: 6800, new: 4800 },
    { name: 'Jun', total: 8100, new: 3800 },
    { name: 'Jul', total: 9500, new: 4300 },
];

const topCustomers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', location: 'New York, USA', orders: 45, spent: '$12,450', status: 'Active' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', location: 'London, UK', orders: 32, spent: '$8,230', status: 'Active' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', location: 'Sydney, AU', orders: 28, spent: '$6,105', status: 'Inactive' },
    { id: 4, name: 'Diana Prince', email: 'diana@example.com', location: 'Toronto, CA', orders: 24, spent: '$5,900', status: 'Active' },
    { id: 5, name: 'Evan Wright', email: 'evan@example.com', location: 'Berlin, DE', orders: 19, spent: '$4,320', status: 'Active' },
];

const recentFeedbacks = [
    { id: 1, name: 'Sarah Connor', rating: 5, comment: 'Excellent service and quality products. Will definitely buy again!', date: '2 hours ago' },
    { id: 2, name: 'John Doe', rating: 4, comment: 'Good overall, but shipping took a little longer than expected.', date: '5 hours ago' },
    { id: 3, name: 'Emma Watson', rating: 5, comment: 'Absolutely love it! The packaging was perfect and items are exactly as described.', date: '1 day ago' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
};

const StatCard = ({ title, value, change, trend, icon: Icon, color }: any) => (
    <motion.div
        variants={itemVariants}
        whileHover={{ y: -5 }}
        className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 group"
    >
        <div className="flex justify-between items-start mb-4">
            <div className={cn("p-3 rounded-xl transition-transform duration-300 group-hover:scale-110", color)}>
                <Icon size={22} className="text-white" />
            </div>
            <div className={cn(
                "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full backdrop-blur-sm",
                trend === 'up'
                    ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400"
                    : "text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-400"
            )}>
                {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {change}
            </div>
        </div>
        <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</h3>
        </div>
    </motion.div>
);

export function CustomersOverview({ onNavigate }: { onNavigate?: (view: string) => void }) {
    return (
        <motion.div
            className="space-y-6 p-1 pb-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Customers Overview</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage and analyze your customer base.</p>
                </div>
                <div className="flex items-center gap-3">
                    <DateRangePicker onApply={(range) => console.log('Range applied:', range)} />
                    <Button variant="outline" size="sm" className="hidden sm:flex gap-2 border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900">
                        <Download size={16} />
                        <span>Export</span>
                    </Button>
                    <Button variant="primary" size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-blue-500/30">
                        <UserPlus size={16} />
                        <span>Add Customer</span>
                    </Button>
                </div>
            </motion.div>

            {/* KPI Cards */}
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                variants={containerVariants}
            >
                <StatCard
                    title="Total Customers"
                    value={<CountUp to={24589} />}
                    change="+12.5%"
                    trend="up"
                    icon={Users}
                    color="bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/20"
                />
                <StatCard
                    title="Active Customers"
                    value={<CountUp to={18432} />}
                    change="+8.2%"
                    trend="up"
                    icon={UserCheck}
                    color="bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/20"
                />
                <StatCard
                    title="New This Month"
                    value={<CountUp to={1240} />}
                    change="-2.4%"
                    trend="down"
                    icon={UserPlus}
                    color="bg-gradient-to-br from-amber-500 to-amber-600 shadow-lg shadow-amber-500/20"
                />
                <StatCard
                    title="Customer Retention"
                    value={<CountUp to={76.4} suffix="%" decimals={1} />}
                    change="+4.8%"
                    trend="up"
                    icon={Star}
                    color="bg-gradient-to-br from-violet-500 to-violet-600 shadow-lg shadow-violet-500/20"
                />
            </motion.div>

            {/* Main Charts Section */}
            <motion.div
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                variants={containerVariants}
            >
                {/* Customer Growth Chart */}
                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Customer Growth</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Total vs New customers over time</p>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={customerGrowthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    itemStyle={{ color: '#0f172a', fontWeight: 500 }}
                                />
                                <Area type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
                                <Area type="monotone" dataKey="new" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorNew)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Customer Demographics */}
                <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Demographics</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Customer age groups</p>
                        </div>
                    </div>
                    <div className="flex-1 flex items-center justify-center min-h-[300px]">
                        <CustomerDemographicsChart />
                    </div>
                </motion.div>
            </motion.div>

            <motion.div
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                variants={containerVariants}
            >
                {/* Top Customers Table */}
                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-black rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/20">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Top Customers</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Highest spending customers</p>
                        </div>
                        <Button variant="outline" size="sm" className="border-slate-200 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800">View All</Button>
                    </div>
                    <div className="overflow-x-auto flex-1">
                        <table className="w-full">
                            <thead className="bg-slate-50 dark:bg-neutral-900/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Location</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Orders</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Spent</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                                {topCustomers.map((customer) => (
                                    <tr key={customer.id} className="hover:bg-slate-50 dark:hover:bg-neutral-900/30 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-neutral-800 flex items-center justify-center text-slate-500 font-bold overflow-hidden">
                                                    <UserCircle size={24} className="text-slate-400" />
                                                </div>
                                                <div>
                                                    <span className="block text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{customer.name}</span>
                                                    <span className="block text-xs text-slate-500 dark:text-slate-400">{customer.email}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                                                <MapPin size={14} className="text-slate-400" />
                                                {customer.location}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">
                                            {customer.orders}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-emerald-600 dark:text-emerald-400">
                                            {customer.spent}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={cn(
                                                "text-xs font-medium px-2.5 py-1 rounded-full",
                                                customer.status === 'Active'
                                                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400"
                                                    : "bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-400"
                                            )}>
                                                {customer.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* Recent Feedback block */}
                <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300 flex flex-col">
                    <div className="mb-6 flex justify-between items-center">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Feedback</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Latest customer reviews</p>
                        </div>
                    </div>
                    <div className="flex-1 space-y-4">
                        {recentFeedbacks.map((fb) => (
                            <div key={fb.id} className="p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/20 flex flex-col gap-2">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <UserCircle size={18} className="text-slate-400" />
                                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{fb.name}</span>
                                    </div>
                                    <div className="flex items-center text-amber-500">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={12} fill={i < fb.rating ? "currentColor" : "none"} className={i >= fb.rating ? "text-slate-300 dark:text-slate-600" : ""} />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-300">{fb.comment}</p>
                                <div className="text-xs text-slate-400 font-medium">{fb.date}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
}
