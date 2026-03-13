import React from 'react';
import { motion } from 'motion/react';
import { Truck, Plane, Ship, Zap, Settings, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';

const methods = [
    { id: 1, name: 'Standard Shipping', time: '3-5 Business Days', type: 'Ground', status: 'Active', volume: 65, icon: Truck, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
    { id: 2, name: 'Express Delivery', time: '1-2 Business Days', type: 'Air', status: 'Active', volume: 25, icon: Plane, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
    { id: 3, name: 'Same Day Delivery', time: 'Within 12 Hours', type: 'Local', status: 'Active', volume: 8, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10' },
    { id: 4, name: 'International Freight', time: '7-14 Business Days', type: 'Sea/Air', status: 'Degraded', volume: 2, icon: Ship, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-500/10' },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function ShippingMethods() {
    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Shipping Methods</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Configure delivery speed tiers presented to customers at checkout.</p>
                </div>
                <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                    Add Method
                </Button>
            </motion.div>

            {/* Methods Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {methods.map((method) => (
                    <motion.div
                        key={method.id}
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className={cn(
                            "bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 relative group",
                            method.status === 'Degraded' ? "border-amber-200 dark:border-amber-900/30" : "border-slate-100 dark:border-neutral-800"
                        )}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={cn("p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-sm", method.bg, method.color)}>
                                <method.icon size={28} />
                            </div>
                            <span className={cn(
                                "flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border",
                                method.status === 'Active' ? "text-emerald-600 bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" : "text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20"
                            )}>
                                {method.status === 'Active' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />} {method.status}
                            </span>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 transition-colors">{method.name}</h3>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{method.time}</p>
                        </div>

                        <div className="mt-6 p-4 rounded-xl bg-slate-50 dark:bg-neutral-900/50 border border-slate-100 dark:border-neutral-800 space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Transit Type</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{method.type}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Order Volume</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{method.volume}%</span>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-2">
                            <Button variant="outline" className="flex-1 border-slate-200 dark:border-neutral-700 hover:bg-slate-50 dark:hover:bg-neutral-900">
                                <Settings size={16} className="mr-2 text-slate-500" /> Edit
                            </Button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
