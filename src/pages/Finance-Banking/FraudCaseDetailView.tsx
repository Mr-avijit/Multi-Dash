import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ShieldAlert, ChevronLeft, ChevronRight, Download, XCircle,
    User, Globe, Banknote, Clock, AlertTriangle, CheckCircle2,
    FileText, ArrowUpRight, Activity, Send, Lock,
    Eye, Zap, RefreshCw, Search, AlertCircle
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

export type FraudType = 'Card Fraud' | 'Cyber Fraud' | 'Identity Theft' | 'Phishing' | 'Internal Fraud' | 'Cheque Fraud' | 'Loan Fraud' | 'UPI Fraud';
export type CaseStatus = 'Open' | 'Under Investigation' | 'Escalated' | 'Resolved' | 'Closed';
export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';

export interface FraudCase {
    id: string; ref: string; title: string; type: FraudType;
    severity: Severity; status: CaseStatus;
    amount: number; recovered: number;
    customer: string; branch: string; reportedOn: string;
    assignedTo: string; daysOpen: number; lastUpdate: string;
}

interface Props {
    caseData: FraudCase; allCases: FraudCase[];
    onBack: () => void; onSelect: (c: FraudCase) => void;
}

const SEV_CFG: Record<Severity, { badge: string; dot: string; grad: string; text: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500', grad: 'from-red-500 to-rose-700', text: 'text-red-600' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200', dot: 'bg-orange-500', grad: 'from-orange-400 to-amber-600', text: 'text-orange-500' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', grad: 'from-amber-400 to-orange-500', text: 'text-amber-500' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', grad: 'from-sky-400 to-blue-600', text: 'text-sky-600' },
};
const STATUS_CFG: Record<CaseStatus, { badge: string; dot: string }> = {
    'Open': { badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', dot: 'bg-red-500 animate-pulse' },
    'Under Investigation': { badge: 'bg-amber-100 text-amber-700', dot: 'bg-amber-400' },
    'Escalated': { badge: 'bg-rose-100 text-rose-700', dot: 'bg-rose-600' },
    'Resolved': { badge: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
    'Closed': { badge: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400' },
};
const TYPE_ICON: Record<FraudType, string> = {
    'Card Fraud': '💳', 'Cyber Fraud': '🌐', 'Identity Theft': '🪪',
    'Phishing': '🎣', 'Internal Fraud': '🏛️', 'Cheque Fraud': '📝',
    'Loan Fraud': '🏦', 'UPI Fraud': '📱',
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n === 0 ? '₹0' : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.34, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const TABS = ['Overview', 'Investigation', 'Timeline', 'Evidence', 'Actions', 'Notes'];

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

export default function FraudCaseDetailView({ caseData: c, allCases, onBack, onSelect }: Props) {
    const [tab, setTab] = useState('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([
        `[${c.reportedOn}] Case opened: ${c.title}. Assigned to ${c.assignedTo}.`,
        `[${c.lastUpdate.split('—')[0]?.trim()}] ${c.lastUpdate.split('—')[1]?.trim() ?? 'Status updated.'}`,
    ]);

    const sv = SEV_CFG[c.severity];
    const sc = STATUS_CFG[c.status];
    const idx = allCases.findIndex(x => x.id === c.id);
    const prev = idx > 0 ? allCases[idx - 1] : null;
    const next = idx < allCases.length - 1 ? allCases[idx + 1] : null;
    const recoveryPct = c.amount > 0 ? Math.round((c.recovered / c.amount) * 100) : 0;
    const netLoss = c.amount - c.recovered;

    const txnData = Array.from({ length: 7 }, (_, i) => ({
        d: `D-${7 - i}`, value: +(((c.amount / 100000) * (0.6 + Math.abs(Math.sin(i)) * 0.6)).toFixed(1)),
        txns: Math.round(4 + Math.abs(Math.sin(i + 1)) * 8),
    }));

    const LIFECYCLE = [
        { step: 'Fraud Detected / Reported', done: true, date: c.reportedOn, actor: c.customer, desc: 'Customer report, system flag, or internal audit trigger' },
        { step: 'Case Opened', done: true, date: c.reportedOn, actor: 'System', desc: `Case ${c.ref} created and assigned to ${c.assignedTo}` },
        { step: 'Initial Assessment', done: true, date: c.reportedOn, actor: c.assignedTo, desc: 'Severity scored, preliminary evidence collected' },
        { step: 'Transaction Freeze / Hold', done: c.severity === 'Critical' || c.severity === 'High', date: c.severity === 'Critical' || c.severity === 'High' ? c.reportedOn : 'N/A', actor: 'Risk Operations', desc: 'Disputed transactions frozen pending investigation' },
        { step: 'Investigation Active', done: c.status !== 'Open', date: c.status !== 'Open' ? c.lastUpdate.split('—')[0]?.trim() : 'Pending', actor: c.assignedTo, desc: 'Evidence gathering, forensics, third-party liaison' },
        { step: 'Regulatory / Police Report', done: c.status === 'Escalated' || c.status === 'Resolved' || c.status === 'Closed', date: c.status === 'Escalated' ? 'Filed' : 'Pending', actor: 'Compliance Head', desc: 'RBI reporting, FIR lodged, NPCI / CERT-In notified as applicable' },
        { step: 'Recovery / Resolution', done: c.status === 'Resolved' || c.status === 'Closed', date: c.status === 'Resolved' || c.status === 'Closed' ? 'Completed' : 'Pending', actor: 'CRO', desc: 'Funds recalled, chargeback processed, or write-off approved' },
    ];

    const FLAGS = [
        { label: 'PEP / Sanctions Match', hit: c.type === 'Internal Fraud' },
        { label: 'CTR / STR Filed', hit: c.amount >= 1000000 },
        { label: 'Cyber Crime Cell', hit: c.type === 'Cyber Fraud' || c.type === 'Phishing' || c.type === 'UPI Fraud' },
        { label: 'Police FIR Lodged', hit: c.status === 'Escalated' },
        { label: 'NPCI Involved', hit: c.type === 'UPI Fraud' || c.type === 'Card Fraud' },
        { label: 'Multiple Victims', hit: c.customer.toLowerCase().includes('multiple') || c.severity === 'Critical' },
    ];

    const ACTIONS = [
        { label: 'Escalate to CRO', icon: <ArrowUpRight size={14} />, cls: 'bg-red-600 hover:bg-red-700 text-white', dis: c.status === 'Closed' },
        { label: 'Initiate Chargeback', icon: <RefreshCw size={14} />, cls: 'bg-orange-600 hover:bg-orange-700 text-white', dis: c.type === 'Internal Fraud' || c.status === 'Closed' },
        { label: 'File Police Report', icon: <FileText size={14} />, cls: 'bg-violet-600 hover:bg-violet-700 text-white', dis: c.status === 'Closed' },
        { label: 'Notify NPCI', icon: <Send size={14} />, cls: 'bg-blue-600 hover:bg-blue-700 text-white', dis: c.type !== 'Card Fraud' && c.type !== 'UPI Fraud' },
        { label: 'Block Customer Account', icon: <Lock size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
        { label: 'Reassign Case', icon: <User size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
        { label: 'Mark Resolved', icon: <CheckCircle2 size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: c.status === 'Resolved' || c.status === 'Closed' },
        { label: 'Generate Report', icon: <Download size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
    ];

    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onBack} className="hover:text-orange-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Fraud Cases
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-mono font-bold text-slate-800 dark:text-white">{c.ref}</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md flex-shrink-0', sv.grad)}>
                            <ShieldAlert size={18} />
                        </div>
                        <span className="line-clamp-1">{c.title}</span>
                    </h1>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', sv.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full', sv.dot)} />{c.severity}
                        </span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', sc.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{c.status}
                        </span>
                        <span className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600 font-semibold flex items-center gap-1">
                            <span>{TYPE_ICON[c.type]}</span> {c.type}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{c.ref}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                    <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronLeft size={16} />
                    </button>
                    <span className="text-[11px] text-slate-400">{idx + 1}/{allCases.length}</span>
                    <button onClick={() => next && onSelect(next)} disabled={!next}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronRight size={16} />
                    </button>
                    <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <XCircle size={13} /> Close
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white"
                        style={{ background: 'linear-gradient(135deg,#ea580c,#9f1239)' }}>
                        <Download size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* KPI Strip */}
            <motion.div {...fd(0.06)} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Fraud Amount', v: fmt(c.amount), c: 'text-orange-600 font-black' },
                    { l: 'Recovered', v: fmt(c.recovered), c: c.recovered > 0 ? 'text-emerald-600 font-black' : 'text-slate-400' },
                    { l: 'Net Loss', v: fmt(netLoss), c: netLoss > 0 ? 'text-red-600 font-black' : 'text-emerald-600 font-black' },
                    { l: 'Recovery Rate', v: `${recoveryPct}%`, c: recoveryPct >= 50 ? 'text-emerald-600' : recoveryPct > 0 ? 'text-amber-500' : 'text-slate-400' },
                    { l: 'Days Open', v: `${c.daysOpen}d`, c: c.daysOpen > 10 ? 'text-orange-500' : 'text-slate-700 dark:text-white' },
                    { l: 'Branch', v: c.branch.split(',')[0], c: 'text-slate-700 dark:text-white text-[11px]' },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-3">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide">{k.l}</p>
                        <p className={cn('text-sm mt-0.5 truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* Recovery Banner */}
            <motion.div {...fd(0.09)} className="px-5 py-4 rounded-2xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/40 flex flex-wrap gap-4 items-center">
                <div className="flex-1 min-w-48">
                    <div className="flex justify-between text-xs mb-1.5">
                        <span className="font-semibold text-slate-600 dark:text-slate-400">Recovery Progress — {recoveryPct}%</span>
                        <span className={cn('font-bold', netLoss > 0 ? 'text-orange-500' : 'text-emerald-600')}>
                            {netLoss > 0 ? `${fmt(netLoss)} unrecovered` : 'Fully recovered'}
                        </span>
                    </div>
                    <div className="w-full h-3 bg-white dark:bg-neutral-700 rounded-full overflow-hidden border border-slate-100 dark:border-neutral-700">
                        <div className="h-full rounded-full" style={{ width: `${recoveryPct}%`, background: recoveryPct >= 80 ? 'linear-gradient(90deg,#059669,#10b981)' : recoveryPct >= 40 ? 'linear-gradient(90deg,#f59e0b,#ea580c)' : 'linear-gradient(90deg,#dc2626,#9f1239)' }} />
                    </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock size={12} /> {c.daysOpen} days open · Reported {c.reportedOn}
                </div>
                <span className="text-[11px] font-mono text-slate-400">Assigned: {c.assignedTo}</span>
            </motion.div>

            {/* Tabs */}
            <motion.div {...fd(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex border-b border-slate-100 dark:border-neutral-800 overflow-x-auto">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-5 py-3.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-all',
                                tab === t ? 'text-orange-600 border-orange-500 bg-orange-50/50 dark:bg-orange-900/10' : 'text-slate-500 border-transparent hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                            {t}
                        </button>
                    ))}
                </div>
                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.16 }}>

                            {/* OVERVIEW */}
                            {tab === 'Overview' && (
                                <div className="grid lg:grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Case Details</p>
                                        <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                            {[
                                                { l: 'Case Reference', v: c.ref, mono: true },
                                                { l: 'Case Title', v: c.title },
                                                { l: 'Fraud Type', v: `${TYPE_ICON[c.type]} ${c.type}` },
                                                { l: 'Severity', v: c.severity, ac: sv.text + ' font-bold' },
                                                { l: 'Status', v: c.status },
                                                { l: 'Reported By / Customer', v: c.customer },
                                                { l: 'Branch', v: c.branch },
                                                { l: 'Reported On', v: c.reportedOn },
                                                { l: 'Fraud Amount', v: fmt(c.amount), ac: 'text-orange-600 font-black' },
                                                { l: 'Amount Recovered', v: fmt(c.recovered), ac: c.recovered > 0 ? 'text-emerald-600 font-bold' : 'text-slate-400' },
                                                { l: 'Net Loss', v: fmt(netLoss), ac: netLoss > 0 ? 'text-red-600 font-bold' : 'text-emerald-600 font-bold' },
                                                { l: 'Assigned Officer', v: c.assignedTo },
                                                { l: 'Days Open', v: `${c.daysOpen} days` },
                                                { l: 'Last Update', v: c.lastUpdate },
                                            ].map(row => (
                                                <div key={row.l} className="flex items-start justify-between gap-3 px-4 py-3 border-b border-slate-50 dark:border-neutral-800/60 last:border-0">
                                                    <span className="text-[11px] text-slate-400 whitespace-nowrap flex-shrink-0">{row.l}</span>
                                                    <p className={cn('text-xs text-right text-slate-700 dark:text-slate-300', row.mono && 'font-mono text-[11px]', row.ac)}>{row.v}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Risk Flags</p>
                                            <div className="grid grid-cols-2 gap-2">
                                                {FLAGS.map(f => (
                                                    <div key={f.label} className={cn('flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold',
                                                        f.hit ? 'border-orange-200 bg-orange-50 dark:bg-orange-900/10 text-orange-700 dark:text-orange-400' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50 text-slate-400')}>
                                                        <span>{f.hit ? '🔴' : '⚪'}</span> {f.label}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-4 text-xs space-y-1.5">
                                            <p className="font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider text-[10px]">Regulatory Basis</p>
                                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                                {c.type === 'Card Fraud' && 'RBI Fraud Classification 2024 · NPCI Dispute Resolution · PCI-DSS Compliance · IPC S.420'}
                                                {c.type === 'Cyber Fraud' && 'IT Act 2000 S.66D · CERT-In Reporting · RBI Cyber Security Framework 2021 · IPC S.420'}
                                                {c.type === 'Identity Theft' && 'IT Act 2000 S.66C · Aadhaar Act 2016 · RBI KYC Master Direction 2023 · IPC S.468'}
                                                {c.type === 'Phishing' && 'IT Act 2000 S.66D · RBI Circular on Internet Banking · TRAI Regulations · IPC S.420'}
                                                {c.type === 'Internal Fraud' && 'Banking Regulation Act S.47 · RBI Fraud Reporting · ED / CBI Referral · IPC S.409 (Criminal Breach of Trust)'}
                                                {c.type === 'Cheque Fraud' && 'Negotiable Instruments Act S.138 · RBI Cheque Truncation System · CTS-2010 · IPC S.467'}
                                                {c.type === 'Loan Fraud' && 'PMLA 2002 · RBI CRILC Reporting · SARFAESI Act 2002 · IPC S.420/468'}
                                                {c.type === 'UPI Fraud' && 'NPCI UPI Dispute Framework · IT Act 2000 · RBI PPSSM Guidelines 2023 · IPC S.420'}
                                            </p>
                                        </div>
                                        {/* Financial Summary */}
                                        <div className="grid grid-cols-3 gap-2">
                                            {[
                                                { l: 'Fraud Amount', v: fmt(c.amount), c: 'text-orange-600' },
                                                { l: 'Recovered', v: fmt(c.recovered), c: 'text-emerald-600' },
                                                { l: 'Net Loss', v: fmt(netLoss), c: 'text-red-600' },
                                            ].map(m => (
                                                <div key={m.l} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-3 text-center border border-slate-100 dark:border-neutral-800">
                                                    <p className={cn('text-sm font-black', m.c)}>{m.v}</p>
                                                    <p className="text-[9px] text-slate-400 uppercase tracking-wide mt-0.5">{m.l}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* INVESTIGATION */}
                            {tab === 'Investigation' && (
                                <div className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Pre-Fraud Transaction Value (₹L)</p>
                                            <div className="h-44">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <AreaChart data={txnData} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
                                                        <defs><linearGradient id="gFD" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor="#ea580c" stopOpacity={0.25} />
                                                            <stop offset="95%" stopColor="#ea580c" stopOpacity={0} />
                                                        </linearGradient></defs>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                        <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <Tooltip content={<ChartTip />} />
                                                        <Area isAnimationActive={false} dataKey="value" name="₹L" stroke="#ea580c" strokeWidth={2.5} fill="url(#gFD)" dot={{ fill: '#ea580c', r: 3, strokeWidth: 0 }} />
                                                    </AreaChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Transaction Count Anomaly</p>
                                            <div className="h-44">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <BarChart data={txnData} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                        <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <Tooltip content={<ChartTip />} />
                                                        <Bar isAnimationActive={false} dataKey="txns" name="Transactions" fill="#9f1239" radius={[4, 4, 0, 0]} barSize={16} />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {[
                                            { t: 'Trigger Mechanism', b: c.type === 'Card Fraud' ? 'Card details skimmed / cloned at compromised ATM or POS terminal.' : c.type === 'Cyber Fraud' ? 'Phishing email with malicious link redirected to spoofed bank portal.' : c.type === 'UPI Fraud' ? 'Deepfake QR code substitution at merchant outlet.' : c.type === 'Internal Fraud' ? 'Employee overrode transaction limits and diverted funds over multiple cycles.' : 'Fraudulent technique identified during initial investigation.' },
                                            { t: 'Preliminary Findings', b: `Investigation opened ${c.reportedOn}. ${c.lastUpdate.split('—')[1]?.trim() ?? 'Ongoing review.'} Case impact: ${fmt(c.amount)}.` },
                                            { t: 'Fraud Pattern', b: c.severity === 'Critical' ? 'Organised fraud ring suspected. Multiple victims / accounts linked. Pattern consistent with known threat actor group.' : 'Isolated incident. No linked accounts currently. Standard investigation protocol in progress.' },
                                            { t: 'Next Steps', b: `${c.daysOpen < 3 ? 'Immediate: freeze transactions, collect digital evidence, alert NPCI/CERT-In.' : 'Complete forensic analysis, file regulatory report, pursue recovery via chargeback/legal.'}` },
                                        ].map(box => (
                                            <div key={box.t} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4">
                                                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">{box.t}</p>
                                                <p className="text-[11px] text-slate-500 leading-relaxed">{box.b}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* TIMELINE */}
                            {tab === 'Timeline' && (
                                <div className="relative pl-8 space-y-0">
                                    <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {LIFECYCLE.map((item, i) => (
                                        <div key={i} className="relative pb-4 last:pb-0">
                                            <div className={cn('absolute -left-5 w-4 h-4 rounded-full border-2 flex items-center justify-center',
                                                item.done ? 'border-emerald-500 bg-emerald-500' :
                                                    i === LIFECYCLE.findIndex(s => !s.done) ? 'border-amber-400 bg-amber-400 animate-pulse' :
                                                        'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-900')}>
                                                {item.done && <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="w-2 h-2"><polyline points="20 6 9 17 4 12" /></svg>}
                                            </div>
                                            <div className={cn('rounded-xl border p-4', item.done ? 'border-emerald-100 dark:border-emerald-900/30 bg-white dark:bg-neutral-900/60' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/40')}>
                                                <div className="flex justify-between items-center mb-1">
                                                    <p className="text-xs font-bold text-slate-800 dark:text-white">{item.step}</p>
                                                    <span className="text-[10px] font-mono text-slate-400">{item.date}</span>
                                                </div>
                                                <p className="text-[11px] text-slate-500">{item.desc}</p>
                                                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                                                    <User size={9} /> {item.actor}
                                                    {item.done && <span className="text-emerald-600 font-bold ml-2 flex items-center gap-0.5"><CheckCircle2 size={9} /> Done</span>}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* EVIDENCE */}
                            {tab === 'Evidence' && (
                                <div className="space-y-3">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Supporting Evidence & Documents</p>
                                    {[
                                        { name: `FIR_${c.ref}.pdf`, type: 'FIR / Police Report', size: '440 KB', date: c.reportedOn, st: c.status === 'Escalated' ? 'Filed' : 'Pending' },
                                        { name: `Transaction_Log_${c.ref}.xlsx`, type: 'Transaction Evidence', size: '2.8 MB', date: c.reportedOn, st: 'Attached' },
                                        { name: `Digital_Forensics_${c.ref}.pdf`, type: 'Forensic Report', size: '1.4 MB', date: c.lastUpdate.split('—')[0]?.trim(), st: 'In Progress' },
                                        { name: `Customer_KYC_Docs.pdf`, type: 'KYC Records', size: '3.2 MB', date: c.reportedOn, st: 'Verified' },
                                        { name: `RBI_Fraud_Report_${c.ref}.pdf`, type: 'Regulatory Report', size: '680 KB', date: c.reportedOn, st: c.status === 'Escalated' || c.status === 'Resolved' ? 'Submitted' : 'Draft' },
                                        { name: `NPCI_Chargeback_${c.ref}.pdf`, type: 'Chargeback Request', size: '220 KB', date: c.reportedOn, st: c.type === 'Card Fraud' || c.type === 'UPI Fraud' ? 'Filed' : 'N/A' },
                                    ].map((doc, i) => (
                                        <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:shadow-sm transition-all">
                                            <div className="w-9 h-9 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 flex-shrink-0">
                                                <FileText size={16} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{doc.name}</p>
                                                <p className="text-[10px] text-slate-400">{doc.type} · {doc.size} · {doc.date}</p>
                                            </div>
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0',
                                                doc.st === 'N/A' ? 'bg-slate-100 text-slate-400' :
                                                    ['Verified', 'Filed', 'Submitted', 'Attached'].includes(doc.st) ? 'bg-emerald-50 text-emerald-700' :
                                                        doc.st === 'In Progress' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-500')}>
                                                {doc.st}
                                            </span>
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-700 text-xs text-slate-600 hover:bg-slate-50 transition-all flex-shrink-0">
                                                <Download size={11} /> Download
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* ACTIONS */}
                            {tab === 'Actions' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Case Actions</p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {ACTIONS.map((ac, i) => (
                                            <button key={i} disabled={ac.dis}
                                                className={cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed', ac.cls)}>
                                                {ac.icon} {ac.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-4 text-xs text-amber-700 dark:text-amber-400">
                                        <AlertTriangle size={12} className="inline mr-1.5" />
                                        All actions are logged in the regulatory audit trail. Escalation requires CRO and Head of Compliance sign-off.
                                    </div>
                                </div>
                            )}

                            {/* NOTES */}
                            {tab === 'Notes' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Investigation Notes</p>
                                    <div className="space-y-3">
                                        {notes.map((n, i) => (
                                            <div key={i} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{n}</div>
                                        ))}
                                    </div>
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Add investigation note..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/40 resize-none" />
                                    <button onClick={() => { if (note.trim()) { setNotes(p => [...p, `[05 Mar] ${note}`]); setNote(''); } }} disabled={!note.trim()}
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white disabled:opacity-40"
                                        style={{ background: 'linear-gradient(135deg,#ea580c,#9f1239)' }}>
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
                    <ChevronLeft size={14} /> {prev ? prev.ref : 'First'}
                </button>
                <button onClick={onBack} className="text-xs text-slate-400 hover:text-orange-600 transition-colors font-medium">↩ Back to Case Register</button>
                <button onClick={() => next && onSelect(next)} disabled={!next}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    {next ? next.ref : 'Last'} <ChevronRight size={14} />
                </button>
            </motion.div>
        </div>
    );
}
