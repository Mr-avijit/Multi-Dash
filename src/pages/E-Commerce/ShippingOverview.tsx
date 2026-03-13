import React from 'react';
import { motion } from 'motion/react';
import { Truck, PackageCheck, AlertCircle, Clock, Filter, Download, ArrowUpRight, ArrowDownRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const volumeData = [
    { name: 'Mon', shipments: 450, delivered: 420 },
    { name: 'Tue', shipments: 520, delivered: 480 },
    { name: 'Wed', shipments: 610, delivered: 550 },
    { name: 'Thu', shipments: 580, delivered: 590 },
    { name: 'Fri', shipments: 640, delivered: 600 },
    { name: 'Sat', shipments: 720, delivered: 680 },
    { name: 'Sun', shipments: 410, delivered: 450 },
];

const carrierData = [
    { name: 'FedEx', value: 45, color: '#4f46e5' },
    { name: 'UPS', value: 30, color: '#ca8a04' },
    { name: 'DHL', value: 15, color: '#dc2626' },
    { name: 'USPS', value: 10, color: '#2563eb' },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function ShippingOverview({ onNavigate }: { onNavigate?: (view: string) => void }) {

    const KPI = ({ title, value, icon: Icon, color, bg, trend }: any) => (
        <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 shadow-sm", bg, color)}>
                    <Icon size={24} />
                </div>
                {trend && (
                    <div className={cn("flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full", trend > 0 ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400" : "text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-400")}>
                        {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {Math.abs(trend)}%
                    </div>
                )}
            </div>
            <div>
                <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{title}</h3>
                <div className="text-3xl font-black text-slate-900 dark:text-white">{typeof value === 'number' ? <CountUp to={value} /> : value}</div>
            </div>
        </motion.div>
    );

    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Shipping Overview</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Global logistics command center. Monitor dispatch, transit, and delivery health.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="hidden sm:flex border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900">
                        <Filter size={16} className="mr-2" /> Filter
                    </Button>
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        <Download size={16} className="mr-2" /> Export Report
                    </Button>
                </div>
            </motion.div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPI title="Active Shipments" value={1245} icon={Truck} color="text-blue-500" bg="bg-blue-50 dark:bg-blue-500/10" trend={5.2} />
                <KPI title="Delivered Today" value={482} icon={PackageCheck} color="text-emerald-500" bg="bg-emerald-50 dark:bg-emerald-500/10" trend={12.4} />
                <KPI title="Delayed Packages" value={24} icon={AlertCircle} color="text-rose-500" bg="bg-rose-50 dark:bg-rose-500/10" trend={-2.1} />
                <KPI title="Avg. Transit Time" value="2.4D" icon={Clock} color="text-amber-500" bg="bg-amber-50 dark:bg-amber-500/10" trend={-0.5} />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Shipping Volume</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Shipments dispatched vs delivered (Last 7 Days)</p>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={volumeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorShip" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorDel" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" dark:stroke="#333" />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                <Area type="monotone" dataKey="shipments" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorShip)" />
                                <Area type="monotone" dataKey="delivered" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorDel)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <div className="flex flex-col gap-6">
                    <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex-1">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Carrier Distribution</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">% Share of total volume</p>
                            </div>
                        </div>
                        <div className="h-[180px] w-full mb-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={carrierData} layout="vertical" margin={{ top: 0, right: 0, left: -40, bottom: 0 }}>
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="name" type="category" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                                        {carrierData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                            {carrierData.map((c, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }}></span>
                                    <span className="font-semibold text-slate-700 dark:text-slate-300">{c.name} {c.value}%</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
