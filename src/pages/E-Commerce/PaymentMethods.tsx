import React from 'react';
import { motion } from 'motion/react';
import { CreditCard, Smartphone, Building, RefreshCcw, Plus, Settings, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';

const paymentMethods = [
    { id: 1, name: 'Stripe (Credit Cards)', type: 'Primary Card Gateway', active: true, fee: '2.9% + 30¢', volume: 850000, icon: CreditCard, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
    { id: 2, name: 'PayPal', type: 'Digital Wallet', active: true, fee: '3.49% + 49¢', volume: 420000, icon: Smartphone, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
    { id: 3, name: 'Bank Transfer (ACH)', type: 'Direct Bank Payment', active: true, fee: '0.8% (capped $5)', volume: 150000, icon: Building, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
    { id: 4, name: 'Klarna / Afterpay', type: 'Buy Now, Pay Later', active: false, fee: '5.99% + 30¢', volume: 0, icon: RefreshCcw, color: 'text-pink-500', bg: 'bg-pink-50 dark:bg-pink-500/10' },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function PaymentMethods() {
    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Payment Methods</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Configure and manage supported payment options.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        <Plus size={16} className="mr-2" /> Add New Method
                    </Button>
                </div>
            </motion.div>

            <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6" variants={containerVariants}>
                {paymentMethods.map((method) => (
                    <motion.div
                        key={method.id}
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className={cn(
                            "bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 relative overflow-hidden group",
                            method.active ? "border-slate-100 dark:border-neutral-800" : "border-slate-100 dark:border-neutral-800 opacity-75 grayscale-[0.8]"
                        )}
                    >
                        {method.active && (
                            <div className="absolute top-6 right-6 flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400 px-2 py-1 rounded-full border border-emerald-200 dark:border-emerald-500/20">
                                <CheckCircle2 size={14} /> Active
                            </div>
                        )}
                        <div className="flex items-center gap-4 mb-6">
                            <div className={cn("p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-sm", method.bg, method.color)}>
                                <method.icon size={28} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{method.name}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{method.type}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-slate-50 dark:bg-neutral-900/50 rounded-xl border border-slate-100 dark:border-neutral-800">
                            <div>
                                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider block mb-1">Transaction Fee</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{method.fee}</span>
                            </div>
                            <div>
                                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider block mb-1">YTD Volume</span>
                                <span className="font-semibold text-slate-900 dark:text-white">${(method.volume / 1000).toFixed(0)}k</span>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="outline" className="flex-1 border-slate-200 dark:border-neutral-700 hover:bg-slate-50 dark:hover:bg-neutral-900">
                                <Settings size={16} className="mr-2 text-slate-500" /> Configure
                            </Button>
                            <Button variant={method.active ? "outline" : "primary"} className={cn("flex-1", method.active ? "text-rose-600 border-rose-200 hover:bg-rose-50" : "bg-blue-600 text-white")}>
                                {method.active ? 'Disable' : 'Enable'}
                            </Button>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
}
