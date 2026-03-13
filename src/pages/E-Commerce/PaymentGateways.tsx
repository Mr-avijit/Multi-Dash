import React from 'react';
import { motion } from 'motion/react';
import { Globe, Lock, Shield, Server, ArrowRight, Activity, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';

const gateways = [
    { id: 1, name: 'Stripe Connect', provider: 'Stripe, Inc.', type: 'Global Processing', status: 'Operational', latency: '45ms', icon: Globe, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
    { id: 2, name: 'Braintree', provider: 'PayPal', type: 'Credit & Digital Wallet', status: 'Operational', latency: '82ms', icon: Shield, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
    { id: 3, name: 'Adyen', provider: 'Adyen N.V.', type: 'Local Payment Methods', status: 'Degraded', latency: '215ms', icon: Globe, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10' },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function PaymentGateways() {
    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Payment Gateways</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Monitor connectivity and latency of your external payment processors.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        <Plus size={16} className="mr-2" /> Connect Gateway
                    </Button>
                </div>
            </motion.div>

            {/* Health Status */}
            <motion.div variants={itemVariants} className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full">
                        <Activity size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-emerald-800 dark:text-emerald-400">All Core Systems Operational</h4>
                        <p className="text-sm text-emerald-600 dark:text-emerald-500">99.98% Gateway Uptime • Last checked 1 min ago</p>
                    </div>
                </div>
                <Button variant="outline" size="sm" className="border-emerald-200 text-emerald-600 hover:bg-emerald-100 dark:border-emerald-900/30 dark:hover:bg-emerald-900/20 dark:text-emerald-400">View Logs</Button>
            </motion.div>

            {/* Gateways Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {gateways.map((gw) => (
                    <motion.div
                        key={gw.id}
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 group"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-4">
                                <div className={cn("p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-sm", gw.bg, gw.color)}>
                                    <gw.icon size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{gw.name}</h3>
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{gw.provider}</p>
                                </div>
                            </div>
                            <span className={cn(
                                "text-xs font-bold px-2 py-1 rounded-full border flex items-center gap-1",
                                gw.status === 'Operational' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" : "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20"
                            )}>
                                <span className={cn("w-1.5 h-1.5 rounded-full", gw.status === 'Operational' ? "bg-emerald-500 animate-pulse" : "bg-amber-500")} />
                                {gw.status}
                            </span>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-neutral-800">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500 flex items-center gap-1"><Server size={14} /> Type</span>
                                <span className="font-semibold text-slate-700 dark:text-slate-300">{gw.type}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500 flex items-center gap-1"><Lock size={14} /> Security</span>
                                <span className="font-semibold text-slate-700 dark:text-slate-300">PCI-DSS Compliant</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500 flex items-center gap-1"><Activity size={14} /> API Latency</span>
                                <span className="font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md">{gw.latency}</span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <Button variant="ghost" className="w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 group/btn">
                                Manage Integration <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                            </Button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
