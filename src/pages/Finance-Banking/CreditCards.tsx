import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    CreditCard, TrendingUp, TrendingDown, Shield, CheckCircle2, Lock,
    Eye, EyeOff, Download, ChevronRight, FileText, Banknote, Zap, Star,
    ShoppingCart, Plane, Coffee, Fuel, MonitorSmartphone, Utensils
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { FlippableCard, type CardNetwork } from '@/components/ui/flippable-card';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const pct = (u: number, m: number) => m > 0 ? Math.min(Math.round((u / m) * 100), 100) : 0;

const CARDS = [
    { id: 'CC-001', number: '4523 •••• •••• 2209', raw: '4523000000002209', holder: 'Priya Mehta', accNo: 'SB1023847', network: 'VISA' as CardNetwork, status: 'Active', limit: 300000, used: 182000, expiry: '03/28', dueDate: '10 Mar', minDue: 5502 },
    { id: 'CC-002', number: '5543 •••• •••• 9912', raw: '5543000000009912', holder: 'Rajan Mehta', accNo: 'SB4892310', network: 'MASTERCARD' as CardNetwork, status: 'Active', limit: 500000, used: 88000, expiry: '11/26', dueDate: '15 Mar', minDue: 2664 },
    { id: 'CC-003', number: '5276 •••• •••• 0042', raw: '5276000000000042', holder: 'Deepak Kulkarni', accNo: 'SB2934810', network: 'MASTERCARD' as CardNetwork, status: 'Blocked', limit: 200000, used: 0, expiry: '02/27', dueDate: '—', minDue: 0 },
    { id: 'CC-004', number: '4916 •••• •••• 5521', raw: '4916000000005521', holder: 'Ramesh Kumar', accNo: 'SB8472910', network: 'VISA' as CardNetwork, status: 'Active', limit: 400000, used: 260000, expiry: '10/27', dueDate: '12 Mar', minDue: 7860 },
];
const SPEND_TREND = [
    { month: 'Sep', spend: 340 }, { month: 'Oct', spend: 410 }, { month: 'Nov', spend: 380 }, { month: 'Dec', spend: 520 }, { month: 'Jan', spend: 460 }, { month: 'Feb', spend: 430 },
];
const UTIL_DATA = CARDS.map(c => ({ name: c.holder.split(' ')[0], pct: pct(c.used, c.limit), limit: c.limit, used: c.used }));
const CAT_SPEND = [
    { cat: 'Travel', amt: 182000, color: '#6366f1', icon: <Plane size={12} /> },
    { cat: 'Shopping', amt: 128000, color: '#f59e0b', icon: <ShoppingCart size={12} /> },
    { cat: 'Dining', amt: 64000, color: '#10b981', icon: <Utensils size={12} /> },
    { cat: 'Fuel', amt: 38000, color: '#ef4444', icon: <Fuel size={12} /> },
    { cat: 'OTT/Apps', amt: 22000, color: '#8b5cf6', icon: <MonitorSmartphone size={12} /> },
];
const STATUS_PIE = [{ name: 'Active', value: 3, color: '#10b981' }, { name: 'Blocked', value: 1, color: '#f43f5e' }];
const ChartTip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.dataKey} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="font-bold">{typeof p.value === 'number' && p.value > 999 ? `₹${(p.value / 1000).toFixed(0)}K` : p.value}</span></div>)}
    </div>
);

function KPIBox({ label, value, sub, icon, color, bg, trend, delay }: any) {
    return (
        <div {...fade(delay)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex gap-4 items-start group hover:shadow-md transition-shadow">
            <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform', bg)}><span className={color}>{icon}</span></div>
            <div>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">{label}</p>
                <p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5">{value}</p>
                <div className="flex items-center gap-1 mt-1">
                    {trend > 0 ? <><TrendingUp size={10} className="text-emerald-500" /><span className="text-[10px] text-emerald-600 font-semibold">+{trend}%</span></> : <><TrendingDown size={10} className="text-rose-500" /><span className="text-[10px] text-rose-600 font-semibold">{trend}%</span></>}
                    <span className="text-[10px] text-slate-400">{sub}</span>
                </div>
            </div>
        </div>
    );
}

export default function CreditCards({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [revealed, setRevealed] = useState<string | null>(null);
    const totalLimit = CARDS.reduce((s, c) => s + c.limit, 0);
    const totalUsed = CARDS.reduce((s, c) => s + c.used, 0);
    const totalDue = CARDS.reduce((s, c) => s + c.minDue, 0);
    const totalCat = CAT_SPEND.reduce((s, c) => s + c.amt, 0);

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center"><CreditCard size={16} className="text-rose-600" /></div>
                        <h1 className="text-xl font-bold text-slate-800 dark:text-white">Credit Cards</h1>
                    </div>
                    <p className="text-xs text-slate-400">Cards Management · {CARDS.length} credit cards · {CARDS.filter(c => c.status === 'Active').length} active</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition-colors shadow-sm"><Zap size={13} />Issue New</button>
                    <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors"><Download size={13} />Export</button>
                </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <KPIBox delay={0.04} label="Total Credit Cards" value={CARDS.length} sub="vs last month" trend={6} icon={<CreditCard size={20} />} color="text-rose-600" bg="bg-rose-50 dark:bg-rose-900/20" />
                <KPIBox delay={0.08} label="Active Cards" value={CARDS.filter(c => c.status === 'Active').length} sub="this month" trend={10} icon={<CheckCircle2 size={20} />} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-900/20" />
                <KPIBox delay={0.12} label="Total Outstanding" value={fmt(totalUsed)} sub="Feb 2025" trend={-8} icon={<Banknote size={20} />} color="text-amber-600" bg="bg-amber-50 dark:bg-amber-900/20" />
                <KPIBox delay={0.16} label="Min Due (All Cards)" value={fmt(totalDue)} sub="due by 10 Mar" trend={4} icon={<Shield size={20} />} color="text-sky-600" bg="bg-sky-50 dark:bg-sky-900/20" />
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Credit Spend Trend</h3><p className="text-[11px] text-slate-400 mt-0.5">Monthly outstanding (₹K) · Sep–Feb</p></div>
                        <span className="text-[10px] font-semibold text-rose-600 bg-rose-50 dark:bg-rose-900/20 px-2 py-1 rounded-full">↑ 18% YoY</span>
                    </div>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={SPEND_TREND} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
                                <defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f43f5e" stopOpacity={0.2} /><stop offset="100%" stopColor="#f43f5e" stopOpacity={0} /></linearGradient></defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="spend" name="Spend (₹K)" stroke="#f43f5e" strokeWidth={2.5} fill="url(#rg)" dot={{ r: 3, fill: '#f43f5e' }} activeDot={{ r: 5 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 space-y-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Distribution</h3>
                    <div className="h-[90px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart><Pie isAnimationActive={false} data={STATUS_PIE} cx="50%" cy="50%" innerRadius={24} outerRadius={40} dataKey="value" paddingAngle={3}>{STATUS_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} /></PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-neutral-800">
                        {STATUS_PIE.map(d => <div key={d.name} className="flex items-center justify-between py-1.5"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: d.color }} /><span className="text-[10px] text-slate-500">{d.name}</span></div><span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">{d.value}</span></div>)}
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-[10px] text-slate-400 mb-1.5">Overall utilisation</p>
                        <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className="h-full bg-rose-500 rounded-full" style={{ width: `${pct(totalUsed, totalLimit)}%` }} /></div>
                        <p className="text-[10px] text-right mt-1 text-slate-500">{pct(totalUsed, totalLimit)}% of {fmt(totalLimit)}</p>
                    </div>
                </div>
            </div>

            {/* Utilization bar + Category */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div {...fade(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Utilisation per Card</h3>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={UTIL_DATA} layout="vertical" margin={{ left: 60, right: 10, top: 0, bottom: 0 }}>
                                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                                <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={55} />
                                <Tooltip formatter={(v: any) => [`${v}%`, 'Used']} contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                                <Bar isAnimationActive={false} dataKey="pct" name="Used %" radius={[0, 6, 6, 0]} barSize={12} fill="#f43f5e" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fade(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Spend Categories</h3>
                        <span className="text-[10px] text-slate-400">Feb 2025</span>
                    </div>
                    <div className="space-y-3">
                        {CAT_SPEND.map(c => (
                            <div key={c.cat}>
                                <div className="flex items-center justify-between text-xs mb-1">
                                    <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 font-medium"><span style={{ color: c.color }}>{c.icon}</span>{c.cat}</span>
                                    <span className="font-bold text-slate-800 dark:text-white">{fmt(c.amt)}</span>
                                </div>
                                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ backgroundColor: c.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Cards Grid */}
            <div {...fade(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-5">Credit Cards Overview</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {CARDS.map((card, i) => {
                        const u = pct(card.used, card.limit);
                        const isR = revealed === card.id;
                        return (
                            <div key={card.id}
                                className="bg-slate-50 dark:bg-neutral-800/50 rounded-2xl p-4 space-y-3 border border-slate-100 dark:border-neutral-800">
                                <div className="flex items-center justify-between">
                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', card.status === 'Active' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400')}>{card.status}</span>
                                    <span className="text-[10px] text-slate-400">{card.id}</span>
                                </div>
                                <div className="flex justify-center">
                                    <FlippableCard cardholderName={card.holder.toUpperCase()} cardNumber={isR ? card.raw.replace(/(.{4})/g, '$1 ').trim() : card.number} expiryDate={isR ? card.expiry : '••/••'} cvv={isR ? '***' : '•••'} network={card.network} cardType="credit" className="!w-52 !h-32 !shadow-lg" />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[10px]"><span className="text-slate-500">{card.holder}</span><span className="text-slate-400">{card.accNo}</span></div>
                                    <div className="h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden"><div className={cn('h-full rounded-full', u > 80 ? 'bg-red-500' : u > 50 ? 'bg-amber-500' : 'bg-rose-500')} /></div>
                                    <div className="flex justify-between text-[10px]"><span className="text-slate-400">Used: <span className="font-bold text-slate-700 dark:text-slate-300">{fmt(card.used)}</span></span><span className="text-slate-400">{u}%</span></div>
                                    {card.minDue > 0 && <p className="text-[9px] text-rose-500 font-semibold">Min Due: {fmt(card.minDue)} · {card.dueDate}</p>}
                                </div>
                                <div className="flex gap-2 pt-1">
                                    <button onClick={() => setRevealed(isR ? null : card.id)} className={cn('flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-semibold rounded-lg border transition-all', isR ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-400' : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400')}>{isR ? <EyeOff size={10} /> : <Eye size={10} />}{isR ? 'Hide' : 'Reveal'}</button>
                                    <button onClick={() => onNavigate?.('All Cards')} className="flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-semibold rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors"><FileText size={10} />Statement</button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
