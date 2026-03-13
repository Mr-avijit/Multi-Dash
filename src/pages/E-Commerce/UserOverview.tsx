import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
    Users, UserCheck, UserPlus, UserX, UserCog, Shield, Activity,
    MoreHorizontal, Download, Filter, Search, ChevronRight, Mail, MapPin, CheckCircle, XCircle
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';

// Mock Data
const userGrowthData = [
    { name: 'Jan', users: 4000, active: 2400 },
    { name: 'Feb', users: 5000, active: 3398 },
    { name: 'Mar', users: 6000, active: 4800 },
    { name: 'Apr', users: 6780, active: 5908 },
    { name: 'May', users: 7890, active: 6800 },
    { name: 'Jun', users: 8390, active: 7800 },
    { name: 'Jul', users: 9490, active: 8300 },
];

const rolesData = [
    { name: 'Admin', value: 5, color: '#f43f5e' },
    { name: 'Manager', value: 15, color: '#8b5cf6' },
    { name: 'Staff', value: 80, color: '#3b82f6' },
    { name: 'Customer', value: 900, color: '#10b981' },
];

const recentUsers = [
    { id: '#USR-001', name: 'Alex Johnson', email: 'alex@example.com', role: 'Admin', status: 'Active', lastActive: '2 mins ago', avatar: 'https://i.pravatar.cc/150?u=1' },
    { id: '#USR-002', name: 'Samantha Smith', email: 'sam@example.com', role: 'Manager', status: 'Active', lastActive: '1 hr ago', avatar: 'https://i.pravatar.cc/150?u=2' },
    { id: '#USR-003', name: 'Michael Brown', email: 'michael@example.com', role: 'Staff', status: 'Inactive', lastActive: '2 days ago', avatar: 'https://i.pravatar.cc/150?u=3' },
    { id: '#USR-004', name: 'Emily Davis', email: 'emily@example.com', role: 'Customer', status: 'Active', lastActive: '5 mins ago', avatar: 'https://i.pravatar.cc/150?u=4' },
    { id: '#USR-005', name: 'David Wilson', email: 'david@example.com', role: 'Customer', status: 'Suspended', lastActive: '1 week ago', avatar: 'https://i.pravatar.cc/150?u=5' },
];

const StatCard = ({ title, value, change, icon: Icon, trend, color }: any) => (
    <motion.div
        whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
        className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group transition-all duration-300"
    >
        <div className={cn("absolute -right-6 -top-6 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-110", color)}>
            <Icon size={120} />
        </div>
        <div className="flex justify-between items-start mb-4 relative z-10">
            <div className={cn("p-3 rounded-xl bg-slate-50 dark:bg-neutral-900 shadow-sm", color ? `text-${color.split('-')[1]}-500` : "text-slate-600")}>
                <Icon size={24} />
            </div>
            <div className={cn(
                "flex items-center gap-1 text-sm font-medium px-2.5 py-1 rounded-full border shadow-sm",
                trend === 'up'
                    ? "text-green-700 bg-green-50 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
                    : "text-red-700 bg-red-50 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800"
            )}>
                {trend === 'up' ? '+' : ''}{change}
            </div>
        </div>
        <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1.5 relative z-10">{title}</h3>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white relative z-10 tracking-tight">{value}</h2>
    </motion.div>
);

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { type: "spring", stiffness: 100, damping: 15 }
    }
};

export function UserOverview() {
    return (
        <motion.div
            className="space-y-6 pb-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Page Header */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Users Overview</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage all your system users, roles, and permissions.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all shadow-sm hover:shadow">
                        <Download size={16} />
                        Export
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transform hover:-translate-y-0.5">
                        <UserPlus size={16} />
                        Add User
                    </button>
                </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                variants={containerVariants}
            >
                <motion.div variants={itemVariants}>
                    <StatCard
                        title="Total Users"
                        value={<CountUp to={12450} />}
                        change="12.5%"
                        icon={Users}
                        trend="up"
                        color="text-blue-500"
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <StatCard
                        title="Active Users"
                        value={<CountUp to={8300} />}
                        change="5.2%"
                        icon={UserCheck}
                        trend="up"
                        color="text-emerald-500"
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <StatCard
                        title="New Signups"
                        value={<CountUp to={450} />}
                        change="1.2%"
                        icon={UserPlus}
                        trend="up"
                        color="text-violet-500"
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <StatCard
                        title="Suspended"
                        value={<CountUp to={42} />}
                        change="-2.4%"
                        icon={UserX}
                        trend="down"
                        color="text-rose-500"
                    />
                </motion.div>
            </motion.div>

            {/* Main Charts Section */}
            <motion.div
                className="grid grid-cols-1 xl:grid-cols-3 gap-6"
                variants={containerVariants}
            >
                {/* User Growth Chart */}
                <motion.div variants={itemVariants} className="xl:col-span-2 bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Activity size={18} className="text-blue-500" />
                                User Growth Analytics
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Total vs Active users over time</p>
                        </div>
                        <select className="bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-sm rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-300 transition-all font-medium">
                            <option>Last 7 months</option>
                            <option>This Year</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div className="h-[300px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={userGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <RechartsTooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                    itemStyle={{ fontSize: '14px', fontWeight: 500 }}
                                    labelStyle={{ color: '#64748b', marginBottom: '4px', fontWeight: 600 }}
                                />
                                <Area type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" name="Total Users" />
                                <Area type="monotone" dataKey="active" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" name="Active Users" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Roles Distribution */}
                <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <Shield size={18} className="text-violet-500" />
                            Roles Distribution
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Breakdown by user roles</p>
                    </div>

                    <div className="flex-1 min-h-[220px] w-full relative flex items-center justify-center mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={rolesData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {rolesData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <RechartsTooltip
                                    formatter={(value: any) => [`${value}%`, 'Percentage']}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-bold text-slate-900 dark:text-white">4</span>
                            <span className="text-sm text-slate-500 font-medium">Active Roles</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-4">
                        {rolesData.map((role) => (
                            <div key={role.name} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-neutral-900/50 border border-slate-100 dark:border-neutral-800/50">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: role.color }} />
                                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{role.name}</span>
                                </div>
                                <span className="text-sm font-bold text-slate-900 dark:text-white">{role.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>

            {/* Recent Users List */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6 border-b border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <UserCog size={18} className="text-slate-700 dark:text-slate-300" />
                            Recent Users
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Latest users who joined or were active</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search users..."
                                className="pl-9 pr-4 py-2 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full sm:w-64 transition-all"
                            />
                        </div>
                        <button className="p-2 border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm">
                            <Filter size={18} />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-slate-500 dark:text-slate-400">
                            <tr>
                                <th className="px-6 py-4 font-semibold">User</th>
                                <th className="px-6 py-4 font-semibold">Role</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold">Last Active</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                            {recentUsers.map((user, idx) => (
                                <motion.tr
                                    key={user.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="hover:bg-slate-50/80 dark:hover:bg-neutral-900/50 transition-colors group cursor-pointer"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="relative">
                                                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border-2 border-white dark:border-neutral-800 shadow-sm" />
                                                <span className={cn(
                                                    "absolute bottom-0 right-0 w-3 h-3 border-2 border-white dark:border-neutral-950 rounded-full",
                                                    user.status === 'Active' ? "bg-green-500" : user.status === 'Suspended' ? "bg-red-500" : "bg-slate-400"
                                                )}></span>
                                            </div>
                                            <div>
                                                <div className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{user.name}</div>
                                                <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                                    <Mail size={12} /> {user.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "px-3 py-1 rounded-full text-xs font-semibold leading-tight inline-flex",
                                            user.role === 'Admin' ? "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400" :
                                                user.role === 'Manager' ? "bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400" :
                                                    user.role === 'Staff' ? "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400" :
                                                        "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                                        )}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1.5">
                                            {user.status === 'Active' ? <CheckCircle size={14} className="text-green-500" /> :
                                                user.status === 'Suspended' ? <XCircle size={14} className="text-red-500" /> :
                                                    <Activity size={14} className="text-slate-400" />}
                                            <span className="font-medium text-slate-700 dark:text-slate-300">{user.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-400">{user.lastActive}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 hover:bg-slate-200 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/20 flex justify-center">
                    <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-1 transition-colors">
                        View All Users <ChevronRight size={16} />
                    </button>
                </div>
            </motion.div>

        </motion.div>
    );
}
