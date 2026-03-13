import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, Download, FileText, X, Check, RefreshCw,
    Shield, TrendingUp, TrendingDown, Info, Send, CheckCircle2,
    Banknote, ArrowUpCircle, ArrowDownCircle, PieChart as PIcon, Zap,
    Target, CreditCard, BarChart2
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, ReferenceLine
} from 'recharts';

interface MF {
    id: string; folioNo: string; customer: string; customerId: string; fundName: string;
    amc: string; category: string; invested: number; currentNav: number; units: number;
    currentValue: number; returns: number; xirr: number; status: string; risk: string;
    branch: string; sipAmt?: number;
}
interface Props { mf: MF; onBack: () => void; }

const RISK_COLOR: Record<string, string> = {
    Low: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400',
    Moderate: 'bg-amber-50 text-amber-700 dark:bg-amber-900/10 dark:text-amber-400',
    High: 'bg-red-50 text-red-700 dark:bg-red-900/10 dark:text-red-400',
    'Very High': 'bg-rose-50 text-rose-800 dark:bg-rose-900/10 dark:text-rose-300',
};
const STATUS_C: Record<string, string> = {
    'Active': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400',
    'SIP Active': 'bg-violet-50 text-violet-700 dark:bg-violet-900/10 dark:text-violet-400',
    'Redeemed': 'bg-slate-100 text-slate-500 dark:bg-neutral-800',
};
const TABS = ['Overview', 'Transactions', 'Performance', 'Actions', 'Tax & Reports'];
const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;

// Build NAV history
const buildNav = (current: number, months = 18) => {
    const d: any[] = []; let nav = current * 0.72;
    const mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (let i = 0; i < months; i++) {
        nav *= (1 + (Math.random() * 0.04 - 0.01));
        d.push({ month: `${mo[i % 12]} '${24 + Math.floor(i / 12)}`, nav: +nav.toFixed(2) });
    }
    d.push({ month: `${mo[months % 12]} '25`, nav: current });
    return d;
};
// Build SIP instalment table
const buildSipTxns = (mf: MF) => {
    const mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const txns: any[] = [];
    const months = Math.max(1, Math.ceil((mf.invested) / (mf.sipAmt || 5000)));
    for (let i = months; i >= 1; i--) {
        const nav = mf.currentNav * (1 - (months - i) * 0.015);
        const units = (mf.sipAmt || 5000) / nav;
        txns.push({ date: `${mo[(i - 1) % 12]} 5, ${2023 + Math.floor(i / 13)}`, type: 'SIP Instalment', amount: mf.sipAmt || 5000, units: +units.toFixed(3), nav: +nav.toFixed(2), status: i < 2 ? 'Pending' : 'Allotted' });
    }
    return txns;
};
// Monthly performance vs bench
const buildPerf = (mf: MF) => {
    const mo = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
    return mo.map((m, i) => ({ month: m, fund: +(mf.returns * 0.08 * (1 + i * 0.05)).toFixed(2), bench: +(mf.returns * 0.06 * (0.9 + i * 0.04)).toFixed(2) }));
};

const T2 = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color ?? p.fill }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}
    </div>
);

export default function MFDetailView({ mf, onBack }: Props) {
    const [tab, setTab] = useState('Overview');
    const [activePanel, setActivePanel] = useState<string | null>(null);
    // redeem state
    const [redeemType, setRedeemType] = useState('Full'); const [redeemPct, setRedeemPct] = useState('50'); const [redeemConfirm, setRedeemConfirm] = useState(false);
    // switch state
    const [targetFund, setTargetFund] = useState('SBI Flexicap Fund');
    // step-up
    const [topUpPct, setTopUpPct] = useState('10');
    // loan
    const [loanAmt, setLoanAmt] = useState('');
    // nomination
    const [nomName, setNomName] = useState('');
    // ELSS
    const [year, setYear] = useState('FY 2024-25');

    const navData = buildNav(mf.currentNav);
    const sipTxns = buildSipTxns(mf);
    const perfData = buildPerf(mf);
    const gain = mf.currentValue - mf.invested;
    const gainPct = ((gain / mf.invested) * 100).toFixed(1);
    const stcg = gain > 0 && mf.xirr > 0 ? +(gain * 0.20).toFixed(0) : 0;
    const ltcg = gain > 0 ? Math.max(0, +(gain - 125000) * 0.125).toFixed(0) : 0;
    const loanMax = Math.round(mf.currentValue * 0.5);
    const redeemUnits = redeemType === 'Full' ? mf.units : mf.units * parseInt(redeemPct) / 100;
    const redeemAmt = Math.round(redeemUnits * mf.currentNav);
    const exitLoad = Math.round(redeemAmt * 0.01);
    const netRedeem = redeemAmt - exitLoad;

    return (
        <div className="space-y-5 pb-10">
            {/* Header */}
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onBack} className="hover:text-amber-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Mutual Fund Folios</button>
                        <span className="text-slate-300">/</span><span className="text-slate-700 dark:text-slate-300 font-medium">{mf.folioNo}</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-200 dark:shadow-none"><PIcon size={16} className="text-white" /></div>
                        {mf.fundName}
                    </h1>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span className="text-[11px] font-mono text-slate-400">{mf.folioNo}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', STATUS_C[mf.status])}>{mf.status}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', RISK_COLOR[mf.risk])}>{mf.risk} Risk</span>
                        <span className="text-[10px] text-slate-400 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800">{mf.category}</span>
                    </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><Download size={13} /> Statement</button>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><FileText size={13} /> Capital Gains</button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Invested', v: fmtL(mf.invested), sub: `${mf.units.toFixed(2)} units`, icon: <Banknote size={14} />, from: 'from-amber-400', to: 'to-orange-600' },
                    { l: 'Current Value', v: fmtL(mf.currentValue), sub: `NAV ₹${mf.currentNav}`, icon: <TrendingUp size={14} />, from: 'from-emerald-500', to: 'to-teal-600' },
                    { l: 'Gain / Loss', v: `${gain >= 0 ? '+' : ''}${fmtL(gain)}`, sub: `${gainPct}% return`, icon: gain >= 0 ? <ArrowUpCircle size={14} /> : <ArrowDownCircle size={14} />, from: gain >= 0 ? 'from-emerald-500' : 'from-red-500', to: gain >= 0 ? 'to-teal-600' : 'to-rose-600' },
                    { l: 'XIRR', v: `${mf.xirr}%`, sub: `vs ~11% index avg`, icon: <BarChart2 size={14} />, from: 'from-sky-500', to: 'to-blue-600' },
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

            {mf.sipAmt && (
                <div className="bg-violet-50 dark:bg-violet-900/10 border border-violet-200 dark:border-violet-900/30 rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center"><Zap size={15} className="text-white" /></div>
                        <div><p className="text-xs font-bold text-violet-700 dark:text-violet-300">Active SIP Running</p><p className="text-[11px] text-violet-500">₹{mf.sipAmt?.toLocaleString('en-IN')}/month · 5th of every month · NACH Auto-debit</p></div>
                    </div>
                    <div className="flex gap-2"><button className="px-3 py-1.5 text-xs rounded-xl font-semibold bg-white dark:bg-neutral-800 border border-violet-200 dark:border-violet-900/30 text-violet-700 dark:text-violet-300 hover:bg-violet-50 transition-all">Pause</button>
                        <button className="px-3 py-1.5 text-xs rounded-xl font-semibold bg-red-50 text-red-600 border border-red-100 dark:bg-red-900/10 dark:border-red-900/30 hover:bg-red-100 transition-all">Stop SIP</button></div>
                </div>
            )}

            {/* Tabs */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)} className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-500 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/10')}>{t}</button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {tab === 'Overview' && (
                            <div className="space-y-5">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">NAV Growth Trend</h3>
                                    <p className="text-[11px] text-slate-400 mb-3">Historical NAV over 18 months — {mf.fundName}</p>
                                    <div className="h-[200px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={navData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                                <defs>
                                                    <linearGradient id="gNav" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                                                        <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={3} />
                                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                <Tooltip content={<T2 />} />
                                                <Area isAnimationActive={false} type="monotone" dataKey="nav" name="NAV (₹)" stroke="#f59e0b" strokeWidth={2.5} fill="url(#gNav)" dot={false} />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {[['AMC', mf.amc], ['Category', mf.category], ['Branch', mf.branch], ['Customer', mf.customer], ['Customer ID', mf.customerId], ['Folio No.', mf.folioNo], ['Current NAV', `₹${mf.currentNav}`], ['Total Units', `${mf.units.toFixed(3)}`], ['Plan', 'Direct — Growth'], ['Status', mf.status], ['Risk', mf.risk], ['SIP Amount', mf.sipAmt ? `₹${mf.sipAmt?.toLocaleString('en-IN')}/mo` : 'No active SIP']].map(([l, v]) => (
                                        <div key={l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className="text-xs font-bold text-slate-800 dark:text-white mt-0.5 break-all">{v}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {tab === 'Transactions' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">SIP Transaction History</h3><p className="text-[11px] text-slate-400">All instalment debits and unit allotments</p></div>
                                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600"><Download size={12} /> Export</button>
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    {[{ l: 'Total Invested', v: fmtL(mf.invested), c: 'text-amber-600' }, { l: 'Total Units', v: mf.units.toFixed(3), c: 'text-slate-800 dark:text-white' }, { l: 'Avg. Nav Cost', v: `₹${(mf.invested / mf.units).toFixed(2)}`, c: 'text-sky-600' }].map(r => (
                                        <div key={r.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{r.l}</p>
                                            <p className={cn('text-sm font-black mt-0.5', r.c)}>{r.v}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left min-w-[560px]">
                                            <thead><tr className="bg-slate-50 dark:bg-neutral-800/50 border-b border-slate-100 dark:border-neutral-700">
                                                {['Date', 'Type', 'Amount', 'NAV', 'Units', 'Status'].map(h => (
                                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-2.5 px-4">{h}</th>
                                                ))}
                                            </tr></thead>
                                            <tbody>{sipTxns.slice(0, 15).map((t, i) => (
                                                <tr key={i} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/60 dark:hover:bg-neutral-800/20 transition-colors">
                                                    <td className="py-2.5 px-4 text-[11px] text-slate-500">{t.date}</td>
                                                    <td className="py-2.5 px-4"><div className="flex items-center gap-2"><ArrowDownCircle size={12} className="text-amber-500" /><span className="text-[11px] text-slate-700 dark:text-slate-300">{t.type}</span></div></td>
                                                    <td className="py-2.5 px-4"><span className="text-xs font-bold text-amber-600">−₹{t.amount.toLocaleString('en-IN')}</span></td>
                                                    <td className="py-2.5 px-4"><span className="text-[11px] text-slate-500">₹{t.nav}</span></td>
                                                    <td className="py-2.5 px-4"><span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{t.units}</span></td>
                                                    <td className="py-2.5 px-4"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', t.status === 'Allotted' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400' : 'bg-sky-50 text-sky-700')}>{t.status}</span></td>
                                                </tr>
                                            ))}</tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {tab === 'Performance' && (
                            <div className="space-y-5">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Fund vs Benchmark Returns</h3>
                                    <p className="text-[11px] text-slate-400 mb-3">Monthly performance comparison over last 6 months (%)</p>
                                    <div className="h-[200px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={perfData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                <Tooltip content={<T2 />} />
                                                <ReferenceLine y={0} stroke="rgba(0,0,0,0.08)" />
                                                <Bar isAnimationActive={false} dataKey="fund" name="Fund %" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                                                <Bar isAnimationActive={false} dataKey="bench" name="Benchmark %" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {[['3M Returns', `${(mf.returns * 0.22).toFixed(1)}%`, 'text-amber-600'], ['6M Returns', `${(mf.returns * 0.48).toFixed(1)}%`, 'text-amber-600'], ['1Y Returns', `${mf.returns}%`, mf.returns > 0 ? 'text-emerald-600' : 'text-red-600'], ['XIRR (Overall)', `${mf.xirr}%`, mf.xirr > 0 ? 'text-emerald-600' : 'text-red-600']].map(([l, v, c]) => (
                                        <div key={l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-center">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className={cn('text-base font-black mt-1', c)}>{v}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Rupee Cost Averaging Analysis</p>
                                    <div className="grid grid-cols-3 gap-3">
                                        {[['Avg. Buy NAV', `₹${(mf.invested / mf.units).toFixed(2)}`, 'text-slate-700 dark:text-slate-300'], ['Current NAV', `₹${mf.currentNav}`, 'text-amber-600'], ['Units Held', mf.units.toFixed(3), 'text-indigo-600']].map(([l, v, c]) => (
                                            <div key={l} className="text-center"><p className="text-[10px] text-slate-400">{l}</p><p className={cn('text-sm font-black mt-0.5', c)}>{v}</p></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                {[
                                    { key: 'redeem', icon: <ArrowDownCircle size={16} />, title: 'Redeem Units', sub: 'Partial or full redemption — proceeds to linked bank account', color: 'from-red-500 to-rose-600' },
                                    { key: 'switch', icon: <RefreshCw size={16} />, title: 'Switch Fund', sub: 'Move this investment to another fund within same AMC', color: 'from-violet-500 to-purple-600' },
                                    { key: 'topup', icon: <TrendingUp size={16} />, title: 'Top-Up SIP (Step-Up)', sub: 'Increase monthly SIP amount annually by a percentage', color: 'from-amber-500 to-orange-600' },
                                    { key: 'pledge', icon: <CreditCard size={16} />, title: 'Pledge Units (Loan)', sub: 'Get overdraft against pledged MF units from bank', color: 'from-sky-500 to-blue-600' },
                                    { key: 'nominee', icon: <Shield size={16} />, title: 'Update Nominee', sub: 'Change or add nominee for this folio', color: 'from-teal-500 to-emerald-600' },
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
                                                        {a.key === 'redeem' && (<>
                                                            <div className="flex gap-2">{['Full', 'Partial'].map(t => <button key={t} onClick={() => setRedeemType(t)} className={cn('px-3 py-1.5 rounded-xl text-xs font-bold border', redeemType === t ? 'bg-red-600 text-white border-red-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600')}>{t} Redemption</button>)}</div>
                                                            {redeemType === 'Partial' && (<input type="range" min={10} max={90} step={10} value={redeemPct} onChange={e => setRedeemPct(e.target.value)} className="w-full accent-red-600" />)}
                                                            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                                                                {[['Units to Redeem', redeemUnits.toFixed(3)], ['Redemption Amount', fmtL(redeemAmt)], ['Exit Load (~1%)', `−₹${exitLoad.toLocaleString('en-IN')}`], ['Net Payout', fmtL(netRedeem)]].map(([l, v]) => (
                                                                    <div key={l} className="flex justify-between py-1"><span className="text-[11px] text-red-600 opacity-80">{l}</span><span className="text-[11px] font-bold text-red-700">{v}</span></div>
                                                                ))}
                                                            </div>
                                                            <label className="flex items-start gap-2 cursor-pointer">
                                                                <button onClick={() => setRedeemConfirm(c => !c)} className={cn('w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0', redeemConfirm ? 'bg-red-600 border-red-600' : 'border-slate-300')}>{redeemConfirm && <Check size={8} className="text-white" />}</button>
                                                                <span className="text-[11px] text-slate-600">I understand exit load and redemption timeline (T+2 to T+3 days to bank)</span>
                                                            </label>
                                                            <button disabled={!redeemConfirm} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold disabled:opacity-40 transition-all"><ArrowDownCircle size={13} /> Submit Redemption Request</button>
                                                        </>)}
                                                        {a.key === 'switch' && (<>
                                                            <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Target Fund (same AMC)</label>
                                                                <select value={targetFund} onChange={e => setTargetFund(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-400/50">
                                                                    {['SBI Flexicap Fund', 'HDFC Mid-Cap Opportunities', 'Axis Bluechip Fund', 'Mirae Asset Large & Midcap'].map(f => <option key={f}>{f}</option>)}
                                                                </select></div>
                                                            <div className="p-3 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30 text-[11px] text-violet-700 dark:text-violet-400 space-y-0.5">
                                                                <p className="font-bold">Switch details:</p>
                                                                <p>From: <strong>{mf.fundName}</strong></p><p>To: <strong>{targetFund}</strong></p>
                                                                <p>Units: <strong>{mf.units.toFixed(3)}</strong> · Exit load may apply</p>
                                                            </div>
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold transition-all"><RefreshCw size={13} /> Confirm Switch</button>
                                                        </>)}
                                                        {a.key === 'topup' && (<>
                                                            <div className="grid grid-cols-3 gap-2">{['5', '10', '15', '20', '25'].map(p => <button key={p} onClick={() => setTopUpPct(p)} className={cn('py-2 rounded-xl text-xs font-bold border', topUpPct === p ? 'bg-amber-500 text-white border-amber-500' : 'border-slate-200 dark:border-neutral-700 text-slate-600')}>{p}%</button>)}</div>
                                                            {mf.sipAmt && <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 text-[11px] text-amber-700 dark:text-amber-400">
                                                                <p>Current SIP: ₹{mf.sipAmt.toLocaleString('en-IN')}/month</p>
                                                                <p>After 1 year: ₹{Math.round(mf.sipAmt * (1 + parseInt(topUpPct) / 100)).toLocaleString('en-IN')}/month</p>
                                                            </div>}
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold transition-all"><TrendingUp size={13} /> Activate {topUpPct}% Annual Step-Up</button>
                                                        </>)}
                                                        {a.key === 'pledge' && (<>
                                                            <div className="grid grid-cols-2 gap-3">
                                                                {[['Folio Value', fmtL(mf.currentValue)], ['Max Pledge', fmtL(loanMax)], ['Pledge %', '~50% of folio value'], ['Interest Approx.', '10–12% p.a.']].map(([l, v]) => (
                                                                    <div key={l} className="p-3 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/20"><p className="text-[10px] text-slate-400">{l}</p><p className="text-sm font-black text-sky-600">{v}</p></div>
                                                                ))}
                                                            </div>
                                                            <input type="number" value={loanAmt} onChange={e => setLoanAmt(e.target.value)} max={loanMax} placeholder={`Max ₹${loanMax.toLocaleString('en-IN')}`} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50" />
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold transition-all"><CreditCard size={13} /> Apply for Loan Against MF</button>
                                                        </>)}
                                                        {a.key === 'nominee' && (<>
                                                            <input value={nomName} onChange={e => setNomName(e.target.value)} placeholder="Nominee Full Name" className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50" />
                                                            <select className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400/50">{['Spouse', 'Child', 'Parent', 'Sibling', 'Other'].map(o => <option key={o}>{o}</option>)}</select>
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold transition-all"><Shield size={13} /> Update Nominee</button>
                                                        </>)}
                                                    </div>
                                                </div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        )}

                        {tab === 'Tax & Reports' && (
                            <div className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 space-y-2">
                                        <p className="text-xs font-bold text-amber-700 dark:text-amber-400">Capital Gains Estimate</p>
                                        {[['Total Gain', `${gain >= 0 ? '+' : ''}${fmtL(gain)}`], ['STCG (20% if < 1yr)', gain < 0 ? '—' : `₹${stcg.toLocaleString('en-IN')}`], ['LTCG (12.5% above ₹1.25L)', gain < 0 ? '—' : `₹${ltcg}`], ['Holding Period', '1 year+'], ['Tax Exemption', '₹1.25 lakh/year (LTCG)']].map(([l, v]) => (
                                            <div key={l} className="flex justify-between py-0.5 border-b border-amber-100 dark:border-amber-900/20 last:border-0">
                                                <span className="text-[11px] text-slate-500">{l}</span>
                                                <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">{v}</span>
                                            </div>
                                        ))}
                                        <div className="flex items-start gap-2 mt-1 text-[10px] text-amber-600 dark:text-amber-500"><Info size={11} className="flex-shrink-0 mt-0.5" /> Budget 2024: LTCG rate revised to 12.5% (from 10%). Exemption raised to ₹1.25L.</div>
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 space-y-3">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Reports & Downloads</p>
                                        {[{ l: 'Capital Gains Statement', icon: <Download size={12} />, action: 'Download' }, { l: 'CAS — Consolidated Account Statement', icon: <Download size={12} />, action: 'Download' }, { l: 'Annual Account Statement', icon: <Download size={12} />, action: 'Download' }, { l: 'SIP Transaction Report', icon: <Download size={12} />, action: 'Download' }, { l: 'Email Statement for Tax Filing', icon: <Send size={12} />, action: 'Send' }].map(r => (
                                            <div key={r.l} className="flex items-center justify-between">
                                                <p className="text-[11px] text-slate-600 dark:text-slate-400">{r.l}</p>
                                                <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-white dark:bg-neutral-700 border border-slate-200 dark:border-neutral-600 text-slate-600 hover:bg-slate-50 transition-all">{r.icon}{r.action}</button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Filing Year</p>
                                    <div className="flex flex-wrap gap-2">
                                        {['FY 2024-25', 'FY 2023-24', 'FY 2022-23'].map(y => (
                                            <button key={y} onClick={() => setYear(y)} className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', year === y ? 'bg-amber-500 text-white border-amber-500' : 'border-slate-200 dark:border-neutral-700 text-slate-600')}>{y}</button>
                                        ))}
                                    </div>
                                    <button className="mt-3 flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 transition-all"><Download size={13} /> Download Capital Gains for {year}</button>
                                </div>
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>
        </div>
    );
}
