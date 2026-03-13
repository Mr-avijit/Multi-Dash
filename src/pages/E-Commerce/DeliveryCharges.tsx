import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, Scale, Tag, Settings, Save } from 'lucide-react';
import { Button } from '@/components/ui/button-1';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function DeliveryCharges() {
    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Delivery Charges</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Set up flat rates, weight-based pricing, and free shipping thresholds.</p>
                </div>
                <Button variant="primary" size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20">
                    <Save size={16} className="mr-2" /> Save Changes
                </Button>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Flat Rates */}
                <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 dark:border-neutral-800 pb-4">
                        <div className="p-3 bg-blue-50 dark:bg-blue-500/10 text-blue-600 rounded-xl"><DollarSign size={20} /></div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Base/Flat Rates</h3>
                            <p className="text-sm text-slate-500">Apply standard fees regardless of order size.</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Standard Domestic Fee</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input type="number" defaultValue={5.99} className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl pl-9 pr-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Handling Surcharge (Optional)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input type="number" defaultValue={0.00} className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl pl-9 pr-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Free Shipping */}
                <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-neutral-800 pb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-xl"><Tag size={20} /></div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Free Shipping Promos</h3>
                                <p className="text-sm text-slate-500">Set thresholds to waive shipping fees.</p>
                            </div>
                        </div>
                        <div className="w-10 h-6 bg-emerald-500 rounded-full relative cursor-pointer shadow-inner">
                            <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow"></div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Minimum Order Value</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input type="number" defaultValue={50.00} className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl pl-9 pr-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" />
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Orders above this amount will bypass the flat domestic rate.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
