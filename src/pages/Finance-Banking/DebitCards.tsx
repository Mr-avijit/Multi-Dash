import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    CreditCard, TrendingUp, TrendingDown, Users, Shield, Globe, Lock,
    ArrowUpRight, ArrowDownRight, Banknote, CheckCircle2, AlertCircle,
    Activity, Download, Search, Filter, ChevronRight, MoreHorizontal,
    Wifi, ShoppingCart, Utensils, Car, Fuel, Home, MonitorSmartphone,
    RefreshCw, Eye, EyeOff, Zap, Star
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { FlippableCard, type CardNetwork } from '@/components/ui/flippable-card';

// ─── Types ────────────────────────────────────────────────────────────────────
interface DebitCard {
    id: string; number: string; raw: string; holder: string; accNo: string;
    network: 'Visa' | 'Mastercard' | 'RuPay'; status: 'Active' | 'Blocked' | 'Inactive';
    limit: number; used: number; expiry: string; branch: string; contactless: boolean;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const DEBIT_CARDS: DebitCard[] = [
    { id: 'DC-001', number: '4523 •••• •••• 8741', raw: '4523000000008741', holder: 'Priya Mehta', accNo: 'SB1023847', network: 'Visa', status: 'Active', limit: 100000, used: 23500, expiry: '03/28', branch: 'Bandra West', contactless: true },
    { id: 'DC-002', number: '6070 •••• •••• 4491', raw: '6070000000004491', holder: 'Rajan Mehta', accNo: 'SB4892310', network: 'RuPay', status: 'Active', limit: 200000, used: 88000, expiry: '11/26', branch: 'Andheri East', contactless: true },
    { id: 'DC-003', number: '4916 •••• •••• 3312', raw: '4916000000003312', holder: 'Deepak Kulkarni', accNo: 'SB2934810', network: 'Visa', status: 'Blocked', limit: 50000, used: 0, expiry: '02/27', branch: 'Dadar', contactless: true },
    { id: 'DC-004', number: '5543 •••• •••• 8821', raw: '5543000000008821', holder: 'Kamla Devi', accNo: 'SB3847291', network: 'Mastercard', status: 'Inactive', limit: 50000, used: 0, expiry: '01/26', branch: 'Thane', contactless: false },
    { id: 'DC-005', number: '4532 •••• •••• 3390', raw: '4532000000003390', holder: 'Ramesh Kumar', accNo: 'SB8472910', network: 'Visa', status: 'Active', limit: 150000, used: 62000, expiry: '10/27', branch: 'Borivali', contactless: true },
    { id: 'DC-006', number: '6521 •••• •••• 0011', raw: '6521000000000011', holder: 'Sunita Rao', accNo: 'NR1029384', network: 'RuPay', status: 'Active', limit: 100000, used: 41000, expiry: '07/27', branch: 'Vile Parle', contactless: false },
];

const MONTHLY_SPEND = [
    { month: 'Sep', spend: 182, txns: 1240 }, { month: 'Oct', spend: 214, txns: 1380 },
    { month: 'Nov', spend: 196, txns: 1290 }, { month: 'Dec', spend: 268, txns: 1620 },
    { month: 'Jan', spend: 241, txns: 1510 }, { month: 'Feb', spend: 228, txns: 1445 },
];
const CATEGORY_SPEND = [
    { cat: 'Groceries', amt: 68400, color: '#6366f1', icon: <ShoppingCart size={12} /> },
    { cat: 'Dining', amt: 42100, color: '#f59e0b', icon: <Utensils size={12} /> },
    { cat: 'Transport', amt: 38200, color: '#10b981', icon: <Car size={12} /> },
    { cat: 'Fuel', amt: 29800, color: '#ef4444', icon: <Fuel size={12} /> },
    { cat: 'Utilities', amt: 22600, color: '#3b82f6', icon: <Wifi size={12} /> },
    { cat: 'Entertainment', amt: 19400, color: '#8b5cf6', icon: <MonitorSmartphone size={12} /> },
    { cat: 'Housing', amt: 14100, color: '#ec4899', icon: <Home size={12} /> },
];
const NETWORK_PIE = [
    { name: 'Visa', value: 3, color: '#1a1f71' },
    { name: 'RuPay', value: 2, color: '#1b6d31' },
    { name: 'Mastercard', value: 1, color: '#eb001b' },
];
const STATUS_PIE = [
    { name: 'Active', value: 4, color: '#10b981' },
    { name: 'Blocked', value: 1, color: '#f43f5e' },
    { name: 'Inactive', value: 1, color: '#f59e0b' },
];
const DAILY_TXN = [
    { day: 'Mon', debit: 24, credit: 3 }, { day: 'Tue', debit: 31, credit: 5 },
    { day: 'Wed', debit: 28, credit: 2 }, { day: 'Thu', debit: 42, credit: 7 },
    { day: 'Fri', debit: 38, credit: 4 }, { day: 'Sat', debit: 55, credit: 9 },
    { day: 'Sun', debit: 19, credit: 2 },
];
const RECENT_TXN = [
    { id: 'T001', card: '••8741', holder: 'Priya Mehta', desc: 'Big Basket', cat: 'Groceries', amt: 2840, type: 'debit', time: '10:22 AM', status: 'Success' },
    { id: 'T002', card: '••4491', holder: 'Rajan Mehta', desc: 'Petrol – HPCL', cat: 'Fuel', amt: 3200, type: 'debit', time: '09:45 AM', status: 'Success' },
    { id: 'T003', card: '••3390', holder: 'Ramesh Kumar', desc: 'Salary Credit', cat: 'Income', amt: 62000, type: 'credit', time: '09:00 AM', status: 'Success' },
    { id: 'T004', card: '••0011', holder: 'Sunita Rao', desc: 'Swiggy', cat: 'Dining', amt: 680, type: 'debit', time: '08:30 AM', status: 'Success' },
    { id: 'T005', card: '••3312', holder: 'Deepak Kulkarni', desc: 'ATM Withdrawal', cat: 'Cash', amt: 5000, type: 'debit', time: 'Yesterday', status: 'Declined' },
    { id: 'T006', card: '••3390', holder: 'Ramesh Kumar', desc: 'Amazon Pay', cat: 'Shopping', amt: 1299, type: 'debit', time: 'Yesterday', status: 'Success' },
    { id: 'T007', card: '••8741', holder: 'Priya Mehta', desc: 'Electricity Bill', cat: 'Utilities', amt: 1840, type: 'debit', time: 'Yesterday', status: 'Success' },
    { id: 'T008', card: '••4491', holder: 'Rajan Mehta', desc: 'Movie Tickets', cat: 'Entertain.', amt: 780, type: 'debit', time: '2 days ago', status: 'Success' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const pct = (u: number, m: number) => m > 0 ? Math.min(Math.round((u / m) * 100), 100) : 0;
const toNet = (n: 'Visa' | 'Mastercard' | 'RuPay'): CardNetwork => n === 'Visa' ? 'VISA' : n === 'Mastercard' ? 'MASTERCARD' : 'RUPAY';

const ST = { Active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', Blocked: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', Inactive: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' } as const;
const DOT = { Active: 'bg-emerald-500', Blocked: 'bg-rose-500', Inactive: 'bg-amber-400' } as const;

const ChartTip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.dataKey} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold text-slate-700 dark:text-slate-300">{typeof p.value === 'number' && p.value > 1000 ? `₹${p.value}K` : p.value}</span></div>)}
    </div>
);

// ─── KPI Widget ───────────────────────────────────────────────────────────────
function KPIWidget({ label, value, sub, icon, color, bg, trend, delay }: any) {
    return (
        <div {...fade(delay)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4 group hover:shadow-md transition-shadow">
            <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform', bg)}>
                <span className={color}>{icon}</span>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-0.5">{label}</p>
                <p className="text-xl font-bold text-slate-800 dark:text-white">{value}</p>
                <div className="flex items-center gap-1 mt-1">
                    {trend > 0
                        ? <><TrendingUp size={10} className="text-emerald-500" /><span className="text-[10px] text-emerald-600 font-semibold">+{trend}%</span></>
                        : <><TrendingDown size={10} className="text-rose-500" /><span className="text-[10px] text-rose-600 font-semibold">{trend}%</span></>
                    }
                    <span className="text-[10px] text-slate-400">{sub}</span>
                </div>
            </div>
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function DebitCards({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [revealedCard, setRevealedCard] = useState<string | null>(null);
    const [txnFilter, setTxnFilter] = useState<'All' | 'Success' | 'Declined'>('All');

    const totalCards = DEBIT_CARDS.length;
    const activeCards = DEBIT_CARDS.filter(c => c.status === 'Active').length;
    const totalLimit = DEBIT_CARDS.reduce((s, c) => s + c.limit, 0);
    const totalSpend = DEBIT_CARDS.reduce((s, c) => s + c.used, 0);
    const totalCatSpend = CATEGORY_SPEND.reduce((s, c) => s + c.amt, 0);

    const filteredTxn = txnFilter === 'All' ? RECENT_TXN : RECENT_TXN.filter(t => t.status === txnFilter);
    const filteredCards = search ? DEBIT_CARDS.filter(c => c.holder.toLowerCase().includes(search.toLowerCase()) || c.accNo.toLowerCase().includes(search.toLowerCase())) : DEBIT_CARDS;

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ──────────────────────────────────────────────────── */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                            <CreditCard size={16} className="text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <h1 className="text-xl font-bold text-slate-800 dark:text-white">Debit Cards</h1>
                    </div>
                    <p className="text-xs text-slate-400">Cards Management · {totalCards} debit cards · {activeCards} active · Last updated 28 Feb 2025</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm">
                        <Zap size={13} /> Issue New Card
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* ── KPI Widgets ─────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <KPIWidget delay={0.04} label="Total Debit Cards" value={totalCards} sub="vs last month" trend={8} icon={<CreditCard size={20} />} color="text-indigo-600" bg="bg-indigo-50 dark:bg-indigo-900/20" />
                <KPIWidget delay={0.08} label="Active Cards" value={activeCards} sub="this month" trend={12} icon={<CheckCircle2 size={20} />} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-900/20" />
                <KPIWidget delay={0.12} label="Total Spend (MTD)" value={fmt(totalSpend)} sub="Feb 2025" trend={-4} icon={<Banknote size={20} />} color="text-amber-600" bg="bg-amber-50 dark:bg-amber-900/20" />
                <KPIWidget delay={0.16} label="Combined Limit" value={fmt(totalLimit)} sub="all cards" trend={5} icon={<Shield size={20} />} color="text-sky-600" bg="bg-sky-50 dark:bg-sky-900/20" />
            </div>

            {/* ── Row 2: Spend trend + Category + Network ──────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Spend trend */}
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Monthly Spend Trend</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">₹K spent per month · Sep 2024 – Feb 2025</p>
                        </div>
                        <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full">↑ 12% YoY</span>
                    </div>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={MONTHLY_SPEND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="dg" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} />
                                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="spend" name="Spend (₹K)" stroke="#6366f1" strokeWidth={2.5} fill="url(#dg)" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Network + Status distribution */}
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 space-y-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Card Distribution</h3>
                    <div>
                        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-2">By Network</p>
                        <div className="h-[80px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie isAnimationActive={false} data={NETWORK_PIE} cx="50%" cy="50%" innerRadius={22} outerRadius={36} dataKey="value" paddingAngle={3}>
                                        {NETWORK_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                    </Pie>
                                    <Tooltip formatter={(v, n) => [`${v} cards`, n]} contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="space-y-1 mt-1">
                            {NETWORK_PIE.map(d => (
                                <div key={d.name} className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400 flex-1">{d.name}</span>
                                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">{d.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-2">By Status</p>
                        <div className="space-y-1.5">
                            {STATUS_PIE.map(d => (
                                <div key={d.name} className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400 flex-1">{d.name}</span>
                                    <div className="flex-1 mx-2 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full" style={{ background: d.color, width: `${Math.round((d.value / totalCards) * 100)}%` }} />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">{d.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Row 3: Category spend + Daily txn activity ───────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                {/* Category spend */}
                <div {...fade(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Spend by Category</h3>
                        <span className="text-[10px] text-slate-400">Feb 2025</span>
                    </div>
                    <div className="space-y-3">
                        {CATEGORY_SPEND.map(c => (
                            <div key={c.cat}>
                                <div className="flex items-center justify-between text-xs mb-1">
                                    <span className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-400">
                                        <span style={{ color: c.color }}>{c.icon}</span>{c.cat}
                                    </span>
                                    <span className="font-bold text-slate-800 dark:text-white">{fmt(c.amt)}</span>
                                </div>
                                <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full"
                                        style={{ backgroundColor: c.color }}
                                    />
                                </div>
                                <p className="text-[9px] text-slate-400 mt-0.5 text-right">{Math.round((c.amt / totalCatSpend) * 100)}%</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Daily transaction activity */}
                <div {...fade(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Daily Transaction Activity</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Debit vs Credit count · This week</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px]">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />Debit</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />Credit</span>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={DAILY_TXN} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={false} dataKey="debit" name="Debit" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="credit" name="Credit" fill="#34d399" radius={[4, 4, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* ── Row 4: Live Cards Grid ────────────────────────────────────── */}
            <div {...fade(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                    <div>
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Active Debit Cards</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">Hover to flip · Click reveal to show details</p>
                    </div>
                    <div className="relative">
                        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input type="text" placeholder="Search holder or account…" value={search} onChange={e => setSearch(e.target.value)}
                            className="pl-8 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition w-52" />
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredCards.map((card, i) => {
                        const usePct = pct(card.used, card.limit);
                        const isRevealed = revealedCard === card.id;
                        return (
                            <div key={card.id}
                                className="bg-slate-50 dark:bg-neutral-800/50 rounded-2xl p-4 space-y-3 border border-slate-100 dark:border-neutral-800">
                                <div className="flex items-center justify-between">
                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', ST[card.status])}>
                                        <span className={cn('inline-block w-1.5 h-1.5 rounded-full mr-1', DOT[card.status])} />
                                        {card.status}
                                    </span>
                                    <span className="text-[10px] text-slate-400">{card.id}</span>
                                </div>
                                <div className="flex justify-center">
                                    <FlippableCard
                                        cardholderName={card.holder.toUpperCase()}
                                        cardNumber={isRevealed ? card.raw.replace(/(.{4})/g, '$1 ').trim() : card.number}
                                        expiryDate={isRevealed ? card.expiry : '••/••'}
                                        cvv={isRevealed ? '***' : '•••'}
                                        network={toNet(card.network)}
                                        cardType="debit"
                                        className="!w-56 !h-36 !shadow-lg"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[10px]">
                                        <span className="text-slate-500 dark:text-slate-400">{card.holder}</span>
                                        <span className="font-mono text-slate-400">{card.accNo}</span>
                                    </div>
                                    <div className="flex justify-between text-[10px]">
                                        <span className="text-slate-400">Spent: <span className="font-bold text-slate-700 dark:text-slate-300">{fmt(card.used)}</span></span>
                                        <span className="text-slate-400">Limit: <span className="font-semibold">{fmt(card.limit)}</span></span>
                                    </div>
                                    <div className="h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                                        <div className={cn('h-full rounded-full', usePct > 80 ? 'bg-red-500' : usePct > 50 ? 'bg-amber-500' : 'bg-indigo-500')} />
                                    </div>
                                    <p className="text-[9px] text-slate-400 text-right">{usePct}% used · {card.branch} · Exp {card.expiry}</p>
                                </div>
                                <div className="flex gap-2 pt-1">
                                    <button onClick={() => setRevealedCard(isRevealed ? null : card.id)}
                                        className={cn('flex-1 flex items-center justify-center gap-1.5 py-1.5 text-[10px] font-semibold rounded-lg border transition-all',
                                            isRevealed ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-400' : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400')}>
                                        {isRevealed ? <EyeOff size={11} /> : <Eye size={11} />} {isRevealed ? 'Hide' : 'Reveal'}
                                    </button>
                                    {card.status === 'Active'
                                        ? <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-[10px] font-semibold rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 transition-colors hover:bg-rose-100">
                                            <Lock size={11} /> Block
                                        </button>
                                        : <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-[10px] font-semibold rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 transition-colors hover:bg-emerald-100">
                                            <CheckCircle2 size={11} /> Unblock
                                        </button>
                                    }
                                    <button onClick={() => onNavigate?.('All Cards')}
                                        className="flex items-center justify-center gap-1 py-1.5 px-3 text-[10px] font-semibold rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 transition-colors hover:bg-indigo-100">
                                        <ChevronRight size={11} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ── Row 5: Recent Transactions ────────────────────────────────── */}
            <div {...fade(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4">
                    <div>
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Recent Transactions</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">All debit card activity · Feb 2025</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                        {(['All', 'Success', 'Declined'] as const).map(f => (
                            <button key={f} onClick={() => setTxnFilter(f)}
                                className={cn('px-3 py-1.5 text-[10px] font-semibold rounded-lg transition-all',
                                    txnFilter === f ? 'bg-indigo-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                {f}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[600px]">
                        <thead className="border-y border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30">
                            <tr>{['Txn ID', 'Card', 'Holder', 'Description', 'Category', 'Amount', 'Time', 'Status'].map(h => <th key={h} className="px-4 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            <AnimatePresence initial={false}>
                                {filteredTxn.map((t, i) => (
                                    <tr key={t.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                        <td className="px-4 py-3"><span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{t.id}</span></td>
                                        <td className="px-4 py-3"><span className="text-xs font-mono text-slate-600 dark:text-slate-400">{t.card}</span></td>
                                        <td className="px-4 py-3"><span className="text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">{t.holder}</span></td>
                                        <td className="px-4 py-3"><span className="text-xs text-slate-700 dark:text-slate-300">{t.desc}</span></td>
                                        <td className="px-4 py-3"><span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md">{t.cat}</span></td>
                                        <td className="px-4 py-3">
                                            <span className={cn('text-xs font-bold', t.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-white')}>
                                                {t.type === 'credit' ? '+' : '-'}₹{t.amt.toLocaleString('en-IN')}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3"><span className="text-[10px] text-slate-400">{t.time}</span></td>
                                        <td className="px-4 py-3">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', t.status === 'Success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400')}>
                                                {t.status === 'Success' ? '✓' : '✗'} {t.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
                <div className="px-5 py-3 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                    <p className="text-[11px] text-slate-400">Showing {filteredTxn.length} of {RECENT_TXN.length} transactions</p>
                    <button onClick={() => onNavigate?.('Card Transaction History')} className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                        View All <ChevronRight size={12} />
                    </button>
                </div>
            </div>

        </div>
    );
}
