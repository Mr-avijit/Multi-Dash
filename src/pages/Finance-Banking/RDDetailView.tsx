import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, RefreshCw, CheckCircle2, AlertTriangle, Download, FileText,
    TrendingUp, CreditCard, Calendar, Banknote, Shield, Send, Check, X,
    Clock, Info, PiggyBank, BarChart2, List, ArrowDownCircle, ArrowUpCircle
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Legend
} from 'recharts';

interface RD {
    id: string; rdNo: string; customer: string; customerId: string;
    monthlyAmt: number; rate: number; tenure: number; paidInstallments: number;
    overdueInstallments: number; startDate: string; maturityDate: string;
    maturityAmount: number; status: string; branch: string;
}

interface Props { rd: RD; onBack: () => void; }

// Generate monthly transaction history
const buildTransactions = (rd: RD) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const txns: any[] = [];
    let accInterest = 0;
    const qRate = rd.rate / 100 / 4;
    const prevQInterest = rd.monthlyAmt * rd.paidInstallments * qRate;
    for (let i = 1; i <= rd.paidInstallments; i++) {
        const mo = months[(i - 1) % 12];
        const isOverdue = i > rd.paidInstallments - rd.overdueInstallments;
        const qInterest = i % 3 === 0 ? +(rd.monthlyAmt * 3 * qRate).toFixed(2) : 0;
        accInterest += qInterest;
        txns.push({ id: `T${String(i).padStart(3, '0')}`, date: `${mo} 5, 202${i < 13 ? '4' : '5'}`, type: 'Instalment', amount: rd.monthlyAmt, credit: false, status: isOverdue ? 'Late' : 'Paid', balance: rd.monthlyAmt * i });
        if (qInterest > 0) txns.push({ id: `I${String(i).padStart(3, '0')}`, date: `${mo} 30, 202${i < 13 ? '4' : '5'}`, type: 'Interest Credit (Quarterly)', amount: qInterest, credit: true, status: 'Credited', balance: rd.monthlyAmt * i + accInterest });
    }
    return txns.reverse();
};

const buildGrowthData = (rd: RD) => {
    const data = [];
    const qRate = rd.rate / 100 / 4;
    let cumDeposit = 0; let cumInterest = 0;
    for (let i = 1; i <= rd.tenure; i++) {
        cumDeposit += rd.monthlyAmt;
        if (i % 3 === 0) cumInterest += cumDeposit * qRate;
        data.push({ month: `M${i}`, deposit: Math.round(cumDeposit), interest: Math.round(cumInterest), total: Math.round(cumDeposit + cumInterest) });
    }
    return data;
};

const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;
const T2 = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color ?? p.fill }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{fmtL(p.value)}</span></div>)}
    </div>
);

const TABS = ['Overview', 'Transactions', 'Actions', 'Loan Against RD'];

export default function RDDetailView({ rd, onBack }: Props) {
    const [tab, setTab] = useState('Overview');
    const [activePanel, setActivePanel] = useState<string | null>(null);
    // Closure
    const [closureReason, setClosureReason] = useState('Personal Need');
    const [closureConfirm, setClosureConfirm] = useState(false);
    // Loan
    const [loanAmt, setLoanAmt] = useState('');
    const [loanPurpose, setLoanPurpose] = useState('Emergency');
    // Renew
    const [renewTenure, setRenewTenure] = useState('12M');
    const [renewOtp, setRenewOtp] = useState('');
    // TDS
    const [form, setForm] = useState('');

    const txns = buildTransactions(rd);
    const growth = buildGrowthData(rd);
    const progress = (rd.paidInstallments / rd.tenure) * 100;
    const deposited = rd.monthlyAmt * rd.paidInstallments;
    const qRate = rd.rate / 100 / 4;
    let accInterest = 0;
    for (let i = 3; i <= rd.paidInstallments; i += 3) accInterest += rd.monthlyAmt * i * qRate;
    const prematurePenalty = Math.round((deposited + accInterest) * 0.01);
    const prematureNet = Math.round(deposited + accInterest - prematurePenalty);
    const loanLimit = Math.round(deposited * 0.9);
    const overdueAmt = rd.monthlyAmt * rd.overdueInstallments;
    const daysToMaturity = Math.round((rd.tenure - rd.paidInstallments) * 30.4);

    const SC: Record<string, string> = { Active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400', Matured: 'bg-blue-50 text-blue-700 dark:bg-blue-900/10 dark:text-blue-400', Defaulted: 'bg-red-50 text-red-700 dark:bg-red-900/10 dark:text-red-400', Closed: 'bg-slate-100 text-slate-500 dark:bg-neutral-800' };

    return (
        <div className="space-y-5 pb-10">
            {/* Breadcrumb */}
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onBack} className="hover:text-indigo-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> RD Register</button>
                        <span className="text-slate-300">/</span><span className="text-slate-700 dark:text-slate-300 font-medium">{rd.rdNo}</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none"><RefreshCw size={16} className="text-white" /></div>
                        {rd.customer}
                    </h1>
                    <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-[11px] font-mono text-slate-400">{rd.rdNo}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', SC[rd.status])}>{rd.status}</span>
                        {rd.overdueInstallments > 0 && <span className="text-[10px] font-bold text-red-600 bg-red-50 dark:bg-red-900/10 px-2 py-0.5 rounded-full">{rd.overdueInstallments} Overdue</span>}
                    </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><Download size={13} /> Certificate</button>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><FileText size={13} /> Statement</button>
                </div>
            </div>

            {/* Overdue alert */}
            {rd.overdueInstallments > 0 && (
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30">
                    <AlertTriangle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-red-700 dark:text-red-400">
                        <p className="font-bold">{rd.overdueInstallments} overdue instalment{rd.overdueInstallments > 1 ? 's' : ''} — Total due: <strong>₹{overdueAmt.toLocaleString('en-IN')}</strong></p>
                        <p className="mt-0.5 opacity-80">Please ensure sufficient balance in linked account to avoid penalties and RD irregularity.</p>
                    </div>
                    <button className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-all whitespace-nowrap">Pay Now</button>
                </div>
            )}

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Monthly Amount', v: fmtL(rd.monthlyAmt), sub: `× ${rd.tenure} months`, icon: <RefreshCw size={14} />, from: 'from-indigo-500', to: 'to-violet-600' },
                    { l: 'Total Deposited', v: fmtL(deposited), sub: `${rd.paidInstallments}/${rd.tenure} paid`, icon: <PiggyBank size={14} />, from: 'from-sky-500', to: 'to-blue-600' },
                    { l: 'Accrued Interest', v: `₹${Math.round(accInterest).toLocaleString('en-IN')}`, sub: `${rd.rate}% p.a. quarterly`, icon: <TrendingUp size={14} />, from: 'from-emerald-500', to: 'to-teal-600' },
                    { l: 'Maturity Amount', v: fmtL(rd.maturityAmount), sub: rd.maturityDate, icon: <Calendar size={14} />, from: 'from-violet-500', to: 'to-purple-700' },
                ].map((c, i) => (
                    <div key={c.l}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 p-4 shadow-sm">
                        <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white mb-3 shadow-sm', c.from, c.to)}>{c.icon}</div>
                        <p className="text-xs font-bold text-slate-800 dark:text-white">{c.v}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{c.l}</p>
                        <p className="text-[10px] text-slate-400">{c.sub}</p>
                    </div>
                ))}
            </div>

            {/* Progress bar */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">RD Progress</p>
                    <p className="text-xs font-bold text-indigo-600">{rd.paidInstallments}/{rd.tenure} instalments · {Math.round(progress)}%</p>
                </div>
                <div className="h-3 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-600" />
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-slate-400">
                    <span>{rd.startDate}</span>
                    <span>{daysToMaturity} days remaining</span>
                    <span>{rd.maturityDate}</span>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)} className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/10')}>{t}</button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {tab === 'Overview' && (
                            <div className="space-y-5">
                                {/* Value growth chart */}
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Value Growth Projection</h3>
                                    <p className="text-[11px] text-slate-400 mb-3">Deposit accumulation + interest over full tenure</p>
                                    <div className="h-[200px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={growth} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                                <defs>
                                                    <linearGradient id="gDeposit" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                                                    <linearGradient id="gTotal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.35} /><stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} /></linearGradient>
                                                    <linearGradient id="gInt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.3} /><stop offset="100%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={Math.floor(rd.tenure / 5)} />
                                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                                <Tooltip content={<T2 />} />
                                                <Area isAnimationActive={false} type="monotone" dataKey="deposit" name="Deposited" stroke="#6366f1" strokeWidth={2} fill="url(#gDeposit)" />
                                                <Area isAnimationActive={false} type="monotone" dataKey="interest" name="Interest" stroke="#10b981" strokeWidth={2} fill="url(#gInt)" />
                                                <Area isAnimationActive={false} type="monotone" dataKey="total" name="Total Value" stroke="#8b5cf6" strokeWidth={2} fill="url(#gTotal)" />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                {/* Account details grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {[['RD Account No.', rd.rdNo], ['Customer ID', rd.customerId], ['Branch', rd.branch], ['Rate', `${rd.rate}% p.a. (Quarterly)`], ['Tenure', `${rd.tenure} months`], ['Start Date', rd.startDate], ['Maturity Date', rd.maturityDate], ['Status', rd.status], ['Mode', 'Standing Instruction']].map(([l, v]) => (
                                        <div key={l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className="text-xs font-bold text-slate-800 dark:text-white mt-0.5 break-all">{v}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {tab === 'Transactions' && (
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Transaction History</h3><p className="text-[11px] text-slate-400">All instalments and interest credits for {rd.rdNo}</p></div>
                                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50"><Download size={12} /> Export</button>
                                </div>
                                {/* Summary row */}
                                <div className="grid grid-cols-3 gap-3">
                                    {[{ l: 'Total Credits', v: `₹${Math.round(accInterest).toLocaleString('en-IN')}`, sub: `${txns.filter(t => t.credit).length} interest credits`, c: 'text-emerald-600' }, { l: 'Total Debits', v: `₹${deposited.toLocaleString('en-IN')}`, sub: `${rd.paidInstallments} instalments paid`, c: 'text-indigo-600' }, { l: 'Overdue Amount', v: overdueAmt > 0 ? `₹${overdueAmt.toLocaleString('en-IN')}` : '—', sub: rd.overdueInstallments > 0 ? `${rd.overdueInstallments} missed` : 'No overdue', c: rd.overdueInstallments > 0 ? 'text-red-600' : 'text-slate-400' }].map(r => (
                                        <div key={r.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{r.l}</p>
                                            <p className={cn('text-sm font-black mt-0.5', r.c)}>{r.v}</p>
                                            <p className="text-[10px] text-slate-400 mt-0.5">{r.sub}</p>
                                        </div>
                                    ))}
                                </div>
                                {/* Transaction table */}
                                <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left min-w-[520px]">
                                            <thead><tr className="bg-slate-50 dark:bg-neutral-800/50 border-b border-slate-100 dark:border-neutral-700">
                                                {['Date', 'Type', 'Amount', 'Status', 'Balance'].map(h => (
                                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-2.5 px-4 whitespace-nowrap">{h}</th>
                                                ))}
                                            </tr></thead>
                                            <tbody>{txns.slice(0, 20).map(t => (
                                                <tr key={t.id} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/60 dark:hover:bg-neutral-800/20 transition-colors">
                                                    <td className="py-2.5 px-4 text-[11px] text-slate-500">{t.date}</td>
                                                    <td className="py-2.5 px-4">
                                                        <div className="flex items-center gap-2">
                                                            {t.credit ? <ArrowUpCircle size={12} className="text-emerald-500" /> : <ArrowDownCircle size={12} className="text-indigo-500" />}
                                                            <span className="text-[11px] text-slate-700 dark:text-slate-300">{t.type}</span>
                                                        </div>
                                                    </td>
                                                    <td className="py-2.5 px-4">
                                                        <span className={cn('text-xs font-bold', t.credit ? 'text-emerald-600' : 'text-slate-800 dark:text-white')}>
                                                            {t.credit ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                                                        </span>
                                                    </td>
                                                    <td className="py-2.5 px-4">
                                                        <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', t.status === 'Paid' || t.status === 'Credited' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400' : 'bg-red-50 text-red-700 dark:bg-red-900/10 dark:text-red-400')}>{t.status}</span>
                                                    </td>
                                                    <td className="py-2.5 px-4 text-[11px] text-slate-500">₹{t.balance.toLocaleString('en-IN')}</td>
                                                </tr>
                                            ))}</tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                {/* Action cards */}
                                {[
                                    { key: 'closure', icon: <X size={16} />, title: 'Premature Closure', sub: 'Close RD before maturity — penalty applies', color: 'from-red-500 to-rose-600', warn: true },
                                    { key: 'renew', icon: <RefreshCw size={16} />, title: 'Renew RD', sub: 'Auto-renew at maturity or set new tenure', color: 'from-indigo-500 to-violet-600' },
                                    { key: 'nominee', icon: <Shield size={16} />, title: 'Update Nominee', sub: 'Change or add nominee details', color: 'from-sky-500 to-blue-600' },
                                    { key: 'tds', icon: <FileText size={16} />, title: 'TDS Certificate (Form 16A)', sub: 'Download tax certificate for this RD', color: 'from-amber-500 to-orange-600' },
                                    { key: 'passbook', icon: <Download size={16} />, title: 'Download Passbook', sub: 'Get digital passbook / e-statement', color: 'from-emerald-500 to-teal-600' },
                                ].map(a => (
                                    <div key={a.key} className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                        <button onClick={() => setActivePanel(activePanel === a.key ? null : a.key)} className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-neutral-800/30 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br text-white flex items-center justify-center shadow-sm', a.color)}>{a.icon}</div>
                                                <div className="text-left"><p className="text-xs font-semibold text-slate-800 dark:text-white">{a.title}</p><p className="text-[10px] text-slate-400">{a.sub}</p></div>
                                            </div>
                                            <ChevronLeft size={14} className={cn('text-slate-400 transition-transform', activePanel === a.key ? 'rotate-90' : '-rotate-90')} />
                                        </button>
                                        <AnimatePresence>
                                            {activePanel === a.key && (
                                                <div className="overflow-hidden border-t border-slate-100 dark:border-neutral-800">
                                                    <div className="p-4 space-y-3 bg-slate-50/50 dark:bg-neutral-800/20">
                                                        {a.key === 'closure' && (<>
                                                            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 space-y-1">
                                                                <p className="text-xs font-bold text-red-700 dark:text-red-400">Premature Closure Calculation</p>
                                                                <div className="grid grid-cols-2 gap-2 mt-2">
                                                                    {[['Total Deposited', `₹${deposited.toLocaleString('en-IN')}`], ['Accrued Interest', `₹${Math.round(accInterest).toLocaleString('en-IN')}`], ['Penalty (1%)', `−₹${prematurePenalty.toLocaleString('en-IN')}`], ['Net Payout', `₹${prematureNet.toLocaleString('en-IN')}`]].map(([l, v]) => (
                                                                        <div key={l} className="flex justify-between"><span className="text-[11px] text-red-600 dark:text-red-400 opacity-80">{l}</span><span className="text-[11px] font-bold text-red-700 dark:text-red-300">{v}</span></div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <select value={closureReason} onChange={e => setClosureReason(e.target.value)} className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-400/50">
                                                                {['Personal Need', 'Medical Emergency', 'Better Investment', 'Relocation', 'Other'].map(o => <option key={o}>{o}</option>)}
                                                            </select>
                                                            <label className="flex items-start gap-2 cursor-pointer">
                                                                <button onClick={() => setClosureConfirm(c => !c)} className={cn('w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', closureConfirm ? 'bg-red-600 border-red-600' : 'border-slate-300')}>{closureConfirm && <Check size={8} className="text-white" />}</button>
                                                                <span className="text-[11px] text-slate-600 dark:text-slate-400">I understand premature closure incurs penalty and reduces interest earned.</span>
                                                            </label>
                                                            <button disabled={!closureConfirm} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold disabled:opacity-40 transition-all"><X size={13} /> Proceed with Closure</button>
                                                        </>)}
                                                        {a.key === 'renew' && (<>
                                                            <div className="grid grid-cols-3 gap-2">
                                                                {['6M', '12M', '24M', '36M', '60M'].map(t => (
                                                                    <button key={t} onClick={() => setRenewTenure(t)} className={cn('py-2 rounded-xl text-xs font-bold border transition-all', renewTenure === t ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-indigo-300')}>{t}</button>
                                                                ))}
                                                            </div>
                                                            <input value={renewOtp} onChange={e => setRenewOtp(e.target.value)} placeholder="Enter OTP to confirm renew" className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/50" />
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all"><RefreshCw size={13} /> Confirm Renewal for {renewTenure}</button>
                                                        </>)}
                                                        {a.key === 'nominee' && (
                                                            <div className="space-y-2">
                                                                <input placeholder="Nominee Full Name" className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400/50" />
                                                                <input placeholder="Nominee Date of Birth" className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400/50" />
                                                                <select className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400/50">{['Spouse', 'Child', 'Parent', 'Sibling', 'Other'].map(o => <option key={o}>{o}</option>)}</select>
                                                                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all"><Shield size={13} /> Update Nominee</button>
                                                            </div>
                                                        )}
                                                        {a.key === 'tds' && (<>
                                                            <select value={form} onChange={e => setForm(e.target.value)} className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400/50">
                                                                {['FY 2024-25', 'FY 2023-24', 'FY 2022-23'].map(o => <option key={o}>{o}</option>)}
                                                            </select>
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all"><Download size={13} /> Download Form 16A</button>
                                                        </>)}
                                                        {a.key === 'passbook' && (
                                                            <div className="flex gap-2">
                                                                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all"><Download size={13} /> Download PDF</button>
                                                                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-700 text-xs font-bold transition-all"><Send size={13} /> Email Statement</button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        )}

                        {tab === 'Loan Against RD' && (
                            <div className="space-y-5">
                                <div className="grid grid-cols-3 gap-3">
                                    {[{ l: 'Eligible Loan', v: fmtL(loanLimit), sub: '90% of deposited corpus', c: 'text-indigo-600' }, { l: 'Interest Rate', v: '9.5% p.a.', sub: 'Flat, over RD rate', c: 'text-slate-800 dark:text-white' }, { l: 'Deposited Value', v: fmtL(deposited), sub: `${rd.paidInstallments} instalments`, c: 'text-slate-800 dark:text-white' }].map(r => (
                                        <div key={r.l} className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30 text-center">
                                            <p className="text-[10px] text-slate-400">{r.l}</p>
                                            <p className={cn('text-sm font-black mt-0.5', r.c)}>{r.v}</p>
                                            <p className="text-[10px] text-slate-400 mt-0.5">{r.sub}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/30 flex items-center gap-2 text-xs text-sky-700 dark:text-sky-400">
                                    <Info size={13} className="flex-shrink-0" /> You can avail an overdraft / loan up to 90% of the deposited corpus. RD continues normally without breaking.
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Loan Amount (₹) — Max {fmtL(loanLimit)}</label>
                                        <input type="number" value={loanAmt} onChange={e => setLoanAmt(e.target.value)} max={loanLimit} placeholder={`Enter amount up to ${loanLimit}`} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50" />
                                        {loanAmt && parseInt(loanAmt) > loanLimit && <p className="text-[11px] text-red-500 mt-1">Amount exceeds 90% limit of deposited corpus</p>}
                                    </div>
                                    <div>
                                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Purpose</label>
                                        <select value={loanPurpose} onChange={e => setLoanPurpose(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/50">
                                            {['Emergency', 'Medical', 'Education', 'Business', 'Travel', 'Other'].map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                    {loanAmt && parseInt(loanAmt) <= loanLimit && (
                                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 grid grid-cols-2 gap-2">
                                            {[['Loan Amount', `₹${parseInt(loanAmt).toLocaleString('en-IN')}`], ['Monthly Interest', `₹${Math.round(parseInt(loanAmt) * 0.095 / 12).toLocaleString('en-IN')}`], ['Interest Mode', 'Monthly servicing'], ['Repayment', 'At RD maturity or earlier']].map(([l, v]) => (
                                                <div key={l} className="flex justify-between"><span className="text-[11px] text-slate-400">{l}</span><span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{v}</span></div>
                                            ))}
                                        </div>
                                    )}
                                    <button disabled={!loanAmt || parseInt(loanAmt) > loanLimit} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold disabled:opacity-40 transition-all shadow-sm"><CreditCard size={14} /> Apply for Loan Against RD</button>
                                </div>
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>
        </div>
    );
}
