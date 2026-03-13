import React from 'react';
import { motion } from 'motion/react';
import { Search, Globe, ChevronRight, CheckCircle2, AlertTriangle, XCircle, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';
import { HighlightCard } from '@/components/ui/card-5';

export function SEOTools() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-[1600px] mx-auto pb-20 px-4 space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Search className="text-blue-500" /> Search Engine Optimization
                    </h1>
                </div>
                <Button className="bg-slate-900 dark:bg-white dark:text-black hover:bg-slate-800 text-white rounded-xl">Run Site Audit</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HighlightCard
                    title="Overall Health"
                    description="Site-wide SEO technical score."
                    metricValue={<><CountUp to={92} /><span className="text-xl text-indigo-300">/100</span></>}
                    metricLabel="+4 points this month"
                    buttonText="Audit History"
                    onButtonClick={() => { }}
                    icon={<TrendingUp className="h-6 w-6" />}
                    color="indigo"
                    className="max-w-none shadow-indigo-500/20"
                />
                <HighlightCard
                    title="Indexed Pages"
                    description="URLs currently found by Google."
                    metricValue={<CountUp to={12450} />}
                    metricLabel="Coverage is 98%"
                    buttonText="View Maps"
                    onButtonClick={() => { }}
                    icon={<Globe className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="Passed Checks"
                    description="Successful validation points."
                    metricValue={<CountUp to={142} />}
                    metricLabel="Across 7 categories"
                    buttonText="Checklist"
                    onButtonClick={() => { }}
                    icon={<CheckCircle2 className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Critical Issues"
                    description="Blockers preventing indexing."
                    metricValue={<CountUp to={0} />}
                    metricLabel="All clear!"
                    buttonText="Alerts"
                    onButtonClick={() => { }}
                    icon={<XCircle className="h-6 w-6" />}
                    color="rose"
                    className="max-w-none shadow-rose-500/20"
                />
            </div>

            <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Technical Audit Checklist</h3>
                <div className="space-y-3">
                    {[
                        { n: 'Robots.txt config', s: 'pass', d: 'Valid configuration found.' },
                        { n: 'XML Sitemap XML', s: 'pass', d: 'Sitemap updated 2 hours ago.' },
                        { n: 'Meta Title Length', s: 'warn', d: '14 products have titles > 60 chars.' },
                        { n: 'Image Alt Tags', s: 'warn', d: 'Missing alt tags on 4 product images.' },
                    ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center bg-slate-50 dark:bg-neutral-950 p-4 rounded-xl border border-slate-100 dark:border-neutral-800">
                            <div className="flex items-center gap-4">
                                {item.s === 'pass' ? <CheckCircle2 className="text-emerald-500" /> : <AlertTriangle className="text-amber-500" />}
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white">{item.n}</h4>
                                    <p className="text-sm text-slate-500">{item.d}</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="sm" className="text-blue-600 font-bold">Details</Button>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
