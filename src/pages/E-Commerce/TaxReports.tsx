import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, Landmark, Building, FileText, AlertCircle, Percent, Download } from 'lucide-react';
import { HighlightCard } from '@/components/ui/card-5';
import CountUp from '@/components/ui/count-up';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { AnalyticsBarChart } from '@/components/ui/analytics-bar-chart';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

export function TaxReports() {
    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Landmark className="text-rose-500" /> Tax & Compliance
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Regional liabilities, collected jurisdictions, and export filings.</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <DateRangePicker onApply={() => { }} />
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-4 rounded-lg">
                        <Download size={16} /> Data Export
                    </Button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HighlightCard
                    title="Total Collected"
                    description="Gross tax liability."
                    metricValue={<>$<CountUp to={42500} /></>}
                    metricLabel="Across all jurisdictions"
                    buttonText="Ledger"
                    onButtonClick={() => { }}
                    icon={<DollarSign className="h-6 w-6" />}
                    color="rose"
                    className="max-w-none shadow-rose-500/20"
                />
                <HighlightCard
                    title="VAT/GST"
                    description="International value-added."
                    metricValue={<>$<CountUp to={18200} /></>}
                    metricLabel="B2B & B2C mixed"
                    buttonText="Invoices"
                    onButtonClick={() => { }}
                    icon={<Globe className="h-6 w-6" />}
                    color="blue"
                    className="max-w-none shadow-blue-500/20"
                />
                <HighlightCard
                    title="State Sales Tax"
                    description="US nexus liabilities."
                    metricValue={<>$<CountUp to={24300} /></>}
                    metricLabel="In 8 active states"
                    buttonText="Nexus Map"
                    onButtonClick={() => { }}
                    icon={<Building className="h-6 w-6" />}
                    color="amber"
                    className="max-w-none shadow-amber-500/20"
                />
                <HighlightCard
                    title="Effective Rate"
                    description="Blended global tax average."
                    metricValue={<><CountUp to={8.4} decimals={1} />%</>}
                    metricLabel="Of gross merchandise value"
                    buttonText="Analysis"
                    onButtonClick={() => { }}
                    icon={<Percent className="h-6 w-6" />}
                    color="emerald"
                    className="max-w-none shadow-emerald-500/20"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Tax by Jurisdiction</h3>
                        <Button variant="ghost" size="sm" className="text-rose-600 dark:text-rose-400">Export Filings</Button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left whitespace-nowrap">
                            <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                                <tr>
                                    <th className="px-4 py-3">Region / Country</th>
                                    <th className="px-4 py-3">Tax Type</th>
                                    <th className="px-4 py-3">Net Sales</th>
                                    <th className="px-4 py-3">Tax Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800 text-sm">
                                {[
                                    { reg: 'California, US', type: 'Sales Tax (State+Local)', sales: '$145,210.00', tax: '$12,450.00' },
                                    { reg: 'New York, US', type: 'Sales Tax', sales: '$84,200.00', tax: '$7,450.00' },
                                    { reg: 'United Kingdom', type: 'VAT (20%)', sales: '$42,100.00', tax: '$8,420.00' },
                                    { reg: 'Germany', type: 'VAT (19%)', sales: '$28,400.00', tax: '$5,396.00' },
                                    { reg: 'Texas, US', type: 'Sales Tax', sales: '$21,000.00', tax: '$1,312.50' },
                                ].map((item, i) => (
                                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-neutral-900/40">
                                        <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">{item.reg}</td>
                                        <td className="px-4 py-3 text-slate-600 dark:text-slate-400 font-mono text-xs">{item.type}</td>
                                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300 font-black">{item.sales}</td>
                                        <td className="px-4 py-3 font-black text-rose-600 dark:text-rose-400">{item.tax}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl flex items-start gap-3">
                        <AlertCircle className="text-amber-500 flex-shrink-0 mt-0.5" size={18} />
                        <div>
                            <p className="text-sm font-bold text-amber-800 dark:text-amber-200">VAT Registration Threshold Alert</p>
                            <p className="text-xs text-amber-700/80 dark:text-amber-400/80 mt-1">Your sales in France have reached €8,400. You are approaching the €10,000 distance selling threshold limit.</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="lg:col-span-1 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl p-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Tax Collection Monthly</h3>
                    <div className="h-[300px]">
                        <AnalyticsBarChart />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

// Ensure Globe is imported correctly in the above block, adding it manually here since it was missing in the initial block.
function Globe(props: any) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
}
