import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Terminal, AlertOctagon, Info, ShieldAlert, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';

const logsData = [
    { id: '1', timestamp: '2023-10-25 14:02:11.423Z', level: 'ERROR', service: 'stripe-webhook', message: 'Failed to verify webhook signature', meta: 'IP: 192.168.1.1' },
    { id: '2', timestamp: '2023-10-25 14:00:05.112Z', level: 'INFO', service: 'payment-intent', message: 'Created pi_3Nk...L2 successfully', meta: 'Amount: $45.00' },
    { id: '3', timestamp: '2023-10-25 13:58:45.901Z', level: 'WARN', service: 'risk-engine', message: 'Elevated risk score for transaction', meta: 'Score: 78/100' },
    { id: '4', timestamp: '2023-10-25 13:50:22.000Z', level: 'INFO', service: 'payout-job', message: 'Initiated daily bulk payout batch', meta: 'Count: 450' },
    { id: '5', timestamp: '2023-10-25 13:45:11.758Z', level: 'INFO', service: 'paypal-auth', message: 'Token successfully refreshed', meta: 'Expires in 3600s' },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

export function PaymentLogs() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Payment Logs & API</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Technical monitoring for Webhooks, API hits, and integration errors.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="hidden sm:flex border-slate-200 dark:border-neutral-800">
                        <Terminal size={16} className="mr-2" /> Open Console
                    </Button>
                </div>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div className="grid grid-cols-1 md:grid-cols-4 gap-6" variants={containerVariants}>
                {[
                    { title: "API Errors (24h)", val: "12", icon: AlertOctagon, color: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-500/10" },
                    { title: "Warn Events", val: "45", icon: ShieldAlert, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-500/10" },
                    { title: "Webhook Retries", val: "3", icon: RefreshCw => <Cpu size={24} />, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-500/10" },
                    { title: "Avg Resolution", val: "4.5m", icon: Info, color: "text-slate-500", bg: "bg-slate-50 dark:bg-neutral-800" },
                ].map((m, i) => (
                    <motion.div key={i} variants={itemVariants} whileHover={{ y: -5 }} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-5 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:shadow-2xl transition-all duration-300 flex items-center gap-4">
                        <div className={cn("p-3 rounded-xl", m.bg, m.color)}><m.icon size={24} /></div>
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest leading-tight">{m.title}</p>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{m.val}</h3>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Logs Terminal */}
            <motion.div variants={itemVariants} className="bg-black text-slate-300 rounded-[1.5rem] border border-neutral-800 shadow-xl dark:shadow-none transition-all duration-300 overflow-hidden flex flex-col font-mono">
                <div className="p-4 border-b border-neutral-800 flex justify-between items-center bg-neutral-900/50">
                    <div className="flex items-center gap-2">
                        <Terminal size={16} className="text-emerald-500" />
                        <span className="text-sm font-bold text-white tracking-widest">SYSTEM_LOGS &gt;_</span>
                    </div>
                    <div className="relative w-full sm:w-64 max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={14} />
                        <input type="text" placeholder="Grep..." className="w-full bg-neutral-900/80 border border-neutral-700 rounded-lg pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500" />
                    </div>
                </div>
                <div className="overflow-x-auto p-4 max-h-[500px] overflow-y-auto">
                    <table className="w-full text-left whitespace-nowrap text-xs">
                        <tbody className="divide-y divide-neutral-900">
                            {logsData.map(log => (
                                <tr key={log.id} className="hover:bg-neutral-900/30 transition-colors">
                                    <td className="py-2 pr-4 text-neutral-500 w-48">{log.timestamp}</td>
                                    <td className="py-2 pr-4">
                                        <span className={cn(
                                            "px-2 py-0.5 rounded text-[10px] font-bold tracking-wider",
                                            log.level === 'ERROR' ? "bg-rose-500/20 text-rose-400" :
                                                log.level === 'WARN' ? "bg-amber-500/20 text-amber-400" :
                                                    "bg-blue-500/20 text-blue-400"
                                        )}>{log.level}</span>
                                    </td>
                                    <td className="py-2 pr-4 text-emerald-400 font-bold">{log.service}</td>
                                    <td className="py-2 pr-4 font-semibold text-slate-200">{log.message}</td>
                                    <td className="py-2 pr-4 text-neutral-500 italic">{log.meta}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </motion.div>
    );
}
