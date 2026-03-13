import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { Shield, TrendingUp, TrendingDown, AlertCircle, CheckCircle2, Download, Search, Edit3, Globe, Wifi, Smartphone, CreditCard, Banknote, Monitor } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d } });
const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

const CARDS = [
    { id: 'DC-001', holder: 'Priya Mehta', card: '••8741', type: 'Debit', domestic: 50000, intl: 0, ecom: 25000, atm: 20000, contactless: 10000, pos: 50000, status: 'Active' },
    { id: 'DC-002', holder: 'Rajan Mehta', card: '••4491', type: 'Debit', domestic: 200000, intl: 50000, ecom: 100000, atm: 50000, contactless: 25000, pos: 200000, status: 'Active' },
    { id: 'CC-001', holder: 'Deepak K.', card: '••3312', type: 'Credit', domestic: 200000, intl: 0, ecom: 150000, atm: 60000, contactless: 50000, pos: 200000, status: 'Blocked' },
    { id: 'CC-002', holder: 'Kamla Devi', card: '••8821', type: 'Credit', domestic: 50000, intl: 0, ecom: 30000, atm: 10000, contactless: 10000, pos: 50000, status: 'Inactive' },
    { id: 'DC-005', holder: 'Ramesh Kumar', card: '••3390', type: 'Debit', domestic: 150000, intl: 30000, ecom: 80000, atm: 40000, contactless: 20000, pos: 150000, status: 'Active' },
    { id: 'DC-006', holder: 'Sunita Rao', card: '••0011', type: 'Debit', domestic: 100000, intl: 0, ecom: 75000, atm: 30000, contactless: 15000, pos: 100000, status: 'Active' },
];
const LIMIT_HIST = [{ m: 'Sep', changed: 4 }, { m: 'Oct', changed: 7 }, { m: 'Nov', changed: 5 }, { m: 'Dec', changed: 9 }, { m: 'Jan', changed: 6 }, { m: 'Feb', changed: 8 }];
const LIMIT_TYPES = [{ k: 'Domestic Daily', icon: <CreditCard size={14} />, field: 'domestic' }, { k: 'International', icon: <Globe size={14} />, field: 'intl' }, { k: 'E-Commerce', icon: <Monitor size={14} />, field: 'ecom' }, { k: 'ATM/Cash', icon: <Banknote size={14} />, field: 'atm' }, { k: 'Contactless', icon: <Wifi size={14} />, field: 'contactless' }, { k: 'POS', icon: <Smartphone size={14} />, field: 'pos' }];

export default function CardLimitManagement({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [editing, setEditing] = useState<string | null>(null);
    const filtered = CARDS.filter(c => search === '' || c.holder.toLowerCase().includes(search.toLowerCase()) || c.card.includes(search));

    return (
        <div className="space-y-6 pb-10">
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1"><div className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center"><Shield size={16} className="text-sky-600" /></div><h1 className="text-xl font-bold text-slate-800 dark:text-white">Card Limit Management</h1></div>
                    <p className="text-xs text-slate-400">Cards Management · {CARDS.length} cards · Manage per-card transaction limits</p>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-colors self-start"><Download size={13} />Export</button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                    { label: 'Cards Managed', value: CARDS.length, icon: <CreditCard size={18} />, color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20' },
                    { label: 'Active Limits', value: CARDS.filter(c => c.status === 'Active').length, icon: <CheckCircle2 size={18} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                    { label: 'Limit Requests (Feb)', value: 8, icon: <Edit3 size={18} />, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                ].map((k, i) => (
                    <div key={k.label} {...fade(0.04 + i * 0.04)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex gap-4 items-start hover:shadow-md transition-shadow">
                        <div className={cn('w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.color}>{k.icon}</span></div>
                        <div><p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">{k.label}</p><p className="text-2xl font-bold text-slate-800 dark:text-white mt-0.5">{k.value}</p></div>
                    </div>
                ))}
            </div>

            <div {...fade(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Limit Change Requests by Month</h3>
                <div className="h-[160px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={LIMIT_HIST} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                            <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                            <Bar isAnimationActive={false} dataKey="changed" name="Changes" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={28} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div {...fade(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Card Limits ({filtered.length})</h3>
                    <div className="relative"><Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search cards…" className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 transition w-44" /></div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead className="border-y border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30">
                            <tr><th className="px-4 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Card Holder</th><th className="px-4 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Type</th>
                                {LIMIT_TYPES.map(lt => <th key={lt.k} className="px-4 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap"><span className="flex items-center gap-1">{lt.icon}{lt.k}</span></th>)}
                                <th className="px-4 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((c, i) => (
                                <tr key={c.id} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-sky-50/30 dark:hover:bg-sky-900/5 transition-colors">
                                    <td className="px-4 py-3"><div><p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{c.holder}</p><p className="text-[10px] font-mono text-slate-400">{c.card}</p></div></td>
                                    <td className="px-4 py-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', c.type === 'Debit' ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400' : 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400')}>{c.type}</span></td>
                                    {LIMIT_TYPES.map(lt => (
                                        <td key={lt.k} className="px-4 py-3">
                                            {editing === c.id
                                                ? <input defaultValue={(c as any)[lt.field]} className="w-24 text-xs px-2 py-1 rounded-lg border border-sky-300 bg-sky-50 dark:bg-sky-900/20 focus:outline-none focus:ring-1 focus:ring-sky-500 font-mono" />
                                                : <span className="text-xs font-mono text-slate-700 dark:text-slate-300">{(c as any)[lt.field] === 0 ? <span className="text-slate-300 dark:text-neutral-700">—</span> : fmt((c as any)[lt.field])}</span>
                                            }
                                        </td>
                                    ))}
                                    <td className="px-4 py-3">
                                        {editing === c.id
                                            ? <div className="flex gap-1"><button onClick={() => setEditing(null)} className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors">Save</button><button onClick={() => setEditing(null)} className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">Cancel</button></div>
                                            : <button onClick={() => setEditing(c.id)} disabled={c.status !== 'Active'} className={cn('flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-lg transition-colors', c.status === 'Active' ? 'bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-400 hover:bg-sky-100' : 'bg-slate-50 dark:bg-neutral-800 text-slate-300 dark:text-neutral-600 cursor-not-allowed')}><Edit3 size={10} />Edit</button>
                                        }
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
