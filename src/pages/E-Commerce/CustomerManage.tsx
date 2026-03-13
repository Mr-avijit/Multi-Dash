import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Users, ShieldAlert, Star, Wallet, MessageSquare, LifeBuoy,
    Search, Filter, MoreHorizontal, ChevronLeft, ChevronRight,
    Check, X, UserCircle, Download, UserPlus, FileEdit, Mail, ShieldBan
} from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const allCustomers = [
    { id: '#CUS-881', name: 'Alice Johnson', email: 'alice@example.com', spent: 12450, orders: 45, status: 'Active', group: 'VIP', joined: 'Oct 2022' },
    { id: '#CUS-882', name: 'Bob Smith', email: 'bob@example.com', spent: 8230, orders: 32, status: 'Active', group: 'Loyal', joined: 'Nov 2022' },
    { id: '#CUS-883', name: 'Charlie Brown', email: 'charlie@gmail.com', spent: 6105, orders: 28, status: 'Inactive', group: 'Registered', joined: 'Jan 2023' },
    { id: '#CUS-884', name: 'Diana Prince', email: 'diana@corp.com', spent: 5900, orders: 24, status: 'Active', group: 'Loyal', joined: 'Mar 2023' },
    { id: '#CUS-885', name: 'Evan Wright', email: 'evan@business.co', spent: 145000, orders: 156, status: 'Active', group: 'Wholesale', joined: 'Apr 2021' },
    { id: '#CUS-886', name: 'Fiona Gallagher', email: 'fiona.g@yahoo.com', spent: 4320, orders: 19, status: 'Pending', group: 'Registered', joined: 'May 2023' },
    { id: '#CUS-887', name: 'George Miller', email: 'george.m@outlook.com', spent: 2100, orders: 8, status: 'Active', group: 'Registered', joined: 'Aug 2023' },
    { id: '#CUS-888', name: 'Hannah Abbott', email: 'habbott@example.com', spent: 950, orders: 3, status: 'Inactive', group: 'Registered', joined: 'Sep 2023' },
    { id: '#CUS-889', name: 'Ian Malcolm', email: 'ian.m@jurassic.com', spent: 34500, orders: 85, status: 'Blocked', group: 'Loyal', joined: 'Dec 2021' },
    { id: '#CUS-890', name: 'Julia Roberts', email: 'julia@stars.com', spent: 8750, orders: 38, status: 'Active', group: 'VIP', joined: 'Feb 2023' },
    { id: '#CUS-891', name: 'Kevin Hart', email: 'kevin@comedy.com', spent: 1250, orders: 4, status: 'Active', group: 'Registered', joined: 'Oct 2023' },
    { id: '#CUS-892', name: 'Lily Evans', email: 'lily.e@magic.uk', spent: 4500, orders: 20, status: 'Active', group: 'Loyal', joined: 'Jul 2023' },
];

const customerGrowthData = [
    { name: 'Mon', active: 4000, new: 240 },
    { name: 'Tue', active: 4200, new: 398 },
    { name: 'Wed', active: 4500, new: 400 },
    { name: 'Thu', active: 4800, new: 308 },
    { name: 'Fri', active: 5100, new: 480 },
    { name: 'Sat', active: 5300, new: 380 },
    { name: 'Sun', active: 5600, new: 430 },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
};

export function CustomerManage({ onNavigate }: { onNavigate?: (view: string) => void }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Filter logic
    const filteredCustomers = allCustomers.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedCustomers = filteredCustomers.slice(startIndex, startIndex + itemsPerPage);

    const handleNextPage = () => setCurrentPage(p => Math.min(totalPages, p + 1));
    const handlePrevPage = () => setCurrentPage(p => Math.max(1, p - 1));

    const ActionCard = ({ title, icon: Icon, color, bg, onClick }: any) => (
        <motion.div
            variants={itemVariants}
            whileHover={{ y: -5 }}
            onClick={onClick}
            className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-5 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex items-center justify-between cursor-pointer group"
        >
            <div className="flex items-center gap-4">
                <div className={cn("p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 shadow-sm", bg, color)}>
                    <Icon size={22} />
                </div>
                <h3 className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{title}</h3>
            </div>
            <ChevronRight size={18} className="text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
        </motion.div>
    );

    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Customer Manage</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Central hub for all customer operations, insights, and actions.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="hidden sm:flex border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900">
                        <Download size={16} className="mr-2" />
                        <span>Export CSV</span>
                    </Button>
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-blue-500/30">
                        <UserPlus size={16} className="mr-2" />
                        <span>Add Customer</span>
                    </Button>
                </div>
            </motion.div>

            {/* Quick Access Grid */}
            <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4" variants={containerVariants}>
                <ActionCard title="Customer Groups" icon={Users} color="text-amber-500" bg="bg-amber-50 dark:bg-amber-500/10" onClick={() => onNavigate?.('Customer Groups')} />
                <ActionCard title="Loyalty Program" icon={Star} color="text-purple-500" bg="bg-purple-50 dark:bg-purple-500/10" onClick={() => onNavigate?.('Loyalty Program')} />
                <ActionCard title="Customer Wallet" icon={Wallet} color="text-emerald-500" bg="bg-emerald-50 dark:bg-emerald-500/10" onClick={() => onNavigate?.('Wallet')} />
                <ActionCard title="Support Tickets" icon={LifeBuoy} color="text-blue-500" bg="bg-blue-50 dark:bg-blue-500/10" onClick={() => onNavigate?.('Support Tickets')} />
                <ActionCard title="Blocked Users" icon={ShieldBan} color="text-rose-500" bg="bg-rose-50 dark:bg-rose-500/10" onClick={() => onNavigate?.('Blocked Customers')} />
            </motion.div>

            {/* Middle Section: Chart and Top Level Stats */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <motion.div variants={itemVariants} className="xl:col-span-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Customer Engagement</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Active vs New users over the last 7 days</p>
                        </div>
                    </div>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={customerGrowthData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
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
                                <Area type="monotone" dataKey="active" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" />
                                <Area type="monotone" dataKey="new" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorNew)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <div className="flex flex-col gap-6">
                    <motion.div variants={itemVariants} className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-[1.5rem] shadow-xl shadow-blue-500/30 text-white relative overflow-hidden h-full flex flex-col justify-center gap-4">
                        <div className="absolute top-0 right-0 p-6 opacity-10"><Users size={120} /></div>
                        <div className="relative z-10 space-y-2">
                            <p className="text-blue-100 text-sm font-medium">Total Registered Users</p>
                            <h2 className="text-4xl font-bold"><CountUp to={24589} /></h2>
                            <div className="inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full bg-blue-500/30 backdrop-blur-sm border border-blue-400/30 text-blue-100">
                                <span className="text-green-300">↑ 12.5%</span> vs last month
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Comprehensive Customer Table */}
            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col">
                <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Customer Directory</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Complete list of all registered users</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative w-full sm:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search Name, ID, Email..."
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1); // Reset to page 1 on search
                                }}
                                className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                            />
                        </div>
                        <Button variant="outline" size="icon" className="h-9 w-9 border-slate-200 dark:border-neutral-700 shadow-sm shrink-0">
                            <Filter size={16} className="text-slate-500" />
                        </Button>
                    </div>
                </div>

                <div className="overflow-x-auto min-h-[350px]">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                            <tr>
                                <th className="px-6 py-4">Customer Info</th>
                                <th className="px-6 py-4">Status & Group</th>
                                <th className="px-6 py-4">Orders</th>
                                <th className="px-6 py-4">Total Spent</th>
                                <th className="px-6 py-4">Joined</th>
                                <th className="px-6 py-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 relative">
                            <AnimatePresence mode="popLayout">
                                {paginatedCustomers.map((c, i) => (
                                    <motion.tr
                                        key={c.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2, delay: i * 0.05 }}
                                        className="hover:bg-slate-50 dark:hover:bg-neutral-900/30 transition-colors group"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-400 shrink-0">
                                                    <UserCircle size={22} />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{c.name}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{c.email} <span className="mx-1">•</span> {c.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1.5 items-start">
                                                <span className={cn(
                                                    "px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-lg border",
                                                    c.status === 'Active' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" :
                                                        c.status === 'Inactive' ? "bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20" :
                                                            c.status === 'Pending' ? "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20" :
                                                                "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"
                                                )}>
                                                    {c.status}
                                                </span>
                                                <span className="text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 px-2 py-0.5 rounded-md">
                                                    {c.group}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-semibold text-slate-700 dark:text-slate-300">{c.orders}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-bold text-slate-900 dark:text-white">${c.spent.toLocaleString()}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400 font-medium">
                                            {c.joined}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="Edit">
                                                    <FileEdit size={16} />
                                                </button>
                                                <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors" title="Message">
                                                    <Mail size={16} />
                                                </button>
                                                <button className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors" title="Block">
                                                    <ShieldBan size={16} />
                                                </button>
                                            </div>
                                            <div className="flex items-center justify-center group-hover:hidden text-slate-300 dark:text-neutral-700">
                                                <MoreHorizontal size={18} />
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                                {paginatedCustomers.length === 0 && (
                                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                        <td colSpan={6} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                                            No customers found matching "{searchTerm}"
                                        </td>
                                    </motion.tr>
                                )}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {/* Pagination Footer */}
                <div className="p-4 border-t border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                        Showing <span className="font-semibold text-slate-900 dark:text-white">{filteredCustomers.length > 0 ? startIndex + 1 : 0}</span> to <span className="font-semibold text-slate-900 dark:text-white">{Math.min(startIndex + itemsPerPage, filteredCustomers.length)}</span> of <span className="font-semibold text-slate-900 dark:text-white">{filteredCustomers.length}</span> entries
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handlePrevPage}
                            disabled={currentPage === 1}
                            className="h-8 shadow-sm border-slate-200 dark:border-neutral-700 disabled:opacity-50"
                        >
                            <ChevronLeft size={16} className="mr-1" /> Prev
                        </Button>
                        <div className="flex items-center gap-1">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={cn(
                                        "w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors border",
                                        currentPage === i + 1
                                            ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                                            : "bg-white dark:bg-neutral-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-neutral-700 hover:bg-slate-50 dark:hover:bg-neutral-800"
                                    )}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleNextPage}
                            disabled={currentPage === totalPages || totalPages === 0}
                            className="h-8 shadow-sm border-slate-200 dark:border-neutral-700 disabled:opacity-50"
                        >
                            Next <ChevronRight size={16} className="ml-1" />
                        </Button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
