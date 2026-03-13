import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { CreditCard, TrendingUp, TrendingDown, Banknote, Shield, CheckCircle2, Download, Zap, Eye, EyeOff, ChevronRight, Lock } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { FlippableCard, type CardNetwork } from '@/components/ui/flippable-card';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d } });
const fmt = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const CARDS = [
    { id: 'PC-001', number: '6070 •••• •••• 3341', raw: '6070000000003341', holder: 'Priya Mehta', accNo: 'SB1023847', network: 'RUPAY' as CardNetwork, status: 'Active', balance: 8200, limit: 20000, expiry: '03/27' },
    { id: 'PC-002', number: '5543 •••• •••• 8812', raw: '5543000000008812', holder: 'Rajan Mehta', accNo: 'SB4892310', network: 'MASTERCARD' as CardNetwork, status: 'Active', balance: 4500, limit: 10000, expiry: '11/26' },
    { id: 'PC-003', number: '4523 •••• •••• 1290', raw: '4523000000001290', holder: 'Sunita Rao', accNo: 'SB3847291', network: 'VISA' as CardNetwork, status: 'Expired', balance: 0, limit: 10000, expiry: '01/25' },
    { id: 'PC-004', number: '6521 •••• •••• 7743', raw: '6521000000007743', holder: 'Kamla Devi', accNo: 'NR1029384', network: 'RUPAY' as CardNetwork, status: 'Active', balance: 12800, limit: 25000, expiry: '07/27' },
];
const MONTHLY = [{ m: 'Sep', load: 42 }, { m: 'Oct', load: 58 }, { m: 'Nov', load: 51 }, { m: 'Dec', load: 74 }, { m: 'Jan', load: 68 }, { m: 'Feb', load: 63 }];
const PIE = [{ name: 'Active', value: 3, color: '#10b981' }, { name: 'Expired', value: 1, color: '#f59e0b' }];
const NETWORK_PIE = [{ name: 'RuPay', value: 2, color: '#1b6d31' }, { name: 'VISA', value: 1, color: '#1a1f71' }, { name: 'MC', value: 1, color: '#eb001b' }];

function KPI({ label, value, sub, icon, color, bg, trend, delay }: any) {
    return (
        <div {...fade(delay)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex gap-4 items-start hover:shadow-md transition-shadow group">
            <div className={cn('w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform', bg)}><span className={color}>{icon}</span></div>
            <div><p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">{label}</p><p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5">{value}</p>
                <div className="flex items-center gap-1 mt-1">{trend > 0 ? <><TrendingUp size={10} className="text-emerald-500" /><span className="text-[10px] text-emerald-600 font-semibold">+{trend}%</span></> : <><TrendingDown size={10} className="text-rose-500" /><span className="text-[10px] text-rose-600 font-semibold">{trend}%</span></>}<span className="text-[10px] text-slate-400">{sub}</span></div>
            </div>
        </div>
    );
}

export default function PrepaidCards({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [rev, setRev] = useState<string | null>(null);
    const totalBal = CARDS.reduce((s, c) => s + c.balance, 0);
    return (
        <div className="space-y-6 pb-10">
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1"><div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center"><CreditCard size={16} className="text-amber-600" /></div><h1 className="text-xl font-bold text-slate-800 dark:text-white">Prepaid Cards</h1></div>
                    <p className="text-xs text-slate-400">Cards Management · {CARDS.length} prepaid cards · {CARDS.filter(c => c.status === 'Active').length} active</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-amber-500 hover:bg-amber-600 text-white transition-colors shadow-sm"><Zap size={13} />Issue New</button>
                    <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors"><Download size={13} />Export</button>
                </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <KPI delay={0.04} label="Total Prepaid" value={CARDS.length} sub="vs last month" trend={15} icon={<CreditCard size={20} />} color="text-amber-600" bg="bg-amber-50 dark:bg-amber-900/20" />
                <KPI delay={0.08} label="Active Cards" value={CARDS.filter(c => c.status === 'Active').length} sub="this month" trend={8} icon={<CheckCircle2 size={20} />} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-900/20" />
                <KPI delay={0.12} label="Total Balance" value={fmt(totalBal)} sub="loaded balance" trend={12} icon={<Banknote size={20} />} color="text-amber-600" bg="bg-amber-50 dark:bg-amber-900/20" />
                <KPI delay={0.16} label="Total Limit" value={fmt(CARDS.reduce((s, c) => s + c.limit, 0))} sub="all cards" trend={5} icon={<Shield size={20} />} color="text-sky-600" bg="bg-sky-50 dark:bg-sky-900/20" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Monthly Load Trend (₹K)</h3>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MONTHLY} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                                <Bar isAnimationActive={false} dataKey="load" name="Load (₹K)" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={22} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 space-y-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Distribution</h3>
                    <div className="h-[80px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie isAnimationActive={false} data={NETWORK_PIE} cx="50%" cy="50%" innerRadius={22} outerRadius={36} dataKey="value" paddingAngle={3}>{NETWORK_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} /></PieChart></ResponsiveContainer></div>
                    <div className="divide-y divide-slate-100 dark:divide-neutral-800">
                        {[...NETWORK_PIE, ...PIE].map(d => <div key={d.name} className="flex items-center justify-between py-1.5"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: d.color }} /><span className="text-[10px] text-slate-500">{d.name}</span></div><span className="text-[10px] font-bold">{d.value}</span></div>)}
                    </div>
                </div>
            </div>
            <div {...fade(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-5">Prepaid Cards</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {CARDS.map((card, i) => {
                        const isR = rev === card.id; const balPct = Math.round((card.balance / card.limit) * 100);
                        return (
                            <div key={card.id} className="bg-slate-50 dark:bg-neutral-800/50 rounded-2xl p-4 space-y-3 border border-slate-100 dark:border-neutral-800">
                                <div className="flex items-center justify-between">
                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', card.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700')}>{card.status}</span>
                                    <span className="text-[10px] text-slate-400">{card.id}</span>
                                </div>
                                <div className="flex justify-center"><FlippableCard cardholderName={card.holder.toUpperCase()} cardNumber={isR ? card.raw.replace(/(.{4})/g, '$1 ').trim() : card.number} expiryDate={isR ? card.expiry : '••/••'} cvv={isR ? '***' : '•••'} network={card.network} cardType="debit" className="!w-52 !h-32 !shadow-lg" /></div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[10px]"><span className="text-slate-500">{card.holder}</span><span className="text-slate-400">{card.accNo}</span></div>
                                    <div className="h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden"><div className="h-full rounded-full bg-amber-500" /></div>
                                    <div className="flex justify-between text-[10px]"><span className="text-slate-400">Balance: <span className="font-bold text-slate-700 dark:text-slate-300">{fmt(card.balance)}</span></span><span className="text-slate-400">{balPct}%</span></div>
                                </div>
                                <div className="flex gap-2 pt-1">
                                    <button onClick={() => setRev(isR ? null : card.id)} className={cn('flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-semibold rounded-lg border transition-all', isR ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400')}>{isR ? <EyeOff size={10} /> : <Eye size={10} />}{isR ? 'Hide' : 'Reveal'}</button>
                                    <button onClick={() => onNavigate?.('All Cards')} className="flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-semibold rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 hover:bg-amber-100 transition-colors"><Banknote size={10} />Top Up</button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
