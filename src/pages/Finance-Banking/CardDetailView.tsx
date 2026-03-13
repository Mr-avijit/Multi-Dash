import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, Download, CreditCard, ChevronRight, CheckCircle2,
    AlertTriangle, Shield, Clock, BarChart3, Lock, Unlock,
    RefreshCw, XCircle, Info, Activity, MapPin, Phone, User, FileText
} from 'lucide-react';
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';

export interface CardRecord {
    id: string; cardNo: string; holder: string; type: string; status: string;
    limit: number; used: number; transactions: number; branch: string;
    issued: string; expiry: string; alerts: number;
}

interface Props { card: CardRecord; onBack: () => void; }
type TabKey = 'overview' | 'transactions' | 'limits' | 'alerts';
type ActionType = 'block' | 'replace' | 'limit' | null;

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const fmtK = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : fmt(n);
const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40';

const TYPE_COLOR: Record<string, string> = { Credit: '#1d4ed8', Debit: '#059669', Corporate: '#f59e0b', Prepaid: '#7c3aed' };

const TXN_HIST = [
    { m: 'Sep', spend: 18400, cnt: 42 }, { m: 'Oct', spend: 22100, cnt: 51 },
    { m: 'Nov', spend: 19800, cnt: 46 }, { m: 'Dec', spend: 31200, cnt: 68 },
    { m: 'Jan', spend: 24600, cnt: 55 }, { m: 'Feb', spend: 27400, cnt: 63 },
];
const RECENT_TXNS = [
    { date: '04 Mar 2025', merchant: 'Amazon India', cat: 'Online Shopping', amt: 4299, status: 'Success', ref: 'TXN-8841-2392' },
    { date: '03 Mar 2025', merchant: 'McDonald\'s JP Nagar', cat: 'Dining', amt: 840, status: 'Success', ref: 'TXN-8841-2381' },
    { date: '02 Mar 2025', merchant: 'BPCL Fuel Station', cat: 'Fuel', amt: 3200, status: 'Success', ref: 'TXN-8841-2374' },
    { date: '01 Mar 2025', merchant: 'Shoppers Stop', cat: 'Retail', amt: 8750, status: 'Success', ref: 'TXN-8841-2361' },
    { date: '28 Feb 2025', merchant: 'IndiGo Airlines', cat: 'Travel', amt: 12400, status: 'Success', ref: 'TXN-8841-2348' },
    { date: '27 Feb 2025', merchant: 'Unknown Merchant', cat: 'Online', amt: 15000, status: 'Flagged', ref: 'TXN-8841-2339' },
];

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

export default function CardDetailView({ card, onBack }: Props) {
    const [activeTab, setActiveTab] = useState<TabKey>('overview');
    const [action, setAction] = useState<ActionType>(null);
    const [submitted, setSubmitted] = useState(false);
    const [blockReason, setBlockReason] = useState('Lost card');
    const [blockMode, setBlockMode] = useState('Temporary');
    const [replaceReason, setReplaceReason] = useState('Damaged card');
    const [newLimit, setNewLimit] = useState('');
    const [limitReason, setLimitReason] = useState('Customer request');
    const [acked, setAcked] = useState(false);

    const color = TYPE_COLOR[card.type] ?? '#1d4ed8';
    const util = card.limit > 0 ? Math.round((card.used / card.limit) * 100) : 0;
    const available = card.limit - card.used;

    const tabs: { key: TabKey; label: string }[] = [
        { key: 'overview', label: 'Overview' },
        { key: 'transactions', label: 'Transactions' },
        { key: 'limits', label: 'Limits & Controls' },
        { key: 'alerts', label: 'Alerts & Security' },
    ];

    const ST_CFG: Record<string, string> = {
        Active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
        Blocked: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400',
        Expired: 'bg-slate-100 text-slate-500',
        Hotlisted: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
    };

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-300 shadow-sm transition-all">
                        <ArrowLeft size={16} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                            <span className="hover:text-blue-600 cursor-pointer" onClick={onBack}>Card Reports</span>
                            <ChevronRight size={11} />
                            <span className="font-semibold text-slate-700 dark:text-slate-300">Card Detail</span>
                        </div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: color }}>
                                <CreditCard size={14} />
                            </div>
                            {card.type} Card — {card.holder}
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-mono bg-slate-100 dark:bg-neutral-800 text-slate-500 px-3 py-1.5 rounded-lg">{card.cardNo}</span>
                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full', ST_CFG[card.status] ?? 'bg-slate-100 text-slate-500')}>{card.status}</span>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                        <Download size={13} /> Statement
                    </button>
                </div>
            </motion.div>

            {/* ── Hero Card Visual ── */}
            <motion.div {...fd(0.05)} className="relative rounded-2xl overflow-hidden shadow-xl" style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)`, minHeight: 160 }}>
                <div className="absolute inset-0 opacity-10">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="absolute rounded-full border border-white" style={{ width: 80 + i * 80, height: 80 + i * 80, top: -40 + i * 10, right: -40 + i * 5, opacity: 0.4 }} />
                    ))}
                </div>
                <div className="relative p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <p className="text-white/70 text-xs mb-1">{card.type} Card</p>
                        <p className="text-white font-black text-2xl tracking-widest mb-3">{card.cardNo}</p>
                        <p className="text-white font-semibold text-sm">{card.holder}</p>
                        <p className="text-white/70 text-xs mt-1">{card.branch} · Issued {card.issued} · Expires {card.expiry}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <div className="text-right">
                            <p className="text-white/70 text-xs">Credit Limit</p>
                            <p className="text-white font-black text-xl">{fmtK(card.limit)}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-white/70 text-xs">Available</p>
                            <p className="text-white font-bold text-base">{fmtK(available)}</p>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <div className="w-24 h-1.5 rounded-full bg-white/30 overflow-hidden">
                                <div className="h-full rounded-full bg-white transition-all" style={{ width: `${util}%` }} />
                            </div>
                            <span className="text-white/80 text-[10px] font-bold">{util}% used</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* ── KPI Strip ── */}
            <motion.div {...fd(0.08)} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Total Limit', v: fmtK(card.limit), c: 'text-slate-800 dark:text-white' },
                    { l: 'Amount Used', v: fmtK(card.used), c: util > 80 ? 'text-rose-600' : util > 60 ? 'text-amber-600' : 'text-emerald-600' },
                    { l: 'Available', v: fmtK(available), c: 'text-blue-600' },
                    { l: 'Transactions (Feb)', v: card.transactions.toString(), c: 'text-slate-800 dark:text-white' },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-[10px] text-slate-400 mb-0.5">{k.l}</p>
                        <p className={cn('text-lg font-black', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* ── Tabs ── */}
            <motion.div {...fd(0.1)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit overflow-x-auto">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => { setActiveTab(t.key); setAction(null); setSubmitted(false); setAcked(false); }}
                        className={cn('px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            activeTab === t.key ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {t.label}
                    </button>
                ))}
            </motion.div>

            {/* ── OVERVIEW TAB ── */}
            {activeTab === 'overview' && (
                <motion.div {...fd(0.12)} className="space-y-5">
                    {/* Quick Actions */}
                    <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Card Management Actions</p>
                        <div className="grid sm:grid-cols-3 gap-4">
                            {([
                                { key: 'block' as ActionType, label: card.status === 'Blocked' ? 'Unblock Card' : 'Block Card', icon: card.status === 'Blocked' ? <Unlock size={18} /> : <Lock size={18} />, c: 'rose', desc: 'Temporarily or permanently block this card for security.' },
                                { key: 'replace' as ActionType, label: 'Replace Card', icon: <RefreshCw size={18} />, c: 'amber', desc: 'Issue a replacement card — lost, stolen, or damaged.' },
                                { key: 'limit' as ActionType, label: 'Modify Limit', icon: <Activity size={18} />, c: 'blue', desc: 'Increase or decrease the credit/spend limit on this card.' },
                            ]).map(a => (
                                <button key={a.key as string} onClick={() => { setAction(a.key); setSubmitted(false); setAcked(false); }}
                                    className={cn('p-4 rounded-2xl border-2 text-left transition-all hover:shadow-md',
                                        action === a.key ? `border-${a.c}-400 bg-${a.c}-50 dark:bg-${a.c}-900/10` : 'border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-slate-200')}>
                                    <div className="flex items-center gap-2.5 mb-2">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-${a.c}-50 dark:bg-${a.c}-900/20`}>
                                            <span className={`text-${a.c}-600`}>{a.icon}</span>
                                        </div>
                                        <span className="text-sm font-bold text-slate-800 dark:text-white">{a.label}</span>
                                    </div>
                                    <p className="text-xs text-slate-500">{a.desc}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {action && !submitted && (
                            <motion.div key={action as string} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                                {/* BLOCK */}
                                {action === 'block' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center"><Lock size={18} className="text-rose-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Block / Unblock Card</h3><p className="text-xs text-slate-400">Immediate effect — RBI guidelines compliant</p></div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Block Type</label>
                                                <select className={inputCls} value={blockMode} onChange={e => setBlockMode(e.target.value)}>
                                                    {['Temporary', 'Permanent', 'Hotlist (Fraud)'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Reason</label>
                                                <select className={inputCls} value={blockReason} onChange={e => setBlockReason(e.target.value)}>
                                                    {['Lost card', 'Stolen card', 'Suspicious activity', 'Customer request', 'Fraud confirmed', 'Card damaged'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                        </div>
                                        <div className="p-3 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-2">
                                            <AlertTriangle size={13} className="text-rose-600 flex-shrink-0 mt-0.5" />
                                            <p className="text-xs text-rose-700">Blocking this card will <strong>immediately decline</strong> all future transactions. Customer will be notified via SMS and email.</p>
                                        </div>
                                        <label className="flex items-start gap-2.5 cursor-pointer">
                                            <input type="checkbox" required className="mt-0.5 accent-rose-600" checked={acked} onChange={e => setAcked(e.target.checked)} />
                                            <span className="text-xs text-slate-500">I confirm this action is authorized and will be logged in the audit trail per RBI Circular RBI/2022-23/64.</span>
                                        </label>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-all"><Lock size={13} />Confirm Block</button>
                                        </div>
                                    </form>
                                )}
                                {/* REPLACE */}
                                {action === 'replace' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center"><RefreshCw size={18} className="text-amber-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Replace Card</h3><p className="text-xs text-slate-400">New card issued within 3–5 working days</p></div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Reason for Replacement</label>
                                                <select className={inputCls} value={replaceReason} onChange={e => setReplaceReason(e.target.value)}>
                                                    {['Damaged card', 'Lost card', 'Stolen card', 'Expired card', 'PIN forgotten', 'Chip malfunction'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Delivery Address</label>
                                                <select className={inputCls}>
                                                    {['Registered Address', 'Branch Pickup', 'Alternate Address'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Delivery Speed</label>
                                                <select className={inputCls}>
                                                    {['Standard (5–7 days)', 'Express (2–3 days)', 'Instant (Branch pickup)'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Mobile (OTP verification)</label>
                                                <input className={inputCls} required placeholder="Registered mobile number" /></div>
                                        </div>
                                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-2">
                                            <Info size={13} className="text-amber-600 flex-shrink-0 mt-0.5" />
                                            <p className="text-xs text-amber-700">Current card <strong>{card.cardNo}</strong> will be blocked upon replacement issuance. Replacement fee ₹250 + GST may apply.</p>
                                        </div>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition-all"><RefreshCw size={13} />Issue Replacement</button>
                                        </div>
                                    </form>
                                )}
                                {/* LIMIT */}
                                {action === 'limit' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"><Activity size={18} className="text-blue-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Modify Credit Limit</h3><p className="text-xs text-slate-400">Current limit: <strong>{fmtK(card.limit)}</strong></p></div>
                                        </div>
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100"><p className="text-[10px] text-slate-400 mb-0.5">Current Limit</p><p className="text-sm font-black text-slate-800 dark:text-white">{fmtK(card.limit)}</p></div>
                                            <div className="p-3 rounded-xl bg-amber-50 border border-amber-100"><p className="text-[10px] text-amber-600 mb-0.5">Used</p><p className="text-sm font-black text-amber-700">{fmtK(card.used)}</p></div>
                                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100"><p className="text-[10px] text-emerald-600 mb-0.5">Available</p><p className="text-sm font-black text-emerald-700">{fmtK(available)}</p></div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">New Limit (₹)</label>
                                                <input className={inputCls} required placeholder="e.g. 300000" value={newLimit} onChange={e => setNewLimit(e.target.value)} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Reason</label>
                                                <select className={inputCls} value={limitReason} onChange={e => setLimitReason(e.target.value)}>
                                                    {['Customer request', 'Credit score improvement', 'Income increase', 'Promotional offer', 'Risk management', 'Regulatory requirement'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                        </div>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"><Activity size={13} />Update Limit</button>
                                        </div>
                                    </form>
                                )}
                            </motion.div>
                        )}
                        {submitted && (
                            <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-10 flex flex-col items-center gap-4 text-center">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center"><CheckCircle2 size={28} className="text-emerald-600" /></div>
                                <div>
                                    <h3 className="text-base font-black text-slate-900 dark:text-white">Request Submitted</h3>
                                    <p className="text-sm text-slate-500 mt-1">{action === 'block' ? 'Card block' : action === 'replace' ? 'Replacement request' : 'Limit modification'} has been submitted successfully.</p>
                                    <p className="text-xs text-slate-400 mt-1 font-mono">Ref: CRD-{Date.now().toString().slice(-8)}</p>
                                </div>
                                <button onClick={() => { setSubmitted(false); setAction(null); setAcked(false); }}
                                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all">
                                    Back to Overview
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Card Info Grid */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Card Information</p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                            {[
                                { l: 'Card Number', v: card.cardNo },
                                { l: 'Cardholder', v: card.holder },
                                { l: 'Card Type', v: card.type },
                                { l: 'Status', v: card.status },
                                { l: 'Branch', v: card.branch },
                                { l: 'Issue Date', v: card.issued },
                                { l: 'Expiry Date', v: card.expiry },
                                { l: 'Credit Limit', v: fmtK(card.limit) },
                                { l: 'Utilization', v: `${util}%` },
                                { l: 'Transactions (Feb)', v: card.transactions.toString() },
                                { l: 'Open Alerts', v: card.alerts.toString() },
                                { l: 'Available Balance', v: fmtK(available) },
                            ].map(r => (
                                <div key={r.l} className="flex flex-col gap-0.5 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <span className="text-[10px] text-slate-400 uppercase tracking-wide">{r.l}</span>
                                    <span className="font-bold text-slate-800 dark:text-white">{r.v}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── TRANSACTIONS TAB ── */}
            {activeTab === 'transactions' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Monthly Spend Trend</p>
                        <p className="text-[11px] text-slate-400 mb-4">₹ amount spent last 6 months</p>
                        <div className="h-[180px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={TXN_HIST} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                    <Tooltip content={<ChartTip />} />
                                    <Bar isAnimationActive dataKey="spend" name="₹ Spend" fill={color} radius={[4, 4, 0, 0]} barSize={24} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="flex items-center justify-between px-5 pt-5 pb-4">
                            <div><p className="text-sm font-bold text-slate-800 dark:text-white">Recent Transactions</p><p className="text-[11px] text-slate-400">Last 6 transactions</p></div>
                            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all"><Download size={13} />Export</button>
                        </div>
                        <div className="overflow-x-auto px-5 pb-5">
                            <table className="w-full text-left min-w-[600px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">
                                    {['Date', 'Merchant', 'Category', 'Amount', 'Status', 'Reference'].map(h => <th key={h} className="text-[10px] font-semibold text-slate-400 pb-3 pr-4 uppercase tracking-wider">{h}</th>)}
                                </tr></thead>
                                <tbody>
                                    {RECENT_TXNS.map((t, i) => (
                                        <tr key={t.ref} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                            <td className="py-3 pr-4 text-xs text-slate-500">{t.date}</td>
                                            <td className="py-3 pr-4 text-xs font-semibold text-slate-700 dark:text-slate-300">{t.merchant}</td>
                                            <td className="py-3 pr-4"><span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500">{t.cat}</span></td>
                                            <td className="py-3 pr-4 text-xs font-black text-slate-800 dark:text-white">{fmt(t.amt)}</td>
                                            <td className="py-3 pr-4">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', t.status === 'Success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400')}>
                                                    {t.status === 'Success' ? '✓ Success' : '⚠ Flagged'}
                                                </span>
                                            </td>
                                            <td className="py-3 text-[10px] font-mono text-slate-400">{t.ref}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── LIMITS TAB ── */}
            {activeTab === 'limits' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-5">Credit Utilization</p>
                        <div className="mb-4">
                            <div className="flex justify-between text-xs mb-2"><span className="text-slate-400">Used</span><span className="font-bold text-slate-800 dark:text-white">{util}% of limit</span></div>
                            <div className="h-3 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${util}%` }} transition={{ duration: 1, ease: 'easeOut' }}
                                    style={{ background: util > 80 ? '#ef4444' : util > 60 ? '#f59e0b' : '#059669' }} />
                            </div>
                            <div className="flex justify-between text-[10px] mt-1.5 text-slate-400">
                                <span>₹0</span><span className="font-semibold" style={{ color }}>{fmtK(card.used)} used</span><span>{fmtK(card.limit)}</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {[
                                { l: 'Daily Limit', v: fmtK(Math.round(card.limit * 0.1)), sub: 'POS + Online' },
                                { l: 'ATM Limit', v: fmtK(Math.round(card.limit * 0.05)), sub: 'Per day' },
                                { l: 'International', v: 'Enabled', sub: 'Forex enabled' },
                                { l: 'Contactless', v: '₹5,000', sub: 'Per tap limit' },
                            ].map(s => (
                                <div key={s.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <p className="text-[10px] text-slate-400 mb-0.5">{s.l}</p>
                                    <p className="text-sm font-black text-slate-800 dark:text-white">{s.v}</p>
                                    <p className="text-[10px] text-slate-400">{s.sub}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Channel Controls</p>
                        <div className="space-y-3">
                            {[
                                { ch: 'Online / E-commerce Transactions', on: true },
                                { ch: 'International POS Transactions', on: true },
                                { ch: 'ATM Cash Withdrawals', on: true },
                                { ch: 'Contactless / NFC Payments', on: true },
                                { ch: 'Recurring Payments / Auto-debit', on: false },
                            ].map(c => (
                                <div key={c.ch} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{c.ch}</span>
                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', c.on ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600')}>{c.on ? '✓ Enabled' : '✗ Disabled'}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── ALERTS TAB ── */}
            {activeTab === 'alerts' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0', card.alerts > 0 ? 'bg-rose-100' : 'bg-emerald-100')}>
                                {card.alerts > 0 ? <AlertTriangle size={22} className="text-rose-600" /> : <Shield size={22} className="text-emerald-600" />}
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-slate-800 dark:text-white">Security Status</h3>
                                <p className="text-xs text-slate-400">{card.alerts > 0 ? `${card.alerts} active alert(s) require attention` : 'No active alerts — card is secure'}</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {[
                                { msg: card.alerts > 0 ? `${card.alerts} suspicious transaction(s) flagged — review required` : 'No suspicious transactions detected', type: card.alerts > 0 ? 'warn' : 'ok' },
                                { msg: 'Card linked to 2FA — OTP verification active for online purchases', type: 'ok' },
                                { msg: 'PCI-DSS compliance: Card data encrypted end-to-end', type: 'ok' },
                                { msg: card.expiry === 'Mar 2024' ? 'Card expired! Immediate replacement required' : `Card valid until ${card.expiry}`, type: card.expiry === 'Mar 2024' ? 'warn' : 'ok' },
                                { msg: 'International usage: Forex transactions enabled — monitor for anomalies', type: 'info' },
                            ].map((a, i) => (
                                <div key={i} className={cn('flex items-start gap-3 p-3 rounded-xl',
                                    a.type === 'warn' ? 'bg-rose-50 border border-rose-200' :
                                        a.type === 'ok' ? 'bg-emerald-50 border border-emerald-100' : 'bg-sky-50 border border-sky-100')}>
                                    {a.type === 'warn' ? <AlertTriangle size={14} className="text-rose-600 flex-shrink-0 mt-0.5" />
                                        : a.type === 'ok' ? <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                                            : <Info size={14} className="text-sky-600 flex-shrink-0 mt-0.5" />}
                                    <p className="text-xs text-slate-600 dark:text-slate-400">{a.msg}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
