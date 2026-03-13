import React from 'react';
import { motion } from 'motion/react';
import { Download, FileDown, FileSpreadsheet, FileJson, Clock, CheckCircle2 } from 'lucide-react';
import { HighlightCard } from '@/components/ui/card-5';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function ExportReports() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Download className="text-blue-500" /> Export Engine
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Configure date ranges and download compiled datasets.</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <DateRangePicker onApply={() => { }} />
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-4 rounded-lg">
                        <Download size={16} /> Run Exporter
                    </Button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HighlightCard
                    title="Sales & Revenue"
                    description="All transaction ledgers."
                    metricValue="CSV / Excel"
                    metricLabel="Includes SKU level data"
                    buttonText="Export Now"
                    onButtonClick={() => { }}
                    icon={<FileSpreadsheet className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
                <HighlightCard
                    title="Customer Database"
                    description="Marketing opt-ins & cohorts."
                    metricValue="CSV / JSON"
                    metricLabel="Privacy compliant"
                    buttonText="Download"
                    onButtonClick={() => { }}
                    icon={<FileJson className="h-6 w-6" />}
                    color="violet"
                    className="max-w-none shadow-purple-500/20"
                />
                <HighlightCard
                    title="Tax Filings"
                    description="Standardized jurisdiction logs."
                    metricValue="PDF / Excel"
                    metricLabel="Auto-calculated totals"
                    buttonText="Generate"
                    onButtonClick={() => { }}
                    icon={<FileDown className="h-6 w-6" />}
                    color="rose"
                    className="max-w-none shadow-rose-500/20"
                />
                <HighlightCard
                    title="Custom Report"
                    description="Choose variables using API."
                    metricValue="Advanced"
                    metricLabel="Webhooks or JSON"
                    buttonText="Configure"
                    onButtonClick={() => { }}
                    icon={<Download className="h-6 w-6" />}
                    color="slate"
                    className="max-w-none shadow-slate-500/20"
                />
            </div>

            <div className="grid grid-cols-1 gap-6 mt-6">
                <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Export History</h3>
                        <Button variant="ghost" size="sm" className="text-slate-500 hover:text-slate-900 dark:hover:text-white">Clear History</Button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left whitespace-nowrap">
                            <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                                <tr>
                                    <th className="px-4 py-3">Report Name</th>
                                    <th className="px-4 py-3">Format</th>
                                    <th className="px-4 py-3">Date Range</th>
                                    <th className="px-4 py-3">Generated At</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 text-sm">
                                {[
                                    { name: 'Q3 Global Tax Returns', type: 'PDF', range: 'Jul 1 - Sep 30, 2024', generated: 'Today, 2:45 PM', stat: 'Ready' },
                                    { name: 'Black Friday Core Sales', type: 'Excel (.xlsx)', range: 'Nov 22 - Nov 28, 2024', generated: 'Yesterday, 9:12 AM', stat: 'Ready' },
                                    { name: 'VIP Cust Cohort (1k spent)', type: 'CSV', range: 'All Time', generated: 'Yesterday, 8:40 AM', stat: 'Ready' },
                                    { name: 'Huge Inventory Pull', type: 'JSON', range: 'All Time', generated: 'Current', stat: 'Processing' },
                                ].map((item, i) => (
                                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-neutral-900/40">
                                        <td className="px-4 py-4 font-bold text-slate-900 dark:text-white flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-slate-100 dark:bg-neutral-800">
                                                {item.stat === 'Processing' ? <Clock className="text-amber-500 animate-spin" size={16} /> : <CheckCircle2 className="text-emerald-500" size={16} />}
                                            </div>
                                            {item.name}
                                        </td>
                                        <td className="px-4 py-4 text-slate-600 dark:text-slate-400 font-mono text-xs">{item.type}</td>
                                        <td className="px-4 py-4 text-slate-500 text-xs">{item.range}</td>
                                        <td className="px-4 py-4 text-slate-500 text-xs">{item.generated}</td>
                                        <td className="px-4 py-4">
                                            <span className={cn(
                                                "px-2 py-1 text-[10px] uppercase font-black tracking-widest rounded border",
                                                item.stat === 'Ready' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400" :
                                                    "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400"
                                            )}>{item.stat}</span>
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            <Button variant="outline" size="sm" disabled={item.stat !== 'Ready'} className="text-xs py-1 h-8">Download</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
