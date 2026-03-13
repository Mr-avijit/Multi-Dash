import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Smartphone, Zap, CheckCircle2, AlertTriangle, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { HighlightCard } from '@/components/ui/card-5';

export function SMSCampaigns() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <MessageSquare className="text-indigo-500" /> SMS & Text Marketing
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">98% open rate priority channel for flashes and alerts.</p>
                </div>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/20">
                    Draft Message
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <HighlightCard
                            title="Total Subscribers"
                            description="Active opted-in mobile numbers."
                            metricValue={<CountUp to={42100} />}
                            metricLabel="+480 this week"
                            buttonText="View List"
                            onButtonClick={() => { }}
                            icon={<Smartphone className="h-6 w-6" />}
                            color="indigo"
                            className="max-w-none shadow-indigo-500/20"
                        />
                        <HighlightCard
                            title="Click Through"
                            description="Average CTR on SMS links."
                            metricValue={<><CountUp to={18.4} decimals={1} />%</>}
                            metricLabel="Excellent performance"
                            buttonText="Trends"
                            onButtonClick={() => { }}
                            icon={<Zap className="h-6 w-6" />}
                            color="emerald"
                            className="max-w-none shadow-emerald-500/20"
                        />
                    </div>
                    <div className="space-y-6 pt-4">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 pl-2">Recent Campaigns</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { t: 'BFCM Final Hours', d: 'Sent 2h ago', s: '41k', r: '$24k' },
                                { t: 'Shipping Delay Alert', d: 'Sent 2d ago', s: '1.2k', r: 'N/A' },
                                { t: 'Restock: Air Max', d: 'Sent 5d ago', s: '12k', r: '$18k' },
                            ].map((c, i) => (
                                <HighlightCard
                                    key={i}
                                    title={c.t}
                                    description={`${c.d} • ${c.s} recipients`}
                                    metricValue={c.r}
                                    metricLabel="Revenue"
                                    buttonText="View"
                                    onButtonClick={() => { }}
                                    icon={<MessageSquare className="h-6 w-6" />}
                                    color="indigo"
                                    className="max-w-none shadow-xl"
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Mobile Phone Mockup */}
                <div className="lg:col-span-1 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-neutral-900 dark:to-neutral-950 rounded-[3rem] p-8 flex items-center justify-center border-4 border-white dark:border-neutral-800 shadow-2xl relative">
                    <div className="w-[280px] h-[580px] bg-white dark:bg-black rounded-[3rem] border-[8px] border-slate-800 dark:border-neutral-800 shadow-inner relative overflow-hidden flex flex-col">
                        {/* Notch */}
                        <div className="absolute top-0 inset-x-0 h-6 bg-slate-800 dark:bg-neutral-800 rounded-b-3xl mx-20 z-10"></div>
                        {/* App Header */}
                        <div className="bg-slate-100 dark:bg-neutral-900 pt-10 pb-3 px-4 flex items-center gap-3 border-b border-slate-200 dark:border-neutral-800">
                            <div className="w-8 h-8 rounded-full bg-indigo-500 flex justify-center items-center text-white"><MessageCircle size={16} /></div>
                            <div><p className="text-sm font-bold text-slate-900 dark:text-white leading-none">Your Brand</p><p className="text-[10px] text-slate-400">Verified Business</p></div>
                        </div>
                        {/* Chat Body */}
                        <div className="flex-1 bg-white dark:bg-black p-4 flex flex-col gap-4 overflow-y-auto">
                            <div className="bg-slate-100 dark:bg-neutral-900 p-3 rounded-2xl rounded-tl-sm text-sm text-slate-800 dark:text-slate-200 self-start shadow-sm border border-slate-200 dark:border-neutral-800 max-w-[85%]">
                                Hey VIP! 👋 Our biggest sale of the year is ending in 2 hours. Use code <b>FINAL15</b> to get an extra 15% off your cart.
                            </div>
                            <div className="bg-indigo-50 dark:bg-indigo-900/30 p-2 rounded-xl border border-indigo-100 dark:border-indigo-500/30 self-start w-48 hover:bg-indigo-100 cursor-pointer">
                                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=300" className="w-full h-32 object-cover rounded-lg mb-2" alt="product" />
                                <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400 text-center uppercase tracking-widest bg-white dark:bg-black py-1.5 rounded-md">Tap to Shop Now</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
