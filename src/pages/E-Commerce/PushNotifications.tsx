import React from 'react';
import { motion } from 'motion/react';
import { BellRing, Power, Settings, Eye, MousePointerClick } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { HighlightCard } from '@/components/ui/card-5';

export function PushNotifications() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-[1600px] mx-auto pb-20 px-4 space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <BellRing className="text-purple-500" /> Web & App Push
                    </h1>
                </div>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl">Create Push</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <HighlightCard
                    title="Push Subscribers"
                    description="Total opted-in devices."
                    metricValue={<CountUp to={285400} />}
                    metricLabel="65% Desktop / 35% Mobile"
                    buttonText="View Devices"
                    onButtonClick={() => { }}
                    icon={<BellRing className="h-6 w-6" />}
                    color="violet"
                    className="max-w-none shadow-purple-500/20"
                />

                <div className="md:col-span-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Automated Triggers</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            { name: 'Order Shipped Alert', active: true, stat: '84% Click' },
                            { name: 'Price Drop (Wishlist)', active: true, stat: '12% Conv' },
                            { name: 'Cart Abandoned', active: true, stat: '18% Conv' },
                            { name: 'Welcome Offer', active: false, stat: 'Inactive' },
                        ].map((t, i) => (
                            <div key={i} className={cn("p-4 rounded-xl border flex justify-between items-center", t.active ? "bg-white dark:bg-neutral-950 border-slate-200 dark:border-neutral-800 shadow-sm" : "bg-slate-50 dark:bg-neutral-900 opacity-60 border-dashed border-slate-300 dark:border-neutral-700")}>
                                <div className="flex items-center gap-3">
                                    <Power size={18} className={t.active ? "text-emerald-500" : "text-slate-400"} />
                                    <span className="font-bold text-slate-800 dark:text-slate-200">{t.name}</span>
                                </div>
                                <span className={cn("text-xs font-mono font-bold px-2 py-1 rounded bg-slate-100 dark:bg-neutral-800", t.active ? "text-purple-600 dark:text-purple-400" : "text-slate-500")}>{t.stat}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
