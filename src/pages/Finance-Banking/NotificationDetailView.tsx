import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, Bell, ShieldAlert, AlertCircle, Info, CheckCircle2,
    Calendar, Clock, User, Fingerprint, Lock, ShieldCheck, FileText,
    Mail, Smartphone, MessageSquare, Briefcase, Share2, Printer, Download,
    CheckCircle, Archive, AlertTriangle, ArrowRight, Check
} from 'lucide-react';
import { NotificationD } from './AllNotifications';

interface NotificationDetailViewProps {
    notification: NotificationD;
    onBack: () => void;
}

const TYPE_CFG: Record<string, { icon: any; cls: string; bg: string; grad: string; border: string }> = {
    Alert: { icon: ShieldAlert, cls: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/20', grad: 'from-rose-500 to-red-700', border: 'border-rose-200 dark:border-rose-900/50' },
    Warning: { icon: AlertCircle, cls: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20', grad: 'from-amber-500 to-orange-600', border: 'border-amber-200 dark:border-amber-900/50' },
    Info: { icon: Info, cls: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20', grad: 'from-blue-500 to-indigo-600', border: 'border-blue-200 dark:border-blue-900/50' },
    Success: { icon: CheckCircle2, cls: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20', grad: 'from-emerald-500 to-teal-600', border: 'border-emerald-200 dark:border-emerald-900/50' },
};

const CH_ICONS: Record<string, any> = {
    Email: Mail, SMS: MessageSquare, Push: Smartphone
};

const DUMMY_TIMELINE = [
    { id: 1, type: 'trigger', title: 'Event Triggered', time: '10:45 AM', desc: 'System matched criteria for alert rule #AR-993.' },
    { id: 2, type: 'process', title: 'Payload Generated', time: '10:45 AM', desc: 'Alert payload formatted and queued for dispatch.' },
    { id: 3, type: 'dispatch', title: 'Dispatched to Channels', time: '10:46 AM', desc: 'Sent via Email, SMS based on routing preferences.' },
    { id: 4, type: 'view', title: 'Viewed by User', time: '11:15 AM', desc: 'Notification opened in dashboard by admin.' },
];

const fd = (d = 0) => ({ initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

export default function NotificationDetailView({ notification, onBack }: NotificationDetailViewProps) {
    const conf = TYPE_CFG[notification.type];
    const Icon = conf.icon;

    const [notes, setNotes] = useState('');

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex items-center justify-between bg-white dark:bg-neutral-900/80 p-4 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onBack}
                        className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-neutral-700 text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all font-bold"
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-slate-400 tracking-wider">NOTIF ID: {notification.id}</span>
                            <span className={cn("text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded", conf.bg, conf.cls)}>
                                {notification.type}
                            </span>
                            <span className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 text-slate-500">
                                {notification.category}
                            </span>
                        </div>
                        <h2 className="text-xl font-black text-slate-800 dark:text-white leading-none">Notification Details</h2>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 transition-colors tooltip-trigger" title="Print Log">
                        <Printer size={16} />
                    </button>
                    <button className="p-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 transition-colors tooltip-trigger" title="Download JSON">
                        <Download size={16} />
                    </button>
                    <button className="p-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 transition-colors tooltip-trigger" title="Share">
                        <Share2 size={16} />
                    </button>
                </div>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">

                {/* Left Column (Message Context & Timeline) */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Message Callout */}
                    <motion.div {...fd(0.1)} className={cn("rounded-2xl border bg-white dark:bg-neutral-900 overflow-hidden shadow-sm relative", conf.border)}>
                        <div className={cn("absolute top-0 left-0 w-1.5 bottom-0 bg-gradient-to-b", conf.grad)} />

                        <div className="p-6 md:p-8 ml-1.5">
                            <div className="flex items-center gap-4 mb-6">
                                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner", conf.bg, conf.border)}>
                                    <Icon size={28} className={conf.cls} />
                                </div>
                                <div className="flex-1">
                                    <h1 className="text-2xl font-black text-slate-900 dark:text-white leading-tight mb-2">{notification.title}</h1>
                                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                                        <span className="flex items-center gap-1.5"><Calendar size={14} /> Aug 12, 2025</span>
                                        <span className="flex items-center gap-1.5"><Clock size={14} /> {notification.timestamp}</span>
                                        <span className="flex items-center gap-1.5 ml-auto">
                                            Delivery:
                                            {notification.channel.map(ch => {
                                                const CIco = CH_ICONS[ch];
                                                return <CIco key={ch} size={14} className="text-slate-400" title={ch} />
                                            })}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-5 border border-slate-100 dark:border-neutral-800">
                                <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium text-sm">
                                    {notification.message}
                                </p>

                                {/* Simulated Technical Payload */}
                                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-neutral-700">
                                    <p className="text-xs font-bold text-slate-500 mb-2">Technical Payload Data (JSON)</p>
                                    <div className="bg-slate-900 text-slate-300 p-4 rounded-xl text-[11px] font-mono overflow-x-auto shadow-inner">
                                        <pre><code>{`{
  "eventId": "${notification.id}_${Math.random().toString(36).substring(7)}",
  "sourceSystem": "CoreBanking_TX_Node",
  "severityLevel": "${notification.type.toUpperCase()}",
  "triggerRule": "AML_RULE_88.4",
  "timestampConfig": {
    "utc": "2025-08-12T10:45:00Z",
    "timezone": "America/New_York"
  },
  "metadata": {
    "ipAddress": "192.168.1.45",
    "sessionId": "usr_992kxmsld",
    "flaggedBy": "AI_Monitor_V2"
  }
}`}</code></pre>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 mt-6">
                                {notification.type === 'Alert' || notification.type === 'Warning' ? (
                                    <>
                                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all">
                                            <CheckCircle size={16} /> Mark as Resolved
                                        </button>
                                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 font-bold text-sm hover:bg-rose-100 dark:hover:bg-rose-900/40 transition-all">
                                            <AlertTriangle size={16} /> Escalate Issue
                                        </button>
                                    </>
                                ) : (
                                    <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-50 dark:hover:bg-neutral-900 transition-all">
                                        <Archive size={16} /> Archive Log
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Timeline */}
                    <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
                        <h3 className="text-sm font-black text-slate-800 dark:text-white flex items-center gap-2 mb-6">
                            <Clock size={16} className="text-indigo-500" /> Event Audit Trail
                        </h3>
                        <div className="relative pl-6 space-y-8 before:absolute before:inset-0 before:ml-8 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-neutral-800 before:to-transparent">
                            {DUMMY_TIMELINE.map((item, idx) => (
                                <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                    <div className={cn(
                                        "flex items-center justify-center w-6 h-6 rounded-full border-2 border-white dark:border-neutral-900 bg-slate-200 dark:bg-neutral-700 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10",
                                        idx === 0 ? "bg-emerald-500" : idx === DUMMY_TIMELINE.length - 1 ? "bg-blue-500" : ""
                                    )}>
                                        <div className="w-1.5 h-1.5 bg-white rounded-full" />
                                    </div>
                                    <div className="w-[calc(100%-3rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm group-hover:border-blue-200 dark:group-hover:border-blue-900 transition-all">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="font-bold text-slate-800 dark:text-white text-xs">{item.title}</span>
                                            <span className="font-bold text-slate-400 text-[10px] bg-slate-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded">{item.time}</span>
                                        </div>
                                        <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Right Column (Meta & Actions) */}
                <div className="space-y-6">
                    {/* Entity Relationships */}
                    <motion.div {...fd(0.15)} className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
                        <h3 className="text-xs font-black text-slate-800 dark:text-white flex items-center gap-2 mb-4 uppercase tracking-wider">
                            <ArrowRight size={14} className="text-slate-400" /> Related Entities
                        </h3>
                        <div className="space-y-3">
                            <div className="p-3 rounded-xl border border-slate-100 dark:border-neutral-800 hover:border-blue-200 dark:hover:border-blue-900/50 bg-slate-50/50 dark:bg-neutral-800/30 cursor-pointer transition-colors flex items-center gap-3 group">
                                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs ring-2 ring-white dark:ring-neutral-900 shrink-0">
                                    US
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-600 transition-colors">Target User / Customer</span>
                                    <span className="text-[10px] text-slate-400 font-semibold">CUST-89432 (Retail)</span>
                                </div>
                            </div>

                            <div className="p-3 rounded-xl border border-slate-100 dark:border-neutral-800 hover:border-purple-200 dark:hover:border-purple-900/50 bg-slate-50/50 dark:bg-neutral-800/30 cursor-pointer transition-colors flex items-center gap-3 group">
                                <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-xs ring-2 ring-white dark:ring-neutral-900 shrink-0">
                                    <ShieldCheck size={14} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-purple-600 transition-colors">Triggering Security Policy</span>
                                    <span className="text-[10px] text-slate-400 font-semibold">Policy: MAX_FAILED_ATTEMPTS</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Resolution Notes */}
                    <motion.div {...fd(0.25)} className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
                        <h3 className="text-xs font-black text-slate-800 dark:text-white flex items-center gap-2 mb-4 uppercase tracking-wider">
                            <FileText size={14} className="text-slate-400" /> Analyst Notes
                        </h3>
                        <div className="mb-4">
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Add resolution notes, findings, or context for auditors..."
                                className="w-full h-32 p-3 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800/50 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white dark:focus:bg-neutral-900 transition-all resize-none text-slate-700 dark:text-slate-300"
                            />
                        </div>
                        <button className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 font-bold text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2">
                            <Check size={14} /> Save Note to Audit Log
                        </button>
                    </motion.div>

                    {/* System Info */}
                    <motion.div {...fd(0.3)} className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
                        <h3 className="text-xs font-black text-slate-500 flex items-center gap-2 mb-4 uppercase tracking-wider">
                            System Diagnostics
                        </h3>
                        <ul className="space-y-3 text-[11px] font-semibold">
                            <li className="flex justify-between border-b border-slate-100 dark:border-neutral-800/50 pb-2">
                                <span className="text-slate-400">Node Dispatcher</span>
                                <span className="text-slate-700 dark:text-slate-300">us-east1-a</span>
                            </li>
                            <li className="flex justify-between border-b border-slate-100 dark:border-neutral-800/50 pb-2">
                                <span className="text-slate-400">Queue Time</span>
                                <span className="text-slate-700 dark:text-slate-300">42ms</span>
                            </li>
                            <li className="flex justify-between border-b border-slate-100 dark:border-neutral-800/50 pb-2">
                                <span className="text-slate-400">Encrypted Status</span>
                                <span className="text-emerald-500 flex items-center gap-1"><Lock size={10} /> AES-256</span>
                            </li>
                            <li className="flex justify-between pt-1">
                                <span className="text-slate-400">Log ID</span>
                                <span className="text-slate-500 font-mono">LG-{Math.floor(Math.random() * 90000) + 10000}</span>
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
