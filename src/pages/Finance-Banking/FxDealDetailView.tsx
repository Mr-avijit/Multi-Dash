import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Globe, ArrowUpRight, ArrowDownLeft, CheckCircle2, Clock, XCircle, Activity, Download, Printer, PhoneCall, AlertCircle, RefreshCw, Check, FileText, Zap, Building2 } from 'lucide-react';

type DealStatus = 'Settled' | 'Pending' | 'Open' | 'Cancelled';
interface FxDeal { id: string; pair: string; type: 'Spot' | 'Forward' | 'Swap' | 'Option'; direction: 'Buy' | 'Sell'; amount: number; rate: number; counterparty: string; status: DealStatus; maturity: string; pnl: number; }

const STATUS_CFG: Record<DealStatus, { badge: string; icon: React.ReactNode }> = {
    Settled: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <CheckCircle2 size={12} /> },
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <Clock size={12} /> },
    Open: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', icon: <Activity size={12} /> },
    Cancelled: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', icon: <XCircle size={12} /> },
};

const TYPE_COLOR: Record<string, string> = { Spot: '#0ea5e9', Forward: '#6366f1', Swap: '#10b981', Option: '#f59e0b' };

const TIMELINE: Record<string, string[]> = {
    Spot: ['Deal Booked', 'Confirmation Sent', 'Pre-settlement Check', 'NOSTRO Fund Transfer', 'Settlement (T+2)', 'Deal Closed'],
    Forward: ['Deal Booked', 'Confirmation Sent', 'Margin Posted', 'Ongoing MTM', 'Maturity Approached', 'Settlement'],
    Swap: ['Swap Agreed', 'NDA Signed', 'Near Leg Settlement', 'MTM Monitoring', 'Far Leg Settlement', 'Closed'],
    Option: ['Option Strike Set', 'Premium Paid', 'Monitoring Period', 'Exercise Decision', 'Settlement / Lapse', 'Closed'],
};

const fmtM = (n: number) => `$${(n / 1000000).toFixed(2)}M`;
const fmtINR = (n: number) => n === 0 ? '—' : (n > 0 ? '+' : '') + `₹${Math.abs(n).toLocaleString('en-IN')}`;
const TABS = ['Overview', 'Timeline', 'Valuation', 'Actions', 'Notes'] as const;

interface Props { deal: FxDeal; allDeals: FxDeal[]; onBack: () => void; onSelect: (d: FxDeal) => void; }

export default function FxDealDetailView({ deal: d, allDeals, onBack, onSelect }: Props) {
    const [tab, setTab] = useState<typeof TABS[number]>('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([{ time: '04 Mar 12:01', text: 'Deal auto-booked via FX Desk system.' }]);
    const [actionDone, setActionDone] = useState<string | null>(null);

    const sc = STATUS_CFG[d.status];
    const steps = TIMELINE[d.type] ?? TIMELINE['Spot'];
    const doneIdx = d.status === 'Settled' ? steps.length : d.status === 'Open' ? 3 : d.status === 'Pending' ? 1 : -1;
    const idx = allDeals.findIndex(x => x.id === d.id);

    return (
        <div className="space-y-5 pb-10">
            {/* Header */}
            <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                    <button onClick={onBack} className="hover:text-emerald-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> FX Deal Register</button>
                    <span>/</span><span className="text-slate-700 dark:text-slate-300 font-medium">{d.id}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}><Globe size={15} /></div>
                            {d.pair} — {d.type} Deal
                        </h1>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', sc.badge)}>{sc.icon}{d.status}</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: TYPE_COLOR[d.type] }}>{d.type}</span>
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', d.direction === 'Buy' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600')}>
                                {d.direction === 'Buy' ? <ArrowDownLeft size={9} /> : <ArrowUpRight size={9} />}{d.direction}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500 font-mono">{d.id}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => idx > 0 && onSelect(allDeals[idx - 1])} disabled={idx === 0} className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={13} /> Prev</button>
                        <span className="text-xs text-slate-400">{idx + 1}/{allDeals.length}</span>
                        <button onClick={() => idx < allDeals.length - 1 && onSelect(allDeals[idx + 1])} disabled={idx === allDeals.length - 1} className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">Next <ChevronRight size={13} /></button>
                    </div>
                </div>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Deal Amount', v: fmtM(d.amount), sub: d.pair.split('/')[0] },
                    { l: 'Exchange Rate', v: d.rate.toFixed(4), sub: d.pair },
                    { l: 'INR Equivalent', v: d.pair === 'USD/INR' ? `₹${(d.amount * d.rate / 10000000).toFixed(1)}Cr` : '—', sub: 'At booked rate' },
                    { l: 'P&L', v: fmtINR(d.pnl), sub: d.status === 'Open' ? 'Unrealised' : 'Realised' },
                ].map((k, i) => (
                    <div key={k.l}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 shadow-sm p-4">
                        <p className="text-sm font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Tabs */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => <button key={t} onClick={() => setTab(t)} className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/10')}>{t}</button>)}
                </div>
                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {tab === 'Overview' && (
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Deal Details</p>
                                    {[['Deal ID', d.id], ['Currency Pair', d.pair], ['Deal Type', d.type], ['Direction', d.direction], ['Notional Amount', fmtM(d.amount)], ['Booked Rate', d.rate.toFixed(4)], ['Counterparty', d.counterparty], ['Status', d.status], ['Maturity / Value Date', d.maturity], ['P&L', fmtINR(d.pnl)]].map(([l, v]) => (
                                        <div key={l} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0">
                                            <span className="text-[11px] text-slate-400">{l}</span>
                                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{v}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-4">
                                    <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30">
                                        <p className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase mb-1">About {d.type}</p>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {d.type === 'Spot' && 'Spot deals settle within T+2 business days. Used for immediate FX needs.'}
                                            {d.type === 'Forward' && 'Forward contracts lock an exchange rate for a future date, hedging FX risk.'}
                                            {d.type === 'Swap' && 'FX Swap combines a spot and forward leg to manage short-term liquidity.'}
                                            {d.type === 'Option' && 'Option gives the right (not obligation) to exchange currency at the strike rate.'}
                                        </p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                        <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Counterparty</p>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center"><Building2 size={14} className="text-white" /></div>
                                            <div><p className="text-xs font-bold text-slate-700 dark:text-slate-300">{d.counterparty}</p><p className="text-[10px] text-slate-400">Authorised Dealer Bank</p></div>
                                        </div>
                                    </div>
                                    <div className={cn('p-4 rounded-xl border', d.pnl > 0 ? 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/30' : d.pnl < 0 ? 'bg-red-50 border-red-100 dark:bg-red-900/10 dark:border-red-900/30' : 'bg-slate-50 border-slate-100 dark:border-neutral-700')}>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">P&L Summary</p>
                                        <p className={cn('text-2xl font-black mt-1', d.pnl > 0 ? 'text-emerald-600' : d.pnl < 0 ? 'text-red-600' : 'text-slate-400')}>{fmtINR(d.pnl)}</p>
                                        <p className="text-[10px] text-slate-500 mt-0.5">{d.status === 'Open' ? 'Unrealised — MTM based' : d.status === 'Settled' ? 'Realised at settlement' : '—'}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {tab === 'Timeline' && (
                            <div className="space-y-4">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">{d.type} — Settlement Lifecycle</p>
                                <div className="relative">
                                    <div className="absolute left-[14px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {steps.map((step, i) => {
                                        const done = i < doneIdx; const current = i === doneIdx;
                                        return (
                                            <div key={step} className="flex gap-4 pb-5 last:pb-0 relative">
                                                <div className={cn('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-white dark:border-neutral-900 text-xs', done ? 'bg-emerald-500' : current ? 'bg-emerald-500 animate-pulse' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                    {done || current ? <Check size={11} className="text-white" /> : <span className="text-[9px] font-bold text-slate-500">{i + 1}</span>}
                                                </div>
                                                <div className="flex-1">
                                                    <p className={cn('text-xs font-bold', done || current ? 'text-slate-800 dark:text-white' : 'text-slate-400')}>{step}</p>
                                                    <p className="text-[11px] text-slate-400 mt-0.5">{done ? '✓ Completed' : current ? 'In progress' : 'Pending'}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {tab === 'Valuation' && (
                            <div className="space-y-4">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">Live Valuation Snapshot</p>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {[
                                        { l: 'Booked Rate', v: d.rate.toFixed(4) },
                                        { l: 'Current Mid Rate', v: (d.rate + (Math.random() * 0.2 - 0.1)).toFixed(4) },
                                        { l: 'Notional (CCY1)', v: fmtM(d.amount) },
                                        { l: 'Notional (INR)', v: d.pair.includes('INR') ? `₹${(d.amount * d.rate / 10000000).toFixed(2)}Cr` : '—' },
                                        { l: 'Mark-to-Market P&L', v: fmtINR(d.pnl) },
                                        { l: 'Delta', v: d.type === 'Option' ? '0.62' : '1.00' },
                                        { l: 'Gamma', v: d.type === 'Option' ? '0.04' : 'N/A' },
                                        { l: 'Vega', v: d.type === 'Option' ? '0.18' : 'N/A' },
                                    ].map(([l, v]) => (
                                        <div key={l} className="flex justify-between p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                            <span className="text-xs text-slate-500">{l}</span>
                                            <span className="text-xs font-bold text-slate-800 dark:text-white">{v}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">Deal Actions</p>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { l: 'Cancel Deal', icon: <XCircle size={13} />, c: 'bg-red-600 hover:bg-red-700 text-white', d: d.status !== 'Open' },
                                        { l: 'Rollover / Extend', icon: <RefreshCw size={13} />, c: 'bg-indigo-600 hover:bg-indigo-700 text-white', d: d.status !== 'Open' },
                                        { l: 'Download Confirmation', icon: <Download size={13} />, c: 'bg-emerald-600 hover:bg-emerald-700 text-white', d: false },
                                        { l: 'Print Deal Ticket', icon: <Printer size={13} />, c: 'bg-slate-600 hover:bg-slate-700 text-white', d: false },
                                        { l: 'Log Call', icon: <PhoneCall size={13} />, c: 'bg-amber-500 hover:bg-amber-600 text-white', d: false },
                                        { l: 'Escalate to Desk Head', icon: <AlertCircle size={13} />, c: 'bg-rose-600 hover:bg-rose-700 text-white', d: d.status === 'Settled' },
                                    ].map(ac => (
                                        <motion.button key={ac.l} disabled={ac.d} onClick={() => setActionDone(ac.l)}
                                            className={cn('flex items-start gap-3 p-4 rounded-xl text-left transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed', ac.c)}>
                                            <div className="mt-0.5">{ac.icon}</div><p className="text-xs font-bold">{ac.l}</p>
                                        </motion.button>
                                    ))}
                                </div>
                                {actionDone && <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 text-xs text-emerald-700 flex items-center gap-2"><CheckCircle2 size={13} /> Action logged: <strong>{actionDone}</strong></div>}
                            </div>
                        )}

                        {tab === 'Notes' && (
                            <div className="space-y-4">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">Officer Notes</p>
                                {notes.map((n, i) => <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700"><div className="flex justify-between mb-1"><span className="text-[10px] font-semibold text-slate-500">Dealer</span><span className="text-[10px] text-slate-400">{n.time}</span></div><p className="text-xs text-slate-700 dark:text-slate-300">{n.text}</p></div>)}
                                <div className="flex gap-2">
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={2} placeholder="Add note..." className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 resize-none" />
                                    <button disabled={!note.trim()} onClick={() => { setNotes(p => [...p, { time: '04 Mar Now', text: note }]); setNote(''); }} className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-emerald-700 transition-all self-end">Save</button>
                                </div>
                            </div>
                        )}
                    </div>
                </AnimatePresence>
            </div>

            {/* Bottom nav */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 shadow-sm">
                <button onClick={() => idx > 0 && onSelect(allDeals[idx - 1])} disabled={idx === 0} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 transition-all"><ChevronLeft size={14} />{idx > 0 ? allDeals[idx - 1].id : 'Previous'}</button>
                <span className="text-xs text-slate-400"><span className="font-bold text-slate-600 dark:text-slate-300">{idx + 1}</span> of {allDeals.length}</span>
                <button onClick={() => idx < allDeals.length - 1 && onSelect(allDeals[idx + 1])} disabled={idx === allDeals.length - 1} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">{idx < allDeals.length - 1 ? allDeals[idx + 1].id : 'Next'}<ChevronRight size={14} /></button>
            </div>
        </div>
    );
}
