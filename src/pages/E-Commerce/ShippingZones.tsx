import React from 'react';
import { motion } from 'motion/react';
import { Map, MapPin, Search, Edit2, Globe2 } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';

const zones = [
    { id: 1, name: 'Domestic (Zone 1)', regions: 'Contiguous US (48 states)', rates: 'Calculated at checkout', conditions: 'Weight < 50lbs', active: true },
    { id: 2, name: 'Domestic (Zone 2)', regions: 'Alaska, Hawaii, Puerto Rico', rates: 'Flat rate + $15 surcharge', conditions: 'None', active: true },
    { id: 3, name: 'North America', regions: 'Canada, Mexico', rates: 'Carrier rates (FedEx/UPS)', conditions: 'Duties paid by customer', active: true },
    { id: 4, name: 'Europe (Tier 1)', regions: 'UK, Germany, France', rates: 'Flat rate $35', conditions: 'Weight < 10lbs', active: true },
    { id: 5, name: 'Asia Pacific', regions: 'Japan, Australia', rates: 'Flat rate $45', conditions: 'Weight < 10lbs', active: false },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function ShippingZones() {
    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Shipping Zones</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Define geographical regions to set specific shipping rules and rates.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                        <MapPin size={16} className="mr-2" /> Create Zone
                    </Button>
                </div>
            </motion.div>

            {/* Zones Content */}
            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden">
                <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input type="text" placeholder="Search zones or regions..." className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-100 dark:divide-neutral-800">
                    {zones.map((zone) => (
                        <div key={zone.id} className={cn("p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-slate-50 dark:hover:bg-neutral-900/30 transition-colors group", !zone.active && "opacity-60")}>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl border border-blue-100 dark:border-blue-800/30 shrink-0">
                                    <Globe2 size={24} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{zone.name}</h3>
                                        {!zone.active && <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded border bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-neutral-400 border-slate-200 dark:border-neutral-700">Inactive</span>}
                                    </div>
                                    <p className="text-sm text-slate-500 flex items-center gap-1.5"><MapPin size={14} /> {zone.regions}</p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row lg:items-center gap-4 lg:gap-8 flex-1 lg:justify-end">
                                <div className="space-y-1">
                                    <p className="text-xs uppercase font-bold tracking-wider text-slate-400">Rate Rule</p>
                                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{zone.rates}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs uppercase font-bold tracking-wider text-slate-400">Conditions</p>
                                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{zone.conditions}</p>
                                </div>
                                <Button variant="outline" size="sm" className="w-max opacity-0 group-hover:opacity-100 border-slate-200 dark:border-neutral-700 hover:text-blue-600 transition-all">
                                    <Edit2 size={14} className="mr-2" /> Edit
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}
