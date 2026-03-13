import React from 'react';
import { motion } from 'motion/react';
import { Truck, Box, Zap, ExternalLink, Key, RefreshCw, Activity, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';

const couriers = [
    { id: 1, name: 'FedEx API', status: 'Connected', volume: '14.2k', latency: '120ms', icon: Box, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
    { id: 2, name: 'UPS REST', status: 'Connected', volume: '9.8k', latency: '400ms', icon: Truck, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-500/10' },
    { id: 3, name: 'DHL Global', status: 'Connected', volume: '4.5k', latency: '85ms', icon: Zap, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-500/10' },
    { id: 4, name: 'USPS Web Tools', status: 'Degraded', volume: '8.2k', latency: '1200ms', icon: Box, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-500/10' },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function CourierPartners() {
    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Courier Partners</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage carrier integrations, monitor API health, and sync credentials.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="hidden sm:flex border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900">
                        <RefreshCw size={16} className="mr-2" /> Sync Rates
                    </Button>
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        Connect Carrier
                    </Button>
                </div>
            </motion.div>

            {/* Carriers Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                {couriers.map((courier) => (
                    <motion.div
                        key={courier.id}
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className={cn(
                            "bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 relative group",
                            courier.status === 'Degraded' ? "border-amber-200 dark:border-amber-900/30" : "border-slate-100 dark:border-neutral-800"
                        )}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={cn("p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-sm", courier.bg, courier.color)}>
                                <courier.icon size={28} />
                            </div>
                            <span className={cn(
                                "flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border",
                                courier.status === 'Connected' ? "text-emerald-600 bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" : "text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20"
                            )}>
                                {courier.status === 'Connected' ? <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> : <AlertCircle size={14} />} {courier.status}
                            </span>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{courier.name}</h3>
                            <div className="flex items-center gap-4 mt-4 text-sm">
                                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1"><Box size={14} /> {courier.volume}/mo</span>
                                <span className={cn("flex items-center gap-1 font-semibold", courier.status === 'Degraded' ? "text-amber-500" : "text-emerald-500")}><Activity size={14} /> {courier.latency}</span>
                            </div>
                        </div>

                        <div className="mt-8 pt-4 border-t border-slate-100 dark:border-neutral-800 grid grid-cols-2 gap-2">
                            <Button variant="ghost" size="sm" className="text-slate-500 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 dark:bg-neutral-900 dark:hover:bg-blue-900/20"><Key size={14} className="mr-1.5" /> API Keys</Button>
                            <Button variant="ghost" size="sm" className="text-slate-500 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 dark:bg-neutral-900 dark:hover:bg-blue-900/20"><ExternalLink size={14} className="mr-1.5" /> Logs</Button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
