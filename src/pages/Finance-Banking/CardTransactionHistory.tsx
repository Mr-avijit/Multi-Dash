import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Activity, Download, Search, ChevronLeft, ChevronRight,
    ShoppingCart, Plane, Coffee, Fuel, Wifi, Utensils, Car,
    CheckCircle2, XCircle, Clock, CreditCard, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Banknote
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d } });
const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

const ALL_TXN = [
    { id: 'CT-001', date: '28 Feb 2025', card: '••8741', holder: 'Priya Mehta', cardType: 'Debit', desc: 'Big Basket', cat: 'Groceries', amt: 2840, type: 'debit', network: 'VISA', status: 'Success' },
    { id: 'CT-002', date: '28 Feb 2025', card: '••4491', holder: 'Rajan Mehta', cardType: 'Debit', desc: 'Petrol – HPCL', cat: 'Fuel', amt: 3200, type: 'debit', network: 'RuPay', status: 'Success' },
    { id: 'CT-003', date: '28 Feb 2025', card: '••2209', holder: 'Priya Mehta', cardType: 'Credit', desc: 'Amazon Shopping', cat: 'E-Commerce', amt: 4299, type: 'debit', network: 'VISA', status: 'Success' },
    { id: 'CT-004', date: '28 Feb 2025', card: '••3390', holder: 'Ramesh Kumar', cardType: 'Debit', desc: 'Salary Credit', cat: 'Income', amt: 62000, type: 'credit', network: 'VISA', status: 'Success' },
    { id: 'CT-005', date: '27 Feb 2025', card: '••0011', holder: 'Sunita Rao', cardType: 'Debit', desc: 'Swiggy', cat: 'Dining', amt: 680, type: 'debit', network: 'RuPay', status: 'Success' },
    { id: 'CT-006', date: '27 Feb 2025', card: '••9912', holder: 'Rajan Mehta', cardType: 'Credit', desc: 'Emirates – Dubai', cat: 'Travel', amt: 52000, type: 'debit', network: 'MASTERCARD', status: 'Success' },
    { id: 'CT-007', date: '27 Feb 2025', card: '••3312', holder: 'Deepak K.', cardType: 'Debit', desc: 'ATM Withdrawal', cat: 'Cash', amt: 5000, type: 'debit', network: 'VISA', status: 'Declined' },
    { id: 'CT-008', date: '26 Feb 2025', card: '••8741', holder: 'Priya Mehta', cardType: 'Debit', desc: 'Electricity Bill', cat: 'Utilities', amt: 1840, type: 'debit', network: 'VISA', status: 'Success' },
    { id: 'CT-009', date: '26 Feb 2025', card: '••5521', holder: 'Ramesh Kumar', cardType: 'Credit', desc: 'Netflix Subscription', cat: 'OTT', amt: 649, type: 'debit', network: 'VISA', status: 'Success' },
    { id: 'CT-010', date: '26 Feb 2025', card: '••4491', holder: 'Rajan Mehta', cardType: 'Debit', desc: 'Ola Ride', cat: 'Transport', amt: 380, type: 'debit', network: 'RuPay', status: 'Success' },
    { id: 'CT-011', date: '25 Feb 2025', card: '••2209', holder: 'Priya Mehta', cardType: 'Credit', desc: 'Payment Received', cat: 'Payment', amt: 40000, type: 'credit', network: 'VISA', status: 'Success' },
    { id: 'CT-012', date: '25 Feb 2025', card: '••8821', holder: 'Kamla Devi', cardType: 'Debit', desc: 'Movie Tickets', cat: 'Entertain.', amt: 780, type: 'debit', network: 'MASTERCARD', status: 'Success' },
    { id: 'CT-013', date: '24 Feb 2025', card: '••3390', holder: 'Ramesh Kumar', cardType: 'Debit', desc: 'Flipkart', cat: 'E-Commerce', amt: 12499, type: 'debit', network: 'VISA', status: 'Success' },
    { id: 'CT-014', date: '24 Feb 2025', card: '••0011', holder: 'Sunita Rao', cardType: 'Debit', desc: 'Airtel Bill', cat: 'Utilities', amt: 999, type: 'debit', network: 'RuPay', status: 'Success' },
    { id: 'CT-015', date: '23 Feb 2025', card: '••9912', holder: 'Rajan Mehta', cardType: 'Credit', desc: 'Taj Hotel Stay', cat: 'Travel', amt: 18600, type: 'debit', network: 'MASTERCARD', status: 'Success' },
    { id: 'CT-016', date: '23 Feb 2025', card: '••8741', holder: 'Priya Mehta', cardType: 'Debit', desc: 'Big Basket', cat: 'Groceries', amt: 1980, type: 'debit', network: 'VISA', status: 'Success' },
];
const DAILY = [{ d: 'Mon', debit: 48200, credit: 62000 }, { d: 'Tue', debit: 72100, credit: 0 }, { d: 'Wed', debit: 58400, credit: 0 }, { d: 'Thu', debit: 91200, credit: 40000 }, { d: 'Fri', debit: 64800, credit: 0 }, { d: 'Sat', debit: 82300, credit: 0 }, { d: 'Sun', debit: 34100, credit: 0 }];
const NETWORK = [{ n: 'VISA', cnt: 9, color: '#1a1f71' }, { n: 'RuPay', cnt: 4, color: '#1b6d31' }, { n: 'Mastercard', cnt: 3, color: '#eb001b' }];

const PER_PAGE = 8;

export default function CardTransactionHistory({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [cardFilter, setCardFilter] = useState('All');
    const [page, setPage] = useState(1);

    const filtered = useMemo(() => ALL_TXN.filter(t =>
        (typeFilter === 'All' || t.type === typeFilter.toLowerCase() || t.status === typeFilter) &&
        (cardFilter === 'All' || t.cardType === cardFilter) &&
        (search === '' || t.holder.toLowerCase().includes(search.toLowerCase()) || t.desc.toLowerCase().includes(search.toLowerCase()) || t.id.includes(search))
    ), [search, typeFilter, cardFilter]);

    const totalPages = Math.ceil(filtered.length / PER_PAGE);
    const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    const totalDebit = ALL_TXN.filter(t => t.type === 'debit').reduce((s, t) => s + t.amt, 0);
    const totalCredit = ALL_TXN.filter(t => t.type === 'credit').reduce((s, t) => s + t.amt, 0);

    return (
        <div className="space-y-6 pb-10">
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1"><div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center"><Activity size={16} className="text-emerald-600" /></div><h1 className="text-xl font-bold text-slate-800 dark:text-white">Card Transaction History</h1></div>
                    <p className="text-xs text-slate-400">Cards Management · {ALL_TXN.length} transactions · All card types · Feb 2025</p>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-colors self-start"><Download size={13} />Export</button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { l: 'Total Transactions', v: ALL_TXN.length, icon: <Activity size={18} />, c: 'text-emerald-600', b: 'bg-emerald-50 dark:bg-emerald-900/20' },
                    { l: 'Total Debited', v: fmt(totalDebit), icon: <ArrowUpRight size={18} />, c: 'text-rose-600', b: 'bg-rose-50 dark:bg-rose-900/20' },
                    { l: 'Total Credited', v: fmt(totalCredit), icon: <ArrowDownRight size={18} />, c: 'text-emerald-600', b: 'bg-emerald-50 dark:bg-emerald-900/20' },
                    { l: 'Declined', v: ALL_TXN.filter(t => t.status === 'Declined').length, icon: <XCircle size={18} />, c: 'text-amber-600', b: 'bg-amber-50 dark:bg-amber-900/20' },
                ].map((k, i) => (
                    <div key={k.l} {...fade(0.04 + i * 0.04)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex gap-4 items-start hover:shadow-md transition-shadow">
                        <div className={cn('w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0', k.b)}><span className={k.c}>{k.icon}</span></div>
                        <div><p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">{k.l}</p><p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5">{k.v}</p></div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Daily Volume (Debit vs Credit, ₹)</h3>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={DAILY} margin={{ left: -5, right: 5, top: 5, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? `${(v / 1000).toFixed(0)}K` : v} />
                                <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} formatter={(v: any) => [fmt(v)]} />
                                <Bar isAnimationActive={false} dataKey="debit" name="Debit" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={16} />
                                <Bar isAnimationActive={false} dataKey="credit" name="Credit" fill="#10b981" radius={[4, 4, 0, 0]} barSize={16} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">By Network</h3>
                    <div className="space-y-3 mt-2">
                        {NETWORK.map(n => (
                            <div key={n.n}>
                                <div className="flex justify-between text-xs mb-1"><span className="font-bold" style={{ color: n.color }}>{n.n}</span><span className="text-slate-700 dark:text-slate-300 font-semibold">{n.cnt} txns</span></div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ backgroundColor: n.color }} /></div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-neutral-800 space-y-2">
                        <div className="flex justify-between text-[10px]"><span className="text-slate-400">Success Rate</span><span className="font-bold text-emerald-600">{Math.round((ALL_TXN.filter(t => t.status === 'Success').length / ALL_TXN.length) * 100)}%</span></div>
                        <div className="flex justify-between text-[10px]"><span className="text-slate-400">Avg. Txn Size</span><span className="font-bold text-slate-700 dark:text-slate-300">{fmt(Math.round(totalDebit / ALL_TXN.filter(t => t.type === 'debit').length))}</span></div>
                        <div className="flex justify-between text-[10px]"><span className="text-slate-400">Peak Day</span><span className="font-bold text-slate-700 dark:text-slate-300">Thursday</span></div>
                    </div>
                </div>
            </div>

            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row flex-wrap sm:items-center justify-between gap-3 px-5 pt-5 pb-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">All Transactions ({filtered.length})</h3>
                    <div className="flex flex-wrap items-center gap-2">
                        {(['All', 'debit', 'credit', 'Declined'] as const).map(f => <button key={f} onClick={() => { setTypeFilter(f); setPage(1); }} className={cn('px-2.5 py-1.5 text-[10px] font-semibold rounded-lg transition-all capitalize', typeFilter === f ? 'bg-indigo-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{f === 'debit' ? 'Debit' : f === 'credit' ? 'Credit' : f}</button>)}
                        {(['All', 'Debit', 'Credit', 'Prepaid'] as const).map(f => <button key={f + '-card'} onClick={() => { setCardFilter(f); setPage(1); }} className={cn('px-2.5 py-1.5 text-[10px] font-semibold rounded-lg transition-all', cardFilter === f ? 'bg-sky-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{f === 'All' ? 'All Cards' : f}</button>)}
                        <div className="relative"><Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search…" className="pl-7 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition w-36" /></div>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead className="border-y border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30">
                            <tr>{['Txn ID', 'Date', 'Card', 'Holder', 'Card Type', 'Description', 'Category', 'Network', 'Amount', 'Status'].map(h => <th key={h} className="px-4 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            {paged.map((t, i) => (
                                <tr key={t.id} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                    <td className="px-4 py-3"><span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{t.id}</span></td>
                                    <td className="px-4 py-3"><span className="text-[10px] text-slate-400 whitespace-nowrap">{t.date}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs font-mono text-slate-600 dark:text-slate-400">{t.card}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">{t.holder}</span></td>
                                    <td className="px-4 py-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', t.cardType === 'Debit' ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400' : 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400')}>{t.cardType}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs text-slate-700 dark:text-slate-300">{t.desc}</span></td>
                                    <td className="px-4 py-3"><span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md">{t.cat}</span></td>
                                    <td className="px-4 py-3"><span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{t.network}</span></td>
                                    <td className="px-4 py-3"><span className={cn('text-xs font-bold', t.type === 'credit' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-white')}>{t.type === 'credit' ? '+' : '-'}{fmt(t.amt)}</span></td>
                                    <td className="px-4 py-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', t.status === 'Success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400')}>{t.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="px-5 py-3 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between">
                    <p className="text-[11px] text-slate-400">Page {page} of {totalPages} · {filtered.length} results</p>
                    <div className="flex items-center gap-1">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-7 h-7 rounded-lg flex items-center justify-center border border-slate-200 dark:border-neutral-700 text-slate-500 disabled:opacity-30 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors"><ChevronLeft size={12} /></button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => <button key={p} onClick={() => setPage(p)} className={cn('w-7 h-7 rounded-lg text-[11px] font-medium border transition-all', page === p ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{p}</button>)}
                        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="w-7 h-7 rounded-lg flex items-center justify-center border border-slate-200 dark:border-neutral-700 text-slate-500 disabled:opacity-30 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors"><ChevronRight size={12} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
}
