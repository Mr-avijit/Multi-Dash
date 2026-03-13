import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, X, Download, Send, Eye,
    Shield, AlertTriangle, CheckCircle2, XCircle, Clock,
    ArrowLeftRight, Banknote, Globe, Zap, CreditCard,
    RefreshCw, FileText, Activity, Copy, Flag, User,
    ArrowUpRight, ArrowDownRight, Lock
} from 'lucide-react';

export type TxnChannel = 'RTGS' | 'NEFT' | 'IMPS' | 'UPI' | 'SWIFT' | 'Card' | 'NACH' | 'CTS';
export type TxnStatus = 'Success' | 'Failed' | 'Pending' | 'Reversed' | 'Flagged';
export type TxnType = 'Credit' | 'Debit';

export interface TxnReport {
    id: string; ref: string; date: string; channel: TxnChannel;
    type: TxnType; amount: number; status: TxnStatus;
    sender: string; receiver: string; purpose: string;
    ifsc: string; utr: string; remarks: string;
}

interface Props {
    txn: TxnReport;
    allTxns: TxnReport[];
    onBack: () => void;
    onSelect: (t: TxnReport) => void;
}

/* ── Config ── */
const CH_CFG: Record<TxnChannel, { icon: React.ReactNode; grad: string; bg: string; text: string; border: string; label: string }> = {
    RTGS: { icon: <ArrowLeftRight size={18} />, grad: 'from-emerald-600 to-teal-700', bg: 'bg-emerald-50 dark:bg-emerald-900/10', text: 'text-emerald-700 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-900/30', label: 'Real Time Gross Settlement' },
    NEFT: { icon: <Banknote size={18} />, grad: 'from-blue-600 to-indigo-700', bg: 'bg-blue-50 dark:bg-blue-900/10', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-900/30', label: 'National Electronic Funds Transfer' },
    IMPS: { icon: <Zap size={18} />, grad: 'from-violet-600 to-purple-700', bg: 'bg-violet-50 dark:bg-violet-900/10', text: 'text-violet-700 dark:text-violet-400', border: 'border-violet-200 dark:border-violet-900/30', label: 'Immediate Payment Service' },
    UPI: { icon: <Activity size={18} />, grad: 'from-sky-500 to-blue-600', bg: 'bg-sky-50 dark:bg-sky-900/10', text: 'text-sky-700 dark:text-sky-400', border: 'border-sky-200 dark:border-sky-900/30', label: 'Unified Payments Interface' },
    SWIFT: { icon: <Globe size={18} />, grad: 'from-amber-500 to-orange-600', bg: 'bg-amber-50 dark:bg-amber-900/10', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-900/30', label: 'Society for Worldwide Interbank Financial Telecom' },
    Card: { icon: <CreditCard size={18} />, grad: 'from-rose-500 to-red-700', bg: 'bg-rose-50 dark:bg-rose-900/10', text: 'text-rose-700 dark:text-rose-400', border: 'border-rose-200 dark:border-rose-900/30', label: 'Card Payment (POS / Online)' },
    NACH: { icon: <RefreshCw size={18} />, grad: 'from-slate-600 to-slate-800', bg: 'bg-slate-50 dark:bg-neutral-800/50', text: 'text-slate-600 dark:text-slate-400', border: 'border-slate-200 dark:border-neutral-800', label: 'National Automated Clearing House' },
    CTS: { icon: <FileText size={18} />, grad: 'from-orange-500 to-amber-600', bg: 'bg-orange-50 dark:bg-orange-900/10', text: 'text-orange-700 dark:text-orange-400', border: 'border-orange-200 dark:border-orange-900/30', label: 'Cheque Truncation System' },
};

const ST_CFG: Record<TxnStatus, { badge: string; dot: string; icon: React.ReactNode; text: string; bg: string; border: string }> = {
    Success: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200', dot: 'bg-emerald-500', icon: <CheckCircle2 size={18} />, text: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/10', border: 'border-emerald-200 dark:border-emerald-900/30' },
    Failed: { badge: 'bg-red-50 text-red-700 ring-1 ring-red-200', dot: 'bg-red-500', icon: <XCircle size={18} />, text: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/10', border: 'border-red-200 dark:border-red-900/30' },
    Pending: { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200', dot: 'bg-amber-400', icon: <Clock size={18} />, text: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/10', border: 'border-amber-200 dark:border-amber-900/30' },
    Reversed: { badge: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200', dot: 'bg-indigo-500', icon: <RefreshCw size={18} />, text: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/10', border: 'border-indigo-200 dark:border-indigo-900/30' },
    Flagged: { badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200', dot: 'bg-rose-500 animate-pulse', icon: <AlertTriangle size={18} />, text: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/10', border: 'border-rose-200 dark:border-rose-900/30' },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)} Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(2)} L` : `₹${n.toLocaleString('en-IN')}`;

const TABS = ['Overview', 'Payment Route', 'Compliance & AML', 'Timeline', 'Response Actions', 'Notes'];
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.32, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

/* derive compliance flags */
const getAmlFlags = (t: TxnReport) => {
    const flags: { level: 'Critical' | 'High' | 'Medium'; rule: string; detail: string }[] = [];
    if (t.status === 'Flagged') {
        if (t.remarks.toLowerCase().includes('structuring')) flags.push({ level: 'Critical', rule: 'STR-001 — Structuring / Smurfing', detail: 'Multiple transactions just below ₹50L STR reporting threshold — PMLA 2002 S.12 obligation triggered' });
        if (t.remarks.toLowerCase().includes('offshore')) flags.push({ level: 'Critical', rule: 'AML-007 — Unapproved Offshore Beneficiary', detail: 'Beneficiary not on approved correspondent list — FEMA 1999 S.10 & RBI MTSS guidelines apply' });
        if (t.remarks.toLowerCase().includes('frm')) flags.push({ level: 'High', rule: 'FRM-801 — High-Value Alert', detail: 'Transaction exceeds FRM rule threshold — dual approval required before release' });
        if (t.remarks.toLowerCase().includes('aml')) flags.push({ level: 'High', rule: 'AML-012 — Suspicious Pattern Detected', detail: 'Velocity and amount pattern matches AML typology 12 — wallet load structuring' });
    }
    if (t.amount >= 100000000) flags.push({ level: 'Medium', rule: 'CTR-001 — Large Transaction Report', detail: 'Amount ≥ ₹10Cr — Cash/equivalent Transaction Report must be filed with FIU-IND within 7 days' });
    if (t.channel === 'SWIFT') flags.push({ level: 'Medium', rule: 'FEMA-201 — Cross-Border SWIFT', detail: 'FEMA 1999 compliance check required · AD-I bank authorisation confirmed' });
    return flags;
};

const getActions = (t: TxnReport) => [
    { label: 'Block & Freeze Transaction', icon: <Lock size={14} />, cls: 'bg-red-600 hover:bg-red-700 text-white', dis: t.status !== 'Flagged' && t.status !== 'Pending' },
    { label: 'File STR with FIU-IND', icon: <FileText size={14} />, cls: 'bg-rose-700 hover:bg-rose-800 text-white', dis: t.status !== 'Flagged' },
    { label: 'Escalate to Compliance Head', icon: <AlertTriangle size={14} />, cls: 'bg-orange-600 hover:bg-orange-700 text-white', dis: false },
    { label: 'Initiate Reversal', icon: <RefreshCw size={14} />, cls: 'bg-indigo-600 hover:bg-indigo-700 text-white', dis: t.status !== 'Pending' && t.status !== 'Failed' },
    { label: 'Mark Reviewed / Clear', icon: <CheckCircle2 size={14} />, cls: 'bg-emerald-600 hover:bg-emerald-700 text-white', dis: t.status === 'Success' },
    { label: 'Send SWIFT Recall', icon: <Globe size={14} />, cls: 'bg-amber-600 hover:bg-amber-700 text-white', dis: t.channel !== 'SWIFT' },
    { label: 'Download Swift MT103', icon: <Download size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: t.channel !== 'SWIFT' },
    { label: 'Download Transaction Receipt', icon: <FileText size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
    { label: 'Generate Audit Log', icon: <Shield size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
    { label: 'Notify Sender', icon: <Send size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
];

const getTimeline = (t: TxnReport) => {
    const base = [
        { step: 'Transaction Initiated', done: true, time: t.date, actor: t.sender, desc: `${t.channel} ${t.type.toLowerCase()} of ${fmt(t.amount)} initiated` },
        { step: 'Core Banking Validation', done: true, time: t.date, actor: 'CBS Engine', desc: 'Account validation, balance check, and KYC status verified' },
        { step: 'FRM / AML Screening', done: true, time: t.date, actor: 'FRM Engine v2.4', desc: t.status === 'Flagged' ? `⚠️ AML/FRM flag raised — ${t.remarks}` : 'Screening passed — no AML alerts' },
        { step: 'Clearing / Settlement', done: t.status === 'Success' || t.status === 'Reversed', time: t.status === 'Success' ? t.date : 'Pending', actor: `${t.channel} Settlement`, desc: t.status === 'Success' ? 'Settled successfully through payment network' : t.status === 'Failed' ? 'Settlement rejected — insufficient funds or network error' : 'Awaiting settlement' },
        { step: 'Beneficiary Credit', done: t.status === 'Success', time: t.status === 'Success' ? t.date : 'Pending', actor: `${t.receiver}`, desc: t.status === 'Success' ? 'Funds credited to beneficiary account' : 'Credit pending settlement' },
        { step: 'Completed & Archived', done: t.status === 'Success' || t.status === 'Reversed', time: t.status !== 'Pending' && t.status !== 'Flagged' ? 'Complete' : 'Pending', actor: 'System', desc: 'Transaction logged in immutable audit trail — 7 year retention' },
    ];
    return base;
};

export default function TransactionDetailView({ txn: t, allTxns, onBack, onSelect }: Props) {
    const [tab, setTab] = useState('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([
        `[${t.date}] ${t.channel} ${t.type} — ${fmt(t.amount)} — ${t.status}`,
        ...(t.status === 'Flagged' ? [`🚨 FLAGGED: ${t.remarks}`] : []),
        ...(t.status === 'Reversed' ? ['↩ Transaction reversed — drawer notified'] : []),
    ]);
    const [flagged, setFlagged] = useState(t.status === 'Flagged');
    const [copied, setCopied] = useState(false);

    const ch = CH_CFG[t.channel];
    const st = ST_CFG[t.status];
    const idx = allTxns.findIndex(x => x.id === t.id);
    const prev = idx > 0 ? allTxns[idx - 1] : null;
    const next = idx < allTxns.length - 1 ? allTxns[idx + 1] : null;
    const amlFlags = getAmlFlags(t);
    const actions = getActions(t);
    const timeline = getTimeline(t);

    const rawJson = `{
  "transactionRef": "${t.ref}",
  "utr": "${t.utr}",
  "dateTime": "${t.date}",
  "channel": "${t.channel}",
  "type": "${t.type}",
  "amount": ${t.amount},
  "currency": "INR",
  "status": "${t.status}",
  "sender": "${t.sender}",
  "receiver": "${t.receiver}",
  "purpose": "${t.purpose}",
  "ifsc": "${t.ifsc}",
  "remarks": "${t.remarks}",
  "amlStatus": "${t.status === 'Flagged' ? 'FLAGGED' : 'CLEAR'}",
  "regulatoryReportRequired": ${t.status === 'Flagged' || t.amount >= 100000000},
  "retentionYears": 7,
  "schema": "CBS-TXN-v3.1.0"
}`;

    const handleCopy = () => { navigator.clipboard.writeText(rawJson).catch(() => { }); setCopied(true); setTimeout(() => setCopied(false), 2000); };

    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onBack} className="hover:text-blue-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Transaction Reports
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-mono font-bold text-slate-800 dark:text-white">{t.utr.slice(-12)}</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md flex-shrink-0', ch.grad)}>
                            {ch.icon}
                        </div>
                        <div>
                            <span className="line-clamp-1 leading-snug">{t.channel} {t.type} — {fmt(t.amount)}</span>
                            <p className="text-xs font-normal text-slate-400 mt-0.5">{t.ref}</p>
                        </div>
                    </h1>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', st.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} /> {t.status}
                        </span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full', ch.bg, ch.text)}>{t.channel}</span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full', t.type === 'Credit' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700')}>
                            {t.type === 'Credit' ? <ArrowUpRight size={10} className="inline" /> : <ArrowDownRight size={10} className="inline" />} {t.type}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{t.utr}</span>
                        {flagged && <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 flex items-center gap-1"><Flag size={10} /> AML Flagged</span>}
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                    <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronLeft size={16} />
                    </button>
                    <span className="text-[11px] text-slate-400">{idx + 1}/{allTxns.length}</span>
                    <button onClick={() => next && onSelect(next)} disabled={!next}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronRight size={16} />
                    </button>
                    <button onClick={onBack}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <X size={13} /> Close
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' }}>
                        <Download size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* AML Banner */}
            {t.status === 'Flagged' && (
                <motion.div {...fd(0.04)} className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50 dark:bg-rose-900/10">
                    <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    <AlertTriangle size={14} className="text-rose-600" />
                    <p className="text-xs font-bold text-rose-700 dark:text-rose-400 flex-1">
                        AML / FRM Alert Active — {t.remarks}
                    </p>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-rose-600 text-white rounded-lg">Investigate</span>
                </motion.div>
            )}

            {/* Status Strip */}
            <motion.div {...fd(0.06)} className={cn('grid grid-cols-2 sm:grid-cols-4 gap-3 px-5 py-4 rounded-2xl border', st.bg, st.border)}>
                {[
                    { l: 'Date & Time', v: t.date, c: 'text-slate-700 dark:text-white font-bold' },
                    { l: 'Amount', v: fmt(t.amount), c: `${st.text} font-black text-lg` },
                    { l: 'Channel', v: `${t.channel} — ${ch.label.split(' ').slice(0, 3).join(' ')}`, c: 'text-slate-700 dark:text-slate-300 font-semibold' },
                    { l: 'UTR Number', v: t.utr, c: 'text-slate-500 font-mono text-[11px]' },
                ].map(k => (
                    <div key={k.l}>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{k.l}</p>
                        <p className={cn('text-sm truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* KPI tiles */}
            <motion.div {...fd(0.09)} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Status', v: t.status, c: st.text, icon: st.icon },
                    { l: 'Channel', v: t.channel, c: ch.text, icon: ch.icon },
                    { l: 'Direction', v: t.type, c: t.type === 'Credit' ? 'text-emerald-600' : 'text-rose-600', icon: t.type === 'Credit' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} /> },
                    { l: 'AML Flags', v: `${amlFlags.length} flag${amlFlags.length !== 1 ? 's' : ''}`, c: amlFlags.length > 0 ? 'text-rose-600 font-black' : 'text-emerald-600', icon: amlFlags.length > 0 ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} /> },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-3">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide">{k.l}</p>
                        <p className={cn('text-sm font-bold mt-0.5 flex items-center gap-1', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* Tab Panel */}
            <motion.div {...fd(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex border-b border-slate-100 dark:border-neutral-800 overflow-x-auto">
                    {TABS.map(tb => (
                        <button key={tb} onClick={() => setTab(tb)}
                            className={cn('px-5 py-3.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-all',
                                tab === tb ? 'text-blue-600 border-blue-500 bg-blue-50/50 dark:bg-blue-900/10' : 'text-slate-500 border-transparent hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                            {tb} {tb === 'Compliance & AML' && amlFlags.length > 0 && <span className="ml-1 text-[9px] font-black bg-rose-100 text-rose-600 px-1.5 py-0.5 rounded-full">{amlFlags.length}</span>}
                        </button>
                    ))}
                </div>
                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.16 }}>

                            {/* ── OVERVIEW ── */}
                            {tab === 'Overview' && (
                                <div className="grid lg:grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Transaction Details</p>
                                        <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                            {[
                                                { l: 'Reference', v: t.ref, mono: true },
                                                { l: 'UTR', v: t.utr, mono: true },
                                                { l: 'Date & Time', v: t.date },
                                                { l: 'Channel', v: `${t.channel} — ${ch.label}` },
                                                { l: 'Direction', v: t.type, ac: t.type === 'Credit' ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold' },
                                                { l: 'Amount', v: fmt(t.amount), ac: 'text-slate-800 dark:text-white font-black text-base' },
                                                { l: 'Status', v: t.status, ac: `${st.text} font-bold` },
                                                { l: 'Sender', v: t.sender },
                                                { l: 'Receiver', v: t.receiver },
                                                { l: 'Purpose', v: t.purpose },
                                                { l: 'IFSC / BIC', v: t.ifsc, mono: true },
                                                { l: 'Remarks', v: t.remarks, ac: t.status === 'Flagged' ? 'text-rose-600 font-semibold' : '' },
                                            ].map(row => (
                                                <div key={row.l} className="flex items-start gap-3 px-4 py-3 border-b border-slate-50 dark:border-neutral-800/60 last:border-0">
                                                    <span className="text-[11px] text-slate-400 whitespace-nowrap flex-shrink-0 pt-0.5 w-24">{row.l}</span>
                                                    <p className={cn('text-xs text-slate-700 dark:text-slate-300 leading-relaxed flex-1 break-all', row.mono && 'font-mono text-[10px]', row.ac)}>{row.v}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {/* Status context card */}
                                        <div className={cn('rounded-xl border p-4', st.bg, st.border)}>
                                            <div className="flex items-center gap-3">
                                                <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-white', ch.grad)}>
                                                    {ch.icon}
                                                </div>
                                                <div>
                                                    <p className={cn('text-sm font-black', st.text)}>{t.status} — {t.channel}</p>
                                                    <p className="text-[11px] text-slate-500 mt-0.5">{fmt(t.amount)} · {t.type} · {t.date}</p>
                                                </div>
                                            </div>
                                            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">{t.remarks}</p>
                                        </div>
                                        {/* Party cards */}
                                        {[{ l: 'Sender', v: t.sender, icon: <ArrowDownRight size={14} />, c: 'text-rose-600' }, { l: 'Receiver', v: t.receiver, icon: <ArrowUpRight size={14} />, c: 'text-emerald-600' }].map(p => (
                                            <div key={p.l} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4">
                                                <p className="text-[10px] text-slate-400 uppercase tracking-wide flex items-center gap-1">{p.icon}{p.l}</p>
                                                <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mt-1">{p.v}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5 font-mono">{t.ifsc}</p>
                                            </div>
                                        ))}
                                        {/* Regulatory tags */}
                                        <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl p-4">
                                            <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mb-3"><Shield size={12} className="inline mr-1.5" />Applicable Regulations</p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {(['PMLA 2002', 'FEMA 1999', 'RBI Payment System Guidelines', 'PCI-DSS (Card)', 'SWIFT CSP', 'IT Act 2000'].filter(r => t.channel === 'SWIFT' || !r.includes('SWIFT') ? true : false)).map(r => (
                                                    <span key={r} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">{r}</span>
                                                ))}
                                            </div>
                                            <p className="text-[10px] text-slate-400 mt-2">Retained 7 years · Immutable CBS audit log</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ── PAYMENT ROUTE ── */}
                            {tab === 'Payment Route' && (
                                <div className="space-y-4">
                                    {/* Raw JSON */}
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Raw Transaction Payload (CBS JSON)</p>
                                        <button onClick={handleCopy} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-700 text-xs text-slate-600 hover:bg-slate-50 transition-all">
                                            <Copy size={11} /> {copied ? 'Copied!' : 'Copy JSON'}
                                        </button>
                                    </div>
                                    <pre className="text-[11px] font-mono bg-neutral-950 text-emerald-400 p-5 rounded-xl overflow-x-auto leading-relaxed border border-neutral-800 shadow-inner">{rawJson}</pre>
                                    <div className="grid sm:grid-cols-3 gap-3">
                                        {[
                                            { l: 'Clearing Method', v: t.channel === 'RTGS' ? 'Gross Settlement — RBI' : t.channel === 'SWIFT' ? 'Correspondent Bank' : t.channel === 'NACH' ? 'Batch Net Settlement' : 'Net Settlement — NPCI' },
                                            { l: 'Processing Time', v: t.channel === 'RTGS' ? '20 minutes (cut-off)' : t.channel === 'IMPS' || t.channel === 'UPI' ? 'Real-time (< 30s)' : t.channel === 'SWIFT' ? '1-3 business days' : '2-hour batch' },
                                            { l: 'Charges', v: t.channel === 'RTGS' ? '₹20–₹50 per txn' : t.channel === 'NEFT' ? '₹2–₹25 per txn' : t.channel === 'IMPS' ? '₹5 flat' : t.channel === 'UPI' ? 'Free' : 'As per B2B agreement' },
                                            { l: 'Network', v: t.channel === 'SWIFT' ? 'SWIFT gpi Network' : t.channel === 'Card' ? 'Visa / Mastercard' : 'NPCI / RBI RTGS' },
                                            { l: 'Record Schema', v: 'CBS-TXN-v3.1.0' },
                                            { l: 'Retention', v: '7 Years (RBI / PMLA)' },
                                        ].map(m => (
                                            <div key={m.l} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-3 border border-slate-100 dark:border-neutral-800">
                                                <p className="text-[10px] text-slate-400">{m.l}</p>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{m.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── COMPLIANCE & AML ── */}
                            {tab === 'Compliance & AML' && (
                                <div className="space-y-4">
                                    {amlFlags.length === 0 ? (
                                        <div className="flex items-center gap-3 p-5 rounded-xl border border-emerald-200 dark:border-emerald-900/30 bg-emerald-50 dark:bg-emerald-900/10">
                                            <CheckCircle2 size={20} className="text-emerald-600" />
                                            <div>
                                                <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">AML/FRM Screening — CLEAR</p>
                                                <p className="text-[11px] text-slate-500 mt-0.5">Transaction passed all FRM rules and AML typology checks. No STR filing required.</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Active AML / FRM Flags</p>
                                            {amlFlags.map((f, i) => (
                                                <div key={i} className={cn('flex items-start gap-3 p-4 rounded-xl border', f.level === 'Critical' ? 'border-rose-200 bg-rose-50 dark:bg-rose-900/10 dark:border-rose-900/30' : 'border-orange-200 bg-orange-50 dark:bg-orange-900/10 dark:border-orange-900/30')}>
                                                    <AlertTriangle size={14} className={f.level === 'Critical' ? 'text-rose-600' : 'text-orange-600'} />
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <p className={cn('text-[11px] font-black', f.level === 'Critical' ? 'text-rose-700 dark:text-rose-400' : 'text-orange-700 dark:text-orange-400')}>{f.rule}</p>
                                                            <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full', f.level === 'Critical' ? 'bg-rose-100 text-rose-700' : 'bg-orange-100 text-orange-700')}>{f.level}</span>
                                                        </div>
                                                        <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{f.detail}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {[
                                            { l: 'STR Required', v: t.status === 'Flagged' ? 'YES — File within 7 days' : 'No', ac: t.status === 'Flagged' ? 'text-rose-600 font-black' : 'text-emerald-600 font-bold' },
                                            { l: 'CTR Required', v: t.amount >= 100000000 ? 'YES — ₹1Cr+ txn' : 'No', ac: t.amount >= 100000000 ? 'text-orange-600 font-bold' : 'text-emerald-600 font-bold' },
                                            { l: 'FIU-IND Filing', v: t.status === 'Flagged' ? 'Pending — Officer action required' : 'Not required' },
                                            { l: 'Risk Score', v: t.status === 'Flagged' ? '87 / 100 (High)' : t.amount >= 50000000 ? '45 / 100 (Medium)' : '12 / 100 (Low)', ac: t.status === 'Flagged' ? 'text-rose-600 font-bold' : '' },
                                        ].map(m => (
                                            <div key={m.l} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-3">
                                                <p className="text-[10px] text-slate-400">{m.l}</p>
                                                <p className={cn('text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5', m.ac)}>{m.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── TIMELINE ── */}
                            {tab === 'Timeline' && (
                                <div className="relative pl-8 space-y-0">
                                    <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {timeline.map((item, i) => (
                                        <div key={i} className="relative pb-4 last:pb-0">
                                            <div className={cn('absolute -left-5 w-4 h-4 rounded-full border-2 flex items-center justify-center',
                                                item.done ? 'border-emerald-500 bg-emerald-500' : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-900')}>
                                                {item.done && <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="w-2 h-2"><polyline points="20 6 9 17 4 12" /></svg>}
                                            </div>
                                            <div className={cn('rounded-xl border p-4', item.done ? 'border-emerald-100 dark:border-emerald-900/30 bg-white dark:bg-neutral-900/60' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/40')}>
                                                <div className="flex justify-between items-center mb-1">
                                                    <p className="text-xs font-bold text-slate-800 dark:text-white">{item.step}</p>
                                                    <span className="text-[10px] font-mono text-slate-400">{typeof item.time === 'string' && item.time.includes(':') ? item.time.split(' ').pop() : item.time}</span>
                                                </div>
                                                <p className={cn('text-[11px] leading-relaxed', item.desc.startsWith('⚠️') ? 'text-rose-600 font-semibold' : 'text-slate-500')}>{item.desc}</p>
                                                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1"><User size={9} /> {item.actor} {item.done && <span className="text-emerald-600 font-bold ml-2 flex items-center gap-0.5"><CheckCircle2 size={9} />Done</span>}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* ── RESPONSE ACTIONS ── */}
                            {tab === 'Response Actions' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Available Actions</p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {actions.map((ac, i) => (
                                            <button key={i} disabled={ac.dis}
                                                className={cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed', ac.cls)}>
                                                {ac.icon} {ac.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-900/30 rounded-xl p-4 text-xs text-blue-700 dark:text-blue-400">
                                        <Shield size={12} className="inline mr-1.5" />All actions are logged in the immutable CBS audit trail. Block and STR actions require dual-officer authorisation per RBI IT Framework 2021.
                                    </div>
                                </div>
                            )}

                            {/* ── NOTES ── */}
                            {tab === 'Notes' && (
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Investigator Notes</p>
                                        <button onClick={() => setFlagged(f => !f)}
                                            className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all',
                                                flagged ? 'bg-rose-50 border-rose-200 text-rose-700' : 'bg-slate-50 border-slate-200 text-slate-600')}>
                                            <Flag size={11} /> {flagged ? 'AML Flagged — Unflag' : 'Flag for AML Review'}
                                        </button>
                                    </div>
                                    <div className="space-y-2.5">
                                        {notes.map((n, i) => (
                                            <div key={i} className={cn('rounded-xl border p-4 text-xs leading-relaxed', n.startsWith('🚨') ? 'border-rose-200 bg-rose-50 dark:bg-rose-900/10 text-rose-700 dark:text-rose-400' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50 text-slate-600 dark:text-slate-400')}>{n}</div>
                                        ))}
                                    </div>
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Add investigator note..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 resize-none" />
                                    <button onClick={() => { if (note.trim()) { setNotes(p => [...p, `[05 Mar 10:54] ${note}`]); setNote(''); } }} disabled={!note.trim()}
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white disabled:opacity-40"
                                        style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' }}>
                                        <Send size={12} /> Save Note
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Prev / Next */}
            <motion.div {...fd(0.18)} className="flex items-center justify-between gap-3">
                <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    <ChevronLeft size={14} /> {prev ? prev.utr.slice(-8) : 'First'}
                </button>
                <button onClick={onBack} className="text-xs text-slate-400 hover:text-blue-600 transition-colors font-medium">↩ Back to Transaction Register</button>
                <button onClick={() => next && onSelect(next)} disabled={!next}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    {next ? next.utr.slice(-8) : 'Last'} <ChevronRight size={14} />
                </button>
            </motion.div>
        </div>
    );
}
