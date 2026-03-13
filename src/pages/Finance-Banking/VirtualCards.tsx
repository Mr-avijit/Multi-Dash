import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { CreditCard, Zap, Download, TrendingUp, TrendingDown, Shield, CheckCircle2, Globe, Lock, Eye, EyeOff, ChevronRight, Smartphone, RefreshCw } from 'lucide-react';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d } });
const fmt = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;

const VCARDS = [
    { id: 'VC-001', holder: 'Priya Mehta', accNo: 'SB1023847', purpose: 'Amazon International', network: 'VISA', status: 'Active', limit: 50000, used: 22100, created: '01 Feb 2025', expiry: '28 Feb 2025', color: 'from-indigo-500 to-purple-600' },
    { id: 'VC-002', holder: 'Rajan Mehta', accNo: 'SB4892310', purpose: 'Netflix Subscription', network: 'MASTERCARD', status: 'Active', limit: 5000, used: 649, created: '01 Feb 2025', expiry: '31 Mar 2025', color: 'from-rose-500 to-pink-600' },
    { id: 'VC-003', holder: 'Ramesh Kumar', accNo: 'SB8472910', purpose: 'Google Ads Spend', network: 'VISA', status: 'Active', limit: 200000, used: 84200, created: '15 Jan 2025', expiry: '15 Apr 2025', color: 'from-sky-500 to-blue-600' },
    { id: 'VC-004', holder: 'Sunita Rao', accNo: 'NR1029384', purpose: 'Microsoft Azure', network: 'MASTERCARD', status: 'Expired', limit: 100000, used: 100000, created: '01 Nov 2024', expiry: '31 Jan 2025', color: 'from-slate-400 to-slate-600' },
    { id: 'VC-005', holder: 'Deepak K.', accNo: 'SB2934810', purpose: 'Testing / Staging', network: 'VISA', status: 'Suspended', limit: 10000, used: 3200, created: '20 Feb 2025', expiry: '20 Mar 2025', color: 'from-amber-500 to-orange-600' },
    { id: 'VC-006', holder: 'Kamla Devi', accNo: 'SB3847291', purpose: 'PayPal Linked', network: 'VISA', status: 'Active', limit: 75000, used: 29800, created: '10 Feb 2025', expiry: '10 May 2025', color: 'from-teal-500 to-emerald-600' },
];
const CREATION_TREND = [{ d: 'Week 1', v: 4 }, { d: 'Week 2', v: 7 }, { d: 'Week 3', v: 5 }, { d: 'Week 4', v: 9 }, { d: 'Week 5', v: 12 }, { d: 'Week 6', v: 8 }];
const PURPOSE_PIE = [{ name: 'Shopping', value: 3, color: '#6366f1' }, { name: 'Subscriptions', value: 1, color: '#f59e0b' }, { name: 'Ad Spend', value: 1, color: '#10b981' }, { name: 'Testing', value: 1, color: '#94a3b8' }];
const ST_COLOR: { [k: string]: string } = { Active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', Expired: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-neutral-400', Suspended: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' };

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

export default function VirtualCards({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [revealed, setRevealed] = useState<string | null>(null);
    const activeCount = VCARDS.filter(c => c.status === 'Active').length;
    const totalUsed = VCARDS.reduce((s, c) => s + c.used, 0);
    const totalLimit = VCARDS.reduce((s, c) => s + c.limit, 0);

    return (
        <div className="space-y-6 pb-10">
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1"><div className="w-8 h-8 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center"><Smartphone size={16} className="text-violet-600" /></div><h1 className="text-xl font-bold text-slate-800 dark:text-white">Virtual Cards</h1></div>
                    <p className="text-xs text-slate-400">Cards Management · {VCARDS.length} virtual cards · {activeCount} active · Purpose-locked spending</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-violet-600 hover:bg-violet-700 text-white transition-colors shadow-sm"><Zap size={13} />Create Virtual Card</button>
                    <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-colors"><Download size={13} />Export</button>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <KPI delay={0.04} label="Virtual Cards" value={VCARDS.length} sub="vs last month" trend={32} icon={<Smartphone size={20} />} color="text-violet-600" bg="bg-violet-50 dark:bg-violet-900/20" />
                <KPI delay={0.08} label="Active" value={activeCount} sub="this month" trend={18} icon={<CheckCircle2 size={20} />} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-900/20" />
                <KPI delay={0.12} label="Total Spent" value={fmt(totalUsed)} sub="Feb 2025" trend={-3} icon={<Globe size={20} />} color="text-amber-600" bg="bg-amber-50 dark:bg-amber-900/20" />
                <KPI delay={0.16} label="Total Limit" value={fmt(totalLimit)} sub="all virtual" trend={8} icon={<Shield size={20} />} color="text-sky-600" bg="bg-sky-50 dark:bg-sky-900/20" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Virtual Card Creation Trend</h3>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={CREATION_TREND} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
                                <defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7c3aed" stopOpacity={0.25} /><stop offset="100%" stopColor="#7c3aed" stopOpacity={0} /></linearGradient></defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                                <Area isAnimationActive={false} type="monotone" dataKey="v" name="Cards Created" stroke="#7c3aed" strokeWidth={2.5} fill="url(#vg)" dot={{ r: 4, fill: '#7c3aed' }} activeDot={{ r: 6 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 space-y-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">By Purpose</h3>
                    <div className="h-[90px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie isAnimationActive={false} data={PURPOSE_PIE} cx="50%" cy="50%" innerRadius={24} outerRadius={40} dataKey="value" paddingAngle={3}>{PURPOSE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} /></PieChart></ResponsiveContainer></div>
                    <div className="divide-y divide-slate-100 dark:divide-neutral-800">{PURPOSE_PIE.map(d => <div key={d.name} className="flex items-center justify-between py-1.5"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: d.color }} /><span className="text-[10px] text-slate-500">{d.name}</span></div><span className="text-[10px] font-bold">{d.value}</span></div>)}</div>
                </div>
            </div>

            <div {...fade(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-5">Virtual Cards</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {VCARDS.map((vc, i) => {
                        const usePct = Math.round((vc.used / vc.limit) * 100);
                        const isR = revealed === vc.id;
                        return (
                            <div key={vc.id}
                                className="bg-slate-50 dark:bg-neutral-800/50 rounded-2xl p-4 space-y-3 border border-slate-100 dark:border-neutral-800">
                                {/* Virtual card visual */}
                                <div className={cn('rounded-2xl p-4 bg-gradient-to-br text-white shadow-md h-28 flex flex-col justify-between relative overflow-hidden', vc.color)}>
                                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 0%, transparent 60%)' }} />
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold opacity-80 uppercase tracking-wider">{vc.network} Virtual</span>
                                        <span className={cn('text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/20', vc.status === 'Active' ? 'text-white' : vc.status === 'Expired' ? 'text-white/60' : 'text-amber-200')}>{vc.status}</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] opacity-70 font-mono">{isR ? `${vc.id}00000000`.slice(0, 16).replace(/(.{4})/g, '$1 ').trim() : '•••• •••• •••• ' + vc.id.slice(-4)}</p>
                                        <p className="text-[11px] font-bold mt-0.5">{vc.purpose}</p>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[10px]"><span className="text-slate-500">{vc.holder}</span><span className="text-slate-400 font-mono">{vc.accNo}</span></div>
                                    <div className="h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden"><div className={cn('h-full rounded-full', usePct >= 100 ? 'bg-red-500' : usePct > 70 ? 'bg-amber-500' : 'bg-violet-500')} /></div>
                                    <div className="flex justify-between text-[10px]"><span className="text-slate-400">Spent: <span className="font-bold text-slate-700 dark:text-slate-300">{fmt(vc.used)}</span></span><span className="text-slate-400">Exp: {vc.expiry}</span></div>
                                </div>
                                <div className="flex gap-2 pt-1">
                                    <button onClick={() => setRevealed(isR ? null : vc.id)} className={cn('flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-semibold rounded-lg border transition-all', isR ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400')}>{isR ? <EyeOff size={10} /> : <Eye size={10} />}{isR ? 'Hide' : 'Reveal'}</button>
                                    {vc.status === 'Active' && <button className="flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-semibold rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors"><Lock size={10} />Freeze</button>}
                                    {vc.status !== 'Active' && <button className="flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-semibold rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 transition-colors"><RefreshCw size={10} />Reissue</button>}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
