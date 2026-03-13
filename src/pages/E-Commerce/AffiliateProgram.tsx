import React from 'react';
import { motion } from 'motion/react';
import { Share2, Users, DollarSign, TrendingUp, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { HighlightCard } from '@/components/ui/card-5';

export function AffiliateProgram() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-[1600px] mx-auto pb-20 px-4 space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Share2 className="text-emerald-500" /> Affiliate Network
                    </h1>
                </div>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl">Manage Approvals</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <HighlightCard
                    title="Active Affiliates"
                    description="Partners generating traffic."
                    metricValue={<CountUp to={342} />}
                    metricLabel="+14 signed up this week"
                    buttonText="Manage"
                    onButtonClick={() => { }}
                    icon={<Users className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Revenue (30d)"
                    description="Total converted sales."
                    metricValue={<>$<CountUp to={42500} /></>}
                    metricLabel="+15% from last month"
                    buttonText="View Sources"
                    onButtonClick={() => { }}
                    icon={<TrendingUp className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Pending Payouts"
                    description="Commission owed to partners."
                    metricValue={<>$<CountUp to={8420} /></>}
                    metricLabel="Processed next friday"
                    buttonText="Process"
                    onButtonClick={() => { }}
                    icon={<DollarSign className="h-6 w-6" />}
                    color="amber"
                    className="max-w-none shadow-amber-500/20"
                />
            </div>

            <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Top Performing Partners</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="text-xs text-slate-500 uppercase font-semibold border-b border-slate-100 dark:border-neutral-800">
                            <tr>
                                <th className="pb-4">Partner Name</th>
                                <th className="pb-4">Referral Code</th>
                                <th className="pb-4">Clicks</th>
                                <th className="pb-4">Conversions</th>
                                <th className="pb-4">Commission Earned</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 text-sm font-medium">
                            {[
                                { n: 'Tech Reviewer Pro', c: 'TECHPRO20', cl: '14,200', co: '342', e: '$3,420' },
                                { n: 'Sarah Style Blog', c: 'SARAH10', cl: '8,400', co: '184', e: '$1,840' },
                                { n: 'Daily Deals Hub', c: 'DEALHUB', cl: '22,100', co: '145', e: '$1,450' },
                            ].map((row, i) => (
                                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-neutral-900/40">
                                    <td className="py-4 text-slate-900 dark:text-white font-bold">{row.n}</td>
                                    <td className="py-4 font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 rounded inline-block my-2 border border-emerald-200 dark:border-emerald-500/20">{row.c}</td>
                                    <td className="py-4 text-slate-600 dark:text-slate-400">{row.cl}</td>
                                    <td className="py-4 text-slate-900 dark:text-white font-bold">{row.co}</td>
                                    <td className="py-4 text-slate-900 dark:text-white font-black">{row.e}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
}
