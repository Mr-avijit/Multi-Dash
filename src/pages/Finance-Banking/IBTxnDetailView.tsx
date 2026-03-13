import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowRightLeft, ChevronLeft, ChevronRight, CheckCircle2, Clock,
    XCircle, ArrowUpRight, ArrowDownLeft, Download, Printer, Send,
    Shield, FileText, Building2, Banknote, RefreshCw, Zap, Check,
    MessageSquare, AlertCircle, PhoneCall, Eye
} from 'lucide-react';

type TxnStatus = 'Settled' | 'Pending' | 'Failed' | 'In Transit';
type TxnChannel = 'RTGS' | 'NEFT' | 'SWIFT' | 'Repo' | 'Call Money' | 'CBLo';
type TxnDir = 'Inbound' | 'Outbound';

interface IBTxn {
    id: string; ref: string; channel: TxnChannel; direction: TxnDir;
    counterparty: string; amount: number; currency: string;
    status: TxnStatus; time: string; date: string; purpose: string; rate?: number;
}

interface Props {
    txn: IBTxn;
    allTxns: IBTxn[];
    onBack: () => void;
    onSelectTxn: (t: IBTxn) => void;
}

const fmtCr = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;
const fmtAmt = (n: number, cur: string) => cur !== 'INR' ? `${cur} ${(n / 1000000).toFixed(2)}M` : fmtCr(n);

const CH_COLOR: Record<TxnChannel, string> = {
    RTGS: '#0ea5e9', NEFT: '#8b5cf6', SWIFT: '#10b981',
    Repo: '#6366f1', 'Call Money': '#f59e0b', CBLo: '#94a3b8',
};

const STATUS_CFG: Record<TxnStatus, { badge: string; icon: React.ReactNode }> = {
    Settled: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <CheckCircle2 size={12} /> },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <Clock size={12} /> },
    Failed: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', icon: <XCircle size={12} /> },
    'In Transit': { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', icon: <ArrowRightLeft size={12} /> },
};

const CHANNEL_DESC: Record<TxnChannel, string> = {
    RTGS: 'Real Time Gross Settlement — RBI-operated, immediate, high-value (> ₹2L)',
    NEFT: 'National Electronic Funds Transfer — batch-based, 30-min settlement windows',
    SWIFT: 'Society for Worldwide Interbank Financial Telecommunication — international wire',
    Repo: 'Repurchase Agreement — short-term borrowing against G-Sec collateral',
    'Call Money': 'Overnight inter-bank unsecured lending / borrowing in call money market',
    CBLo: 'Collateralized Borrowing and Lending Obligation — CCIL-cleared, T-bill backed',
};

const TIMELINE_STEPS: Record<TxnChannel, string[]> = {
    RTGS: ['Instruction Received', 'RTGS Queue Entry', 'RBI Core Banking', 'Beneficiary Bank Credit', 'Settlement Confirmed'],
    NEFT: ['Batch Queued', 'NEFT Originating Bank', 'NEFT Clearing Centre', 'Beneficiary Bank', 'Credit Confirmed'],
    SWIFT: ['Message Sent (MT103)', 'Correspondent Bank', 'Receiver Bank', 'Beneficiary Credited', 'Confirmation (MT900)'],
    Repo: ['Repo Initiation', 'NDS-OM Submission', 'CCIL Matching', 'SGL Transfer (G-Sec)', 'Cash Settlement'],
    'Call Money': ['Call Deal Booked', 'Counterparty Confirmed', 'RTGS Initiated', 'Funds Transferred', 'Maturity Scheduled'],
    CBLo: ['Deal Entered (CBLO)', 'CCIL Validation', 'T-Bill Pledge', 'Cash Credit', 'Maturity Auto-Reversal'],
};

const TABS = ['Overview', 'Timeline', 'Documents', 'Actions', 'Notes'];

export default function IBTxnDetailView({ txn: t, allTxns, onBack, onSelectTxn }: Props) {
    const [tab, setTab] = useState('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([{ time: '04 Mar 2025 12:01', text: 'Transaction auto-generated and queued for processing.' }]);
    const [actionDone, setActionDone] = useState<string | null>(null);
    const [notifySent, setNotifySent] = useState(false);
    const [notifyMsg, setNotifyMsg] = useState('');

    const sc = STATUS_CFG[t.status];
    const steps = TIMELINE_STEPS[t.channel];
    const settledStepIdx = t.status === 'Settled' ? steps.length : t.status === 'In Transit' ? 2 : t.status === 'Pending' ? 1 : -1;

    const idx = allTxns.findIndex(x => x.id === t.id);
    const hasPrev = idx > 0;
    const hasNext = idx < allTxns.length - 1;

    return (
        <div className="space-y-5 pb-10">
            {/* Breadcrumb + Header */}
            <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                    <button onClick={onBack} className="hover:text-indigo-600 transition-colors flex items-center gap-1">
                        <ChevronLeft size={12} /> Interbank Transactions
                    </button>
                    <span>/</span>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{t.ref}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: CH_COLOR[t.channel] }}>
                                <ArrowRightLeft size={15} />
                            </div>
                            {t.channel} Transaction
                        </h1>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', sc.badge)}>{sc.icon}{t.status}</span>
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', t.direction === 'Inbound' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600')}>
                                {t.direction === 'Inbound' ? <ArrowDownLeft size={9} /> : <ArrowUpRight size={9} />}{t.direction}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500 font-mono">{t.ref}</span>
                        </div>
                    </div>
                    {/* Prev / Next */}
                    <div className="flex items-center gap-2">
                        <button onClick={() => hasPrev && onSelectTxn(allTxns[idx - 1])} disabled={!hasPrev}
                            className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">
                            <ChevronLeft size={13} /> Prev
                        </button>
                        <span className="text-xs text-slate-400">{idx + 1} / {allTxns.length}</span>
                        <button onClick={() => hasNext && onSelectTxn(allTxns[idx + 1])} disabled={!hasNext}
                            className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">
                            Next <ChevronRight size={13} />
                        </button>
                    </div>
                </div>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Transaction Amount', v: fmtAmt(t.amount, t.currency), sub: t.currency, from: 'from-indigo-500', to: 'to-violet-600', icon: <Banknote size={14} /> },
                    { l: 'Channel', v: t.channel, sub: 'Settlement method', from: `from-[${CH_COLOR[t.channel]}]`, to: `from-[${CH_COLOR[t.channel]}]`, icon: <ArrowRightLeft size={14} />, color: CH_COLOR[t.channel] },
                    { l: 'Time', v: t.time, sub: t.date, from: 'from-slate-500', to: 'to-slate-700', icon: <Clock size={14} /> },
                    { l: 'Rate / Return', v: t.rate ? `${t.rate}% p.a.` : 'N/A', sub: t.rate ? 'Annualised' : 'Not applicable', from: 'from-emerald-500', to: 'to-teal-600', icon: <Zap size={14} /> },
                ].map((k, i) => (
                    <div key={k.l}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 shadow-sm p-4">
                        <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center text-white mb-2 shadow-sm', !k.color && `bg-gradient-to-br ${k.from} ${k.to}`)}
                            style={k.color ? { background: k.color } : undefined}>
                            {k.icon}
                        </div>
                        <p className="text-sm font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Main panel */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Tabs */}
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(tb => (
                        <button key={tb} onClick={() => setTab(tb)}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === tb ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/10')}>
                            {tb}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {/* ── OVERVIEW ── */}
                        {tab === 'Overview' && (
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5"><FileText size={12} /> Transaction Details</p>
                                    {[
                                        ['Transaction ID', t.id], ['Reference No.', t.ref],
                                        ['Channel', t.channel], ['Direction', t.direction],
                                        ['Counterparty', t.counterparty], ['Amount', fmtAmt(t.amount, t.currency)],
                                        ['Currency', t.currency], ['Status', t.status],
                                        ['Date', t.date], ['Time', t.time],
                                        ['Purpose', t.purpose],
                                        ...(t.rate ? [['Rate', `${t.rate}% p.a.`]] : []),
                                    ].map(([l, v]) => (
                                        <div key={l} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0">
                                            <span className="text-[11px] text-slate-400">{l}</span>
                                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 max-w-[55%] text-right">{v}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-4">
                                    {/* Channel info card */}
                                    <div className="p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/30 bg-indigo-50/40 dark:bg-indigo-900/10">
                                        <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider mb-1">About {t.channel}</p>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{CHANNEL_DESC[t.channel]}</p>
                                    </div>
                                    {/* Status visual */}
                                    <div className={cn('p-4 rounded-xl border', t.status === 'Settled' ? 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/30' : t.status === 'Failed' ? 'bg-red-50 border-red-100 dark:bg-red-900/10 dark:border-red-900/30' : 'bg-amber-50 border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/30')}>
                                        <div className="flex items-center gap-2 mb-1">
                                            {sc.icon}
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Status: {t.status}</p>
                                        </div>
                                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                            {t.status === 'Settled' ? 'This transaction has been fully settled. No further action required.' :
                                                t.status === 'Failed' ? 'Settlement failed. Please review the exception and initiate re-processing.' :
                                                    t.status === 'In Transit' ? 'Funds are in transit through the settlement network.' :
                                                        'Awaiting processing in the settlement queue.'}
                                        </p>
                                    </div>
                                    {/* Counterparty */}
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Counterparty</p>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-500 to-slate-700 flex items-center justify-center"><Building2 size={14} className="text-white" /></div>
                                            <div><p className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.counterparty}</p><p className="text-[10px] text-slate-400">Financial Institution</p></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ── TIMELINE ── */}
                        {tab === 'Timeline' && (
                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm font-semibold text-slate-800 dark:text-white">{t.channel} Settlement Flow</p>
                                    <p className="text-[11px] text-slate-400 mt-0.5">{t.ref} · {t.date} {t.time}</p>
                                </div>
                                <div className="relative">
                                    <div className="absolute left-[14px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {steps.map((step, i) => {
                                        const done = i < settledStepIdx;
                                        const current = i === settledStepIdx;
                                        const failed = t.status === 'Failed' && i === 1;
                                        return (
                                            <div key={step} className="flex gap-4 pb-5 last:pb-0 relative">
                                                <div className={cn('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-white dark:border-neutral-900 text-xs',
                                                    failed ? 'bg-red-500' : done ? 'bg-emerald-500' : current ? 'bg-indigo-500 animate-pulse' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                    {failed ? <XCircle size={11} className="text-white" /> : done ? <Check size={11} className="text-white" /> : <span className="text-[9px] font-bold text-white">{i + 1}</span>}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between">
                                                        <p className={cn('text-xs font-bold', done || current ? 'text-slate-800 dark:text-white' : 'text-slate-400')}>{step}</p>
                                                        {(done || current) && <span className="text-[10px] text-slate-400">{t.time}</span>}
                                                    </div>
                                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                                        {done ? '✓ Completed' : current ? 'In progress...' : 'Pending'}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* ── DOCUMENTS ── */}
                        {tab === 'Documents' && (
                            <div className="space-y-3">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">Transaction Documents</p>
                                {[
                                    { name: 'Settlement Confirmation', type: 'PDF', size: '48 KB', status: t.status === 'Settled' ? 'Available' : 'Pending' },
                                    { name: 'Transaction Receipt', type: 'PDF', size: '32 KB', status: 'Available' },
                                    { name: 'Swift MT103 / MT202', type: t.channel === 'SWIFT' ? 'TXT' : 'N/A', size: t.channel === 'SWIFT' ? '4 KB' : '—', status: t.channel === 'SWIFT' ? 'Available' : 'N/A' },
                                    { name: 'Audit Trail', type: 'XLSX', size: '12 KB', status: 'Available' },
                                ].map((doc, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/20 flex items-center justify-center"><FileText size={14} className="text-indigo-600" /></div>
                                            <div>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{doc.name}</p>
                                                <p className="text-[10px] text-slate-400">{doc.type} · {doc.size}</p>
                                            </div>
                                        </div>
                                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', doc.status === 'Available' ? 'bg-emerald-100 text-emerald-700' : doc.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400')}>
                                            {doc.status === 'Available' ? <button className="flex items-center gap-1"><Download size={9} /> Download</button> : doc.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ── ACTIONS ── */}
                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">Available Actions</p>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { l: 'Re-initiate Transaction', icon: <RefreshCw size={13} />, desc: 'Re-submit failed / rejected transaction', color: 'bg-indigo-600 hover:bg-indigo-700 text-white', disabled: t.status !== 'Failed' },
                                        { l: 'Recall Payment', icon: <ArrowDownLeft size={13} />, desc: 'Initiate SWIFT gpi recall or RTGS recall', color: 'bg-red-600 hover:bg-red-700 text-white', disabled: t.status !== 'Settled' },
                                        { l: 'Download Receipt', icon: <Download size={13} />, desc: 'Export transaction confirmation PDF', color: 'bg-emerald-600 hover:bg-emerald-700 text-white', disabled: false },
                                        { l: 'Print Record', icon: <Printer size={13} />, desc: 'Print transaction summary', color: 'bg-slate-600 hover:bg-slate-700 text-white', disabled: false },
                                        { l: 'Log Call', icon: <PhoneCall size={13} />, desc: 'Record officer call with counterparty', color: 'bg-amber-500 hover:bg-amber-600 text-white', disabled: false },
                                        { l: 'Escalate', icon: <AlertCircle size={13} />, desc: 'Escalate to Treasury Head for review', color: 'bg-rose-600 hover:bg-rose-700 text-white', disabled: t.status === 'Settled' },
                                    ].map(ac => (
                                        <motion.button key={ac.l}
                                            disabled={ac.disabled}
                                            onClick={() => setActionDone(ac.l)}
                                            className={cn('flex items-start gap-3 p-4 rounded-xl text-left transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed', ac.color)}>
                                            <div className="mt-0.5">{ac.icon}</div>
                                            <div><p className="text-xs font-bold">{ac.l}</p><p className="text-[10px] opacity-80 mt-0.5">{ac.desc}</p></div>
                                        </motion.button>
                                    ))}
                                </div>
                                {actionDone && (
                                    <div
                                        className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 flex items-center gap-2 text-xs text-emerald-700">
                                        <CheckCircle2 size={14} /> Action recorded: <strong>{actionDone}</strong>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ── NOTES ── */}
                        {tab === 'Notes' && (
                            <div className="space-y-4">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">Officer Notes</p>
                                {notes.map((n, i) => (
                                    <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-[10px] font-semibold text-slate-500">Officer</span>
                                            <span className="text-[10px] text-slate-400">{n.time}</span>
                                        </div>
                                        <p className="text-xs text-slate-700 dark:text-slate-300">{n.text}</p>
                                    </div>
                                ))}
                                <div className="flex gap-2">
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={2} placeholder="Add processing note..."
                                        className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 resize-none" />
                                    <button disabled={!note.trim()} onClick={() => { setNotes(p => [...p, { time: 'Mar 4, 2025 12:' + new Date().getSeconds(), text: note }]); setNote(''); }}
                                        className="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-indigo-700 transition-all self-end">Save</button>
                                </div>
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>

            {/* Bottom Prev/Next strip */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 shadow-sm">
                <button onClick={() => hasPrev && onSelectTxn(allTxns[idx - 1])} disabled={!hasPrev}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">
                    <ChevronLeft size={14} /> {hasPrev ? allTxns[idx - 1].ref : 'Previous'}
                </button>
                <span className="text-xs text-slate-400"><span className="font-bold text-slate-600 dark:text-slate-300">{idx + 1}</span> of {allTxns.length}</span>
                <button onClick={() => hasNext && onSelectTxn(allTxns[idx + 1])} disabled={!hasNext}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">
                    {hasNext ? allTxns[idx + 1].ref : 'Next'} <ChevronRight size={14} />
                </button>
            </div>
        </div>
    );
}
