import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Layers, CheckCircle2, Clock, XCircle, Activity, Download, Printer, AlertCircle, RefreshCw, Check, Building2, Zap } from 'lucide-react';

type OpStatus = 'Active' | 'Matured' | 'Pending' | 'Cancelled';
type OpType = 'Call Money' | 'Notice Money' | 'CBLo' | 'T-Bill' | 'CP' | 'CD' | 'Repo' | 'Rev Repo';
interface MMOp { id: string; type: OpType; counterparty: string; amount: number; rate: number; start: string; maturity: string; tenor: string; status: OpStatus; dir: 'Lend' | 'Borrow'; }

const STATUS_CFG: Record<OpStatus, { badge: string; icon: React.ReactNode }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <Activity size={12} /> },
    Matured: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-700 dark:text-slate-300', icon: <CheckCircle2 size={12} /> },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <Clock size={12} /> },
    Cancelled: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', icon: <XCircle size={12} /> },
};

const TYPE_DESC: Record<OpType, string> = {
    'Call Money': 'Overnight unsecured interbank lending cleared via RTGS.',
    'Notice Money': '2–14 day unsecured call market transaction.',
    CBLo: 'CCIL-cleared collateralised borrowing/lending using T-Bills.',
    'T-Bill': 'RBI short-term government paper: 91D/182D/364D.',
    CP: 'Commercial Paper — short-term unsecured debt by corporates.',
    CD: 'Certificate of Deposit — negotiable instrument issued by bank.',
    Repo: 'Repurchase Agreement — G-Sec backed overnight borrowing.',
    'Rev Repo': 'Reverse Repo — G-Sec backed overnight lending to RBI.',
};

const TYPE_STEPS: Record<OpType, string[]> = {
    'Call Money': ['Deal Booked', 'RTGS Transfer', 'Interest Accrual', 'Maturity', 'Principal + Interest Returned'],
    'Notice Money': ['Deal Booked', 'Transfer Initiated', 'Daily Interest Accrual', 'Notice Given', 'Settlement'],
    CBLo: ['Deal Entry (CCIL)', 'T-Bill Pledge', 'Cash Credit', 'Daily MTM', 'Maturity / Auto-Reversal'],
    'T-Bill': ['Primary Auction / Secondary Buy', 'SGL Transfer', 'Accrual Tracking', 'Maturity Approaching', 'Redemption at Par'],
    CP: ['CP Note Issued', 'Funds Received', 'Daily Accrual', 'Maturity Date', 'Redemption'],
    CD: ['CD Issued by Bank', 'Funds In', 'Interest Accrual', 'Maturity', 'Repayment'],
    Repo: ['Repo Deal Booked', 'G-Sec Transfer (SGL)', 'Cash Received', 'Accrual', 'Repo Maturity + Return'],
    'Rev Repo': ['Rev Repo Booked', 'Cash Transferred', 'G-Sec Received', 'Accrual', 'Maturity + G-Sec Return'],
};

const TYPE_COLOR: Record<OpType, string> = { 'Call Money': '#0ea5e9', 'Notice Money': '#22d3ee', CBLo: '#94a3b8', 'T-Bill': '#6366f1', CP: '#f59e0b', CD: '#8b5cf6', Repo: '#10b981', 'Rev Repo': '#2563eb' };
const fmtCr = (n: number) => `₹${(n / 10000000).toFixed(2)}Cr`;
const TABS = ['Overview', 'Lifecycle', 'Accrual', 'Actions', 'Notes'] as const;

interface Props { op: MMOp; allOps: MMOp[]; onBack: () => void; onSelect: (o: MMOp) => void; }

export default function MMOpDetailView({ op: o, allOps, onBack, onSelect }: Props) {
    const [tab, setTab] = useState<typeof TABS[number]>('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([{ time: '04 Mar 12:00', text: 'Position entered automatically from MM Desk.' }]);
    const [actionDone, setActionDone] = useState<string | null>(null);

    const sc = STATUS_CFG[o.status];
    const steps = TYPE_STEPS[o.type];
    const doneIdx = o.status === 'Matured' ? steps.length : o.status === 'Active' ? 2 : o.status === 'Pending' ? 1 : -1;
    const idx = allOps.findIndex(x => x.id === o.id);
    const days = o.tenor === 'O/N' ? 1 : parseInt(o.tenor) || 7;
    const interest = (o.amount * o.rate / 100 * days) / 365;

    return (
        <div className="space-y-5 pb-10">
            <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                    <button onClick={onBack} className="hover:text-violet-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> MM Operations</button>
                    <span>/</span><span className="text-slate-700 dark:text-slate-300 font-medium">{o.id}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: TYPE_COLOR[o.type] }}><Layers size={15} /></div>
                            {o.type} — {o.dir}
                        </h1>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', sc.badge)}>{sc.icon}{o.status}</span>
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', o.dir === 'Lend' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700')}>{o.dir}</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-300 font-mono">{o.tenor}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => idx > 0 && onSelect(allOps[idx - 1])} disabled={idx === 0} className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={13} /> Prev</button>
                        <span className="text-xs text-slate-400">{idx + 1}/{allOps.length}</span>
                        <button onClick={() => idx < allOps.length - 1 && onSelect(allOps[idx + 1])} disabled={idx === allOps.length - 1} className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">Next <ChevronRight size={13} /></button>
                    </div>
                </div>
            </div>

            {/* KPI */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Principal Amount', v: fmtCr(o.amount) },
                    { l: 'Interest Rate', v: `${o.rate}% p.a.` },
                    { l: `Accrued Interest (${days}D)`, v: `₹${interest.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}` },
                    { l: 'Maturity', v: o.maturity },
                ].map((k, i) => (
                    <div key={k.l}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 shadow-sm p-4">
                        <p className="text-sm font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">{k.l}</p>
                    </div>
                ))}
            </div>

            {/* Tabs */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => <button key={t} onClick={() => setTab(t)} className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')} style={tab === t ? { background: TYPE_COLOR[o.type] } : {}}>{t}</button>)}
                </div>
                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {tab === 'Overview' && (
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Transaction Details</p>
                                    {[['ID', o.id], ['Type', o.type], ['Direction', o.dir], ['Counterparty', o.counterparty], ['Amount', fmtCr(o.amount)], ['Rate', `${o.rate}% p.a.`], ['Tenor', o.tenor], ['Start Date', o.start], ['Maturity Date', o.maturity], ['Status', o.status]].map(([l, v]) => (
                                        <div key={l} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0">
                                            <span className="text-[11px] text-slate-400">{l}</span>
                                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{v}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-4">
                                    <div className="p-4 rounded-xl border border-slate-100 dark:border-neutral-700 bg-slate-50/50 dark:bg-neutral-800/30">
                                        <p className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: TYPE_COLOR[o.type] }}>About {o.type}</p>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{TYPE_DESC[o.type]}</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                        <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Counterparty</p>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ background: TYPE_COLOR[o.type] }}><Building2 size={14} /></div>
                                            <div><p className="text-xs font-bold text-slate-700 dark:text-slate-300">{o.counterparty}</p><p className="text-[10px] text-slate-400">MM Counterparty</p></div>
                                        </div>
                                    </div>
                                    <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                                        <p className="text-[10px] font-bold text-indigo-600 uppercase mb-2">Interest Computation</p>
                                        <p className="text-xs text-slate-600 dark:text-slate-400">{fmtCr(o.amount)} × {o.rate}% p.a. × {days} days / 365</p>
                                        <p className="text-lg font-black text-indigo-700 dark:text-indigo-400 mt-1">= ₹{interest.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} interest</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {tab === 'Lifecycle' && (
                            <div className="space-y-4">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">{o.type} — Processing Steps</p>
                                <div className="relative">
                                    <div className="absolute left-[14px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {steps.map((step, i) => {
                                        const done = i < doneIdx; const curr = i === doneIdx;
                                        return (
                                            <div key={step} className="flex gap-4 pb-5 last:pb-0 relative">
                                                <div className={cn('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-white dark:border-neutral-900', done ? 'bg-emerald-500' : curr ? 'animate-pulse' : 'bg-slate-200 dark:bg-neutral-700')} style={curr ? { background: TYPE_COLOR[o.type] } : {}}>
                                                    {done ? <Check size={11} className="text-white" /> : curr ? <Zap size={10} className="text-white" /> : <span className="text-[9px] font-bold text-slate-500">{i + 1}</span>}
                                                </div>
                                                <div className="flex-1">
                                                    <p className={cn('text-xs font-bold', done || curr ? 'text-slate-800 dark:text-white' : 'text-slate-400')}>{step}</p>
                                                    <p className="text-[11px] text-slate-400 mt-0.5">{done ? '✓ Completed' : curr ? 'Active' : 'Pending'}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {tab === 'Accrual' && (
                            <div className="space-y-3">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">Accrual Schedule</p>
                                {Array.from({ length: Math.min(days, 5) }, (_, i) => {
                                    const dailyInterest = (o.amount * o.rate / 100) / 365;
                                    return (
                                        <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                            <span className="text-xs text-slate-500">Day {i + 1} — {o.start}</span>
                                            <span className="text-xs font-bold text-indigo-600">+₹{dailyInterest.toFixed(2)}</span>
                                        </div>
                                    );
                                })}
                                <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                                    <div className="flex justify-between text-xs"><span className="text-slate-500">Total Accrued ({days}D)</span><span className="font-black text-indigo-700">₹{interest.toFixed(2)}</span></div>
                                    <div className="flex justify-between text-xs mt-1"><span className="text-slate-500">Maturity Proceeds</span><span className="font-black text-emerald-700">{fmtCr(o.amount + interest)}</span></div>
                                </div>
                            </div>
                        )}

                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { l: 'Rollover Position', c: 'bg-indigo-600 hover:bg-indigo-700 text-white', d: o.status !== 'Active' },
                                        { l: 'Close / Recall', c: 'bg-red-600 hover:bg-red-700 text-white', d: o.status !== 'Active' },
                                        { l: 'Download Confirmation', c: 'bg-emerald-600 hover:bg-emerald-700 text-white', d: false },
                                        { l: 'Escalate to Desk Head', c: 'bg-rose-600 hover:bg-rose-700 text-white', d: false },
                                    ].map(ac => (
                                        <motion.button key={ac.l} disabled={ac.d} onClick={() => setActionDone(ac.l)}
                                            className={cn('flex items-center justify-center gap-2 p-4 rounded-xl text-xs font-bold transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed', ac.c)}>{ac.l}</motion.button>
                                    ))}
                                </div>
                                {actionDone && <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 text-xs text-emerald-700 flex items-center gap-2"><CheckCircle2 size={13} /> {actionDone} logged.</div>}
                            </div>
                        )}

                        {tab === 'Notes' && (
                            <div className="space-y-4">
                                {notes.map((n, i) => <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700"><div className="flex justify-between mb-1"><span className="text-[10px] font-semibold text-slate-500">MM Desk</span><span className="text-[10px] text-slate-400">{n.time}</span></div><p className="text-xs text-slate-700 dark:text-slate-300">{n.text}</p></div>)}
                                <div className="flex gap-2">
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={2} placeholder="Add note..." className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50 resize-none" />
                                    <button disabled={!note.trim()} onClick={() => { setNotes(p => [...p, { time: 'Now', text: note }]); setNote(''); }} className="px-3 py-2 rounded-xl text-white text-xs font-bold disabled:opacity-40 self-end transition-all" style={{ background: TYPE_COLOR[o.type] }}>Save</button>
                                </div>
                            </div>
                        )}
                    </div>
                </AnimatePresence>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 shadow-sm">
                <button onClick={() => idx > 0 && onSelect(allOps[idx - 1])} disabled={idx === 0} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={14} />{idx > 0 ? allOps[idx - 1].id : 'Previous'}</button>
                <span className="text-xs text-slate-400">{idx + 1} of {allOps.length}</span>
                <button onClick={() => idx < allOps.length - 1 && onSelect(allOps[idx + 1])} disabled={idx === allOps.length - 1} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 transition-all">{idx < allOps.length - 1 ? allOps[idx + 1].id : 'Next'}<ChevronRight size={14} /></button>
            </div>
        </div>
    );
}
