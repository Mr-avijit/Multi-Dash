import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    LayoutTemplate, Mail, MessageSquare, Smartphone, Plus, Edit3,
    Copy, Trash2, Search, Filter, Eye
} from 'lucide-react';

const TEMPLATES = [
    { id: 'TPL-01', name: 'Monthly E-Statement', channel: 'Email', status: 'Active', vars: ['{{name}}', '{{statement_link}}'], lastUpdated: '12 Aug 2025' },
    { id: 'TPL-02', name: 'Login OTP Auth', channel: 'SMS', status: 'Active', vars: ['{{otp}}', '{{time}}'], lastUpdated: '10 Aug 2025' },
    { id: 'TPL-03', name: 'Large Txn Alert', channel: 'Push', status: 'Active', vars: ['{{amount}}', '{{merchant}}'], lastUpdated: '05 Aug 2025' },
    { id: 'TPL-04', name: 'KYC Expiry Reminder', channel: 'Email', status: 'Draft', vars: ['{{name}}', '{{expiry_date}}'], lastUpdated: '01 Aug 2025' },
    { id: 'TPL-05', name: 'Loan Emi Due', channel: 'SMS', status: 'Active', vars: ['{{amount}}', '{{due_date}}'], lastUpdated: '28 Jul 2025' },
    { id: 'TPL-06', name: 'Security Breach Notice', channel: 'Email', status: 'Inactive', vars: ['{{name}}', '{{ip_address}}'], lastUpdated: '15 Jul 2025' },
];

const fd = (d = 0) => ({ initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

export default function AlertTemplates() {
    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <LayoutTemplate size={11} />
                        <span className="font-medium text-slate-500">Notifications &amp; Alerts</span>
                        <span className="text-slate-300">/</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Alert Templates</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)' }}>
                            <LayoutTemplate size={18} />
                        </div>
                        Message Templates
                    </h1>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all">
                        <Plus size={14} /> Create New Template
                    </button>
                </div>
            </motion.div>

            {/* Controls */}
            <motion.div {...fd(0.1)} className="flex items-center justify-between gap-4 bg-white dark:bg-neutral-900/80 p-4 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex items-center gap-2">
                    <button className="px-4 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-neutral-800 text-slate-800 dark:text-white border border-slate-200 dark:border-neutral-700">All</button>
                    <button className="px-4 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors border border-transparent">Email</button>
                    <button className="px-4 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors border border-transparent">SMS</button>
                    <button className="px-4 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors border border-transparent">Push</button>
                </div>
                <div className="relative">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" placeholder="Search templates..." className="pl-9 pr-4 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900 focus:outline-none focus:border-blue-500 w-64 transition-colors" />
                </div>
            </motion.div>

            {/* Template Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TEMPLATES.map((tpl, i) => (
                    <motion.div key={tpl.id} {...fd(0.2 + i * 0.05)} className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-blue-900 transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center border",
                                    tpl.channel === 'Email' ? "bg-blue-50 border-blue-100 text-blue-600 dark:bg-blue-900/20 dark:border-blue-900/50" :
                                        tpl.channel === 'SMS' ? "bg-emerald-50 border-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:border-emerald-900/50" :
                                            "bg-purple-50 border-purple-100 text-purple-600 dark:bg-purple-900/20 dark:border-purple-900/50"
                                )}>
                                    {tpl.channel === 'Email' && <Mail size={16} />}
                                    {tpl.channel === 'SMS' && <MessageSquare size={16} />}
                                    {tpl.channel === 'Push' && <Smartphone size={16} />}
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-800 dark:text-white line-clamp-1">{tpl.name}</h3>
                                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">ID: {tpl.id}</span>
                                </div>
                            </div>
                            <span className={cn("text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border",
                                tpl.status === 'Active' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-900/50" :
                                    tpl.status === 'Draft' ? "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:border-amber-900/50" :
                                        "bg-slate-100 text-slate-500 border-slate-200 dark:bg-neutral-800 dark:text-slate-400 dark:border-neutral-700"
                            )}>
                                {tpl.status}
                            </span>
                        </div>

                        <div className="mb-4">
                            <p className="text-xs font-bold text-slate-500 mb-2">Variables in use:</p>
                            <div className="flex flex-wrap gap-1.5">
                                {tpl.vars.map(v => (
                                    <span key={v} className="bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded text-[10px] font-mono border border-slate-200 dark:border-neutral-700 shadow-sm">
                                        {v}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-neutral-800">
                            <span className="text-[10px] font-semibold text-slate-400">Upd: {tpl.lastUpdated}</span>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors tooltip-trigger" title="Preview"><Eye size={14} /></button>
                                <button className="p-1.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors tooltip-trigger" title="Edit"><Edit3 size={14} /></button>
                                <button className="p-1.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors tooltip-trigger" title="Duplicate"><Copy size={14} /></button>
                                <button className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors tooltip-trigger" title="Delete"><Trash2 size={14} /></button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
