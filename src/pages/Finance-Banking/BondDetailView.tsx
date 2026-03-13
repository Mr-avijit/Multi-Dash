import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, Download, FileText, X, Check, Shield, TrendingUp, TrendingDown,
    Info, Send, CheckCircle2, Banknote, Calendar, BarChart3, Activity,
    RefreshCw, CreditCard, Bell, Clock, Star, Percent, AlertTriangle, ArrowUpCircle
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, ReferenceLine, LineChart, Line
} from 'recharts';

interface Bond {
    id: string; isin: string; customer: string; customerId: string; bondName: string;
    type: string; faceValue: number; qty: number; couponRate: number; yieldToMaturity: number;
    purchasePrice: number; currentPrice: number; invested: number; currentValue: number;
    maturityDate: string; status: 'Active' | 'Matured' | 'Redeemed'; branch: string; rating: string;
}
interface Props { bond: Bond; onBack: () => void; }

const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;
const TABS = ['Overview', 'Coupon Schedule', 'Price History', 'Actions', 'Analysis'];

const RATING_C: Record<string, string> = {
    'AAA': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400',
    'Sovereign': 'bg-blue-50 text-blue-700 dark:bg-blue-900/10 dark:text-blue-400',
    'AA+': 'bg-sky-50 text-sky-700 dark:bg-sky-900/10 dark:text-sky-400',
    'AA': 'bg-teal-50 text-teal-700 dark:bg-teal-900/10 dark:text-teal-400',
};
const STATUS_C: Record<string, string> = {
    'Active': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400',
    'Matured': 'bg-blue-50 text-blue-700 dark:bg-blue-900/10 dark:text-blue-400',
    'Redeemed': 'bg-slate-100 text-slate-500 dark:bg-neutral-800',
};
const TYPE_C: Record<string, string> = {
    'NCD': 'text-emerald-600', 'G-Sec': 'text-sky-600', 'SGB': 'text-amber-600', 'T-Bill': 'text-violet-600',
};

// Build synthetic price history
const buildPriceHistory = (current: number, purchase: number, months = 18) => {
    const mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const data: any[] = [];
    let price = purchase;
    for (let i = 0; i < months; i++) {
        price = price * (1 + (Math.random() * 0.014 - 0.006)); // bonds are less volatile
        data.push({ month: `${mo[i % 12]} '${24 + Math.floor(i / 12)}`, price: +price.toFixed(2), yield: +(100 - price * 0.3 + Math.random()).toFixed(2) });
    }
    data.push({ month: `${mo[months % 12]} '25`, price: current, yield: +(100 - current * 0.3).toFixed(2) });
    return data;
};

// Build coupon payment schedule
const buildCouponSchedule = (bond: Bond) => {
    const mo = ['Jan', 'Apr', 'Jul', 'Oct']; // quarterly
    const frequency = bond.type === 'SGB' ? 2 : 2; // semi-annual for most
    const annualCoupon = bond.faceValue * bond.qty * bond.couponRate / 100;
    const perCoupon = +(annualCoupon / (bond.type === 'SGB' ? 2 : 2)).toFixed(0);
    const schedule: any[] = [];
    const dates = [['Jan', '2024'], ['Jul', '2024'], ['Jan', '2025'], ['Jul', '2025'], ['Jan', '2026'], ['Jul', '2026']];
    for (const [m, y] of dates) {
        const isPast = parseInt(y) < 2025 || (parseInt(y) === 2025 && m === 'Jan');
        schedule.push({ date: `${m} 15, ${y}`, amount: perCoupon, status: isPast ? 'Paid' : 'Upcoming', tds: +(perCoupon * 0.1).toFixed(0) });
    }
    return schedule;
};

const T2 = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => (
            <div key={p.name} className="flex items-center gap-1.5 mt-0.5">
                <div className="w-2 h-2 rounded-full" style={{ background: p.color ?? p.stroke ?? '#10b981' }} />
                <span className="text-slate-400">{p.name}:</span>
                <span className="font-bold">{typeof p.value === 'number' && p.value > 10 ? `₹${p.value.toLocaleString('en-IN')}` : p.value}</span>
            </div>
        ))}
    </div>
);

export default function BondDetailView({ bond, onBack }: Props) {
    const [tab, setTab] = useState('Overview');
    const [activePanel, setActivePanel] = useState<string | null>(null);
    // sell
    const [sellQty, setSellQty] = useState('');
    const [sellConfirm, setSellConfirm] = useState(false);
    // premature
    const [earlyConfirm, setEarlyConfirm] = useState(false);
    const [earlyReason, setEarlyReason] = useState('Personal Need');
    // alert
    const [alertPrice, setAlertPrice] = useState('');
    const [alertSet, setAlertSet] = useState(false);
    // nominee
    const [nomName, setNomName] = useState('');
    const [nomRelation, setNomRelation] = useState('Spouse');
    // tax year
    const [taxYear, setTaxYear] = useState('FY 2024-25');

    const priceData = useMemo(() => buildPriceHistory(bond.currentPrice, bond.purchasePrice), [bond]);
    const couponSchedule = useMemo(() => buildCouponSchedule(bond), [bond]);

    const gain = bond.currentValue - bond.invested;
    const gainPct = ((gain / bond.invested) * 100).toFixed(1);
    const isGain = gain >= 0;
    const annualCoupon = +(bond.invested * bond.couponRate / 100).toFixed(0);
    const semiCoupon = +(annualCoupon / 2).toFixed(0);
    const tdsOnCoupon = +(semiCoupon * 0.1).toFixed(0);
    const sellEstimate = Math.round((parseInt(sellQty) || 0) * bond.currentPrice);
    const accruedInterest = Math.round(annualCoupon * 0.33); // ~4 months accrued
    const sellTotal = sellEstimate + accruedInterest;
    const earlyPenalty = Math.round(bond.invested * 0.005);
    const earlyNet = Math.round(bond.invested + (annualCoupon * 0.5) - earlyPenalty);

    // Days to maturity estimate
    const matYr = parseInt(bond.maturityDate.split(' ')[1] || '2026');
    const daysLeft = Math.max(0, (matYr - 2025) * 365);

    return (
        <div className="space-y-5 pb-10">
            {/* Header */}
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onBack} className="hover:text-emerald-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Bond Register</button>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-700 dark:text-slate-300 font-medium font-mono">{bond.isin}</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-200 dark:shadow-none">
                            <BarChart3 size={16} className="text-white" />
                        </div>
                        {bond.bondName}
                    </h1>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span className={cn('text-[12px] font-black', TYPE_C[bond.type] ?? 'text-emerald-600')}>{bond.type}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', RATING_C[bond.rating] ?? 'bg-slate-100 text-slate-500')}>{bond.rating}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', STATUS_C[bond.status])}>{bond.status}</span>
                        <span className="text-[11px] font-mono text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-lg">{bond.isin}</span>
                    </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><Download size={13} /> Bond Certificate</button>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><FileText size={13} /> TDS Certificate</button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Face Value × Qty', v: fmtL(bond.faceValue * bond.qty), sub: `${bond.qty.toLocaleString('en-IN')} units @ ₹${bond.faceValue}`, icon: <Banknote size={14} />, from: 'from-emerald-500', to: 'to-teal-600' },
                    { l: 'Coupon Rate (p.a.)', v: `${bond.couponRate}%`, sub: `YTM: ${bond.yieldToMaturity}% · Semi-annual`, icon: <Percent size={14} />, from: 'from-amber-400', to: 'to-orange-600' },
                    { l: 'Current Value', v: fmtL(bond.currentValue), sub: `${isGain ? '+' : ''}${gainPct}% vs purchase`, icon: isGain ? <TrendingUp size={14} /> : <TrendingDown size={14} />, from: isGain ? 'from-emerald-500' : 'from-red-500', to: isGain ? 'to-teal-600' : 'to-rose-600' },
                    { l: 'Annual Coupon Income', v: `₹${annualCoupon.toLocaleString('en-IN')}`, sub: `₹${semiCoupon.toLocaleString('en-IN')} every 6 months`, icon: <Calendar size={14} />, from: 'from-sky-500', to: 'to-blue-600' },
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

            {/* Maturity countdown bar */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Time to Maturity</p>
                    <div className="flex items-center gap-2">
                        {bond.status === 'Matured' && <span className="flex items-center gap-1 text-[10px] font-bold text-blue-600"><CheckCircle2 size={11} /> Matured</span>}
                        <p className="text-xs font-bold text-emerald-600">{bond.maturityDate}</p>
                    </div>
                </div>
                <div className="h-3 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div
                        className={cn('h-full rounded-full', bond.status === 'Matured' ? 'bg-gradient-to-r from-blue-400 to-sky-500' : 'bg-gradient-to-r from-emerald-400 to-teal-500')}
                        animate={{ width: bond.status === 'Matured' ? '100%' : `${Math.min(95, 35 + Math.random() * 30)}%` }}
                    />
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-slate-400">
                    <span>Purchase Date</span>
                    {bond.status !== 'Matured' && <span className="text-emerald-600 font-semibold">~{daysLeft} days remaining</span>}
                    <span>Maturity: {bond.maturityDate}</span>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/10')}>
                            {t}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {/* ─── OVERVIEW ─── */}
                        {tab === 'Overview' && (
                            <div className="space-y-5">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Bond Price History</h3>
                                    <p className="text-[11px] text-slate-400 mb-3">Price movement over holding period — {bond.bondName}</p>
                                    <div className="h-[200px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={priceData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                                <defs>
                                                    <linearGradient id="gBond" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={3} />
                                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                                                <Tooltip content={<T2 />} />
                                                <ReferenceLine y={bond.purchasePrice} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth={1.5}
                                                    label={{ value: 'Buy Price', position: 'right', fontSize: 9, fill: '#f59e0b' }} />
                                                <Area isAnimationActive={false} type="monotone" dataKey="price" name="Price (₹)" stroke="#10b981" strokeWidth={2.5} fill="url(#gBond)" dot={false} />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {[
                                        ['Bond Name', bond.bondName], ['ISIN', bond.isin], ['Type', bond.type],
                                        ['Rating', bond.rating], ['Face Value', `₹${bond.faceValue.toLocaleString('en-IN')}`], ['Quantity', bond.qty.toLocaleString('en-IN')],
                                        ['Purchase Price', `₹${bond.purchasePrice.toLocaleString('en-IN')}`], ['Current Price', `₹${bond.currentPrice.toLocaleString('en-IN')}`], ['Coupon Rate', `${bond.couponRate}% p.a.`],
                                        ['YTM', `${bond.yieldToMaturity}%`], ['Customer', bond.customer], ['Customer ID', bond.customerId],
                                        ['Branch', bond.branch], ['Maturity Date', bond.maturityDate], ['Status', bond.status],
                                    ].map(([l, v]) => (
                                        <div key={l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className="text-xs font-bold text-slate-800 dark:text-white mt-0.5 break-all">{v}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ─── COUPON SCHEDULE ─── */}
                        {tab === 'Coupon Schedule' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Coupon Payment Schedule</h3>
                                        <p className="text-[11px] text-slate-400">Semi-annual coupon payments · TDS deducted at source (10%)</p>
                                    </div>
                                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600"><Download size={12} /> Export</button>
                                </div>
                                {/* Summary row */}
                                <div className="grid grid-cols-3 gap-3">
                                    {[{ l: 'Annual Coupon', v: `₹${annualCoupon.toLocaleString('en-IN')}`, c: 'text-emerald-600' }, { l: 'Per Payment', v: `₹${semiCoupon.toLocaleString('en-IN')}`, c: 'text-sky-600' }, { l: 'TDS per Payment', v: `₹${tdsOnCoupon.toLocaleString('en-IN')}`, c: 'text-red-600' }].map(r => (
                                        <div key={r.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{r.l}</p>
                                            <p className={cn('text-sm font-black mt-0.5', r.c)}>{r.v}</p>
                                        </div>
                                    ))}
                                </div>
                                {/* Visual bar for coupon flow */}
                                <div className="h-[140px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={couponSchedule.map(c => ({ ...c, net: c.amount - c.tds }))} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                            <XAxis dataKey="date" tick={{ fontSize: 8, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                            <Tooltip content={<T2 />} />
                                            <Bar isAnimationActive={false} dataKey="net" name="Net Coupon" fill="#10b981" radius={[3, 3, 0, 0]} />
                                            <Bar isAnimationActive={false} dataKey="tds" name="TDS Deducted" fill="#ef4444" radius={[3, 3, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left min-w-[480px]">
                                            <thead><tr className="bg-slate-50 dark:bg-neutral-800/50 border-b border-slate-100 dark:border-neutral-700">
                                                {['Payment Date', 'Gross Coupon', 'TDS (10%)', 'Net Credit', 'Status'].map(h => (
                                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-2.5 px-4">{h}</th>
                                                ))}
                                            </tr></thead>
                                            <tbody>{couponSchedule.map((c, i) => (
                                                <tr key={i} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/60 dark:hover:bg-neutral-800/20 transition-colors">
                                                    <td className="py-2.5 px-4 text-[11px] text-slate-500">{c.date}</td>
                                                    <td className="py-2.5 px-4 text-[11px] font-bold text-emerald-600">₹{c.amount.toLocaleString('en-IN')}</td>
                                                    <td className="py-2.5 px-4 text-[11px] text-red-600">−₹{c.tds.toLocaleString('en-IN')}</td>
                                                    <td className="py-2.5 px-4 text-[11px] font-bold text-slate-800 dark:text-white">₹{(c.amount - c.tds).toLocaleString('en-IN')}</td>
                                                    <td className="py-2.5 px-4">
                                                        <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', c.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400' : 'bg-sky-50 text-sky-700 dark:bg-sky-900/10 dark:text-sky-400')}>
                                                            {c.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}</tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 flex items-start gap-2 text-xs text-amber-700 dark:text-amber-400">
                                    <Info size={13} className="flex-shrink-0 mt-0.5" />
                                    TDS Certificate (Form 16A) is issued by the bond issuer / AMC quarterly. Download from the Actions tab.
                                </div>
                            </div>
                        )}

                        {/* ─── PRICE HISTORY ─── */}
                        {tab === 'Price History' && (
                            <div className="space-y-5">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Price & Yield Trend</h3>
                                    <p className="text-[11px] text-slate-400 mb-3">Bond price moves inversely to interest rates — {bond.bondName}</p>
                                    <div className="h-[200px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart data={priceData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={3} />
                                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                                                <Tooltip content={<T2 />} />
                                                <Line isAnimationActive={false} dataKey="price" name="Price (₹)" stroke="#10b981" strokeWidth={2.5} dot={false} />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {[
                                        ['Purchase Price', `₹${bond.purchasePrice.toLocaleString('en-IN')}`, 'text-amber-600'],
                                        ['Current Price', `₹${bond.currentPrice.toLocaleString('en-IN')}`, isGain ? 'text-emerald-600' : 'text-red-600'],
                                        ['Price Change', `${isGain ? '+' : ''}₹${(bond.currentPrice - bond.purchasePrice).toFixed(2)}`, isGain ? 'text-emerald-600' : 'text-red-600'],
                                        ['YTM', `${bond.yieldToMaturity}%`, 'text-sky-600'],
                                    ].map(([l, v, c]) => (
                                        <div key={l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-center">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className={cn('text-sm font-black mt-1', c)}>{v}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-200 dark:border-sky-900/30 text-xs text-sky-700 dark:text-sky-400 flex items-start gap-2">
                                    <Info size={14} className="flex-shrink-0 mt-0.5" />
                                    <div><strong>Bond Price Dynamics:</strong> When RBI raises interest rates, existing bond prices fall (yield rises). When rates are cut, bond prices increase. {bond.type === 'G-Sec' ? 'G-Sec prices reflect RBI monetary policy directly.' : 'NCD prices reflect issuer creditworthiness + interest rate environment.'}</div>
                                </div>
                            </div>
                        )}

                        {/* ─── ACTIONS ─── */}
                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                {[
                                    { key: 'sell', icon: <ArrowUpCircle size={16} />, title: 'Sell on Secondary Market', sub: 'Transfer or sell bond via NSE / BSE bond platform', color: 'from-red-500 to-rose-600', disabled: bond.status !== 'Active' },
                                    { key: 'early', icon: <Clock size={16} />, title: 'Early Redemption', sub: 'Redeem bond before maturity — penalty may apply', color: 'from-amber-500 to-orange-600', disabled: bond.status !== 'Active' },
                                    { key: 'tds', icon: <FileText size={16} />, title: 'TDS Certificate (Form 16A)', sub: 'Download quarterly TDS certificate for tax filing', color: 'from-sky-500 to-blue-600', disabled: false },
                                    { key: 'alert', icon: <Bell size={16} />, title: 'Set Price / Yield Alert', sub: 'Notify when bond price or yield crosses threshold', color: 'from-violet-500 to-purple-600', disabled: false },
                                    { key: 'pledge', icon: <CreditCard size={16} />, title: 'Pledge Bond (Loan Against Bond)', sub: 'Get OD/loan by pledging bonds as collateral — up to 70% LTV', color: 'from-teal-500 to-emerald-600', disabled: bond.status !== 'Active' },
                                    { key: 'nominee', icon: <Shield size={16} />, title: 'Update Nominee', sub: 'Change or add nominee for this bond holding', color: 'from-indigo-500 to-violet-600', disabled: false },
                                ].map(a => (
                                    <div key={a.key} className={cn('rounded-xl border overflow-hidden', a.disabled ? 'border-slate-100 dark:border-neutral-800 opacity-50' : 'border-slate-100 dark:border-neutral-800')}>
                                        <button disabled={a.disabled} onClick={() => !a.disabled && setActivePanel(activePanel === a.key ? null : a.key)}
                                            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-neutral-800/30 transition-colors disabled:cursor-not-allowed">
                                            <div className="flex items-center gap-3">
                                                <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br text-white flex items-center justify-center shadow-sm', a.color)}>{a.icon}</div>
                                                <div className="text-left">
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-white">{a.title}</p>
                                                    <p className="text-[10px] text-slate-400">{a.sub}</p>
                                                </div>
                                            </div>
                                            {!a.disabled && <ChevronLeft size={14} className={cn('text-slate-400 transition-transform', activePanel === a.key ? 'rotate-90' : '-rotate-90')} />}
                                            {a.disabled && <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full">Not Available</span>}
                                        </button>
                                        <AnimatePresence>
                                            {activePanel === a.key && !a.disabled && (
                                                <div className="overflow-hidden border-t border-slate-100 dark:border-neutral-800">
                                                    <div className="p-4 space-y-3 bg-slate-50/50 dark:bg-neutral-800/20">

                                                        {a.key === 'sell' && (<>
                                                            <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-xs">
                                                                <p className="font-bold text-slate-700 dark:text-slate-300 mb-1">Settlement Details</p>
                                                                {[['Exchange', 'NSE Bond Platform / BSE Bond'], ['Settlement', 'T+2 working days'], ['Accrued Interest', `₹${accruedInterest.toLocaleString('en-IN')} (estimated)`], ['Clean Price', `₹${bond.currentPrice.toLocaleString('en-IN')} per unit`]].map(([l, v]) => (
                                                                    <div key={l} className="flex justify-between py-0.5"><span className="text-slate-400">{l}</span><span className="font-semibold text-slate-700 dark:text-slate-300">{v}</span></div>
                                                                ))}
                                                            </div>
                                                            <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Qty to Sell (max {bond.qty})</label>
                                                                <input type="number" max={bond.qty} value={sellQty} onChange={e => setSellQty(e.target.value)} placeholder={`1–${bond.qty}`} className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/50" /></div>
                                                            {sellQty && parseInt(sellQty) > 0 && (
                                                                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 space-y-1">
                                                                    {[['Clean Price × Qty', `₹${sellEstimate.toLocaleString('en-IN')}`], ['+ Accrued Interest', `₹${accruedInterest.toLocaleString('en-IN')}`], ['Total Proceeds (Dirty Price)', `₹${sellTotal.toLocaleString('en-IN')}`]].map(([l, v]) => (
                                                                        <div key={l} className="flex justify-between"><span className="text-[11px] text-red-600 opacity-80">{l}</span><span className="text-[11px] font-bold text-red-700 dark:text-red-300">{v}</span></div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                            <label className="flex items-start gap-2 cursor-pointer">
                                                                <button onClick={() => setSellConfirm(c => !c)} className={cn('w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0', sellConfirm ? 'bg-red-600 border-red-600' : 'border-slate-300')}>{sellConfirm && <Check size={8} className="text-white" />}</button>
                                                                <span className="text-[11px] text-slate-600 dark:text-slate-400">I confirm this secondary market sell order. Settlement T+2.</span>
                                                            </label>
                                                            <button disabled={!sellQty || !sellConfirm || parseInt(sellQty) > bond.qty} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold disabled:opacity-40 transition-all"><ArrowUpCircle size={13} /> Place Sell Order</button>
                                                        </>)}

                                                        {a.key === 'early' && (<>
                                                            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 space-y-1">
                                                                <p className="text-xs font-bold text-amber-700 dark:text-amber-400">Early Redemption Estimate</p>
                                                                {[['Principal', fmtL(bond.invested)], ['Interest Earned (approx)', `₹${(annualCoupon * 0.5).toLocaleString('en-IN')}`], ['Early Exit Penalty (0.5%)', `−₹${earlyPenalty.toLocaleString('en-IN')}`], ['Estimated Net Payout', fmtL(earlyNet)]].map(([l, v]) => (
                                                                    <div key={l} className="flex justify-between"><span className="text-[11px] text-amber-600 opacity-80">{l}</span><span className="text-[11px] font-bold text-amber-700 dark:text-amber-300">{v}</span></div>
                                                                ))}
                                                            </div>
                                                            <select value={earlyReason} onChange={e => setEarlyReason(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400/50">
                                                                {['Personal Need', 'Medical Emergency', 'Better Investment', 'Liquidity', 'Other'].map(o => <option key={o}>{o}</option>)}
                                                            </select>
                                                            <label className="flex items-start gap-2 cursor-pointer">
                                                                <button onClick={() => setEarlyConfirm(c => !c)} className={cn('w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0', earlyConfirm ? 'bg-amber-500 border-amber-500' : 'border-slate-300')}>{earlyConfirm && <Check size={8} className="text-white" />}</button>
                                                                <span className="text-[11px] text-slate-600 dark:text-slate-400">I understand the early exit penalty and reduced interest. Payout to linked bank within 3–5 days.</span>
                                                            </label>
                                                            <button disabled={!earlyConfirm} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold disabled:opacity-40 transition-all"><Clock size={13} /> Request Early Redemption</button>
                                                        </>)}

                                                        {a.key === 'tds' && (<>
                                                            <div className="grid grid-cols-2 gap-2">
                                                                {['Q1 (Apr–Jun)', 'Q2 (Jul–Sep)', 'Q3 (Oct–Dec)', 'Q4 (Jan–Mar)'].map(q => (
                                                                    <button key={q} className="flex items-center justify-between px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs text-slate-600 hover:bg-slate-50 transition-all"><span>{q}</span><Download size={12} className="text-emerald-500" /></button>
                                                                ))}
                                                            </div>
                                                            <div className="flex gap-2">
                                                                <select value={taxYear} onChange={e => setTaxYear(e.target.value)} className="flex-1 text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none">
                                                                    {['FY 2024-25', 'FY 2023-24', 'FY 2022-23'].map(y => <option key={y}>{y}</option>)}
                                                                </select>
                                                                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold transition-all"><Download size={13} /> Annual Form 16A</button>
                                                            </div>
                                                        </>)}

                                                        {a.key === 'alert' && (<>
                                                            <div className="flex gap-2">
                                                                {['Price Above', 'Price Below', 'YTM Above', 'YTM Below'].map(t => (
                                                                    <button key={t} onClick={() => setAlertPrice('')} className="px-2.5 py-1.5 rounded-xl text-[10px] font-bold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-violet-400 hover:bg-violet-50 transition-all">{t}</button>
                                                                ))}
                                                            </div>
                                                            <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Alert Value — Current Price: ₹{bond.currentPrice}</label>
                                                                <input type="number" value={alertPrice} onChange={e => setAlertPrice(e.target.value)} placeholder="Enter threshold price/yield" className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50" /></div>
                                                            {!alertSet ? <button onClick={() => setAlertSet(true)} disabled={!alertPrice} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold disabled:opacity-40 transition-all"><Bell size={13} /> Set Alert</button>
                                                                : <div className="flex items-center gap-2 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20 p-3 rounded-xl"><CheckCircle2 size={14} /> Alert set for {bond.symbol ?? bond.isin} at ₹{alertPrice}</div>}
                                                        </>)}

                                                        {a.key === 'pledge' && (<>
                                                            <div className="grid grid-cols-2 gap-3">
                                                                {[['Bond Value', fmtL(bond.currentValue)], ['Max LTV (70%)', fmtL(Math.round(bond.currentValue * 0.7))], ['Interest Rate', '9–11% p.a.'], ['Type', 'Overdraft / Term Loan']].map(([l, v]) => (
                                                                    <div key={l} className="p-3 rounded-xl bg-teal-50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-900/20"><p className="text-[10px] text-slate-400">{l}</p><p className="text-sm font-black text-teal-600">{v}</p></div>
                                                                ))}
                                                            </div>
                                                            <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-[11px] text-slate-600 dark:text-slate-400">
                                                                Pledge bonds to bank as collateral → receive OD/loan up to 70% of bond value. Interest serviced monthly; principal at maturity or earlier repayment.
                                                            </div>
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold transition-all"><CreditCard size={13} /> Apply for Loan Against Bond</button>
                                                        </>)}

                                                        {a.key === 'nominee' && (<>
                                                            <input value={nomName} onChange={e => setNomName(e.target.value)} placeholder="Nominee Full Name" className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50" />
                                                            <select value={nomRelation} onChange={e => setNomRelation(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none">
                                                                {['Spouse', 'Child', 'Parent', 'Sibling', 'Other'].map(o => <option key={o}>{o}</option>)}
                                                            </select>
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold transition-all"><Shield size={13} /> Update Nominee</button>
                                                        </>)}

                                                    </div>
                                                </div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ─── ANALYSIS ─── */}
                        {tab === 'Analysis' && (
                            <div className="space-y-5">
                                {/* Bond Metrics */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {[
                                        ['Coupon Rate', `${bond.couponRate}%`, 'text-emerald-600'],
                                        ['YTM', `${bond.yieldToMaturity}%`, 'text-sky-600'],
                                        ['Current Yield', `${((bond.couponRate * bond.faceValue) / bond.currentPrice).toFixed(2)}%`, 'text-amber-600'],
                                        ['Duration (Approx)', `${Math.max(1, Math.round((matYr - 2025) * 0.85))} yrs`, 'text-violet-600'],
                                    ].map(([l, v, c]) => (
                                        <div key={l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-center">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className={cn('text-sm font-black mt-1', c)}>{v}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {/* P&L analysis */}
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Investment P&L Summary</p>
                                        {[
                                            ['Purchase Price', `₹${bond.purchasePrice.toLocaleString('en-IN')}`],
                                            ['Current Price', `₹${bond.currentPrice.toLocaleString('en-IN')}`],
                                            ['Capital Gain/Loss', `${isGain ? '+' : ''}${fmtL(gain)}`],
                                            ['Total Invested', fmtL(bond.invested)],
                                            ['Current Portfolio Value', fmtL(bond.currentValue)],
                                            ['Annual Coupon Income', `₹${annualCoupon.toLocaleString('en-IN')}`],
                                        ].map(([l, v]) => (
                                            <div key={l} className="flex justify-between py-1.5 border-b border-slate-100 dark:border-neutral-700 last:border-0">
                                                <span className="text-[11px] text-slate-500">{l}</span>
                                                <span className={cn('text-[11px] font-bold', l.includes('Gain') ? (isGain ? 'text-emerald-600' : 'text-red-600') : 'text-slate-800 dark:text-white')}>{v}</span>
                                            </div>
                                        ))}
                                    </div>
                                    {/* Tax treatment */}
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 space-y-3">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Tax Treatment (India)</p>
                                        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 space-y-1.5">
                                            <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400">Coupon Income</p>
                                            <p className="text-[11px] text-amber-600">Added to taxable income — taxed as per slab</p>
                                            <p className="text-[11px] text-amber-600">TDS @ 10% deducted at source (if coupon &gt; ₹5,000/yr)</p>
                                        </div>
                                        <div className={cn('p-3 rounded-xl border space-y-1.5', isGain ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/20' : 'bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/20')}>
                                            <p className={cn('text-[11px] font-bold', isGain ? 'text-emerald-700 dark:text-emerald-400' : 'text-blue-700 dark:text-blue-400')}>Capital {isGain ? 'Gains' : 'Loss'}</p>
                                            <p className="text-[11px] text-slate-600 dark:text-slate-400">LTCG (held &gt;3 yrs for bonds): Taxed at <strong>20% with indexation</strong></p>
                                            <p className="text-[11px] text-slate-600 dark:text-slate-400">STCG (held &lt;3 yrs): Added to income — <strong>taxed at slab rate</strong></p>
                                        </div>
                                        <div className="flex gap-2 pt-1">
                                            <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl bg-white dark:bg-neutral-700 border border-slate-200 dark:border-neutral-600 text-slate-600 font-semibold hover:bg-slate-50 transition-all"><Download size={12} /> P&L Report</button>
                                            <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl bg-white dark:bg-neutral-700 border border-slate-200 dark:border-neutral-600 text-slate-600 font-semibold hover:bg-slate-50 transition-all"><Send size={12} /> Email for ITR</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>
        </div>
    );
}
