import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Settings, ShieldCheck, Mail, Smartphone, Globe, Lock, Key, Server,
    Save, RefreshCw, EyeOff, CheckCircle2, AlertTriangle, Eye
} from 'lucide-react';

const fd = (d = 0) => ({ initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

export default function NotificationSettings() {
    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Settings size={11} />
                        <span className="font-medium text-slate-500">Notifications &amp; Alerts</span>
                        <span className="text-slate-300">/</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Network &amp; Integration Settings</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#475569,#1e293b)' }}>
                            <Settings size={18} />
                        </div>
                        Gateway Provider Config
                    </h1>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 shadow-sm transition-all">
                        <RefreshCw size={14} /> Test Links
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all">
                        <Save size={14} /> Deploy Configuration
                    </button>
                </div>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* Primary Email Gateway (SMTP) */}
                    <motion.div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm p-6 overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-1.5 bottom-0 bg-blue-500 rounded-l-2xl" />
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-900/50">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <h2 className="text-sm font-bold text-slate-800 dark:text-white">Enterprise Email SMTP</h2>
                                    <p className="text-[11px] font-semibold text-slate-400">AWS SES Dedicated IP Pool</p>
                                </div>
                            </div>
                            <span className="flex items-center gap-1.5 px-2 py-1 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                <CheckCircle2 size={12} /> Connected
                            </span>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Hostname</label>
                                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700 rounded-lg text-xs text-slate-700 dark:text-slate-300 font-mono shadow-inner">
                                    <Server size={14} className="text-slate-400" /> email-smtp.us-east-1.amazonaws.com
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Port Binding</label>
                                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700 rounded-lg text-xs text-slate-700 dark:text-slate-300 font-mono shadow-inner">
                                    587 (TLS/STARTTLS)
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">IAM User</label>
                                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700 rounded-lg text-xs text-slate-700 dark:text-slate-300 font-mono shadow-inner">
                                    <Key size={14} className="text-slate-400" /> AKIAIOSFODNN7EXAMPLE
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center justify-between">
                                    <span>Secret Auth Key</span>
                                    <button className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"><Eye size={10} /></button>
                                </label>
                                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700 rounded-lg text-xs text-slate-700 dark:text-slate-300 font-mono shadow-inner">
                                    <Lock size={14} className="text-slate-400" /> •••••••••••••••••••••••••••••••
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* SMS API Provider */}
                    <motion.div {...fd(0.15)} className="bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm p-6 overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-1.5 bottom-0 bg-emerald-500 rounded-l-2xl" />
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-100 dark:border-emerald-900/50">
                                    <Smartphone size={18} />
                                </div>
                                <div>
                                    <h2 className="text-sm font-bold text-slate-800 dark:text-white">Global SMS Gateway</h2>
                                    <p className="text-[11px] font-semibold text-slate-400">Twilio Enterprise API</p>
                                </div>
                            </div>
                            <span className="flex items-center gap-1.5 px-2 py-1 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                <CheckCircle2 size={12} /> Connected
                            </span>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Account SID</label>
                                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700 rounded-lg text-xs text-slate-700 dark:text-slate-300 font-mono shadow-inner">
                                    <Key size={14} className="text-slate-400" /> AC38291880482910398402
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">Auth Token</label>
                                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700 rounded-lg text-xs text-slate-700 dark:text-slate-300 font-mono shadow-inner">
                                    <Lock size={14} className="text-slate-400" /> •••••••••••••••••••••••••••••••
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Side Preferences */}
                <div className="space-y-6">
                    <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm p-6">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4">API Throttling Rules</h3>

                        <div className="space-y-5">
                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Max SMS burst / sec</span>
                                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded">150 TPS</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[60%]" />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Max Emails burst / sec</span>
                                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded">2,500 TPS</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-500 w-[80%]" />
                                </div>
                            </div>

                            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/50 rounded-xl flex items-start gap-2.5 mt-2">
                                <AlertTriangle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                                <p className="text-[10px] font-semibold text-amber-700 dark:text-amber-400 leading-snug">
                                    Increasing throughput limits may trigger SLA penalty clauses with Twilio upstream provider.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div {...fd(0.25)} className="bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-sm p-6">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4">Data Residency</h3>

                        <label className="flex items-center justify-between p-3 border border-slate-100 dark:border-neutral-800 rounded-xl mb-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors">
                            <span className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300"><Globe size={14} className="text-slate-400" /> Keep logs in US-East-1</span>
                            <div className="w-8 h-4 bg-blue-500 rounded-full relative shadow-inner"><div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow" /></div>
                        </label>

                        <label className="flex items-center justify-between p-3 border border-slate-100 dark:border-neutral-800 rounded-xl mb-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors">
                            <span className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300"><ShieldCheck size={14} className="text-slate-400" /> End-to-End PII Encrypt</span>
                            <div className="w-8 h-4 bg-blue-500 rounded-full relative shadow-inner"><div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow" /></div>
                        </label>

                        <p className="text-[10px] text-slate-400 font-semibold px-2 leading-relaxed">Changes to encryption rules require a full database master key rotation procedure.</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
