import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, ShieldX, AlertTriangle, CheckCircle2, Clock,
    Flag, FileText, MapPin, Calendar, User, Building2,
    Ban, Unlock, Eye, EyeOff, Scale, MessageSquare,
    ChevronRight, Activity, TrendingDown, Shield,
    Copy, Check, Send, Lock, Phone, Mail, ExternalLink
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
export type BLStatus = 'Active' | 'Under Review' | 'Appealing' | 'Cleared';
export type BLReason = 'Fraud' | 'AML' | 'Defaulter' | 'Identity Theft' | 'Compliance' | 'Court Order';
export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';

export interface BLRecord {
    id: string; name: string; customerId: string; city: string;
    reason: BLReason; severity: Severity; status: BLStatus;
    blacklistedOn: string; reviewDate: string;
    flaggedBy: string; caseRef: string; notes: string;
    balance: number; lossExposure: number;
}

interface Props { record: BLRecord; onBack: () => void; onStatusChange?: (id: string, status: BLStatus) => void; }

// ─── Mock timeline per case ───────────────────────────────────────────────────
const TIMELINE = [
    { date: '28 Feb 2025 09:14', actor: 'System', action: 'Case opened and flagged automatically via Risk Engine', type: 'system' },
    { date: '28 Feb 2025 10:02', actor: 'Risk Team', action: 'Initial review assigned to Compliance Officer', type: 'assign' },
    { date: '27 Feb 2025 14:30', actor: 'Compliance', action: 'KYC documents cross-verified with national database', type: 'review' },
    { date: '26 Feb 2025 11:00', actor: 'Branch Mgr.', action: 'Customer contacted. No response received.', type: 'contact' },
    { date: '25 Feb 2025 16:45', actor: 'Legal Dept.', action: 'FIR copy received and filed in system.', type: 'legal' },
    { date: '24 Feb 2025 09:00', actor: 'System', action: 'All linked accounts flagged and access restricted.', type: 'system' },
];

const DOCS = [
    { name: 'FIR Copy', status: 'Received', date: '25 Feb 2025' },
    { name: 'KYC Verification Report', status: 'Completed', date: '27 Feb 2025' },
    { name: 'Bank Statement (6 months)', status: 'Pending', date: '—' },
    { name: 'Court Order / Legal Notice', status: 'Received', date: '26 Feb 2025' },
    { name: 'Account Freeze Certificate', status: 'Issued', date: '28 Feb 2025' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fadeUp = (d = 0) => ({
    initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

const sevMeta: Record<Severity, { cls: string; bar: string; ring: string }> = {
    Critical: { cls: 'bg-red-50    text-red-700    dark:bg-red-900/20    dark:text-red-400', bar: 'bg-red-500', ring: 'ring-red-400' },
    High: { cls: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', bar: 'bg-orange-500', ring: 'ring-orange-400' },
    Medium: { cls: 'bg-amber-50  text-amber-700  dark:bg-amber-900/20  dark:text-amber-400', bar: 'bg-amber-500', ring: 'ring-amber-400' },
    Low: { cls: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', bar: 'bg-indigo-500', ring: 'ring-indigo-400' },
};
const stMeta: Record<BLStatus, { cls: string; dot: string }> = {
    'Active': { cls: 'bg-red-100    text-red-800    dark:bg-red-900/30    dark:text-red-300', dot: 'bg-red-500' },
    'Under Review': { cls: 'bg-amber-100  text-amber-800  dark:bg-amber-900/30  dark:text-amber-300', dot: 'bg-amber-500' },
    'Appealing': { cls: 'bg-sky-100    text-sky-800    dark:bg-sky-900/30    dark:text-sky-300', dot: 'bg-sky-500' },
    'Cleared': { cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300', dot: 'bg-emerald-500' },
};
const timeMeta: Record<string, { icon: React.ReactNode; color: string }> = {
    system: { icon: <Activity size={12} />, color: 'text-slate-400  bg-slate-100  dark:bg-neutral-800' },
    assign: { icon: <User size={12} />, color: 'text-indigo-500 bg-indigo-50  dark:bg-indigo-900/20' },
    review: { icon: <Eye size={12} />, color: 'text-sky-500    bg-sky-50     dark:bg-sky-900/20' },
    contact: { icon: <Phone size={12} />, color: 'text-amber-500  bg-amber-50   dark:bg-amber-900/20' },
    legal: { icon: <Scale size={12} />, color: 'text-purple-500 bg-purple-50  dark:bg-purple-900/20' },
};

function InfoRow({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
    const [copied, setCopied] = useState(false);
    const copy = () => { navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1500); };
    return (
        <div className="flex items-start justify-between gap-4 py-2.5 border-b border-slate-50 dark:border-neutral-800/60 last:border-0">
            <span className="text-[11px] text-slate-400 flex-shrink-0 w-36">{label}</span>
            <div className="flex items-center gap-1.5 text-right">
                <span className={cn('text-xs font-semibold text-slate-700 dark:text-slate-200', mono && 'font-mono')}>{value}</span>
                {mono && (
                    <button onClick={copy} className="text-slate-300 dark:text-neutral-600 hover:text-indigo-500 transition-colors ml-1">
                        {copied ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
                    </button>
                )}
            </div>
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function BlacklistCaseDetail({ record: r, onBack, onStatusChange }: Props) {
    const [tab, setTab] = useState<'overview' | 'timeline' | 'documents'>('overview');
    const [note, setNote] = useState('');
    const [noteSubmitted, setNoteSubmitted] = useState(false);
    const [confirmAction, setConfirmAction] = useState<string | null>(null);
    const [actionDone, setActionDone] = useState(false);

    const sv = sevMeta[r.severity];
    const sm = stMeta[r.status];

    const riskPct = r.severity === 'Critical' ? 95 : r.severity === 'High' ? 75 : r.severity === 'Medium' ? 50 : 25;

    const handleAction = (action: string) => {
        setConfirmAction(null);
        setActionDone(true);
        const newStatus: BLStatus = action === 'Clear' ? 'Cleared' : action === 'Review' ? 'Under Review' : 'Appealing';
        onStatusChange?.(r.id, newStatus);
        setTimeout(() => setActionDone(false), 3000);
    };

    return (
        <div
            className="pb-10">

            {/* ── Header ──────────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <button onClick={onBack}
                        className="w-8 h-8 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-red-600 hover:border-red-300 shadow-sm transition-all">
                        <ArrowLeft size={15} />
                    </button>
                    <div>
                        <p className="text-xs text-slate-400">Blacklisted Customers / Case Detail</p>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">{r.name}</h1>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn('text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5', sm.cls)}>
                        <span className={cn('w-1.5 h-1.5 rounded-full', sm.dot)} /> {r.status}
                    </span>
                    <span className={cn('text-xs font-bold px-3 py-1.5 rounded-full', sv.cls)}>{r.severity}</span>
                    <span className="text-xs font-mono bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-full">{r.id}</span>
                </div>
            </div>

            {/* ── Top KPI Strip ────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                    { label: 'Case Reference', value: r.caseRef, icon: <FileText size={16} />, col: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400', mono: true },
                    {
                        label: 'Loss Exposure', value: r.lossExposure > 0 ? `₹${(r.lossExposure / 100000).toFixed(1)}L` : 'None',
                        icon: <TrendingDown size={16} />, col: r.lossExposure > 0 ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400', mono: false
                    },
                    {
                        label: 'Frozen Balance', value: `₹${r.balance.toLocaleString('en-IN')}`,
                        icon: <Lock size={16} />, col: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400', mono: false
                    },
                    { label: 'Review Date', value: r.reviewDate, icon: <Calendar size={16} />, col: 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400', mono: false },
                ].map((k, i) => (
                    <div key={k.label} {...fadeUp(0.04 + i * 0.04)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', k.col)}>{k.icon}</div>
                        <p className={cn('text-sm font-bold text-slate-800 dark:text-white', k.mono && 'font-mono text-xs')}>{k.value}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{k.label}</p>
                    </div>
                ))}
            </div>

            {/* ── Risk Gauge Row ───────────────────────────────────────── */}
            <div {...fadeUp(0.10)} className="mb-6 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Risk Severity Score</p>
                            <p className={cn('text-xs font-bold', sv.cls.split(' ')[1])}>{riskPct}/100 — {r.severity}</p>
                        </div>
                        <div className="h-3 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                            <div className={cn('h-full rounded-full', sv.bar)} />
                        </div>
                        <div className="flex justify-between mt-1">
                            {['Low', 'Medium', 'High', 'Critical'].map(s => (
                                <span key={s} className={cn('text-[9px] font-semibold', r.severity === s ? 'text-slate-800 dark:text-white' : 'text-slate-300 dark:text-neutral-600')}>{s}</span>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 flex-shrink-0 sm:pl-8 border-t sm:border-t-0 sm:border-l border-slate-100 dark:border-neutral-800 pt-3 sm:pt-0 sm:pl-6">
                        <div className="text-center">
                            <p className="font-bold text-slate-800 dark:text-white text-base">{r.reason}</p>
                            <p className="text-[10px] text-slate-400">Blacklist Category</p>
                        </div>
                        <div className="w-px h-8 bg-slate-100 dark:bg-neutral-800" />
                        <div className="text-center">
                            <p className="font-bold text-slate-800 dark:text-white text-base">{r.flaggedBy}</p>
                            <p className="text-[10px] text-slate-400">Flagged By</p>
                        </div>
                        <div className="w-px h-8 bg-slate-100 dark:bg-neutral-800" />
                        <div className="text-center">
                            <p className="font-bold text-slate-800 dark:text-white text-base">{r.blacklistedOn.split(' ')[0]}</p>
                            <p className="text-[10px] text-slate-400">{r.blacklistedOn.split(' ').slice(1).join(' ')}</p>
                            <p className="text-[10px] text-slate-400">Blacklisted</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Action Buttons ───────────────────────────────────────── */}
            <div {...fadeUp(0.13)} className="mb-6">
                <AnimatePresence>
                    {actionDone && (
                        <div
                            className="mb-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 flex items-center gap-2">
                            <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
                            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Action recorded. Case status updated and compliance team notified.</p>
                        </div>
                    )}
                </AnimatePresence>

                {confirmAction && (
                    <div
                        className="mb-3 p-4 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/10">
                        <p className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-2">Confirm: {confirmAction} this case?</p>
                        <div className="flex gap-2">
                            <button onClick={() => handleAction(confirmAction)}
                                className="px-4 py-1.5 text-xs font-bold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors">Confirm</button>
                            <button onClick={() => setConfirmAction(null)}
                                className="px-4 py-1.5 text-xs font-medium rounded-lg border border-amber-200 dark:border-amber-700 text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/20 transition-colors">Cancel</button>
                        </div>
                    </div>
                )}

                <div className="flex flex-wrap gap-2">
                    <button onClick={() => setConfirmAction('Review')}
                        className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/10 transition-all">
                        <Clock size={13} /> Mark for Review
                    </button>
                    <button onClick={() => setConfirmAction('Escalate')}
                        className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-red-600 hover:bg-red-700 text-white transition-colors shadow-sm shadow-red-200 dark:shadow-none">
                        <AlertTriangle size={13} /> Escalate to Compliance
                    </button>
                    <button onClick={() => setConfirmAction('Clear')}
                        className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all">
                        <Unlock size={13} /> Clear & Reinstate
                    </button>
                    <button
                        className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all">
                        <ExternalLink size={13} /> Export Case Report
                    </button>
                </div>
            </div>

            {/* ── Tabs ─────────────────────────────────────────────────── */}
            <div {...fadeUp(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                {/* Tab bar */}
                <div className="flex border-b border-slate-100 dark:border-neutral-800">
                    {(['overview', 'timeline', 'documents'] as const).map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('flex-1 sm:flex-none px-5 py-3.5 text-xs font-semibold capitalize transition-all',
                                tab === t
                                    ? 'text-red-600 dark:text-red-400 border-b-2 border-red-500 -mb-px bg-red-50/40 dark:bg-red-900/10'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                            {t === 'overview' ? 'Case Overview' : t === 'timeline' ? 'Activity Timeline' : 'Documents'}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {/* ── Overview Tab ─────────────────────────────────────── */}
                    {tab === 'overview' && (
                        <div key="overview"
                            className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Customer Identity */}
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Customer Identity</p>
                                <div className="bg-slate-50 dark:bg-neutral-800/40 rounded-xl p-4">
                                    <InfoRow label="Customer Name" value={r.name} />
                                    <InfoRow label="Customer ID" value={r.customerId} mono />
                                    <InfoRow label="Home City" value={r.city} />
                                    <InfoRow label="Blacklist ID" value={r.id} mono />
                                    <InfoRow label="Case Reference" value={r.caseRef} mono />
                                    <InfoRow label="Flagged By" value={r.flaggedBy} />
                                </div>
                            </div>

                            {/* Case Details */}
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Case Details</p>
                                <div className="bg-slate-50 dark:bg-neutral-800/40 rounded-xl p-4">
                                    <InfoRow label="Reason" value={r.reason} />
                                    <InfoRow label="Severity Level" value={r.severity} />
                                    <InfoRow label="Current Status" value={r.status} />
                                    <InfoRow label="Date Blacklisted" value={r.blacklistedOn} />
                                    <InfoRow label="Next Review Date" value={r.reviewDate} />
                                    <InfoRow label="Frozen Balance" value={`₹${r.balance.toLocaleString('en-IN')}`} />
                                </div>
                            </div>

                            {/* Financial Exposure */}
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Financial Exposure</p>
                                <div className={cn('rounded-xl p-4 border', r.lossExposure > 0
                                    ? 'bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-900/30'
                                    : 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/30')}>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[10px] text-slate-400 mb-1">Total Exposure</p>
                                            <p className={cn('text-2xl font-bold', r.lossExposure > 0 ? 'text-red-700 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400')}>
                                                {r.lossExposure > 0 ? `₹${(r.lossExposure / 100000).toFixed(1)}L` : 'None'}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-slate-400 mb-1">Frozen Balance</p>
                                            <p className="text-2xl font-bold text-slate-800 dark:text-white">₹{r.balance > 0 ? `${(r.balance / 1000).toFixed(0)}K` : '0'}</p>
                                        </div>
                                    </div>
                                    {r.lossExposure > 0 && (
                                        <div className="mt-3 pt-3 border-t border-red-100 dark:border-red-900/30">
                                            <p className="text-[10px] text-red-600 dark:text-red-400 font-semibold">⚠ Recovery actions required. Refer to Legal Department.</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Officer Notes */}
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Officer Notes</p>
                                <div className="bg-slate-50 dark:bg-neutral-800/40 rounded-xl p-4 flex flex-col h-[calc(100%-28px)]">
                                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{r.notes}</p>
                                    <div className="mt-auto pt-4 border-t border-slate-200 dark:border-neutral-700">
                                        <p className="text-[10px] text-slate-400 mb-2">Add Note</p>
                                        <div className="flex gap-2">
                                            <input value={note} onChange={e => setNote(e.target.value)}
                                                placeholder="Type a note and press Send…"
                                                className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/40" />
                                            <button onClick={() => { if (note) { setNoteSubmitted(true); setNote(''); setTimeout(() => setNoteSubmitted(false), 2000); } }}
                                                className={cn('w-9 h-9 rounded-xl flex items-center justify-center transition-colors flex-shrink-0',
                                                    noteSubmitted ? 'bg-emerald-500 text-white' : 'bg-red-600 hover:bg-red-700 text-white')}>
                                                {noteSubmitted ? <CheckCircle2 size={14} /> : <Send size={14} />}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── Timeline Tab ─────────────────────────────────────── */}
                    {tab === 'timeline' && (
                        <div key="timeline"
                            className="p-6">
                            <div className="relative">
                                <div className="absolute left-[17px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                <div className="space-y-5">
                                    {TIMELINE.map((t, i) => {
                                        const tm = timeMeta[t.type] ?? timeMeta.system;
                                        return (
                                            <div key={i}
                                                className="flex items-start gap-4 relative">
                                                <div className={cn('w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 ring-2 ring-white dark:ring-neutral-900', tm.color)}>
                                                    {tm.icon}
                                                </div>
                                                <div className="flex-1 bg-slate-50 dark:bg-neutral-800/40 rounded-xl p-3.5">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{t.action}</p>
                                                    </div>
                                                    <div className="flex items-center gap-3 mt-1.5">
                                                        <span className="text-[10px] text-slate-400">{t.date}</span>
                                                        <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">{t.actor}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    {/* Add timeline note */}
                                    <div className="flex items-start gap-4">
                                        <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0 border-2 border-dashed border-slate-300 dark:border-neutral-700">
                                            <MessageSquare size={12} className="text-slate-400" />
                                        </div>
                                        <div className="flex-1 flex gap-2">
                                            <input value={note} onChange={e => setNote(e.target.value)} placeholder="Log a new activity or note…"
                                                className="flex-1 text-xs px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/40" />
                                            <button onClick={() => { if (note) { setNoteSubmitted(true); setNote(''); setTimeout(() => setNoteSubmitted(false), 2000); } }}
                                                className="w-9 h-9 rounded-xl bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-colors flex-shrink-0">
                                                <Send size={13} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── Documents Tab ─────────────────────────────────────── */}
                    {tab === 'documents' && (
                        <div key="documents"
                            className="p-6 space-y-3">
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Required compliance documents for case <strong className="text-slate-700 dark:text-slate-200">{r.caseRef}</strong></p>
                            {DOCS.map((d, i) => (
                                <div key={i}
                                    className="flex items-center justify-between p-4 rounded-xl border bg-white dark:bg-neutral-900/50 hover:shadow-sm transition-shadow">
                                    <div className="flex items-center gap-3">
                                        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0',
                                            d.status === 'Received' || d.status === 'Completed' || d.status === 'Issued'
                                                ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400'
                                                : 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400')}>
                                            <FileText size={15} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{d.name}</p>
                                            <p className="text-[10px] text-slate-400 mt-0.5">{d.date !== '—' ? `Filed: ${d.date}` : 'Awaiting submission'}</p>
                                        </div>
                                    </div>
                                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full',
                                        d.status === 'Received' || d.status === 'Completed' || d.status === 'Issued'
                                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                                            : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400')}>
                                        {d.status}
                                    </span>
                                </div>
                            ))}
                            <div className="pt-2">
                                <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-dashed border-slate-300 dark:border-neutral-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors w-full justify-center">
                                    + Upload New Document
                                </button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
