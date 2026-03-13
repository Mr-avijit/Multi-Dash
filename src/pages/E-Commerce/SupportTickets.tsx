import React from 'react';
import { motion } from 'motion/react';
import { LifeBuoy, Clock, CheckCircle, AlertCircle, MessageSquare, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import CountUp from '@/components/ui/count-up';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const tickets = [
    { id: '#TKT-9921', subject: 'Order not received', user: 'Alice Johnson', priority: 'High', status: 'Open', time: '2h ago' },
    { id: '#TKT-9920', subject: 'Return request for shoes', user: 'Bob Smith', priority: 'Medium', status: 'In Progress', time: '5h ago' },
    { id: '#TKT-9919', subject: 'Payment failed but deducted', user: 'Charlie Brown', priority: 'Critical', status: 'Open', time: '1d ago' },
    { id: '#TKT-9918', subject: 'How to use coupon code?', user: 'Diana Prince', priority: 'Low', status: 'Resolved', time: '2d ago' },
];

const ticketsChartData = [
    { name: 'Mon', opened: 24, resolved: 18 },
    { name: 'Tue', opened: 35, resolved: 28 },
    { name: 'Wed', opened: 45, resolved: 40 },
    { name: 'Thu', opened: 30, resolved: 35 },
    { name: 'Fri', opened: 50, resolved: 48 },
    { name: 'Sat', opened: 20, resolved: 25 },
    { name: 'Sun', opened: 15, resolved: 20 },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function SupportTickets() {
    return (
        <motion.div className="space-y-6 pb-10" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Support Tickets</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage customer inquiries and requests.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        <Plus size={16} className="mr-2" /> New Ticket
                    </Button>
                </div>
            </motion.div>

            {/* KPIs */}
            <motion.div className="grid grid-cols-1 md:grid-cols-4 gap-6" variants={containerVariants}>
                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-rose-500 mb-2"><AlertCircle size={20} /><span className="font-semibold">Open</span></div>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white"><CountUp to={45} /></h3>
                </motion.div>
                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-blue-500 mb-2"><Clock size={20} /><span className="font-semibold">In Progress</span></div>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white"><CountUp to={18} /></h3>
                </motion.div>
                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-emerald-500 mb-2"><CheckCircle size={20} /><span className="font-semibold">Resolved</span></div>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white"><CountUp to={1284} /></h3>
                </motion.div>
                <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-violet-500 mb-2"><MessageSquare size={20} /><span className="font-semibold">Avg. Response</span></div>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white">1.2<span className="text-lg text-slate-500 ml-1">hrs</span></h3>
                </motion.div>
            </motion.div>

            {/* Chart */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-black p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Ticket Volume</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Opened vs. Resolved over the week</p>
                    </div>
                </div>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={ticketsChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorOpened" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" dark:stroke="#333" />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                itemStyle={{ fontWeight: 500 }}
                            />
                            <Area type="monotone" dataKey="opened" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorOpened)" />
                            <Area type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorResolved)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            {/* Tickets List */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-black rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
                <div className="p-4 border-b border-slate-100 dark:border-neutral-800 flex justify-between items-center bg-slate-50/50 dark:bg-neutral-900/20">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input type="text" placeholder="Search tickets..." className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-neutral-800">
                    {tickets.map(ticket => (
                        <div key={ticket.id} className="p-4 hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer group">
                            <div className="flex items-start gap-4">
                                <div className="hidden sm:flex w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 items-center justify-center shrink-0">
                                    <LifeBuoy size={20} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-bold text-slate-400">{ticket.id}</span>
                                        <h4 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{ticket.subject}</h4>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">from <span className="font-medium text-slate-700 dark:text-slate-300">{ticket.user}</span> • {ticket.time}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className={cn(
                                    "px-2.5 py-1 text-xs font-bold rounded-lg border",
                                    ticket.priority === 'Critical' ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-900" :
                                        ticket.priority === 'High' ? "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-900" :
                                            ticket.priority === 'Medium' ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900" :
                                                "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
                                )}>
                                    {ticket.priority}
                                </span>
                                <span className={cn(
                                    "px-2.5 py-1 text-xs font-bold rounded-lg",
                                    ticket.status === 'Open' ? "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400" :
                                        ticket.status === 'In Progress' ? "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400" :
                                            "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400"
                                )}>
                                    {ticket.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}
